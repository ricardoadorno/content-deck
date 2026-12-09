import { useId } from 'react'
import { Search, X } from 'lucide-react'
import { Button } from '#components/ui/button'
import { Input } from '#components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '#components/ui/select'

interface SearchToolbarProps {
  searchLabel: string
  filterLabel: string
  query: string
  onQueryChange: (query: string) => void
  filter: string
  onFilterChange: (filter: string) => void
  options: { value: string; label: string }[]
  onClear: () => void
}

export function SearchToolbar({ searchLabel, filterLabel, query, onQueryChange, filter, onFilterChange, options, onClear }: SearchToolbarProps) {
  const searchId = useId()
  const filterId = useId()
  const filterLabelId = useId()

  return (
    <div role="search" aria-label={searchLabel} className="flex flex-wrap items-center gap-3">
      <div className="relative flex-1 basis-56">
        <label className="sr-only" htmlFor={searchId}>{searchLabel}</label>
        <Search aria-hidden="true" className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input id={searchId} type="search" placeholder={searchLabel} className="w-full ps-9" value={query} onChange={(event) => onQueryChange(event.target.value)} />
      </div>
      <label id={filterLabelId} htmlFor={filterId} className="sr-only">{filterLabel}</label>
      <Select items={options} value={filter} onValueChange={(value) => { if (value !== null) onFilterChange(value) }}>
        <SelectTrigger id={filterId} aria-labelledby={filterLabelId} className="min-w-36 sm:min-w-42">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {options.map(({ value, label }) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
          </SelectGroup>
        </SelectContent>
      </Select>
      <Button variant="ghost" onClick={onClear} disabled={!query && filter === options[0]?.value}>
        <X data-icon="inline-start" aria-hidden="true" /> Limpar
      </Button>
    </div>
  )
}
