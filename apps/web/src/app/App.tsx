import { Button } from "@deckjam/ui/components/button";
import { useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router";

const technicalPath = "/verificacao";

export function App() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <main className="mx-auto grid max-w-xl gap-6 px-6 py-12">
      <Routes>
        <Route
          path="/"
          element={
            <section className="grid gap-4">
              <h1 className="font-heading text-3xl font-bold">Content Deck</h1>
              <Link className="w-fit underline" to={technicalPath}>
                Verificação da interface
              </Link>
            </section>
          }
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
  );
}
