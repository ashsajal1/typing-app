import type { CodeLanguage } from './codeSamples'

export type TokenKind = 'plain' | 'keyword' | 'string' | 'comment' | 'number' | 'function' | 'type' | 'operator'

/** Colours tuned for the dark editor surface. */
export const TOKEN_COLORS: Record<TokenKind, string> = {
  plain: '#e6edf3',
  keyword: '#ff7b72',
  string: '#a5d6ff',
  comment: '#8b949e',
  number: '#79c0ff',
  function: '#d2a8ff',
  type: '#ffa657',
  operator: '#c9d1d9',
}

const KEYWORDS: Record<CodeLanguage, Set<string>> = {
  javascript: new Set([
    'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'do', 'break',
    'continue', 'new', 'class', 'extends', 'import', 'from', 'export', 'default', 'this',
    'null', 'undefined', 'true', 'false', 'async', 'await', 'try', 'catch', 'finally',
    'throw', 'typeof', 'instanceof', 'in', 'of', 'switch', 'case', 'delete', 'void', 'yield',
  ]),
  python: new Set([
    'def', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not', 'and', 'or', 'is',
    'None', 'True', 'False', 'import', 'from', 'class', 'lambda', 'with', 'as', 'pass',
    'break', 'continue', 'try', 'except', 'finally', 'raise', 'yield', 'global', 'nonlocal',
    'assert', 'del', 'async', 'await',
  ]),
  cpp: new Set([
    'auto', 'bool', 'break', 'case', 'catch', 'char', 'class', 'const', 'constexpr', 'continue',
    'default', 'delete', 'do', 'double', 'else', 'enum', 'explicit', 'extern', 'false', 'float',
    'for', 'friend', 'if', 'inline', 'int', 'long', 'namespace', 'new', 'nullptr', 'operator',
    'private', 'protected', 'public', 'return', 'short', 'signed', 'sizeof', 'static', 'struct',
    'switch', 'template', 'this', 'throw', 'true', 'try', 'typedef', 'typename', 'union',
    'unsigned', 'using', 'virtual', 'void', 'volatile', 'while',
  ]),
}

const BUILTIN_TYPES: Record<CodeLanguage, Set<string>> = {
  javascript: new Set(['Map', 'Set', 'Array', 'Object', 'Promise', 'Infinity']),
  python: new Set(['int', 'float', 'str', 'list', 'dict', 'set', 'tuple', 'bool']),
  cpp: new Set([
    'vector', 'string', 'unordered_map', 'unordered_set', 'map', 'set', 'pair', 'size_t',
    'ListNode', 'TreeNode', 'INT_MAX',
  ]),
}
const ID_START = /[A-Za-z_$]/
const ID_PART = /[A-Za-z0-9_$]/
const DIGIT = /[0-9]/
const OPERATORS = new Set([...'+-*/%=<>!&|^~?:.,;(){}[]'])

/**
 * Assigns a token kind to every character of the snippet. Highlighting is done
 * per character so the typing overlay can colour each key independently while
 * keeping the source colour underneath.
 */
export function tokenizeCode(code: string, language: CodeLanguage): TokenKind[] {
  const kinds: TokenKind[] = new Array(code.length).fill('plain')
  const keywords = KEYWORDS[language]
  const types = BUILTIN_TYPES[language]
  const lineComment = language === 'python' ? '#' : '//'
  let i = 0

  while (i < code.length) {
    const char = code[i]

    // Line comments
    if (code.startsWith(lineComment, i)) {
      const end = code.indexOf('\n', i)
      const stop = end === -1 ? code.length : end
      for (let j = i; j < stop; j += 1) kinds[j] = 'comment'
      i = stop
      continue
    }

    // Strings
    if (char === '"' || char === "'" || char === '`') {
      kinds[i] = 'string'
      i += 1
      while (i < code.length) {
        if (code[i] === '\\') {
          kinds[i] = 'string'
          i += 1
          if (i < code.length) {
            kinds[i] = 'string'
            i += 1
          }
          continue
        }
        kinds[i] = 'string'
        if (code[i] === char) {
          i += 1
          break
        }
        i += 1
      }
      continue
    }

    // Numbers
    if (DIGIT.test(char)) {
      while (i < code.length && (DIGIT.test(code[i]) || code[i] === '.')) {
        kinds[i] = 'number'
        i += 1
      }
      continue
    }

    // Identifiers: keywords, called functions and capitalised types
    if (ID_START.test(char)) {
      const start = i
      while (i < code.length && ID_PART.test(code[i])) i += 1
      const word = code.slice(start, i)

      let kind: TokenKind = 'plain'
      if (keywords.has(word)) {
        kind = 'keyword'
      } else if (types.has(word)) {
        kind = 'type'
      } else {
        let lookahead = i
        while (lookahead < code.length && code[lookahead] === ' ') lookahead += 1
        if (code[lookahead] === '(') kind = 'function'
        else if (/^[A-Z]/.test(word)) kind = 'type'
      }

      for (let j = start; j < i; j += 1) kinds[j] = kind
      continue
    }

    if (OPERATORS.has(char)) {
      kinds[i] = 'operator'
      i += 1
      continue
    }

    i += 1
  }

  return kinds
}
