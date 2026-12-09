import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '#components/ui/card'
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from '#components/ui/chart'
import type { ChartConfig } from '#components/ui/chart'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '#components/ui/table'

const activity = [
  { week: '04 mai', opened: 8, completed: 6, pending: 15 },
  { week: '11 mai', opened: 13, completed: 9, pending: 19 },
  { week: '18 mai', opened: 7, completed: 11, pending: 15 },
  { week: '25 mai', opened: 12, completed: 8, pending: 19 },
  { week: '01 jun', opened: 10, completed: 14, pending: 15 },
]

const chartConfig = {
  opened: { label: 'Criadas', color: 'var(--chart-1)' },
  completed: { label: 'Concluídas', color: 'var(--chart-2)' },
  pending: { label: 'Em aberto', color: 'var(--chart-3)' },
} satisfies ChartConfig

type Series = keyof typeof chartConfig

function ChartValues({ heading, series }: { heading: string; series: readonly Series[] }) {
  return (
    <details className="w-full min-w-0">
      <summary className="w-fit cursor-pointer rounded-sm font-medium text-primary">Ver dados em tabela</summary>
      <Table className="mt-3">
        <TableCaption className="sr-only">{heading}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Semana</TableHead>
            {series.map((key) => <TableHead key={key} scope="col" className="text-end">{chartConfig[key].label}</TableHead>)}
          </TableRow>
        </TableHeader>
        <TableBody>
          {activity.map((row) => (
            <TableRow key={row.week}>
              <TableCell>{row.week}</TableCell>
              {series.map((key) => <TableCell key={key} className="text-end tabular-nums">{row[key]}</TableCell>)}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </details>
  )
}

export function WeeklyDeliveriesChart() {
  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle><h3 className="type-title">Entregas por semana</h3></CardTitle>
        <CardDescription>Volume de entregas criadas e concluídas nas últimas cinco semanas.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-56 w-full sm:h-64">
          <BarChart accessibilityLayer aria-label="Entregas criadas e concluídas por semana" data={activity}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="week" tick={{ fill: 'var(--muted-foreground)' }} tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis width={24} tick={{ fill: 'var(--muted-foreground)' }} tickLine={false} axisLine={false} allowDecimals={false} />
            <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
            <ChartLegend itemSorter={(item) => item.dataKey === 'opened' ? 0 : 1} content={<ChartLegendContent />} />
            <Bar dataKey="opened" fill="var(--color-opened)" radius={[4, 4, 0, 0]} maxBarSize={28} isAnimationActive={false} />
            <Bar dataKey="completed" fill="var(--color-completed)" radius={[4, 4, 0, 0]} maxBarSize={28} isAnimationActive={false} />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter><ChartValues heading="Dados de entregas por semana" series={['opened', 'completed']} /></CardFooter>
    </Card>
  )
}

export function OpenDeliveriesChart() {
  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle><h3 className="type-title">Entregas em aberto</h3></CardTitle>
        <CardDescription>Total pendente no fim de cada semana.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-56 w-full sm:h-64">
          <LineChart accessibilityLayer aria-label="Entregas em aberto por semana" data={activity}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="week" tick={{ fill: 'var(--muted-foreground)' }} tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis width={24} tick={{ fill: 'var(--muted-foreground)' }} tickLine={false} axisLine={false} allowDecimals={false} domain={[0, 'auto']} />
            <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
            <Line dataKey="pending" stroke="var(--color-pending)" strokeWidth={3}
              dot={{ r: 3, fill: 'var(--color-pending)' }} activeDot={{ r: 5 }} isAnimationActive={false} />
          </LineChart>
        </ChartContainer>
      </CardContent>
      <CardFooter><ChartValues heading="Dados de entregas em aberto" series={['pending']} /></CardFooter>
    </Card>
  )
}

export default function ActivityCharts() {
  return (
    <div className="grid min-w-0 gap-4 md:grid-cols-2">
      <WeeklyDeliveriesChart />
      <OpenDeliveriesChart />
    </div>
  )
}
