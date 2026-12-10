import { TooltipProvider } from "@deckjam/ui/components/tooltip";
import { useLiveQuery } from "dexie-react-hooks";
import { useEffect, useState } from "react";
import { localDay } from "../../packages/rfc3339";
import type { StudioContent, StudioStore } from "../studio";
import type { Tag, TagStore } from "../tags";
import { ChoiceList } from "./ChoiceList";
import { ChoiceSettings } from "./ChoiceSettings";
import { GeneralSearch } from "./GeneralSearch";
import { deriveLists, type ChoicePreferences } from "./choice-model";
import type { ChoiceStore } from "./choice-preferences";

function useLocalDay() {
  const [today, setToday] = useState(() => localDay(new Date()));
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function refresh() {
      clearTimeout(timer);
      const now = new Date();
      setToday(localDay(now));
      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0);
      timer = setTimeout(refresh, midnight.getTime() - now.getTime());
    }
    refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return today;
}

export function StudioChoice({
  studio,
  tags,
  choice,
  contentPath,
}: {
  studio: Pick<StudioStore, "list">;
  tags: Pick<TagStore, "list">;
  choice: ChoiceStore;
  contentPath: (id: string) => string;
}) {
  const data = useLiveQuery(async () => {
    try {
      const [contents, tagCatalog] = await Promise.all([
        studio.list(),
        tags.list(),
      ]);
      return { contents, tags: tagCatalog };
    } catch {
      return null;
    }
  }, [studio, tags]);
  const preferences = useLiveQuery(
    () => choice.read().catch(() => null),
    [choice],
  );

  if (data === null)
    return <p role="alert">Não foi possível ler o acervo do Studio.</p>;
  if (preferences === null)
    return <p role="alert">Não foi possível ler as preferências do Studio.</p>;
  if (!data || !preferences) return <p role="status">Carregando conteúdos…</p>;

  return (
    <ChoiceBoard
      {...data}
      preferences={preferences}
      choice={choice}
      contentPath={contentPath}
    />
  );
}

type PreferenceEdit = (value: ChoicePreferences) => ChoicePreferences;

function ChoiceBoard({
  contents,
  tags,
  preferences,
  choice,
  contentPath,
}: {
  contents: StudioContent[];
  tags: Tag[];
  preferences: ChoicePreferences;
  choice: ChoiceStore;
  contentPath: (id: string) => string;
}) {
  const today = useLocalDay();
  const [committed, setCommitted] = useState(preferences);
  const [writes, setWrites] = useState<PreferenceEdit[]>([]);
  const [failed, setFailed] = useState(false);
  // Keep input responsive while IndexedDB commits, applying each pending change
  // over the last confirmed document.
  const current = writes.reduce((value, edit) => edit(value), committed);
  const groups = deriveLists(contents, tags, current, today);

  function save(edit: PreferenceEdit) {
    setWrites((waiting) => [...waiting, edit]);
    setFailed(false);
    void choice
      .update(edit)
      .then(setCommitted)
      .catch(() => setFailed(true))
      .finally(() => {
        setWrites((waiting) => waiting.filter((pending) => pending !== edit));
      });
  }

  return (
    <TooltipProvider>
      <div className="editorial-overview" aria-label="Resumo do Studio">
        <span>
          <strong>
            {contents.filter((item) => item.status === "review").length}
          </strong>{" "}
          para revisão
        </span>
        <span>
          <strong>
            {contents.filter((item) => item.status === "draft").length}
          </strong>{" "}
          rascunhos em andamento
        </span>
      </div>
      <div className="flex flex-wrap items-center justify-end gap-2">
        <ChoiceSettings
          value={current}
          tags={tags}
          onSave={({ general, ...configuration }) =>
            save((value) => ({
              ...value,
              ...configuration,
              general: { ...value.general, ...general },
            }))
          }
        />
        {failed && (
          <p role="alert" className="text-sm text-error-text">
            Não foi possível salvar as preferências do Studio. Tente novamente.
          </p>
        )}
      </div>
      <div
        aria-label="Listas do Studio"
        className="grid min-w-0 gap-4 md:grid-cols-2"
      >
        {current.priority.map((id) => (
          <ChoiceList
            key={id}
            id={id}
            items={groups[id]}
            today={today}
            pageSize={current.lists[id].pageSize}
            statuses={current.lists[id].statuses}
            contentPath={contentPath}
          />
        ))}
        <ChoiceList
          id="general"
          items={groups.general}
          today={today}
          pageSize={current.general.pageSize}
          contentPath={contentPath}
        >
          <GeneralSearch
            value={current.general}
            tags={tags}
            onChange={(patch) =>
              save((value) => ({
                ...value,
                general: { ...value.general, ...patch },
              }))
            }
          />
        </ChoiceList>
      </div>
    </TooltipProvider>
  );
}
