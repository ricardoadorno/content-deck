import { syntaxTree } from "@codemirror/language";
import type { Range } from "@codemirror/state";
import {
  Decoration,
  EditorView,
  ViewPlugin,
  type ViewUpdate,
} from "@codemirror/view";

const hideMarker = Decoration.replace({});
const headingLines = [1, 2, 3, 4, 5, 6].map((level) =>
  Decoration.line({ class: `studio-markdown-heading-${level}` }),
);
const inlineStyles = new Map([
  ["StrongEmphasis", Decoration.mark({ tagName: "strong" })],
  ["Emphasis", Decoration.mark({ tagName: "em" })],
  ["Strikethrough", Decoration.mark({ tagName: "s" })],
  ["InlineCode", Decoration.mark({ tagName: "code" })],
  ["CodeText", Decoration.mark({ tagName: "code" })],
  ["Link", Decoration.mark({ class: "studio-markdown-link" })],
  ["QuoteMark", Decoration.mark({ class: "studio-markdown-symbol" })],
  ["ListMark", Decoration.mark({ class: "studio-markdown-symbol" })],
]);
const emphasisMarkers = new Set(["EmphasisMark", "StrikethroughMark"]);

function decorationsFor(view: EditorView) {
  const { doc, selection } = view.state;
  const decorations: Range<Decoration>[] = [];

  // Keep source reachable by the cursor and any selection that touches its line.
  const canHide = (from: number, to: number) => {
    const firstLine = doc.lineAt(from);
    const lastLine = doc.lineAt(to);
    return (
      firstLine.number === lastLine.number &&
      (!view.hasFocus ||
        !selection.ranges.some(
          (range) => range.from <= firstLine.to && range.to >= firstLine.from,
        ))
    );
  };

  syntaxTree(view.state).iterate({
    ...view.viewport,
    enter({ name, from, to, node }) {
      const headingLevel = /^(?:ATX|Setext)Heading([1-6])$/.exec(name);
      if (headingLevel) {
        const line = doc.lineAt(from);
        decorations.push(
          headingLines[Number(headingLevel[1]) - 1].range(line.from),
        );
      }

      const inlineStyle = inlineStyles.get(name);
      if (inlineStyle && from < to)
        decorations.push(inlineStyle.range(from, to));

      if (name === "Link") {
        const [opening, closingLabel] = node.getChildren("LinkMark");
        if (opening && closingLabel && canHide(from, to)) {
          decorations.push(
            hideMarker.range(opening.from, opening.to),
            hideMarker.range(closingLabel.from, to),
          );
        }
        return;
      }

      if (name === "HeaderMark") {
        const line = doc.lineAt(from);
        const leading = node.parent?.from === from;
        const start = leading
          ? from
          : from -
            (doc.sliceString(line.from, from).match(/[ \t]*$/)?.[0].length ??
              0);
        const end =
          to + (doc.sliceString(to, line.to).match(/^[ \t]*/)?.[0].length ?? 0);
        if (canHide(start, end)) decorations.push(hideMarker.range(start, end));
      } else if (
        (emphasisMarkers.has(name) ||
          (name === "CodeMark" && node.parent?.name === "InlineCode")) &&
        canHide(from, to)
      ) {
        decorations.push(hideMarker.range(from, to));
      }
    },
  });

  return Decoration.set(decorations, true);
}

export const markdownPresentation = ViewPlugin.fromClass(
  class {
    decorations;

    constructor(view: EditorView) {
      this.decorations = decorationsFor(view);
    }

    update(update: ViewUpdate) {
      if (
        update.docChanged ||
        update.selectionSet ||
        update.focusChanged ||
        update.viewportChanged ||
        syntaxTree(update.startState) !== syntaxTree(update.state)
      ) {
        this.decorations = decorationsFor(update.view);
      }
    }
  },
  { decorations: (plugin) => plugin.decorations },
);
