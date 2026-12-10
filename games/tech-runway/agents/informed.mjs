// Informed CEO baseline policy for Runway 2026 v2 (handles morale, AI slop, grants, and runway).
export function act({ observation: o, legal }) {
  const has = (id) => legal.some((a) => a.id === id);
  const incoming = o.arNext + o.arDelayed + o.qrr * 0.82 + (o.grantLeft === 1 ? o.grantAmount : 0);

  if (o.stage === 'ops') {
    const projectedAfterBurn = o.cash + incoming - o.burn - o.debt * 0.05;

    // K1: Protect runway first if cash after quarter burn would fall low.
    if (projectedAfterBurn < 0.70 || (o.cash < o.burn * 0.95 && projectedAfterBurn < 1.10)) {
      if (has('take-project')) return 'take-project';
      if (has('hold-ops')) return 'hold-ops';
    }

    // Prevent burnout resignation when morale drops critically
    if (o.morale < 30 && has('hold-ops') && projectedAfterBurn >= 1.2) {
      return 'hold-ops';
    }

    // K3: Apply for non-dilutive gov grant when liquid, compliant, and >= 2 quarters left.
    if (has('apply-grant') && projectedAfterBurn >= 1.15 && o.cash >= o.burn * 1.25 && o.reputation >= 50 && o.techDebt < 58 && o.quarter <= 18) {
      if (o.quarter <= 5 || o.quarter >= 14 || o.cash < o.burn * 2.4) {
        return 'apply-grant';
      }
    }

    // K5: Reach AI readiness >= 50 before 2024 disruption (Q9+)
    if (has('adopt-ai') && projectedAfterBurn >= 1.10 && o.quarter >= 5 && o.aiReadiness < 55) {
      return 'adopt-ai';
    }

    // K2: Build own SaaS product toward targetProduct (finish v2 early if close).
    if (has('build-product') && projectedAfterBurn >= 0.80 && o.productLevel < Math.max(o.targetProduct, 2)) {
      return 'build-product';
    }

    // K5: Reach full targetAi before late game.
    if (has('adopt-ai') && projectedAfterBurn >= 0.95 && o.aiReadiness < o.targetAi) {
      return 'adopt-ai';
    }

    // K2: Push recurring revenue (QRR) above Default Alive target via SaaS sales.
    const qrrGoal = o.targetQrrRatio * o.burn * 1.12;
    if (has('focus-sales') && o.qrr < qrrGoal && projectedAfterBurn >= 0.75) {
      return 'focus-sales';
    }

    // Upgrade product further or invest more in AI if flush with cash.
    if (has('build-product') && o.productLevel < 3 && projectedAfterBurn >= 1.7) {
      return 'build-product';
    }
    if (has('adopt-ai') && o.aiReadiness < 80 && projectedAfterBurn >= 1.7) {
      return 'adopt-ai';
    }

    if (has('take-project')) return 'take-project';
    return legal[0].id;
  }

  // Stage 'mgmt': Capital structure, payroll burn, and AI Slop / tech debt cleanup
  const endCashEstimate = o.cash + incoming - o.burn - o.debt * 0.05;
  if (endCashEstimate < 0.70 && has('bridge-credit')) {
    return 'bridge-credit';
  }
  if (endCashEstimate < 1.0 && o.qrr < o.burn * 0.7 && has('trim-costs') && o.team > 4) {
    return 'trim-costs';
  }
  if (has('repay-debt') && o.debt > 0 && o.cash >= 1.6 && endCashEstimate >= 2.1) {
    return 'repay-debt';
  }
  // Clean AI slop & tech debt before hitting >= 55 (avoids ai-slop-bug & grant failure)
  if (has('repay-debt') && o.techDebt >= 40 && endCashEstimate >= 0.90 && (o.debt === 0 || o.cash < 1.6)) {
    return 'repay-debt';
  }
  // K4: Expand headcount only when AI-ready, Default Alive even after higher payroll, and strong cash
  if (has('hire-team') && o.team < 6 && o.aiReadiness >= 55 && o.qrr >= (o.burn + 0.64) * 0.95 && endCashEstimate >= 3.0 && o.quarter <= 14) {
    return 'hire-team';
  }
  return has('keep-steady') ? 'keep-steady' : legal[0].id;
}
