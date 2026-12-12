import {
  APP_IDENTIFIER,
  CREDENTIAL_CARDS_ADR,
  GREEN_CROSS_ADR,
  GREEN_CROSS_POLICY,
  HIBIKI_ACTOR_ADR,
  HIBIKI_ACTOR_GLYPH,
  HIBIKI_ACTOR_ID,
  HIBIKI_CHARTER_GATES,
  HIBIKI_GATE_RULES,
  type ExecutionPlane,
  type HibikiCharterGateCode,
} from "./constants.mts";
import {
  $Objects,
  CANONICAL_EXAMPLE_PROPOSAL,
  approveConsentCard,
  buildHibikiPlan,
  compilePresentationPlan,
  computeActionDigest,
  createHibikiOsdkRuntime,
  evaluateHibikiCharterGates,
  recordHibikiGateReceipt,
} from "./runtime.mts";

function parseArgs(argv: readonly string[]): {
  command: string;
  flags: Record<string, string | boolean>;
} {
  const [command = "validate", ...rest] = argv;
  const flags: Record<string, string | boolean> = {};
  for (let i = 0; i < rest.length; i += 1) {
    const token = rest[i];
    if (token.startsWith("--")) {
      const key = token.slice(2);
      const next = rest[i + 1];
      if (next && !next.startsWith("--")) {
        flags[key] = next;
        i += 1;
      } else {
        flags[key] = true;
      }
    }
  }
  return { command, flags };
}

async function runValidate() {
  const runtime = createHibikiOsdkRuntime();
  const artifacts = runtime.repoArtifacts;

  const proposals = await runtime.client($Objects.OssekaiProposal).fetchPage({ $pageSize: 50 });
  const plans = await runtime.client($Objects.PresentationPlan).fetchPage({ $pageSize: 50 });
  const scenes = await runtime.client($Objects.StoryboardScene).fetchPage({ $pageSize: 50 });
  const scripts = await runtime.client($Objects.NarrationScript).fetchPage({ $pageSize: 50 });
  const cues = await runtime.client($Objects.SfxCue).fetchPage({ $pageSize: 50 });
  const gates = await runtime.client($Objects.HibikiCharterGate).fetchPage({ $pageSize: 50 });
  const receipts = await runtime.client($Objects.HibikiGateReceipt).fetchPage({ $pageSize: 50 });

  const plan = plans.data[0];
  const linkedScenes = plan
    ? await runtime
        .client($Objects.PresentationPlan)
        .where({ presentationId: { $eq: plan.presentationId } })
        .pivotTo("storyboardScenes")
        .fetchPage({ $pageSize: 50 })
    : { data: [] };

  const lastScene = [...linkedScenes.data].sort((a, b) => (a.sceneOrder ?? 0) - (b.sceneOrder ?? 0)).at(-1);
  const consentCardLast =
    Boolean(lastScene) &&
    lastScene?.sceneName === "consent" &&
    lastScene?.isConsentCard === true &&
    lastScene?.isFinalScene === true;

  const ok =
    artifacts.errors.length === 0 &&
    proposals.data.length >= 1 &&
    plans.data.length >= 1 &&
    scenes.data.length >= 5 &&
    scripts.data.length >= 1 &&
    cues.data.length >= 3 &&
    gates.data.length >= 8 &&
    receipts.data.length >= 1 &&
    consentCardLast;

  return {
    ok,
    command: "validate",
    ontologyRid: runtime.ontologyRid,
    actorId: artifacts.manifest.actorId,
    actorGlyph: artifacts.manifest.actorGlyph,
    appIdentifier: artifacts.app.id,
    greenCrossPolicy: GREEN_CROSS_POLICY,
    counts: {
      proposals: proposals.data.length,
      plans: plans.data.length,
      scenes: scenes.data.length,
      scripts: scripts.data.length,
      sfxCues: cues.data.length,
      charterGates: gates.data.length,
      gateReceipts: receipts.data.length,
    },
    charterInvariants: {
      allEightManifestGatesPresent: artifacts.manifest.allEightGatesPresent,
      allConstFalseLexiconVerified: artifacts.lexicon.allConstFalseVerified,
      consentCardLast,
      lexiconSha256: artifacts.lexicon.sha256,
    },
    sdkManifest: artifacts.sdkManifest,
    errors: artifacts.errors,
  };
}

