import { useLayoutEffect, useRef, useState } from 'react'
import { Alert, AlertDescription } from '@deckjam/ui/components/alert'
import { baseKeymap, chainCommands } from 'prosemirror-commands'
import { history, redo, undo } from 'prosemirror-history'
import { InputRule, inputRules, textblockTypeInputRule, undoInputRule, wrappingInputRule } from 'prosemirror-inputrules'
import { keymap } from 'prosemirror-keymap'
import { Fragment, Schema, Slice, type MarkType, type Node } from 'prosemirror-model'
import { bulletList, listItem, splitListItem } from 'prosemirror-schema-list'
import { EditorState, type Command } from 'prosemirror-state'
import { EditorView } from 'prosemirror-view'
import 'prosemirror-view/style/prosemirror.css'
import type { StudioBody } from './artifacts'
import './StudioEditor.css'

const schema = new Schema({
  nodes: {
    doc: { content: 'block+' },
    paragraph: {
      content: 'inline*',
      group: 'block',
      parseDOM: [{ tag: 'p', preserveWhitespace: 'full' }],
      toDOM: () => ['p', 0],
    },
    heading: {
      attrs: {
        level: {
          default: 1,
          validate(level) {
            if (level !== 1 && level !== 2 && level !== 3) throw new RangeError('Invalid heading level')
          },
        },
      },
      content: 'inline*',
      group: 'block',
      defining: true,
      parseDOM: [
        { tag: 'h1', attrs: { level: 1 }, preserveWhitespace: 'full' },
        { tag: 'h2', attrs: { level: 2 }, preserveWhitespace: 'full' },
        { tag: 'h3', attrs: { level: 3 }, preserveWhitespace: 'full' },
      ],
      toDOM: node => ['h' + node.attrs.level, 0],
    },
    bullet_list: { ...bulletList, content: 'list_item+', group: 'block' },
    list_item: { ...listItem, content: 'paragraph block*' },
    text: { group: 'inline' },
    hard_break: {
      inline: true,
      group: 'inline',
      selectable: false,
      parseDOM: [{ tag: 'br' }],
      toDOM: () => ['br'],
    },
  },
  marks: {
    em: { inclusive: false, parseDOM: [{ tag: 'em' }, { tag: 'i' }], toDOM: () => ['em', 0] },
    strong: { inclusive: false, parseDOM: [{ tag: 'strong' }, { tag: 'b' }], toDOM: () => ['strong', 0] },
  },
})

/** Return null if opening and serializing the document would discard information. */
export function projectStudioBody(document: Record<string, unknown>): string | null {
  try {
    const doc = schema.nodeFromJSON(document)
    if (doc.type !== schema.topNodeType) return null
    doc.check()
    const canonical = (value: unknown): unknown => Array.isArray(value) ? value.map(canonical)
      : value !== null && typeof value === 'object'
        ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([key, item]) => [key, canonical(item)]))
        : value
    if (JSON.stringify(canonical(doc.toJSON())) !== JSON.stringify(canonical(document))) return null
    return doc.textBetween(0, doc.content.size, '\n', '\n')
  } catch { return null }
}

function paragraphs(text: string) {
  return text.split('\n').map(line => schema.nodes.paragraph.create(null, line ? schema.text(line) : undefined))
}

function initialDocument(content: string, body: StudioBody | undefined) {
  if (body) {
    try {
      const doc = schema.nodeFromJSON(body.document)
      if (body.version !== 1 || doc.type !== schema.topNodeType) throw new RangeError('Invalid Studio document')
      doc.check()
      return { doc, editable: true }
    } catch {
      return { doc: schema.topNodeType.create(null, paragraphs(content)), editable: false }
    }
  }
  return { doc: schema.topNodeType.create(null, paragraphs(content)), editable: true }
}

