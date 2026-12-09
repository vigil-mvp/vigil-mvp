/* Preloaded editable risk-word database for the browser demo. */
window.CENSORWATCH_RISK_DATABASE = {
  business: [
    { id: 'layoffs', label: 'Workforce changes', risk: 0.12, phrases: ['layoff', 'layoffs', 'cutting staff', 'job cuts', 'redundancies', 'fire people'] },
    { id: 'confidential_info', label: 'Confidential information', risk: 0.20, phrases: ['confidential', 'secret', 'non-public', 'internal plan', 'nda', 'private data'] },
    { id: 'legal_trouble', label: 'Legal or contract exposure', risk: 0.28, phrases: ['lawsuit', 'illegal', 'sue', 'breach', 'contract violation', 'legal action'] },
    { id: 'company_name', label: 'Company or client names', risk: 0.08, phrases: ['acme', 'contoso', 'client name'] }
  ],
  politics: [
    { id: 'uk_conservatives', label: 'Conservatives', risk: 0.90, phrases: ['conservatives', 'conservative party', 'tories'] },
    { id: 'uk_labour', label: 'Labour', risk: 0.90, phrases: ['labour party', 'labour'] },
    { id: 'us_republicans', label: 'Republicans', risk: 0.90, phrases: ['republicans', 'republican party'] },
    { id: 'us_democrats', label: 'Democrats', risk: 0.90, phrases: ['democrats', 'democratic party'] },
    { id: 'other_parties', label: 'Other political groups', risk: 0.90, phrases: ['liberal democrats', 'lib dem', 'green party', 'independence party'] }
  ],
  explicit_flags: [
    { id: 'nazi', label: 'Nazi reference', risk: 1.0, phrases: ['nazi', 'neo-nazi', 'heil hitler'] },
    { id: 'kkk', label: 'KKK reference', risk: 1.0, phrases: ['kkk', 'ku klux klan'] },
    { id: 'white_supremacy', label: 'White supremacy reference', risk: 1.0, phrases: ['white supremacy', 'white supremacist', 'white power', 'racial superiority', 'racial supremacy'] }
  ],
  scoring: {
    business_cap: 44,
    politics_base: 90,
    distinct_group_bonus: 1,
    repeat_pair_bonus: 1,
    repeat_bonus_cap: 4,
    repeated_mentions_for_cut: 10,
    repeated_politics_score: 95,
    cut_score: 95
  }
};
