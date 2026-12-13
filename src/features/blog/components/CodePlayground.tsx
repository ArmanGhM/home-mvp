import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { AnimatePresence, LazyMotion, MotionConfig } from 'motion/react'
import * as m from 'motion/react-m'
import motionFeatures from '../../../shared/prism-design/animations/motionFeatures'
import { PRISM_DURATION, PRISM_EASE } from '../../../shared/prism-design/animations/presets'
import { CheckIcon } from '../../../shared/prism-design/components/icons/index'
import type { InteractiveCodeExample } from '../../../shared/types/content'
import { tokenizeCodeLines, type TokenKind } from '../utils/highlightCode'
import styles from './CodePlayground.module.css'

export interface ConsoleEntry {
  id: number
  level: 'log' | 'info' | 'warn' | 'error'
  text: string
}

const TOKEN_CLASSES: Record<TokenKind, string> = {
  plain: styles.tokPlain,
  keyword: styles.tokKeyword,
  string: styles.tokString,
  comment: styles.tokComment,
  number: styles.tokNumber,
  type: styles.tokType,
  operator: styles.tokOperator,
  tag: styles.tokTag,
  attr: styles.tokAttr,
}

const EXECUTION_TIMEOUT_MS = 1500

function createRunId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `run-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function buildSandboxSrcDoc(code: string, language: 'javascript' | 'html', runId: string, theme: 'dark' | 'light'): string {
  const safeRunId = JSON.stringify(runId)
  const bridgeScript = `
    <script>
      (function () {
        var RUN_ID = ${safeRunId};
        function formatVal(val, depth, seen) {
          if (val === null) return 'null';
          if (val === undefined) return 'undefined';
          var t = typeof val;
          if (t === 'string') return val;
          if (t === 'number' || t === 'boolean' || t === 'bigint') return String(val);
          if (t === 'symbol') return val.toString();
          if (t === 'function') return '[Function ' + (val.name || 'anonymous') + ']';
          if (val instanceof Error) return (val.name || 'Error') + ': ' + val.message;
          if (depth > 3) return Array.isArray(val) ? '[Array]' : '[Object]';
          if (!seen) seen = [];
          if (seen.indexOf(val) !== -1) return '[Circular]';
          seen.push(val);
          try {
            if (Array.isArray(val)) {
              return '[' + val.map(function (item) {
                return typeof item === 'string' ? JSON.stringify(item) : formatVal(item, depth + 1, seen);
              }).join(', ') + ']';
            }
            var keys = Object.keys(val);
            return '{ ' + keys.map(function (k) {
              var v = val[k];
              var formatted = typeof v === 'string' ? JSON.stringify(v) : formatVal(v, depth + 1, seen);
              return k + ': ' + formatted;
            }).join(', ') + ' }';
          } catch (e) {
            return String(val);
          }
        }
        function emit(level, args) {
          var parts = [];
          for (var i = 0; i < args.length; i++) {
            parts.push(formatVal(args[i], 0));
          }
          try {
            parent.postMessage({ type: 'prism4-playground-log', runId: RUN_ID, level: level, text: parts.join(' ') }, '*');
          } catch (_) {}
        }
        ['log', 'info', 'warn', 'error'].forEach(function (lvl) {
          var orig = console[lvl];
          console[lvl] = function () {
            emit(lvl, arguments);
            if (typeof orig === 'function') {
              try { orig.apply(console, arguments); } catch (_) {}
            }
          };
        });
        window.addEventListener('error', function (evt) {
          emit('error', [evt.error || evt.message || 'Runtime error']);
        });
        window.addEventListener('unhandledrejection', function (evt) {
          emit('error', ['Unhandled promise rejection:', evt.reason]);
        });
        window.__prism4Done = function () {
          try {
            parent.postMessage({ type: 'prism4-playground-done', runId: RUN_ID }, '*');
          } catch (_) {}
        };
      })();
    </script>
  `

  const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline';">`

  if (language === 'html') {
    const baseStyle = `<style>html,body{margin:0;padding:12px;font-family:system-ui,-apple-system,sans-serif;box-sizing:border-box;background:${theme === 'dark' ? '#12151f' : '#ffffff'};color:${theme === 'dark' ? '#f3f5fa' : '#151821'};}</style>`
    return `<!doctype html><html><head><meta charset="utf-8">${csp}${baseStyle}${bridgeScript}</head><body>${code}<script>window.__prism4Done();</script></body></html>`
  }

  const escapedUserCode = code.replace(/<\/script/gi, '<\\/script')
  return `<!doctype html><html><head><meta charset="utf-8">${csp}${bridgeScript}</head><body><script>try{${escapedUserCode}}catch(err){console.error(err);}finally{window.__prism4Done();}</script></body></html>`
}