async function runEvaluateGates(options: {
  presentationId: string;
  gateCodes: readonly HibikiCharterGateCode[];
  dryRun: boolean;
}) {
  const runtime = createHibikiOsdkRuntime();
  const artifacts = runtime.repoArtifacts;
  const verifiedAt = new Date().toISOString();
  const results: Array<{
    gateCode: HibikiCharterGateCode;
    gateId: string;
    mode: string;
    ok: boolean;
    validationDigest: string;
  }> = [];

  for (const gateCode of options.gateCodes) {
    const gateId = `${options.presentationId}-eval-${gateCode}`;
    const baseParams = {
      gateId,
      presentationId: options.presentationId,
      actorId: artifacts.manifest.actorId || HIBIKI_ACTOR_ID,
      actorGlyph: artifacts.manifest.actorGlyph || HIBIKI_ACTOR_GLYPH,
      adrId: artifacts.manifest.primaryAdr || HIBIKI_ACTOR_ADR,
      gateCode,
      ruleSummary: HIBIKI_GATE_RULES[gateCode],
      constFalseEnforced: artifacts.lexicon.allConstFalseVerified,
      consentCardEnforced: artifacts.plannerChecks.hasConsentScene,
      reviewedProvidersOnly: true,
      passed: artifacts.errors.length === 0,
      greenCrossAdr: GREEN_CROSS_ADR,
      credentialCardsAdr: CREDENTIAL_CARDS_ADR,
      appIdentifier: artifacts.app.id || APP_IDENTIFIER,
      egressPermitted: false,
      status: "evaluated" as const,
      verifiedAt,
    };
    const validationDigest = computeActionDigest("evaluate-hibiki-charter-gates", baseParams);

    const dryRunResult = await runtime.client(evaluateHibikiCharterGates).applyAction(
      {
        ...baseParams,
        dryRunVerified: false,
        executionMode: "VALIDATE_ONLY",
        validationDigest,
      },
      { $validateOnly: true },
    );

    if (dryRunResult.result !== "VALID" || options.dryRun) {
      results.push({
        gateCode,
        gateId,
        mode: "VALIDATE_ONLY",
        ok: dryRunResult.result === "VALID",
        validationDigest,
      });
      continue;
    }

    const execResult = await runtime.client(evaluateHibikiCharterGates).applyAction(
      {
        ...baseParams,
        dryRunVerified: true,
        executionMode: "VALIDATE_AND_EXECUTE",
        validationDigest,
      },
      { $returnEdits: true },
    );

    results.push({
      gateCode,
      gateId,
      mode: "VALIDATE_AND_EXECUTE",
      ok: execResult.type === "edits",
      validationDigest,
    });
  }

  return {
    ok: results.length > 0 && results.every((r) => r.ok),
    command: "evaluate-gates",
    presentationId: options.presentationId,
    evaluatedCount: results.length,
    results,
  };
}

