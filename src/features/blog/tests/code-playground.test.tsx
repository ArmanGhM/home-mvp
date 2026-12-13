// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CodePlayground } from '../components/CodePlayground'
import { tokenizeCodeLines } from '../utils/highlightCode'
import type { InteractiveCodeExample } from '../../../shared/types/content'

const SAMPLE_JS: InteractiveCodeExample = {
  id: 'sample-js',
  title: 'نمونه اجرا',
  englishTitle: 'Sample Runner',
  description: 'یک نمونه قابل ویرایش',
  englishDescription: 'Editable JavaScript snippet',
  language: 'javascript',
  initialCode: 'const total = 2 + 3;\nconsole.log("Total:", total);',
}

const SAMPLE_HTML: InteractiveCodeExample = {
  id: 'sample-html',
  title: 'پیش نمایش زنده',
  englishTitle: 'Live HTML Sample',
  language: 'html',
  previewMode: 'preview+console',
  initialCode: '<p>Hello PRISM4</p><script>console.log("rendered");</script>',
}

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe('tokenizeCodeLines', () => {
  it('reconstructs TypeScript, JavaScript, and HTML inputs losslessly character-for-character', () => {
    const tsCode = ["import type { Route } from './routes'", '/* block comment', '   continues */', 'const count: number = 42 // inline', 'export const label = `items: ${count}`'].join('\n')

    const htmlCode = '<!-- comment -->\n<button class="btn" data-id=\'1\'>Run</button>'

    const joinedTs = tokenizeCodeLines(tsCode, 'typescript')
      .map((line) => line.map((tok) => tok.text).join(''))
      .join('\n')
    const joinedHtml = tokenizeCodeLines(htmlCode, 'html')
      .map((line) => line.map((tok) => tok.text).join(''))
      .join('\n')

    expect(joinedTs).toBe(tsCode)
    expect(joinedHtml).toBe(htmlCode)
  })
})

describe('CodePlayground', () => {
  it('supports editing, resetting, clearing output, and renders a strict sandboxed iframe on Run Code', () => {
    render(<CodePlayground example={SAMPLE_JS} english theme="dark" />)

    const editor = screen.getByLabelText<HTMLTextAreaElement>('Editable code for Sample Runner')
    const resetBtn = screen.getByRole<HTMLButtonElement>('button', { name: 'Reset Code' })
    const clearBtn = screen.getByRole<HTMLButtonElement>('button', { name: 'Clear Output' })

    expect(editor.value).toBe(SAMPLE_JS.initialCode)
    expect(resetBtn.disabled).toBe(true)
    expect(clearBtn.disabled).toBe(true)

    fireEvent.change(editor, { target: { value: 'console.log("edited")' } })
    expect(resetBtn.disabled).toBe(false)

    fireEvent.click(screen.getByRole('button', { name: 'Run Code' }))

    const iframe = screen.getByTitle<HTMLIFrameElement>('Execution sandbox: Sample Runner')
    expect(iframe.getAttribute('sandbox')).toBe('allow-scripts')
    expect(iframe.getAttribute('sandbox')).not.toContain('allow-same-origin')
    expect(iframe.getAttribute('srcdoc')).toContain("default-src 'none'")

    const runIdMatch = /var RUN_ID = "([^"]+)"/.exec(iframe.getAttribute('srcdoc') ?? '')
    const runId = runIdMatch?.[1]
    expect(runId).toBeTruthy()

    // Forged message from wrong source or mismatched runId must be ignored
    act(() => {
      window.dispatchEvent(
        new MessageEvent('message', {
          source: window,
          data: { type: 'prism4-playground-log', runId, level: 'log', text: 'forged-source' },
        }),
      )
      window.dispatchEvent(
        new MessageEvent('message', {
          source: iframe.contentWindow,
          data: { type: 'prism4-playground-log', runId: 'wrong-id', level: 'log', text: 'forged-id' },
        }),
      )
    })
    expect(screen.queryByText('forged-source')).toBeNull()
    expect(screen.queryByText('forged-id')).toBeNull()

    // Valid postMessage from the active iframe & runId is rendered
    act(() => {
      window.dispatchEvent(
        new MessageEvent('message', {
          source: iframe.contentWindow,
          data: { type: 'prism4-playground-log', runId, level: 'log', text: 'Total: 5' },
        }),
      )
      window.dispatchEvent(
        new MessageEvent('message', {
          source: iframe.contentWindow,
          data: { type: 'prism4-playground-done', runId },
        }),
      )
    })

    expect(screen.getByText('Total: 5')).toBeDefined()

    fireEvent.click(screen.getByRole('button', { name: 'Clear Output' }))
    expect(screen.queryByText('Total: 5')).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Reset Code' }))
    expect(editor.value).toBe(SAMPLE_JS.initialCode)
  })

  it('aborts hanging runs after 1500ms timeout and renders live HTML preview sandbox', () => {
    render(<CodePlayground example={SAMPLE_HTML} english theme="light" />)

    fireEvent.click(screen.getByRole('button', { name: 'Run Code' }))
    const preview = screen.getByTitle<HTMLIFrameElement>('Live preview: Live HTML Sample')
    expect(preview.getAttribute('sandbox')).toBe('allow-scripts')
    expect(preview.getAttribute('srcdoc')).toContain('<p>Hello PRISM4</p>')

    act(() => {
      vi.advanceTimersByTime(1550)
    })

    expect(screen.getByText('Execution timed out after 1500ms.')).toBeDefined()
  })
})