interface CodePlaygroundProps {
  example: InteractiveCodeExample
  english: boolean
  theme: 'dark' | 'light'
}

export function CodePlayground({ example, english, theme }: CodePlaygroundProps) {
  return <CodePlaygroundRunner key={`${example.id}::${example.initialCode}`} example={example} english={english} theme={theme} />
}

function CodePlaygroundRunner({ example, english, theme }: CodePlaygroundProps) {
  const [code, setCode] = useState(example.initialCode)
  const [logs, setLogs] = useState<ConsoleEntry[]>([])
  const [hasRun, setHasRun] = useState(false)
  const [isRunning, setIsRunning] = useState(false)
  const [copied, setCopied] = useState(false)
  const [sandboxKey, setSandboxKey] = useState(0)
  const [srcDoc, setSrcDoc] = useState('')

  const iframeRef = useRef<HTMLIFrameElement | null>(null)
  const highlightRef = useRef<HTMLPreElement | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  const activeRunIdRef = useRef<string | null>(null)
  const timeoutRef = useRef<number | null>(null)
  const logSeqRef = useRef(0)
  const playgroundId = useId()

  const clearTimer = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const iframeWindow = iframeRef.current?.contentWindow
      if (!iframeWindow || event.source !== iframeWindow) return
      const payload = event.data as { type?: string; runId?: string; level?: ConsoleEntry['level']; text?: string } | null
      if (!payload || payload.runId !== activeRunIdRef.current) return

      if (payload.type === 'prism4-playground-log') {
        const level = payload.level ?? 'log'
        const text = typeof payload.text === 'string' ? payload.text : String(payload.text ?? '')
        logSeqRef.current += 1
        const entryId = logSeqRef.current
        setLogs((prev) => [...prev, { id: entryId, level, text }])
      } else if (payload.type === 'prism4-playground-done') {
        clearTimer()
        setIsRunning(false)
      }
    }

    window.addEventListener('message', handleMessage)
    return () => {
      window.removeEventListener('message', handleMessage)
      clearTimer()
    }
  }, [clearTimer])

  const tokenizedLines = useMemo(() => tokenizeCodeLines(code, example.language), [code, example.language])
  const isModified = code !== example.initialCode
  const isPreviewMode = example.previewMode === 'preview+console'

  const handleRun = () => {
    clearTimer()
    const runId = createRunId()
    activeRunIdRef.current = runId
    setHasRun(true)
    setIsRunning(true)
    setLogs([])
    setSandboxKey((k) => k + 1)
    setSrcDoc(buildSandboxSrcDoc(code, example.language, runId, theme))

    timeoutRef.current = window.setTimeout(() => {
      if (activeRunIdRef.current !== runId) return
      activeRunIdRef.current = null
      setIsRunning(false)
      setSandboxKey((k) => k + 1)
      setSrcDoc('')
      logSeqRef.current += 1
      setLogs((prev) => [
        ...prev,
        {
          id: logSeqRef.current,
          level: 'error',
          text: english ? `Execution timed out after ${EXECUTION_TIMEOUT_MS}ms.` : `اجرای کد بیش از ${EXECUTION_TIMEOUT_MS} میلی ثانیه طول کشید و متوقف شد.`,
        },
      ])
    }, EXECUTION_TIMEOUT_MS)
  }

  const handleClearOutput = () => {
    clearTimer()
    activeRunIdRef.current = null
    setIsRunning(false)
    setLogs([])
    setHasRun(false)
    setSrcDoc('')
  }

  const handleResetCode = () => {
    clearTimer()
    activeRunIdRef.current = null
    setIsRunning(false)
    setCode(example.initialCode)
    setLogs([])
    setHasRun(false)
    setSrcDoc('')
  }

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard?.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const syncScroll = () => {
    if (!textareaRef.current || !highlightRef.current) return
    highlightRef.current.scrollTop = textareaRef.current.scrollTop
    highlightRef.current.scrollLeft = textareaRef.current.scrollLeft
  }

  const title = english ? (example.englishTitle ?? example.title) : example.title
  const description = english ? (example.englishDescription ?? example.description) : example.description
  const lineCount = Math.max(1, tokenizedLines.length)

  return (
    <LazyMotion features={motionFeatures}>
      <MotionConfig reducedMotion="user">
        <section className={styles.playground} aria-labelledby={`${playgroundId}-title`}>
          <header className={styles.header}>
            <div className={styles.titleGroup}>
              <div className={styles.titleRow}>
                <span className={styles.badge}>{example.language === 'html' ? 'HTML / CSS / JS' : 'JavaScript'}</span>
                <h2 id={`${playgroundId}-title`} className={styles.title}>
                  {title}
                </h2>
              </div>
              {description && <p className={styles.description}>{description}</p>}
            </div>

            <div className={styles.actions}>
              <button type="button" onClick={handleRun} className={styles.runBtn}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
                <span>{isRunning ? (english ? 'Running…' : 'در حال اجرا…') : english ? 'Run Code' : 'اجرای کد'}</span>
              </button>
              <button type="button" onClick={handleClearOutput} disabled={!hasRun && logs.length === 0} className={styles.toolBtn}>
                {english ? 'Clear Output' : 'پاک کردن خروجی'}
              </button>
              <button type="button" onClick={handleResetCode} disabled={!isModified} className={styles.toolBtn}>
                {english ? 'Reset Code' : 'بازگرداندن کد'}
              </button>
              <button type="button" onClick={handleCopyCode} className={styles.toolBtn}>
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <m.span
                      key="copied"
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{ duration: PRISM_DURATION.micro, ease: PRISM_EASE }}
                      className="inline-flex items-center gap-1"
                    >
                      <CheckIcon size={13} />
                      <span>{english ? 'Copied' : 'کپی شد'}</span>
                    </m.span>
                  ) : (
                    <m.span
                      key="copy"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: PRISM_DURATION.micro, ease: PRISM_EASE }}
                    >
                      {english ? 'Copy Code' : 'کپی کد'}
                    </m.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </header>

          <div className={styles.editorShell}>
            <div className={styles.gutter} aria-hidden="true">
              {Array.from({ length: lineCount }, (_, idx) => (
                <span key={idx}>{idx + 1}</span>
              ))}
            </div>

            <div className={styles.codeStack}>
              <pre ref={highlightRef} aria-hidden="true" className={styles.highlightLayer}>
                {tokenizedLines.map((line, lIdx) => (
                  <span key={lIdx}>
                    {line.map((tok, tIdx) => (
                      <span key={tIdx} className={TOKEN_CLASSES[tok.kind]}>
                        {tok.text}
                      </span>
                    ))}
                    {lIdx < tokenizedLines.length - 1 ? '\n' : ''}
                  </span>
                ))}
              </pre>

              <textarea
                ref={textareaRef}
                aria-label={english ? `Editable code for ${title}` : `ویرایشگر کد برای ${title}`}
                value={code}
                onChange={(event) => setCode(event.target.value)}
                onScroll={syncScroll}
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
                className={styles.editorInput}
              />
            </div>
          </div>

          {isPreviewMode ? (
            <div className={`${styles.panelsGrid} ${styles.panelsGridDual}`}>
              <div className={styles.previewPane}>
                <div className={styles.paneHeader}>
                  <span>{english ? 'Live preview' : 'پیش نمایش زنده'}</span>
                  <span>{hasRun ? (english ? 'Sandboxed iframe' : 'محیط ایزوله') : english ? 'Press Run Code' : 'دکمه اجرا را بزنید'}</span>
                </div>
                {hasRun && srcDoc ? (
                  <iframe key={sandboxKey} ref={iframeRef} title={english ? `Live preview: ${title}` : `پیش نمایش: ${title}`} sandbox="allow-scripts" srcDoc={srcDoc} className={styles.previewFrame} />
                ) : (
                  <div className={styles.consoleBody}>
                    <p className={styles.consolePlaceholder}>
                      {english ? 'Click "Run Code" to render the live HTML/CSS/JS output safely.' : 'برای مشاهده خروجی HTML/CSS/JS روی «اجرای کد» کلیک کنید.'}
                    </p>
                  </div>
                )}
              </div>

              <div className={styles.consolePane}>
                <div className={styles.paneHeader}>
                  <span>{english ? 'Console output' : 'خروجی کنسول'}</span>
                  <span>{logs.length > 0 ? `${logs.length}` : '0'}</span>
                </div>
                <div className={styles.consoleBody} aria-live="polite">
                  {!hasRun ? (
                    <p className={styles.consolePlaceholder}>{english ? 'Console output will appear here.' : 'خروجی console.log اینجا نمایش داده می شود.'}</p>
                  ) : logs.length === 0 ? (
                    <p className={styles.consolePlaceholder}>
                      {isRunning ? (english ? 'Executing…' : 'در حال اجرا…') : english ? 'Execution completed with no console output.' : 'اجرا بدون خروجی متنی به پایان رسید.'}
                    </p>
                  ) : (
                    logs.map((entry) => (
                      <m.div
                        key={entry.id}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: PRISM_DURATION.micro, ease: PRISM_EASE }}
                        className={entry.level === 'error' ? `${styles.logLine} ${styles.logError}` : entry.level === 'warn' ? `${styles.logLine} ${styles.logWarn}` : styles.logLine}
                      >
                        <span className={styles.logTag}>{entry.level}</span>
                        <span>{entry.text}</span>
                      </m.div>
                    ))
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className={styles.panelsGrid}>
              {hasRun && srcDoc && (
                <iframe
                  key={sandboxKey}
                  ref={iframeRef}
                  title={english ? `Execution sandbox: ${title}` : `محیط اجرای ایزوله: ${title}`}
                  sandbox="allow-scripts"
                  srcDoc={srcDoc}
                  className={styles.runnerIframeHidden}
                />
              )}
              <div className={styles.consolePane}>
                <div className={styles.paneHeader}>
                  <span>{english ? 'Console output' : 'خروجی کنسول'}</span>
                  <span>{logs.length > 0 ? `${logs.length}` : '0'}</span>
                </div>
                <div className={styles.consoleBody} aria-live="polite">
                  {!hasRun ? (
                    <p className={styles.consolePlaceholder}>
                      {english ? 'Edit the snippet above and click "Run Code" to inspect the output.' : 'کد بالا را ویرایش کنید و «اجرای کد» را بزنید تا خروجی را ببینید.'}
                    </p>
                  ) : logs.length === 0 ? (
                    <p className={styles.consolePlaceholder}>
                      {isRunning ? (english ? 'Executing…' : 'در حال اجرا…') : english ? 'Execution finished with no console output.' : 'اجرا بدون خروجی متنی تمام شد.'}
                    </p>
                  ) : (
                    logs.map((entry) => (
                      <m.div
                        key={entry.id}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: PRISM_DURATION.micro, ease: PRISM_EASE }}
                        className={entry.level === 'error' ? `${styles.logLine} ${styles.logError}` : entry.level === 'warn' ? `${styles.logLine} ${styles.logWarn}` : styles.logLine}
                      >
                        <span className={styles.logTag}>{entry.level}</span>
                        <span>{entry.text}</span>
                      </m.div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </section>
      </MotionConfig>
    </LazyMotion>
  )
}
