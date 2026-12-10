import { Button } from "@deckjam/ui/components/button";
import { Suspense, useEffect, useState } from "react";
import { Link, Route, Routes, useMatch, useParams } from "react-router";
import { LibraryPage } from "../modules/library";
import { NewDraft, StudioEditor } from "../modules/studio";
import { StudioChoice } from "../modules/studio-choice";
import { StudioFileActions } from "../modules/studio-files";
import { choice, library, studio, studioPath, tags } from "./studio";

const technicalPath = "/verificacao";
const editorPath = "/studio/:id";
const libraryPath = "/library";

function StudioContentRoute() {
  const { id = "" } = useParams();
  return (
    <StudioEditor key={id} id={id} studio={studio} tags={tags} backTo="/" />
  );
}

export function App() {
  const [dark, setDark] = useState(false);
  const editor = useMatch(editorPath);
  const studioHome = useMatch("/");
  const libraryHome = useMatch(libraryPath);
  const layout =
    studioHome || libraryHome
      ? "max-w-6xl px-4 py-8 sm:px-6 sm:py-12"
      : `${editor ? "max-w-5xl" : "max-w-xl"} px-6 py-12`;

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <main className={`mx-auto grid gap-6 ${layout}`}>
      <Routes>
        <Route
          path="/"
          element={
            <section className="grid gap-4">
              <header className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-heading text-3xl font-bold">Studio</h1>
                  <p className="text-sm text-muted-foreground">Content Deck</p>
                  <nav aria-label="Áreas" className="text-sm">
                    <Link
                      className="underline underline-offset-4"
                      to={libraryPath}
                    >
                      Library
                    </Link>
                  </nav>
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
        <Route path={editorPath} element={<StudioContentRoute />} />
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
  );
}