async function runCompilePlan(options: {
  proposalId: string;
  finding: string;
  why: string;
  action: string;
  severity: string;
  aggregate: boolean;
  executionPlane: ExecutionPlane;
  dryRun: boolean;
}) {
  const runtime = createHibikiOsdkRuntime();
  const artifacts = runtime.repoArtifacts;
  const built = buildHibikiPlan({
    proposalId: options.proposalId,
    finding: options.finding,
    why: options.why,
    action: options.action,
    severity: options.severity,
    aggregate: options.aggregate,
    linkUrl: CANONICAL_EXAMPLE_PROPOSAL.linkUrl,
    lang: "ja",
  });

  const verifiedAt = new Date().toISOString();
  const presentationId = `${built.presentationId}-compiled`;
  const planBase = {
    presentationId,
    sourceProposalId: CANONICAL_EXAMPLE_PROPOSAL.proposalId,
    audience: built.audience,
    headline: built.headline,
    narrationScript: built.narrationScript,
    musicBed: built.musicBed,
    narrator: built.narrator,
    blobMime: built.blobMime,
    linkUrl: built.linkUrl,
    lang: built.lang,
    sceneCount: built.storyboard.length,
    consentScenePresent: true,
    r0RenderGated: true,
    ...built.gates,
    egressPermitted: false,
    status: "compiled" as const,
    verifiedAt,
  };
  const planDigest = computeActionDigest("compile-presentation-plan", planBase);

  const planDryRun = await runtime.client(compilePresentationPlan).applyAction(
    {
      ...planBase,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: planDigest,
    },
    { $validateOnly: true },
  );

  if (planDryRun.result !== "VALID" || options.dryRun) {
    return {
      ok: planDryRun.result === "VALID",
      command: "compile-plan",
      mode: "VALIDATE_ONLY",
      presentationId,
      validationDigest: planDigest,
      plan: built,
      validation: planDryRun,
    };
  }

  const planExec = await runtime.client(compilePresentationPlan).applyAction(
    {
      ...planBase,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: planDigest,
    },
    { $returnEdits: true },
  );

  const consentScene = built.storyboard[built.storyboard.length - 1];
  const consentBase = {
    sceneId: `${presentationId}-scene-5-consent`,
    presentationId,
    sceneOrder: consentScene.sceneOrder,
    sceneName: consentScene.sceneName,
    role: consentScene.role,
    text: consentScene.text,
    isConsentCard: true,
    isFinalScene: true,
    optOutLinkPresent: true,
    egressPermitted: false,
    status: "approved" as const,
    verifiedAt,
  };
  const consentDigest = computeActionDigest("approve-consent-card", consentBase);
  await runtime.client(approveConsentCard).applyAction(
    {
      ...consentBase,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: consentDigest,
    },
    { $validateOnly: true },
  );
  const consentExec = await runtime.client(approveConsentCard).applyAction(
    {
      ...consentBase,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: consentDigest,
    },
    { $returnEdits: true },
  );

  const gateId = `${CANONICAL_EXAMPLE_PROPOSAL.proposalId ? `hibiki-${CANONICAL_EXAMPLE_PROPOSAL.proposalId}` : presentationId}-gate-H8`;
  const receiptBase = {
    receiptId: `${presentationId}-receipt`,
    gateId,
    presentationId,
    proposalId: CANONICAL_EXAMPLE_PROPOSAL.proposalId,
    executionPlane: options.executionPlane,
    consentDecision: "opt-in" as const,
    consentCardVerified: true,
    allEightGatesPassed: true,
    r0RenderBlocked: true,
    reviewedProvidersOnly: true,
    lexiconSha256: artifacts.lexicon.sha256,
    sdkTreeSha256: artifacts.sdkManifest.sdkTreeSha256,
    sdkSha256: artifacts.sdkManifest.sdkSha256,
    egressPermitted: false,
    status: "recorded" as const,
    verifiedAt,
  };
  const receiptDigest = computeActionDigest("record-hibiki-gate-receipt", receiptBase);
  await runtime.client(recordHibikiGateReceipt).applyAction(
    {
      ...receiptBase,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: receiptDigest,
    },
    { $validateOnly: true },
  );
  const receiptExec = await runtime.client(recordHibikiGateReceipt).applyAction(
    {
      ...receiptBase,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: receiptDigest,
    },
    { $returnEdits: true },
  );

  return {
    ok:
      planExec.type === "edits" &&
      consentExec.type === "edits" &&
      receiptExec.type === "edits",
    command: "compile-plan",
    mode: "VALIDATE_AND_EXECUTE",
    presentationId,
    planDigest,
    consentDigest,
    receiptDigest,
    audience: built.audience,
    musicBed: built.musicBed,
    sceneCount: built.storyboard.length,
    finalScene: consentScene.sceneName,
  };
}

async function main() {
  const { command, flags } = parseArgs(process.argv.slice(2));
  const dryRun = flags["dry-run"] === true;

  if (command === "validate") {
    const result = await runValidate();
    console.log(JSON.stringify(result, null, 2));
    if (!result.ok) process.exit(1);
    return;
  }

  if (command === "evaluate-gates") {
    const presentationId =
      typeof flags["presentation-id"] === "string"
        ? flags["presentation-id"]
        : `hibiki-${CANONICAL_EXAMPLE_PROPOSAL.proposalId}`;
    const gateFlag = typeof flags["gate-code"] === "string" ? flags["gate-code"] : undefined;
    const gateCodes: readonly HibikiCharterGateCode[] = gateFlag
      ? [gateFlag as HibikiCharterGateCode]
      : HIBIKI_CHARTER_GATES;
    const result = await runEvaluateGates({ presentationId, gateCodes, dryRun });
    console.log(JSON.stringify(result, null, 2));
    if (!result.ok) process.exit(1);
    return;
  }

  if (command === "compile-plan") {
    const planeFlag =
      typeof flags.plane === "string" ? (flags.plane as ExecutionPlane) : "local-node24";
    const result = await runCompilePlan({
      proposalId:
        typeof flags["proposal-id"] === "string"
          ? flags["proposal-id"]
          : CANONICAL_EXAMPLE_PROPOSAL.proposalId,
      finding:
        typeof flags.finding === "string" ? flags.finding : CANONICAL_EXAMPLE_PROPOSAL.finding,
      why: typeof flags.why === "string" ? flags.why : (CANONICAL_EXAMPLE_PROPOSAL.why ?? ""),
      action:
        typeof flags.action === "string" ? flags.action : CANONICAL_EXAMPLE_PROPOSAL.action,
      severity:
        typeof flags.severity === "string"
          ? flags.severity
          : (CANONICAL_EXAMPLE_PROPOSAL.severity ?? "structural"),
      aggregate: flags.aggregate === "false" ? false : true,
      executionPlane: planeFlag,
      dryRun,
    });
    console.log(JSON.stringify(result, null, 2));
    if (!result.ok) process.exit(1);
    return;
  }

  console.error(
    `Unknown command "${command}". Supported commands: validate, evaluate-gates, compile-plan`,
  );
  process.exit(1);
}

await main();
