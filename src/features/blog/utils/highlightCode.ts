export type CodeLanguage = 'typescript' | 'javascript' | 'html'

export type TokenKind =
  'plain' | 'keyword' | 'string' | 'comment' | 'number' | 'type' | 'operator' | 'tag' | 'attr'

export interface CodeToken {
  text: string
  kind: TokenKind
}

const JS_KEYWORDS = new Set([
  'as',
  'async',
  'await',
  'break',
  'case',
  'catch',
  'class',
  'const',
  'continue',
  'default',
  'delete',
  'do',
  'else',
  'enum',
  'export',
  'extends',
  'false',
  'finally',
  'for',
  'from',
  'function',
  'if',
  'implements',
  'import',
  'in',
  'infer',
  'instanceof',
  'interface',
  'keyof',
  'let',
  'new',
  'null',
  'of',
  'return',
  'switch',
  'throw',
  'true',
  'try',
  'type',
  'typeof',
  'undefined',
  'var',
  'void',
  'while',
])

const TYPE_WORDS = new Set([
  'Array',
  'Boolean',
  'Date',
  'Error',
  'Map',
  'Math',
  'Number',
  'Object',
  'Promise',
  'React',
  'Record',
  'Set',
  'String',
  'URL',
  'URLSearchParams',
  'console',
  'document',
  'never',
  'number',
  'string',
  'boolean',
  'unknown',
  'window',
])

function pushToken(tokens: CodeToken[], text: string, kind: TokenKind) {
  if (!text) return
  const prev = tokens[tokens.length - 1]
  if (prev && prev.kind === kind) {
    prev.text += text
    return
  }
  tokens.push({ text, kind })
}

function tokenizeJsLine(
  line: string,
  inBlockComment: boolean,
): { tokens: CodeToken[]; inBlockComment: boolean } {
  const tokens: CodeToken[] = []
  let i = 0
  let block = inBlockComment

  while (i < line.length) {
    if (block) {
      const end = line.indexOf('*/', i)
      if (end === -1) {
        pushToken(tokens, line.slice(i), 'comment')
        i = line.length
      } else {
        pushToken(tokens, line.slice(i, end + 2), 'comment')
        i = end + 2
        block = false
      }
      continue
    }

    const ch = line[i]
    const next = line[i + 1]

    if (ch === '/' && next === '/') {
      pushToken(tokens, line.slice(i), 'comment')
      break
    }

    if (ch === '/' && next === '*') {
      const end = line.indexOf('*/', i + 2)
      if (end === -1) {
        pushToken(tokens, line.slice(i), 'comment')
        block = true
        break
      }
      pushToken(tokens, line.slice(i, end + 2), 'comment')
      i = end + 2
      continue
    }

    if (ch === '"' || ch === "'" || ch === '`') {
      const quote = ch
      let j = i + 1
      while (j < line.length) {
        if (line[j] === '\\') {
          j += 2
          continue
        }
        if (line[j] === quote) {
          j += 1
          break
        }
        j += 1
      }
      pushToken(tokens, line.slice(i, j), 'string')
      i = j
      continue
    }

    if (/[0-9]/.test(ch) && (i === 0 || !/[A-Za-z_$]/.test(line[i - 1] ?? ''))) {
      let j = i + 1
      while (j < line.length && /[0-9._a-fA-FxXoObB]/.test(line[j])) j += 1
      pushToken(tokens, line.slice(i, j), 'number')
      i = j
      continue
    }

    if (/[A-Za-z_$]/.test(ch)) {
      let j = i + 1
      while (j < line.length && /[A-Za-z0-9_$]/.test(line[j])) j += 1
      const word = line.slice(i, j)
      if (JS_KEYWORDS.has(word)) {
        pushToken(tokens, word, 'keyword')
      } else if (TYPE_WORDS.has(word) || /^[A-Z][A-Za-z0-9_]*$/.test(word)) {
        pushToken(tokens, word, 'type')
      } else {
        pushToken(tokens, word, 'plain')
      }
      i = j
      continue
    }

    if ('=<>!+-*/%&|^~?:'.includes(ch)) {
      pushToken(tokens, ch, 'operator')
      i += 1
      continue
    }

    pushToken(tokens, ch, 'plain')
    i += 1
  }

  return { tokens, inBlockComment: block }
}

function tokenizeHtmlLine(line: string): CodeToken[] {
  const tokens: CodeToken[] = []
  let i = 0

  while (i < line.length) {
    if (line.startsWith('<!--', i)) {
      const end = line.indexOf('-->', i + 4)
      const sliceEnd = end === -1 ? line.length : end + 3
      pushToken(tokens, line.slice(i, sliceEnd), 'comment')
      i = sliceEnd
      continue
    }

    if (line[i] === '<') {
      const close = line.indexOf('>', i + 1)
      if (close === -1) {
        pushToken(tokens, line.slice(i), 'tag')
        break
      }
      const tagRaw = line.slice(i, close + 1)
      const tagMatch = /^<\/?\s*([A-Za-z0-9-]+)([\s\S]*?)(\/?>)$/.exec(tagRaw)
      if (!tagMatch) {
        pushToken(tokens, tagRaw, 'tag')
      } else {
        const prefix = tagRaw.startsWith('</') ? '</' : '<'
        pushToken(tokens, prefix + tagMatch[1], 'tag')
        const attrs = tagMatch[2]
        let k = 0
        while (k < attrs.length) {
          const ch = attrs[k]
          if (ch === '"' || ch === "'") {
            let q = k + 1
            while (q < attrs.length && attrs[q] !== ch) q += 1
            if (q < attrs.length) q += 1
            pushToken(tokens, attrs.slice(k, q), 'string')
            k = q
          } else if (/[A-Za-z-]/.test(ch)) {
            let a = k + 1
            while (a < attrs.length && /[A-Za-z0-9:-]/.test(attrs[a])) a += 1
            pushToken(tokens, attrs.slice(k, a), 'attr')
            k = a
          } else {
            pushToken(tokens, ch, 'plain')
            k += 1
          }
        }
        pushToken(tokens, tagMatch[3], 'tag')
      }
      i = close + 1
      continue
    }

    const nextTag = line.indexOf('<', i)
    if (nextTag === -1) {
      pushToken(tokens, line.slice(i), 'plain')
      break
    }
    pushToken(tokens, line.slice(i, nextTag), 'plain')
    i = nextTag
  }

  return tokens
}

/**
 * Lossless line-by-line tokenizer: joining all token texts and lines with '\n'
 * reproduces the exact input string character-for-character.
 */
export function tokenizeCodeLines(code: string, language: CodeLanguage): CodeToken[][] {
  const lines = code.split('\n')
  const result: CodeToken[][] = []
  let inBlockComment = false

  for (const line of lines) {
    if (language === 'html') {
      result.push(tokenizeHtmlLine(line))
    } else {
      const parsed = tokenizeJsLine(line, inBlockComment)
      result.push(parsed.tokens)
      inBlockComment = parsed.inBlockComment
    }
  }

  return result
}
