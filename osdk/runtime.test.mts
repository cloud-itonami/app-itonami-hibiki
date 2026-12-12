import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { join, resolve } from "node:path";
import test from "node:test";
import {
  APP_IDENTIFIER,
  CREDENTIAL_CARDS_ADR,
  EXCERPT_MAX,
  GREEN_CROSS_ADR,
  HIBIKI_ACTOR_ADR,
  HIBIKI_ACTOR_GLYPH,
  HIBIKI_ACTOR_ID,
  HIBIKI_CHARTER_GATES,
  HIBIKI_GATE_RULES,
  NARRATOR_CONSTANT,
} from "./constants.mts";
import {
  $Objects,
  CANONICAL_EXAMPLE_PROPOSAL,
  HibikiCharterRefusalError,
  approveConsentCard,
  assertSafeEndpoint,
  buildHibikiPlan,
  compilePresentationPlan,
  computeActionDigest,
  createHibikiOsdkRuntime,
  evaluateHibikiCharterGates,
  recordHibikiGateReceipt,
  scanForCredentialLeaks,
} from "./runtime.mts";

const osdkDir = import.meta.dirname;
const repoRoot = resolve(osdkDir, "..");

test("loads real Hibiki repo artifacts and seeds all 7 ObjectTypes and 6 LinkTypes", async () => {
  const runtime = createHibikiOsdkRuntime();
  assert.deepEqual(runtime.repoArtifacts.errors, []);
  assert.equal(runtime.repoArtifacts.manifest.actorId, HIBIKI_ACTOR_ID);
  assert.equal(runtime.repoArtifacts.manifest.allEightGatesPresent, true);
  assert.equal(runtime.repoArtifacts.lexicon.allConstFalseVerified, true);
  assert.equal(runtime.repoArtifacts.lexicon.narrationMaxLength, EXCERPT_MAX);
  assert.equal(runtime.repoArtifacts.lexicon.narratorConst, NARRATOR_CONSTANT);

  const proposals = await runtime.client($Objects.OssekaiProposal).fetchPage({ $pageSize: 20 });
  const plans = await runtime.client($Objects.PresentationPlan).fetchPage({ $pageSize: 20 });
  const scenes = await runtime.client($Objects.StoryboardScene).fetchPage({ $pageSize: 20 });
  const scripts = await runtime.client($Objects.NarrationScript).fetchPage({ $pageSize: 20 });
  const cues = await runtime.client($Objects.SfxCue).fetchPage({ $pageSize: 20 });
  const gates = await runtime.client($Objects.HibikiCharterGate).fetchPage({ $pageSize: 20 });
  const receipts = await runtime.client($Objects.HibikiGateReceipt).fetchPage({ $pageSize: 20 });

  assert.equal(proposals.data.length, 1);
  assert.equal(plans.data.length, 1);
  assert.equal(scenes.data.length, 5);
  assert.equal(scripts.data.length, 1);
  assert.equal(cues.data.length, 3);
  assert.equal(gates.data.length, 8);
  assert.equal(receipts.data.length, 1);

  const proposalId = CANONICAL_EXAMPLE_PROPOSAL.proposalId;
  const presentationId = `hibiki-${proposalId}`;

  // Traverse all 6 links: proposal -> plan -> scenes / narration / sfx / charter-gates -> receipts
  const linkedPlans = await runtime
    .client($Objects.OssekaiProposal)
    .where({ proposalId: { $eq: proposalId } })
    .pivotTo("presentationPlans")
    .fetchPage({ $pageSize: 20 });
  assert.equal(linkedPlans.data.length, 1);
  assert.equal(linkedPlans.data[0].presentationId, presentationId);

  const linkedScenes = await runtime
    .client($Objects.PresentationPlan)
    .where({ presentationId: { $eq: presentationId } })
    .pivotTo("storyboardScenes")
    .fetchPage({ $pageSize: 20 });
  assert.equal(linkedScenes.data.length, 5);
  const finalScene = [...linkedScenes.data]
    .sort((a, b) => (a.sceneOrder ?? 0) - (b.sceneOrder ?? 0))
    .at(-1);
  assert.equal(finalScene?.sceneName, "consent");
  assert.equal(finalScene?.isConsentCard, true);
  assert.equal(finalScene?.isFinalScene, true);

  const linkedScripts = await runtime
    .client($Objects.PresentationPlan)
    .where({ presentationId: { $eq: presentationId } })
    .pivotTo("narrationScripts")
    .fetchPage({ $pageSize: 20 });
  assert.equal(linkedScripts.data.length, 1);

  const linkedCues = await runtime
    .client($Objects.PresentationPlan)
    .where({ presentationId: { $eq: presentationId } })
    .pivotTo("sfxCues")
    .fetchPage({ $pageSize: 20 });
  assert.equal(linkedCues.data.length, 3);

  const linkedGates = await runtime
    .client($Objects.PresentationPlan)
    .where({ presentationId: { $eq: presentationId } })
    .pivotTo("charterGates")
    .fetchPage({ $pageSize: 20 });
  assert.equal(linkedGates.data.length, 8);

  const linkedReceipts = await runtime
    .client($Objects.HibikiCharterGate)
    .where({ gateId: { $eq: `${presentationId}-gate-H8` } })
    .pivotTo("gateReceipts")
    .fetchPage({ $pageSize: 20 });
  assert.equal(linkedReceipts.data.length, 1);
});