function markRule(pattern: RegExp, mark: MarkType, delimiterLength: number) {
  return new InputRule(pattern, (state, match, start, end, input) => {
    const [syntax, text] = match
    if (!text || text.trim() !== text) return null
    const inputStart = start + syntax.length - input.length
    const textStart = start + delimiterLength
    const textEnd = textStart + text.length
    const activeMarks = state.storedMarks ?? state.doc.resolve(inputStart).marks()
    const newMark = mark.create()
    const formatted: Node[] = []
    if (textStart < inputStart) {
      const existing = state.doc.slice(textStart, Math.min(textEnd, inputStart)).content
      existing.forEach(node => formatted.push(node.mark(newMark.addToSet(node.marks))))
    }
    if (textEnd > inputStart) {
      const inserted = input.slice(Math.max(0, textStart - inputStart), textEnd - inputStart)
      formatted.push(schema.text(inserted, newMark.addToSet(activeMarks)))
    }
    return state.tr.replaceWith(start, end, formatted).setStoredMarks(activeMarks)
  })
}

const markdown = inputRules({
  rules: [
    textblockTypeInputRule(/^(#{1,3}) $/, schema.nodes.heading, match => ({ level: match[1].length })),
    wrappingInputRule(/^- $/, schema.nodes.bullet_list),
    markRule(/(?<![*\\])\*\*([^*\n\ufffc]+)\*\*$/, schema.marks.strong, 2),
    markRule(/(?<![*\\])\*([^*\n\ufffc]+)\*$/, schema.marks.em, 1),
  ],
})

const addLineBreak: Command = (state, dispatch) => {
  if (dispatch) dispatch(state.tr.replaceSelectionWith(schema.nodes.hard_break.create()).scrollIntoView())
  return true
}

const undoFormatting: Command = (state, dispatch) => undoInputRule(
  state,
  dispatch && (transaction => dispatch(transaction.setMeta('addToHistory', false))),
)

type StudioEditorProps = {
  content: string
  body?: StudioBody
  onChange: (content: string, body: StudioBody) => void
}

export function StudioEditor({ content, body, onChange }: StudioEditorProps) {
  const host = useRef<HTMLDivElement>(null)
  const onChangeRef = useRef(onChange)
  const [initial] = useState(() => initialDocument(content, body))

  useLayoutEffect(() => { onChangeRef.current = onChange }, [onChange])
  useLayoutEffect(() => {
    if (!host.current) return
    const view = new EditorView(host.current, {
      state: EditorState.create({
        doc: initial.doc,
        plugins: [
          markdown,
          history(),
          keymap({
            Backspace: undoFormatting,
            'Mod-z': chainCommands(undoFormatting, undo),
            'Mod-Shift-z': redo,
            'Mod-y': redo,
            Enter: splitListItem(schema.nodes.list_item),
            'Shift-Enter': addLineBreak,
          }),
          keymap(baseKeymap),
        ],
      }),
      attributes: {
        role: 'textbox',
        'aria-label': 'Conteúdo',
        'aria-multiline': 'true',
        ...(initial.editable ? {} : { 'aria-readonly': 'true', tabindex: '0' }),
      },
      editable: () => initial.editable,
      handlePaste(editor, event) {
        if (!event.clipboardData?.types.includes('text/plain')) return false
        const text = event.clipboardData.getData('text/plain').replace(/\r\n?/g, '\n')
        const slice = Slice.maxOpen(Fragment.fromArray(paragraphs(text)))
        editor.dispatch(editor.state.tr.replaceSelection(slice).setMeta('paste', true).scrollIntoView())
        return true
      },
      dispatchTransaction(transaction) {
        const previous = view.state
        const next = previous.apply(transaction)
        view.updateState(next)
        if (initial.editable && !previous.doc.eq(next.doc)) {
          const text = next.doc.textBetween(0, next.doc.content.size, '\n', '\n')
          onChangeRef.current(text, { version: 1, document: next.doc.toJSON() })
        }
      },
    })
    return () => view.destroy()
  }, [initial])

  return (
    <div className="studio-writing-body">
      {!initial.editable && (
        <Alert variant="destructive" role="alert">
          <AlertDescription>Não foi possível abrir a formatação. O texto está disponível apenas para leitura.</AlertDescription>
        </Alert>
      )}
      <div ref={host} />
    </div>
  )
}
