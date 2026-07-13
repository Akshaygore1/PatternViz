import { useEffect, useRef } from "react";
import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
import { javascript } from "@codemirror/lang-javascript";
import { EditorState } from "@codemirror/state";
import { EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter } from "@codemirror/view";

export function CodeEditor({ value, onChange, onRun, onSubmit }: {
  value: string;
  onChange: (value: string) => void;
  onRun: () => void;
  onSubmit: () => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const callbacks = useRef({ onChange, onRun, onSubmit });
  callbacks.current = { onChange, onRun, onSubmit };

  useEffect(() => {
    if (!host.current) return;
    const editor = new EditorView({
      parent: host.current,
      state: EditorState.create({
        doc: value,
        extensions: [
          lineNumbers(),
          highlightActiveLine(),
          highlightActiveLineGutter(),
          history(),
          javascript(),
          EditorView.lineWrapping,
          keymap.of([
            { key: "Mod-Enter", run: () => { callbacks.current.onSubmit(); return true; } },
            { key: "Alt-r", run: () => { callbacks.current.onRun(); return true; } },
            ...defaultKeymap,
            ...historyKeymap,
          ]),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) callbacks.current.onChange(update.state.doc.toString());
          }),
          EditorView.theme({
            "&": { height: "100%", minHeight: "27rem", background: "var(--code-surface)", color: "var(--code-foreground)" },
            ".cm-content": { padding: "1rem 0", caretColor: "var(--signal-cyan)", fontFamily: "var(--font-geist-mono)", fontSize: "13px", lineHeight: "1.7" },
            ".cm-gutters": { background: "var(--code-gutter)", color: "var(--muted-foreground)", border: "none", paddingLeft: "0.35rem" },
            ".cm-activeLine, .cm-activeLineGutter": { background: "color-mix(in oklch, var(--primary) 9%, transparent)" },
            ".cm-selectionBackground, &.cm-focused .cm-selectionBackground": { background: "color-mix(in oklch, var(--primary) 28%, transparent)" },
            "&.cm-focused": { outline: "none" },
          }),
        ],
      }),
    });
    view.current = editor;
    return () => { editor.destroy(); view.current = null; };
    // The view owns its document after mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const editor = view.current;
    if (!editor) return;
    const current = editor.state.doc.toString();
    if (current === value) return;
    editor.dispatch({ changes: { from: 0, to: current.length, insert: value } });
  }, [value]);

  return <div ref={host} className="min-h-[27rem] overflow-hidden" aria-label="JavaScript solution editor" />;
}
