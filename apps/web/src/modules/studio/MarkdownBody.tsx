import { markdown, markdownLanguage } from "@codemirror/lang-markdown";
import { EditorView } from "@codemirror/view";
import CodeMirror from "@uiw/react-codemirror";
import { markdownPresentation } from "./markdown-presentation";

const writingTheme = EditorView.theme({
  "&": {
    borderRadius: "var(--radius-control)",
    color: "var(--foreground)",
    fontSize: "1rem",
  },
  "&.cm-focused": { outline: "2px solid var(--ring)", outlineOffset: "2px" },
  ".cm-scroller": { fontFamily: "var(--font-sans)" },
  ".cm-content": { caretColor: "var(--foreground)", padding: "0.5rem 0" },
  ".cm-line": { padding: 0 },
  ".cm-placeholder": { color: "var(--muted-foreground)" },
  ".studio-markdown-heading-1, .studio-markdown-heading-2, .studio-markdown-heading-3, .studio-markdown-heading-4, .studio-markdown-heading-5, .studio-markdown-heading-6":
    {
      fontFamily: "var(--font-heading)",
      fontWeight: "700",
      lineHeight: "1.3",
    },
  ".studio-markdown-heading-1": { fontSize: "1.875rem" },
  ".studio-markdown-heading-2": { fontSize: "1.5rem" },
  ".studio-markdown-heading-3": { fontSize: "1.25rem" },
  ".studio-markdown-heading-4": { fontSize: "1.125rem" },
  ".studio-markdown-heading-6": { color: "var(--muted-foreground)" },
  code: {
    backgroundColor: "var(--muted)",
    borderRadius: "var(--radius-control)",
  },
  ".studio-markdown-link": { textDecoration: "underline" },
  ".studio-markdown-symbol": { color: "var(--muted-foreground)" },
});

const extensions = [
  markdown({ base: markdownLanguage, completeHTMLTags: false }),
  markdownPresentation,
  EditorView.lineWrapping,
  EditorView.contentAttributes.of({ "aria-label": "Corpo", tabindex: "0" }),
];

const basicSetup = {
  autocompletion: false,
  closeBrackets: false,
  foldGutter: false,
  highlightActiveLine: false,
  highlightActiveLineGutter: false,
  lineNumbers: false,
  syntaxHighlighting: false,
};

export default function MarkdownBody({
  value,
  onChange,
  readOnly,
}: {
  value: string;
  onChange: (value: string) => void;
  readOnly: boolean;
}) {
  return (
    <CodeMirror
      basicSetup={basicSetup}
      className="min-w-0"
      editable={!readOnly}
      extensions={extensions}
      indentWithTab={false}
      minHeight="12rem"
      onChange={onChange}
      placeholder="Comece a escrever"
      readOnly={readOnly}
      theme={writingTheme}
      value={value}
    />
  );
}
