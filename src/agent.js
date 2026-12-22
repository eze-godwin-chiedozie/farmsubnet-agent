// FarmSubnet Agent core. Poultry, fishing and crop — equally.
// DEMO data is deterministic sample data, never a live subnet call.
export const ARMS = ['poultry', 'fishing', 'crop'];
export const DEMO_SCENARIOS = {
  poultry: { unit: 'crate of eggs', priceNow: 5200, priceForecast: 5600, cost: 4300, stock: 40,
    weather: 'Heat risk moderate; keep water full and shade on.',
    signals: 'Feed prices rising in sample market signals; egg demand steady.',
    question: 'Feed price don rise, sell eggs now or wait?' },
  fishing: { unit: 'kg of catfish', priceNow: 3800, priceForecast: 3500, cost: 2900, stock: 120,
    weather: 'Rain expected in sample forecast; watch pond overflow and oxygen.',
    signals: 'Sample signals show more fish reaching market this week.',
    question: 'Rain dey come, sell pond fish now or wait?' },
  crop: { unit: 'bag of maize', priceNow: 68000, priceForecast: 69000, cost: 54000, stock: 25,
    weather: 'Dry spell in sample forecast; stored grain stays safe if kept dry.',
    signals: 'Sample signals are mixed; transport cost is the swing factor.',
    question: 'Sell maize now or keep am small?' },
};
export function routeQuestion(q = '') {
  q = String(q).toLowerCase();
  const arm = ARMS.find(a => q.includes(a))
    || (q.includes('egg') || q.includes('feed') || q.includes('chicken') ? 'poultry'
      : q.includes('fish') || q.includes('pond') ? 'fishing' : 'crop');
  return { arm, steps: [
    { subnet: 'Zeus SN18', job: 'weather risk' },
    { subnet: 'Desearch SN22 + Data Universe SN13', job: 'market signals' },
    { subnet: 'Cascade SN91', job: 'price direction' },
    { subnet: 'Chutes SN64', job: 'plain-language decision' },
  ] };
}
export function decide({ priceNow, priceForecast, cost, stock }) {
  for (const [k, v] of Object.entries({ priceNow, priceForecast, cost, stock })) {
    if (!Number.isFinite(v) || v < 0) throw new Error(`Invalid ${k}: enter a number 0 or above.`);
  }
  const changePct = priceNow ? ((priceForecast - priceNow) / priceNow) * 100 : 0;
  const action = priceForecast > priceNow * 1.05 ? 'HOLD a short time, sell in parts'
    : priceForecast < priceNow * 0.95 ? 'SELL now before price falls'
    : 'SELL part now, keep part';
  const sellNowShare = action.startsWith('HOLD') ? 0.25 : action.startsWith('SELL now') ? 1 : 0.5;
  const sellNowQty = Math.round(stock * sellNowShare);
  return { action, changePct: +changePct.toFixed(1),
    expectedMarginPerUnit: +(priceForecast - cost).toFixed(2),
    marginNowPerUnit: +(priceNow - cost).toFixed(2),
    stockValueNow: +(priceNow * stock).toFixed(2),
    sellNowQty, keepQty: stock - sellNowQty,
    note: 'Forecast, not a promise. Check local market before selling.' };
}
export function runAgent(question = '', overrides = {}) {
  const { arm, steps } = routeQuestion(question);
  const s = { ...DEMO_SCENARIOS[arm], ...overrides };
  const decision = decide(s);
  const receipts = steps.map(step => ({ ...step, mode: 'DEMO',
    label: 'Sample data — not a live subnet call',
    output: step.subnet.startsWith('Zeus') ? s.weather
      : step.subnet.startsWith('Desearch') ? s.signals
      : step.subnet.startsWith('Cascade') ? `Sample direction ${decision.changePct}% (${s.priceNow} to ${s.priceForecast} per ${s.unit})`
      : `${decision.action}. Sell ${decision.sellNowQty}, keep ${decision.keepQty} (${s.unit}).` }));
  return { arm, unit: s.unit, inputs: s, decision, receipts };
}
// Paste-ready checkpoint text generated from a real run — DEMO label travels with it.
export function checkpointSummary(question = '', overrides = {}) {
  const r = runAgent(question, overrides);
  const lines = [
    'FarmSubnet Agent — Track 3 (Build with Bittensor Subnets) working prototype.',
    'Solo builder Eze Godwin Chiedozie, Nigeria. Poultry, fishing and crop — equally.',
    `Example (${r.arm}): ${question || r.inputs.question}`,
    `Decision: ${r.decision.action}. Sell now ${r.decision.sellNowQty}, keep ${r.decision.keepQty} (${r.unit}).`,
    'Subnet receipts: ' + r.receipts.map(x => `${x.subnet} (${x.job}, ${x.mode})`).join('; ') + '.',
    'DEMO mode: deterministic sample data, labelled on every receipt — no live subnet call claimed.',
    'Live seams ready for operator keys; repo ships no keys and spends nothing.',
    'Tests: node tests/run.mjs. Next: public GitHub + demo link, demo video, pitch polish.',
  ];
  return lines.join('\n');
}
