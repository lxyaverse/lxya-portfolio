// DecisionGraph's conflict check, copied from src/decisions/store.js and detect.js.
// The five records are the ones in the repo's own demo guide.

export interface Decision {
  title: string;
  rule: string;
  keywords: string[];
  owner: string;
}

export const decisions: Decision[] = [
  {
    title: 'OAuth 2.0 Authentication Requirement',
    rule: 'All customer authentication must use OAuth 2.0.',
    keywords: ['oauth', 'authentication', 'login'],
    owner: 'Authentication Team',
  },
  {
    title: 'PostgreSQL Primary Database',
    rule: 'All new backend services must use PostgreSQL for relational and transactional data.',
    keywords: ['postgresql', 'mongodb', 'database', 'datastore'],
    owner: 'Data Platform Team',
  },
  {
    title: 'Structured JSON Logging Standard',
    rule: 'All production application services must output logs in structured JSON format.',
    keywords: ['logging', 'logstash', 'format', 'structured'],
    owner: 'Observability Team',
  },
  {
    title: 'Secrets Management in Vault',
    rule: 'All application secrets and credentials must be stored in HashiCorp Vault and never committed to source control or configuration files.',
    keywords: ['vault', 'credentials', 'secrets', 'tokens'],
    owner: 'Security Operations Team',
  },
  {
    title: 'REST Endpoint Path Versioning',
    rule: 'All public endpoints must declare the major release version inside the URL path.',
    keywords: ['versioning', 'restapi', 'uri', 'routing'],
    owner: 'API Architecture Team',
  },
];

const SKIP = new Set(
  'a an and are as at be by for from in is it of on or that the to use using with must should new all not without'.split(' ')
);

export const tokenize = (text: string) => [
  ...new Set(
    text
      .toLowerCase()
      .split(/[^a-z0-9+#.]+/)
      .map((word) => word.replace(/^\.+|\.+$/g, ''))
      .filter((word) => word.length > 1 && !SKIP.has(word))
  ),
];

export interface Match {
  index: number;
  score: number;
  matched: string[];
  level: 'conflict' | 'related';
}

/** A keyword is worth 3, a word in the title 2, a word in the rule 1. Three points is a possible conflict. */
export const compare = (ticket: string, records: Decision[] = decisions): Match[] =>
  records
    .map((decision, index) => {
      const keywords = new Set(decision.keywords.flatMap(tokenize));
      const title = new Set(tokenize(decision.title));
      const rule = new Set(tokenize(`${decision.rule} all`));
      const matched: string[] = [];
      let score = 0;
      tokenize(ticket).forEach((word) => {
        const worth = keywords.has(word) ? 3 : title.has(word) ? 2 : rule.has(word) ? 1 : 0;
        if (worth) matched.push(word);
        score += worth;
      });
      return { index, score, matched, level: score >= 3 ? ('conflict' as const) : ('related' as const) };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);
