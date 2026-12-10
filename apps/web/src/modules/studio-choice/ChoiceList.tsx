import { Badge } from "@deckjam/ui/components/badge";
import { Button } from "@deckjam/ui/components/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@deckjam/ui/components/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@deckjam/ui/components/table";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@deckjam/ui/components/tooltip";
import { useId, useState } from "react";
import { Link, useNavigate } from "react-router";
import { htmlLocalDay, instantDate } from "../../packages/rfc3339";
import type { StudioContent } from "../studio";
import {
  activity,
  listLabels,
  reviewUrgency,
  statusLabels,
  type ListId,
  type Status,
} from "./choice-model";

const civilFormat = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "UTC",
  dateStyle: "short",
});
const instantFormat = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short" });

function ItemLink({ item, path }: { item: StudioContent; path: string }) {
  const descriptionId = useId();
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const link = (
    <Link
      aria-describedby={tooltipOpen ? descriptionId : undefined}
      className="block min-w-0 rounded-sm break-words font-medium hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      to={path}
    >
      {item.title.trim() || "Sem título"}
    </Link>
  );
  if (!item.description.trim()) return link;
  return (
    <Tooltip open={tooltipOpen} onOpenChange={setTooltipOpen}>
      <TooltipTrigger render={link} />
      <TooltipContent
        id={descriptionId}
        role="tooltip"
        className="max-h-[min(24rem,70vh)] overflow-y-auto break-words whitespace-pre-wrap"
      >
        {item.description}
      </TooltipContent>
    </Tooltip>
  );
}

function ItemDate({ item, today }: { item: StudioContent; today: string }) {
  const civil =
    item.status === "review" ? item.reviewDate : item.publicationDate;
  const key = item.status === "draft" ? activity(item) : undefined;
  const instant = key && instantDate(key);
  const value = civil ? new Date(civil) : instant;
  if (!value) return <span aria-label="Data indisponível">—</span>;

  const urgency =
    item.status === "review" && civil ? reviewUrgency(civil, today) : undefined;
  const dateTime = civil ?? htmlLocalDay(value);
  const text = (civil ? civilFormat : instantFormat).format(value);
  const date = dateTime ? <time dateTime={dateTime}>{text}</time> : text;
  if (!urgency)
    return (
      <Badge className="editorial-date" data-date-status={item.status}>
        {date}
      </Badge>
    );
  return (
    <div className="grid justify-items-start gap-1">
      {date}
      <Badge variant={urgency === "overdue" ? "destructive" : "warning"}>
        {urgency === "overdue" ? "Vencido" : "Próximo"}
      </Badge>
    </div>
  );
}

export function ChoiceList({
  id,
  items,
  today,
  pageSize,
  statuses,
  contentPath,
  children,
}: {
  id: ListId;
  items: StudioContent[];
  today: string;
  pageSize: number;
  statuses?: Status[];
  contentPath: (id: string) => string;
  children?: React.ReactNode;
}) {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const pages = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(page, pages);
  if (page > pages) setPage(pages);
  const visible = items.slice((current - 1) * pageSize, current * pageSize);
  const label = listLabels[id];
  const onlyStatus = statuses?.length === 1 ? statuses[0] : undefined;
  const dateHeading =
    onlyStatus === "review"
      ? "Data de revisão"
      : onlyStatus === "completed"
        ? "Publicação"
        : "Data";

  return (
    <section
      aria-labelledby={`lista-studio-${id}`}
      data-list={id}
      className={`editorial-list grid min-w-0 content-start gap-3 ${id === "draft" || id === "general" ? "md:col-span-2" : ""}`}
    >
      <div className="editorial-list-heading">
        <h2
          className="font-heading text-lg font-semibold"
          id={`lista-studio-${id}`}
        >
          {label}
        </h2>
        <span>
          {items.length} {items.length === 1 ? "conteúdo" : "conteúdos"}
        </span>
      </div>
      {children}
      <Table aria-label={label} className="table-fixed">
        <TableHeader>
          <TableRow>
            <TableHead scope="col" className="whitespace-normal">
              Conteúdo
            </TableHead>
            <TableHead scope="col" className="w-19 whitespace-normal sm:w-24">
              Estado
            </TableHead>
            <TableHead scope="col" className="w-23 whitespace-normal sm:w-29">
              {dateHeading}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.map((item) => {
            const path = contentPath(item.id);
            return (
              <TableRow
                key={item.id}
                className="cursor-pointer focus-within:bg-muted/50"
                onClick={(event) => {
                  if (
                    event.defaultPrevented ||
                    (event.target instanceof Element &&
                      event.target.closest("a"))
                  )
                    return;
                  void navigate(path);
                }}
              >
                <TableCell className="whitespace-normal">
                  <ItemLink item={item} path={path} />
                </TableCell>
                <TableCell className="whitespace-normal">
                  {statusLabels[item.status]}
                </TableCell>
                <TableCell className="tabular-nums">
                  <ItemDate item={item} today={today} />
                </TableCell>
              </TableRow>
            );
          })}
          {!visible.length && (
            <TableRow>
              <TableCell
                colSpan={3}
                className="whitespace-normal text-muted-foreground"
              >
                Nenhum conteúdo nesta lista.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      {pages > 1 && (
        <Pagination aria-label={`Páginas de ${label}`}>
          <PaginationContent className="flex-wrap">
            <PaginationItem>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={current === 1}
                onClick={() => setPage(current - 1)}
              >
                Anterior
              </Button>
            </PaginationItem>
            <PaginationItem>
              <span
                className="px-1 text-sm text-muted-foreground"
                aria-live="polite"
              >
                {current} de {pages}
              </span>
            </PaginationItem>
            <PaginationItem>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={current === pages}
                onClick={() => setPage(current + 1)}
              >
                Próxima
              </Button>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </section>
  );
}
