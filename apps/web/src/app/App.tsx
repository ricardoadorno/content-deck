import { Button } from "@deckjam/ui/components/button";
import { Suspense, useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useMatch, useParams } from "react-router";
import { LibraryPage } from "../modules/library";
import { NewDraft, StudioEditor } from "../modules/studio";
import { StudioChoice } from "../modules/studio-choice";
import { StudioFileActions } from "../modules/studio-files";
import { choice, library, studio, studioPath, tags } from "./studio";

const technicalPath = "/verificacao";
const editorPath = "/studio/:id";
const libraryPath = "/library";

function StudioContentRoute({
  registerExit,
}: {
  registerExit: (handler: ((to: string) => void) | null) => void;
}) {
  const { id = "" } = useParams();
  return (
    <StudioEditor
      key={id}
      id={id}
      studio={studio}
      tags={tags}
      registerExit={registerExit}
    />
  );
}

export function App() {
  const [dark, setDark] = useState(false);
  const exit = useRef<((to: string) => void) | null>(null);
  const registerExit = (handler: ((to: string) => void) | null) => {
    exit.current = handler;
  };
  const editor = useMatch(editorPath);
  const studioHome = useMatch("/");
  const libraryHome = useMatch(libraryPath);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="editorial-shell">
      <aside className="editorial-sidebar">
        <Link
          className="editorial-brand"
          to="/"
          onClick={(event) => {
            if (
              exit.current &&
              !event.metaKey &&
              !event.ctrlKey &&
              !event.shiftKey &&
              !event.altKey &&
              event.button === 0
            ) {
              event.preventDefault();
              exit.current("/");
            }
          }}
        >
          <span aria-hidden="true">C</span> content deck
        </Link>
        <nav aria-label="Áreas" className="editorial-nav">
          {[
            ["/", "Studio"],
            [libraryPath, "Library"],
          ].map(([path, label]) => (
            <Link
              key={path}
              to={path}
              aria-current={
                (path === "/" ? studioHome || editor : libraryHome)
                  ? "page"
                  : undefined
              }
              onClick={(event) => {
                if (
                  exit.current &&
                  !event.metaKey &&
                  !event.ctrlKey &&
                  !event.shiftKey &&
                  !event.altKey &&
                  event.button === 0
                ) {
                  event.preventDefault();
                  exit.current(path);
                }
              }}
            >
              {label}
            </Link>
          ))}
        </nav>
        <p className="editorial-sidebar-foot">Acervo neste dispositivo</p>
      </aside>
      <main className="editorial-main">
        <Routes>
          <Route
            path="/"
            element={
              <section className="grid gap-4">
                <header className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h1 className="font-heading text-3xl font-bold">Studio</h1>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <NewDraft studio={studio} contentPath={studioPath} />
                    <Suspense fallback={null}>
                      <StudioFileActions
                        studio={studio}
                        contentPath={studioPath}
                      />
                    </Suspense>
                  </div>
                </header>
                <Suspense fallback={<p role="status">Carregando Studio…</p>}>
                  <StudioChoice
                    studio={studio}
                    tags={tags}
                    choice={choice}
                    contentPath={studioPath}
                  />
                </Suspense>
                <Link className="w-fit underline" to={technicalPath}>
                  Verificação da interface
                </Link>
              </section>
            }
          />
          <Route
            path={libraryPath}
            element={
              <Suspense fallback={<p role="status">Carregando Library…</p>}>
                <LibraryPage store={library} tags={tags} />
              </Suspense>
            }
          />
          <Route
            path={editorPath}
            element={<StudioContentRoute registerExit={registerExit} />}
          />
          <Route
            path={technicalPath}
            element={
              <section className="grid gap-4">
                <h1 className="font-heading text-3xl font-bold">
                  Verificação da interface
                </h1>
                <Button
                  className="w-fit"
                  aria-pressed={dark}
                  onClick={() => setDark(!dark)}
                >
                  Tema escuro
                </Button>
                <Link className="w-fit underline" to="/">
                  Voltar ao início
                </Link>
              </section>
            }
          />
          <Route
            path="*"
            element={
              <section className="grid gap-4">
                <h1 className="font-heading text-3xl font-bold">
                  Página indisponível
                </h1>
                <Link className="w-fit underline" to="/">
                  Voltar ao início
                </Link>
              </section>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
