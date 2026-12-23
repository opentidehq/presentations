// Colours for code on a slide, with the classes of opentide's own highlighter. The YAML, TOML, JSON,
// shell and command line rules are the ones of opentidehq/website (lib/site/tint.ts); the query
// languages, Rust and Python are the subset the decks quote.
export type Lang = 'yaml' | 'json' | 'toml' | 'shell' | 'cli' | 'kql' | 'spl' | 'rust' | 'python' | 'smt' | 'markdown' | 'text';
export type Token = { text: string; name?: string };
type Rules = [pattern: RegExp, name: string][];

function scan(text: string, rules: Rules): Token[] {
  const out: Token[] = [];
  for (let at = 0; at < text.length; ) {
    let piece = text[at];
    let name = '';
    for (const [pattern, candidate] of rules) {
      pattern.lastIndex = at;
      const match = pattern.exec(text);
      if (match?.[0]) {
        piece = match[0];
        name = candidate;
        break;
      }
    }
    const last = out[out.length - 1];
    if (last && (last.name ?? '') === name && !name) last.text += piece;
    else out.push(name ? { text: piece, name } : { text: piece });
    at += piece.length;
  }
  return out;
}
const tok = (text: string, name = ''): Token[] => (text ? [name ? { text, name } : { text }] : []);

