import { Button } from "@deckjam/ui/components/button";
import { Calendar } from "@deckjam/ui/components/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@deckjam/ui/components/popover";
import { useState } from "react";
import { ptBR } from "react-day-picker/locale";
import type {
  StudioContent,
  StudioTransition as Transition,
} from "./studio-storage";

const actions = {
  draft: {
    action: "send-to-review",
    label: "Enviar para Revisão",
    dateLabel: "Data de revisão",
  },
  review: {
    action: "complete",
    label: "Concluir",
    dateLabel: "Data de publicação",
  },
  completed: {
    action: "reopen",
    label: "Reabrir para Revisão",
    dateLabel: "Nova data de revisão",
  },
} satisfies Record<
  StudioContent["status"],
  { action: Transition; label: string; dateLabel: string }
>;

const calendarLabels = {
  labelNext: () => "Próximo mês",
  labelPrevious: () => "Mês anterior",
};

function localDate(date: Date) {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function StudioTransition({
  status,
  busy,
  onSelect,
}: {
  status: StudioContent["status"];
  busy: boolean;
  onSelect: (action: Transition, date: string) => void;
}) {
  const [calendar, setCalendar] = useState({ status, open: false });
  if (calendar.status !== status) setCalendar({ status, open: false });
  const { action, label, dateLabel } = actions[status];

  return (
    <Popover
      open={calendar.status === status && calendar.open}
      onOpenChange={(next) => setCalendar({ status, open: next && !busy })}
    >
      <PopoverTrigger render={<Button disabled={busy} focusableWhenDisabled />}>
        {label}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-auto">
        <PopoverTitle>{dateLabel}</PopoverTitle>
        <Calendar
          mode="single"
          locale={ptBR}
          labels={calendarLabels}
          autoFocus
          onSelect={(day) => {
            if (!day || busy) return;
            setCalendar({ status, open: false });
            onSelect(action, localDate(day));
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