test("enforces VALIDATE_ONLY non-mutating dry-run before VALIDATE_AND_EXECUTE across all 4 ActionTypes", async () => {
  const runtime = createHibikiOsdkRuntime();
  const artifacts = runtime.repoArtifacts;
  const verifiedAt = "2026-12-12T01:00:00.000Z";
  const seedProposalId = CANONICAL_EXAMPLE_PROPOSAL.proposalId;
  const newPresentationId = "hibiki-ossekai-R14-2606-plan-v2";
  const built = buildHibikiPlan(CANONICAL_EXAMPLE_PROPOSAL);

  // 1. CompilePresentationPlan: VALIDATE_AND_EXECUTE without prior VALIDATE_ONLY must fail closed
  const planBase = {
    presentationId: newPresentationId,
    sourceProposalId: seedProposalId,
    audience: built.audience,
    headline: built.headline,
    narrationScript: built.narrationScript,
    musicBed: built.musicBed,
    narrator: built.narrator,
    blobMime: built.blobMime,
    linkUrl: built.linkUrl,
    lang: built.lang,
    sceneCount: 5,
    consentScenePresent: true,
    r0RenderGated: true,
    ...built.gates,
    egressPermitted: false,
    status: "compiled" as const,
    verifiedAt,
  };
  const planDigest = computeActionDigest("compile-presentation-plan", planBase);

  await assert.rejects(
    async () =>
      runtime.client(compilePresentationPlan).applyAction(
        {
          ...planBase,
          dryRunVerified: true,
          executionMode: "VALIDATE_AND_EXECUTE",
          validationDigest: planDigest,
        },
        { $returnEdits: true },
      ),
    /ActionValidationError|INVALID|MISSING_VALIDATE_ONLY_TICKET/i,
  );
  assert.equal(runtime.getSnapshot().objects.PresentationPlan[newPresentationId], undefined);

  // VALIDATE_ONLY succeeds and does NOT mutate state
  const planDryRun = await runtime.client(compilePresentationPlan).applyAction(
    {
      ...planBase,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: planDigest,
    },
    { $validateOnly: true },
  );
  assert.equal(planDryRun.result, "VALID");
  assert.equal(runtime.hasValidationTicket(planDigest), true);
  assert.equal(runtime.getSnapshot().objects.PresentationPlan[newPresentationId], undefined);

  // VALIDATE_AND_EXECUTE succeeds and mutates state
  const planExec = await runtime.client(compilePresentationPlan).applyAction(
    {
      ...planBase,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: planDigest,
    },
    { $returnEdits: true },
  );
  assert.equal(planExec.type, "edits");
  assert.ok(runtime.getSnapshot().objects.PresentationPlan[newPresentationId]);

  // 2. ApproveConsentCard
  const consentBase = {
    sceneId: `${newPresentationId}-scene-5-consent`,
    presentationId: newPresentationId,
    sceneOrder: 5,
    sceneName: "consent" as const,
    role: "opt-out-and-source",
    text: "あなたの選択です — 詳細・停止はこちら / This is your choice — details & opt-out",
    isConsentCard: true,
    isFinalScene: true,
    optOutLinkPresent: true,
    egressPermitted: false,
    status: "approved" as const,
    verifiedAt,
  };
  const consentDigest = computeActionDigest("approve-consent-card", consentBase);
  const consentDry = await runtime.client(approveConsentCard).applyAction(
    {
      ...consentBase,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: consentDigest,
    },
    { $validateOnly: true },
  );
  assert.equal(consentDry.result, "VALID");
  assert.equal(runtime.getSnapshot().objects.StoryboardScene[consentBase.sceneId], undefined);
  const consentExec = await runtime.client(approveConsentCard).applyAction(
    {
      ...consentBase,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: consentDigest,
    },
    { $returnEdits: true },
  );
  assert.equal(consentExec.type, "edits");
  assert.ok(runtime.getSnapshot().objects.StoryboardScene[consentBase.sceneId]);

  // 3. EvaluateHibikiCharterGates
  const gateId = `${newPresentationId}-gate-H4`;
  const gateBase = {
    gateId,
    presentationId: newPresentationId,
    actorId: HIBIKI_ACTOR_ID,
    actorGlyph: HIBIKI_ACTOR_GLYPH,
    adrId: HIBIKI_ACTOR_ADR,
    gateCode: "H4" as const,
    ruleSummary: HIBIKI_GATE_RULES.H4,
    constFalseEnforced: true,
    consentCardEnforced: true,
    reviewedProvidersOnly: true,
    passed: true,
    greenCrossAdr: GREEN_CROSS_ADR,
    credentialCardsAdr: CREDENTIAL_CARDS_ADR,
    appIdentifier: APP_IDENTIFIER,
    egressPermitted: false,
    status: "evaluated" as const,
    verifiedAt,
  };
  const gateDigest = computeActionDigest("evaluate-hibiki-charter-gates", gateBase);
  const gateDry = await runtime.client(evaluateHibikiCharterGates).applyAction(
    {
      ...gateBase,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: gateDigest,
    },
    { $validateOnly: true },
  );
  assert.equal(gateDry.result, "VALID");
  const gateExec = await runtime.client(evaluateHibikiCharterGates).applyAction(
    {
      ...gateBase,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: gateDigest,
    },
    { $returnEdits: true },
  );
  assert.equal(gateExec.type, "edits");

  // 4. RecordHibikiGateReceipt
  const receiptId = `${newPresentationId}-receipt-1`;
  const receiptBase = {
    receiptId,
    gateId,
    presentationId: newPresentationId,
    proposalId: seedProposalId,
    executionPlane: "awai-vm-linux" as const,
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
  const receiptDry = await runtime.client(recordHibikiGateReceipt).applyAction(
    {
      ...receiptBase,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: receiptDigest,
    },
    { $validateOnly: true },
  );
  assert.equal(receiptDry.result, "VALID");
  const receiptExec = await runtime.client(recordHibikiGateReceipt).applyAction(
    {
      ...receiptBase,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: receiptDigest,
    },
    { $returnEdits: true },
  );
  assert.equal(receiptExec.type, "edits");
  assert.ok(runtime.getSnapshot().objects.HibikiGateReceipt[receiptId]);
});

test("charter gates H1-H8 fail closed on manipulation, deepfakes, missing consent card, and external render", async () => {
  // Pure plan builder charter refusals
  assert.throws(
    () => buildHibikiPlan({ ...CANONICAL_EXAMPLE_PROPOSAL, fakeUrgency: true }),
    HibikiCharterRefusalError,
  );
  assert.throws(
    () => buildHibikiPlan({ ...CANONICAL_EXAMPLE_PROPOSAL, engagementOptimized: true }),
    HibikiCharterRefusalError,
  );
  assert.throws(
    () => buildHibikiPlan({ ...CANONICAL_EXAMPLE_PROPOSAL, manipulativeAudio: true }),
    HibikiCharterRefusalError,
  );
  assert.throws(
    () => buildHibikiPlan({ ...CANONICAL_EXAMPLE_PROPOSAL, sfxPurposes: ["startle"] }),
    HibikiCharterRefusalError,
  );
  assert.throws(
    () => buildHibikiPlan({ ...CANONICAL_EXAMPLE_PROPOSAL, depictsPerson: true }),
    HibikiCharterRefusalError,
  );
  assert.throws(
    () => buildHibikiPlan({ ...CANONICAL_EXAMPLE_PROPOSAL, voiceClone: true }),
    HibikiCharterRefusalError,
  );
  assert.throws(
    () => buildHibikiPlan({ ...CANONICAL_EXAMPLE_PROPOSAL, includeConsentCard: false }),
    HibikiCharterRefusalError,
  );
  assert.throws(
    () => buildHibikiPlan({ ...CANONICAL_EXAMPLE_PROPOSAL, externalGpuRender: true }),
    HibikiCharterRefusalError,
  );
  assert.throws(
    () => buildHibikiPlan({ ...CANONICAL_EXAMPLE_PROPOSAL, verdict: true }),
    HibikiCharterRefusalError,
  );
  assert.throws(
    () => buildHibikiPlan({ ...CANONICAL_EXAMPLE_PROPOSAL, serverHeldKey: true }),
    HibikiCharterRefusalError,
  );
  assert.throws(
    () => buildHibikiPlan({ ...CANONICAL_EXAMPLE_PROPOSAL, musicBed: "ominous" }),
    HibikiCharterRefusalError,
  );

  // Action-level fail-closed validation on CompilePresentationPlan & ApproveConsentCard
  const runtime = createHibikiOsdkRuntime();
  const verifiedAt = "2026-12-12T01:05:00.000Z";
  const validPlanBase = {
    presentationId: "hibiki-bad-plan",
    sourceProposalId: CANONICAL_EXAMPLE_PROPOSAL.proposalId,
    audience: "aggregate" as const,
    headline: "clear finding",
    narrationScript: "clear finding. clear action.",
    musicBed: "calm" as const,
    narrator: NARRATOR_CONSTANT,
    blobMime: "video/mp4",
    linkUrl: CANONICAL_EXAMPLE_PROPOSAL.linkUrl ?? "",
    lang: "ja",
    sceneCount: 5,
    consentScenePresent: true,
    r0RenderGated: true,
    verdict: false,
    fullProposalNarration: false,
    depictsPerson: false,
    voiceClone: false,
    engagementOptimized: false,
    fakeUrgency: false,
    manipulativeAudio: false,
    externalGpuRender: false,
    serverHeldKey: false,
    egressPermitted: false,
    status: "compiled" as const,
    verifiedAt,
  };

  const violations: Array<Partial<typeof validPlanBase>> = [
    { fakeUrgency: true },
    { engagementOptimized: true },
    { manipulativeAudio: true },
    { depictsPerson: true },
    { voiceClone: true },
    { narrator: "celebrity-clone" },
    { consentScenePresent: false },
    { externalGpuRender: true },
    { r0RenderGated: false },
    { egressPermitted: true },
    { narrationScript: "a".repeat(EXCERPT_MAX + 1) },
  ];

  for (const override of violations) {
    const candidate = { ...validPlanBase, ...override };
    const digest = computeActionDigest("compile-presentation-plan", candidate);
    const res = await runtime.client(compilePresentationPlan).applyAction(
      {
        ...candidate,
        dryRunVerified: false,
        executionMode: "VALIDATE_ONLY",
        validationDigest: digest,
      },
      { $validateOnly: true },
    );
    assert.equal(res.result, "INVALID", `Expected INVALID for ${JSON.stringify(override)}`);
  }

  // ApproveConsentCard must reject non-final or non-consent scenes
  const badConsent = {
    sceneId: "hibiki-bad-consent",
    presentationId: `hibiki-${CANONICAL_EXAMPLE_PROPOSAL.proposalId}`,
    sceneOrder: 3,
    sceneName: "stakes" as const,
    role: "why-it-matters",
    text: "missing exit",
    isConsentCard: false,
    isFinalScene: false,
    optOutLinkPresent: false,
    egressPermitted: false,
    status: "approved" as const,
    verifiedAt,
  };
  const badConsentDigest = computeActionDigest("approve-consent-card", badConsent);
  const badConsentRes = await runtime.client(approveConsentCard).applyAction(
    {
      ...badConsent,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: badConsentDigest,
    },
    { $validateOnly: true },
  );
  assert.equal(badConsentRes.result, "INVALID");
});

test("enforces Green-Cross Security (ADR-2608130100), Credential Cards (ADR-0093), and port 8788 isolation", async () => {
  // Port 8788 isolation
  assert.throws(() => assertSafeEndpoint("http://127.0.0.1:8788"), /RESERVED_PORT_8788_VIOLATION/);
  assert.throws(() => assertSafeEndpoint("http://localhost:8788/api"), /RESERVED_PORT_8788_VIOLATION/);
  assert.throws(
    () => createHibikiOsdkRuntime({ endpointUrl: "http://127.0.0.1:8788" }),
    /RESERVED_PORT_8788_VIOLATION/,
  );

  // External egress & forbidden host rejection
  assert.throws(
    () => assertSafeEndpoint("https://api.example.com/v2"),
    /GREEN_CROSS_EGRESS_DENIED/,
  );
  assert.throws(
    () => assertSafeEndpoint("https://app.gftd.example/v2"),
    /GREEN_CROSS_FORBIDDEN_HOST/,
  );

  // Credential Card leak detection
  const leaks = scanForCredentialLeaks({
    apiKey: "should-not-exist",
    note: `leaked ${"ghp_"}${"A".repeat(24)} and http://127.0.0.1:8788`,
  });
  assert.ok(leaks.some((msg) => msg.includes("CREDENTIAL_CARD_VIOLATION")));
  assert.ok(leaks.some((msg) => msg.includes("RESERVED_PORT_8788_VIOLATION")));

  // Action payload with embedded token or unreviewed provider fails closed
  const runtime = createHibikiOsdkRuntime();
  const artifacts = runtime.repoArtifacts;
  const verifiedAt = "2026-12-12T01:10:00.000Z";
  const leakyGate = {
    gateId: "hibiki-leaky-gate",
    presentationId: `hibiki-${CANONICAL_EXAMPLE_PROPOSAL.proposalId}`,
    actorId: HIBIKI_ACTOR_ID,
    actorGlyph: HIBIKI_ACTOR_GLYPH,
    adrId: HIBIKI_ACTOR_ADR,
    gateCode: "H6" as const,
    ruleSummary: `token=${"sk-"}${"X".repeat(24)}`,
    constFalseEnforced: true,
    consentCardEnforced: true,
    reviewedProvidersOnly: false,
    passed: true,
    greenCrossAdr: GREEN_CROSS_ADR,
    credentialCardsAdr: CREDENTIAL_CARDS_ADR,
    appIdentifier: APP_IDENTIFIER,
    egressPermitted: false,
    status: "evaluated" as const,
    verifiedAt,
  };
  const digest = computeActionDigest("evaluate-hibiki-charter-gates", leakyGate);
  const res = await runtime.client(evaluateHibikiCharterGates).applyAction(
    {
      ...leakyGate,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: digest,
    },
    { $validateOnly: true },
  );
  assert.equal(res.result, "INVALID");
  const messages = res.submissionCriteria.map((c) => c.configuredFailureMessage ?? "").join(" | ");
  assert.match(messages, /CREDENTIAL_CARD_VIOLATION/);
  assert.match(messages, /GREEN_CROSS_UNREVIEWED_PROVIDER/);

  // Receipt with unreviewed provider or secret fails closed
  const badReceipt = {
    receiptId: `receipt-${"lin_api_"}${"Y".repeat(20)}`,
    gateId: `hibiki-${CANONICAL_EXAMPLE_PROPOSAL.proposalId}-gate-H8`,
    presentationId: `hibiki-${CANONICAL_EXAMPLE_PROPOSAL.proposalId}`,
    proposalId: CANONICAL_EXAMPLE_PROPOSAL.proposalId,
    executionPlane: "local-node24" as const,
    consentDecision: "opt-in" as const,
    consentCardVerified: true,
    allEightGatesPassed: true,
    r0RenderBlocked: true,
    reviewedProvidersOnly: false,
    lexiconSha256: artifacts.lexicon.sha256,
    sdkTreeSha256: artifacts.sdkManifest.sdkTreeSha256,
    sdkSha256: artifacts.sdkManifest.sdkSha256,
    egressPermitted: false,
    status: "recorded" as const,
    verifiedAt,
  };
  const badReceiptDigest = computeActionDigest("record-hibiki-gate-receipt", badReceipt);
  const receiptRes = await runtime.client(recordHibikiGateReceipt).applyAction(
    {
      ...badReceipt,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: badReceiptDigest,
    },
    { $validateOnly: true },
  );
  assert.equal(receiptRes.result, "INVALID");
});

test("CLI supports validate, evaluate-gates, and compile-plan end-to-end", () => {
  const cliPath = join(osdkDir, "cli.mts");

  const validateOut = JSON.parse(
    execFileSync(process.execPath, [cliPath, "validate"], { cwd: repoRoot, encoding: "utf8" }),
  ) as { ok: boolean; counts: { charterGates: number } };
  assert.equal(validateOut.ok, true);
  assert.equal(validateOut.counts.charterGates, HIBIKI_CHARTER_GATES.length);

  const evalOut = JSON.parse(
    execFileSync(process.execPath, [cliPath, "evaluate-gates"], {
      cwd: repoRoot,
      encoding: "utf8",
    }),
  ) as { ok: boolean; evaluatedCount: number };
  assert.equal(evalOut.ok, true);
  assert.equal(evalOut.evaluatedCount, 8);

  const compileOut = JSON.parse(
    execFileSync(process.execPath, [cliPath, "compile-plan"], { cwd: repoRoot, encoding: "utf8" }),
  ) as { ok: boolean; mode: string; finalScene: string };
  assert.equal(compileOut.ok, true);
  assert.equal(compileOut.mode, "VALIDATE_AND_EXECUTE");
  assert.equal(compileOut.finalScene, "consent");
});
