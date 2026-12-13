import { useMemo } from 'react'
import { AnimatePresence, LazyMotion, MotionConfig } from 'motion/react'
import * as m from 'motion/react-m'
import motionFeatures from '../../../shared/prism-design/animations/motionFeatures'
import { PRISM_DURATION, PRISM_EASE } from '../../../shared/prism-design/animations/presets'
import { CheckIcon } from '../../../shared/prism-design/components/icons/index'
import { tokenizeCodeLines, type TokenKind } from '../utils/highlightCode'
import styles from './CodePlayground.module.css'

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

interface StaticCodeBlockProps {
  caption: string
  code: string
  copied: boolean
  english: boolean
  onCopy: () => void
}

export function StaticCodeBlock({ caption, code, copied, english, onCopy }: StaticCodeBlockProps) {
  const tokenizedLines = useMemo(() => tokenizeCodeLines(code, 'typescript'), [code])

  return (
    <LazyMotion features={motionFeatures}>
      <MotionConfig reducedMotion="user">
        <figure className={styles.staticFigure}>
          <div className={styles.staticHeader}>
            <figcaption className={styles.staticCaption}>{caption}</figcaption>
            <button type="button" className={styles.staticCopyBtn} onClick={onCopy}>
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
                    {english ? 'Copy code' : 'کپی کد'}
                  </m.span>
                )}
              </AnimatePresence>
            </button>
          </div>
          <div className={styles.staticCodeWrap}>
            <div className={styles.gutter} aria-hidden="true">
              {tokenizedLines.map((_, idx) => (
                <span key={idx}>{idx + 1}</span>
              ))}
            </div>
            <pre dir="ltr" tabIndex={0} className={styles.staticPre}>
              <code>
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
              </code>
            </pre>
          </div>
        </figure>
      </MotionConfig>
    </LazyMotion>
  )
}