const VALUES: Rules = [
  [/"(?:[^"\\\n]|\\.)*"|'[^'\n]*'/y, 'xs'],
  [/#[^\n]*/y, 'xm'],
  [/\b(?:true|false|null)\b|\b\d[\d.:-]*\b/y, 'xn'],
  [/[\w-]+|\s+/y, ''],
];
const JSON_RULES: Rules = [[/"(?:[^"\\\n]|\\.)*"(?=\s*:)/y, 'xy'], ...VALUES];
const SHELL: Rules = [
  [/"[^"\n]*"|'[^'\n]*'/y, 'xs'],
  [/#[^\n]*/y, 'xm'],
  [/--?[a-z][\w-]*/y, 'xc'],
  [/<[^>\n]+>|\$[A-Z_]+/y, 'xn'],
  [/[\w./:@{},=-]+|\s+/y, ''],
];
const KQL: Rules = [
  [/\/\/[^\n]*/y, 'xm'],
  [/@?"(?:[^"\\\n]|\\.)*"|'[^'\n]*'/y, 'xs'],
  [/\|/y, 'xp'],
  [/\b(?:where|project|summarize|extend|by|join|kind|on|let|in|has|has_any|contains|startswith|and|or|not|take|top|distinct|union|ago|between|search|limit|sort|order)\b/y, 'xk'],
  [/\b(?:Device(?:\w+Events|\w*Info|Events)|SecurityEvent|SigninLogs|AuditLogs|CloudAppEvents)\b/y, 'xt'],
  [/\b[a-z_]\w*(?=\()/y, 'xf'],
  [/\b\d[\w.]*\b/y, 'xn'],
  [/=~|!~|==|!=|<=|>=|[=<>!~]/y, 'xo'],
  [/\b[A-Z]\w*\b/y, 'xc'],
  [/\w+|\s+/y, ''],
];
const SPL: Rules = [
  [/"(?:[^"\\\n]|\\.)*"/y, 'xs'],
  [/`[^`\n]*`/y, 'xa'],
  [/\|/y, 'xp'],
  [/\b(?:search|stats|eval|where|table|rename|by|as|tstats|from|datamodel|fields|head|sort|dedup|AND|OR|NOT)\b/y, 'xk'],
  [/\b[a-z_]\w*(?=\()/y, 'xf'],
  [/\b[\w.]+(?=\s*!?=)/y, 'xc'],
  [/\b\d+\b/y, 'xn'],
  [/!=|[=<>]/y, 'xo'],
  [/[\w.]+|\s+/y, ''],
];
const RUST: Rules = [
  [/\/\/[^\n]*/y, 'xm'],
  [/"(?:[^"\\\n]|\\.)*"/y, 'xs'],
  [/#!?\[[^\]\n]*\]/y, 'xa'],
  [/\b(?:requires|ensures|invariant|decreases|proof|spec|exec|forall|exists)\b/y, 'xh'],
  [/\b(?:fn|pub|let|mut|match|if|else|while|for|in|return|struct|enum|impl|use|move|as|const|unsafe|self)\b/y, 'xk'],
  [/\b(?:true|false)\b|\b\d[\w.]*\b/y, 'xn'],
  [/\b(?:u8|u16|u32|u64|u128|usize|i32|i64|int|nat|bool|str)\b|\b[A-Z]\w*\b/y, 'xt'],
  [/\b[a-z_]\w*!?(?=\()/y, 'xf'],
  [/=>|->|::|==>|==|!=|<=|>=|&&|\|\||[&|=<>!+*-]/y, 'xo'],
  [/\w+|\s+/y, ''],
];
const PYTHON: Rules = [
  [/#[^\n]*/y, 'xm'],
  [/"(?:[^"\\\n]|\\.)*"|'[^'\n]*'/y, 'xs'],
  [/\b(?:from|import|as|def|class|return|if|else|for|in|with|True|False|None|not|and|or)\b/y, 'xk'],
  [/\b[A-Z]\w*\b/y, 'xt'],
  [/\b[a-z_]\w*(?=\()/y, 'xf'],
  [/\b\d[\d.]*\b/y, 'xn'],
  [/[=<>!+*/-]+/y, 'xo'],
  [/\w+|\s+/y, ''],
];
const SMT: Rules = [
  [/;[^\n]*/y, 'xm'],
  [/\b(?:declare-const|assert|check-sat|ite)\b/y, 'xk'],
  [/\b(?:Int|Bool|Result)\b/y, 'xt'],
  [/\b[A-Z][A-Z0-9_]{2,}\b|\b\d+\b/y, 'xn'],
  [/\b(?:Err|Ok)\b/y, 'xf'],
  [/<=|>=|[=<>]/y, 'xo'],
  [/[\w-]+|\s+/y, ''],
];

function shell(line: string): Token[] {
  const command = line.match(/^(\s*\$ |\s*> )?(opentide|pip|npm|uv|git|cargo|python|gh|curl|echo)\b((?: (?!-)[a-z][\w-]*)*)(?=\s|$)/);
  if (!command) return scan(line, SHELL);
  const [whole, prompt = '', program, words] = command;
  return [...tok(prompt, 't-dim'), ...tok(program, 'xf'), ...tok(words, program === 'opentide' ? 'xk' : ''), ...scan(line.slice(whole.length), SHELL)];
}
function yaml(line: string): Token[] {
  const pair = line.match(/^(\s*(?:- )*)([\w.$/-]+|"[^"]+")(:)(?=\s|$)(.*)$/);
  if (!pair) return /^\s*#/.test(line) ? tok(line, 'xm') : scan(line, VALUES);
  const [, indent, key, colon, value] = pair;
  const plain = value.match(/^(\s+)([^\s"'#[{&*|>\d][^#]*?)(\s+#.*)?$/);
  return [...tok(indent), ...tok(key, 'xy'), ...tok(colon), ...(plain ? [...tok(plain[1]), ...tok(plain[2], 'xs'), ...tok(plain[3] ?? '', 'xm')] : scan(value, VALUES))];
}
function toml(line: string): Token[] {
  const table = line.match(/^(\s*)(\[\[?[^\]]+\]\]?)(.*)$/);
  if (table) return [...tok(table[1]), ...tok(table[2], 'xk'), ...scan(table[3], VALUES)];
  const pair = line.match(/^(\s*)([\w.-]+|"[^"]+")(\s*=)(.*)$/);
  return pair ? [...tok(pair[1]), ...tok(pair[2], 'xy'), ...tok(pair[3], 'xo'), ...scan(pair[4], VALUES)] : scan(line, VALUES);
}
function cli(line: string): Token[] {
  if (/^\s*\$ /.test(line)) return shell(line);
  const error = line.match(/^(\s*)(error(?:\[[^\]]+\])?|\[error\]|FATAL)(:?)(.*)$/);
  if (error) return [...tok(error[1]), ...tok(error[2], 't-err'), ...tok(error[3] + error[4])];
  const warning = line.match(/^(\s*)(warning(?:\[[^\]]+\])?|WARNING)(:?.*)$/);
  if (warning) return [...tok(warning[1]), ...tok(warning[2], 't-warn'), ...tok(warning[3])];
  const mark = line.match(/^(\s*)([✓✗×]|OK)(\s.*)?$/);
  if (mark) return [...tok(mark[1]), ...tok(mark[2], mark[2] === '✓' || mark[2] === 'OK' ? 't-ok' : 't-bad'), ...tok(mark[3] ?? '')];
  if (/^\s*(#|→|\.\.\.|…|note:)/.test(line)) return tok(line, 't-dim');
  const frame = line.match(/^(\s*\d*\s*[│|])(.*)$/);
  if (frame) return [...tok(frame[1], 't-dim'), ...scan(frame[2], VALUES)];
  return tok(line);
}
function markdown(line: string): Token[] {
  if (/^#{1,6} /.test(line)) return tok(line, 'xh');
  const item = line.match(/^(\s*[-*] )(.*)$/);
  const inline: Rules = [[/`[^`]*`/y, 'xs'], [/[^`]+/y, '']];
  return item ? [...tok(item[1], 'xo'), ...scan(item[2], inline)] : scan(line, inline);
}

/** The lines of `text`, each one a list of coloured pieces. */
export function highlight(text: string, lang: Lang): Token[][] {
  const lines = text.replace(/\n$/, '').split('\n');
  if (lang === 'yaml') {
    // A query in a rule is a block of text: it takes the colours of its own language.
    let block = -1;
    let rules: Rules = KQL;
    let platform = '';
    return lines.map((line) => {
      const indent = line.length - line.trimStart().length;
      if (block >= 0 && (line.trim() === '' || indent > block)) return scan(line, rules);
      block = -1;
      const key = line.match(/^\s*(sentinel|microsoft_defender|defender_for_endpoint|splunk):/);
      if (key) platform = key[1];
      if (/^\s*query:\s*[|>][-+]?\s*$/.test(line)) {
        block = indent;
        rules = platform === 'splunk' ? SPL : KQL;
      }
      return yaml(line);
    });
  }
  const table: Partial<Record<Lang, Rules>> = { json: JSON_RULES, kql: KQL, spl: SPL, rust: RUST, python: PYTHON, smt: SMT };
  const rules = table[lang];
  if (rules) return lines.map((line) => scan(line, rules));
  const perLine: Partial<Record<Lang, (line: string) => Token[]>> = { toml, shell, cli, markdown };
  return lines.map(perLine[lang] ?? ((line) => tok(line)));
}
