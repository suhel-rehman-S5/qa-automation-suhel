// Maps full display names (used in CI dropdown) to short client codes
const CLIENT_NAME_MAP = {
  'Torrid':         'trd',
  'Boden':          'bd',
  'Belk':           'belk',
  'Evereve':        'eve',
  'Express':        'exp',
  'Loft':           'loft',
  'Los':            'los',
  'Ann':            'ann',
  'Atfs':           'atfs',
  'Lilly Pulitzer': 'lp',
  'Tory Burch':     'tb',
  'AEO':            'aeo',
  'Aerie':          'aer',
};

// Maps short client code → tier → base URL
// Used by Before hook (local) and CI resolve step
const CLIENT_ENV_MAP = {
  trd:  { qa: 'https://qa.torrid.oci.s5stratos.com/',         stage: 'https://asst.upgrade.torrid.s5stratos.com/' },
  bd:   { qa: 'https://qa.boden.oci.s5stratos.com/',          stage: 'https://upgrade.boden.s5stratos.com/' },
  belk: { qa: 'https://qa.belk.oci.s5stratos.com/',           stage: 'https://belk.staging.s5stratos.com/' },
  eve:  { qa: 'https://qa.evereve.oci.s5stratos.com/',        stage: 'https://asst.upgrade.evereve.s5stratos.com/' },
  exp:  { qa: 'https://qa.express.oci.s5stratos.com/',        stage: 'https://upgrade.express.s5stratos.com/' },
  loft: { qa: 'https://qa.loft.oci.s5stratos.com/',           stage: 'https://asst.upgrade.loft.s5stratos.com/' },
  los:  { qa: 'https://qa.los.oci.s5stratos.com/',            stage: 'https://asst.upgrade.los.s5stratos.com/' },
  ann:  { qa: 'https://qa.ann.oci.s5stratos.com/',            stage: 'https://asst.upgrade.ann.s5stratos.com/' },
  atfs: { qa: 'https://qa.atfs.oci.s5stratos.com/',           stage: 'https://asst.upgrade.atfs.s5stratos.com/' },
  lp:   { qa: 'https://qa.lillypulitzer.oci.s5stratos.com/',  stage: 'https://upgrade.lillypulitzer.s5stratos.com/' },
  tb:   { qa: 'https://qa.toryburch.oci.s5stratos.com/',      stage: 'https://upgrade.tb.s5stratos.com/' },
  aeo:  { qa: 'https://qa.aeo.oci.s5stratos.com/',            stage: 'https://staging.aeo.s5stratos.com/' },
  aer:  { qa: 'https://qa.aer.oci.s5stratos.com/',            stage: 'https://staging.aer.s5stratos.com/' },
};

// Scenario tag (@{code}-qa / @{code}-stage) → base URL, consumed by Before hook
const scenarioEnvs = Object.fromEntries(
  Object.entries(CLIENT_ENV_MAP).flatMap(([code, tiers]) =>
    Object.entries(tiers).map(([tier, url]) => [`${code}-${tier}`, { baseUrl: url }])
  )
);

module.exports = { CLIENT_NAME_MAP, CLIENT_ENV_MAP, ...scenarioEnvs };
