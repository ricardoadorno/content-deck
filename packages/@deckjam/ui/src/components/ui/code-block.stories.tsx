import preview from '../../../.storybook/preview'
import { useHighlightedCode } from '../../hooks/use-highlighted-code'
import { CodeBlock, CodeBlockContent, CodeBlockHeader, CodeBlockTitle, CodeBlockLine } from './code-block'

const meta = preview.meta({ component: CodeBlock })
export default meta

function Excerpt() {
  const sample = `const status = "em revisão"
console.log(status)`
  const lines = useHighlightedCode(sample, 'javascript')
  return (
    <CodeBlock className="max-w-72">
      <CodeBlockHeader><CodeBlockTitle>status.js</CodeBlockTitle></CodeBlockHeader>
      <CodeBlockContent lineNumbers wrap>
        {lines.map((line, index) => <CodeBlockLine key={index}>{line}</CodeBlockLine>)}
      </CodeBlockContent>
    </CodeBlock>
  )
}

export const Exemplo = meta.story({
  render: () => (
    <Excerpt />
  ),
})
