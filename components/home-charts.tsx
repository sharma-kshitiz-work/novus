'use client'

import { useMemo, useState } from 'react'
import { Check, TrendUp01 } from '@untitledui/icons'
import { Area, CartesianGrid, ComposedChart, Dot, Line, PolarAngleAxis, RadialBar, RadialBarChart, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartTooltip, type ChartConfig } from '@/components/ui/chart'
import type { PreviewState } from '@/components/empower-dashboard'

const chartConfig = {
  progress: { label: 'Learning time', color: 'var(--chart-1)' },
  completed: { label: 'Goal met', color: 'var(--chart-2)' },
  total: { label: 'Learning time', color: 'var(--chart-3)' },
} satisfies ChartConfig

const weeks = [
  { date: '14 Sep', minutes: 50 }, { date: '21 Sep', minutes: 45 }, { date: '28 Sep', minutes: 30 }, { date: '5 Oct', minutes: 55 },
  { date: '12 Oct', minutes: 60 }, { date: '19 Oct', minutes: 0 }, { date: '26 Oct', minutes: 35 }, { date: '2 Nov', minutes: 50 },
  { date: '9 Nov', minutes: 70 }, { date: '16 Nov', minutes: 45 }, { date: '23 Nov', minutes: 40 }, { date: '30 Nov', minutes: 32 },
]

export function GoalRing({ minutes, met }: { minutes: number; met: boolean }) {
  return <div className="home-goal-ring" role="img" aria-label={`${minutes} minutes of 45 this week`}>
    <ChartContainer config={chartConfig} className="home-ring-chart" initialDimension={{ width: 112, height: 112 }}>
      <RadialBarChart data={[{ progress: Math.min(100, minutes / 45 * 100), fill: met ? 'var(--color-completed)' : 'var(--color-progress)' }]} innerRadius={48} outerRadius={56} startAngle={90} endAngle={-270}>
        <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
        <RadialBar dataKey="progress" background={{ fill: 'var(--wash)' }} barSize={8} cornerRadius={8} isAnimationActive={false} />
      </RadialBarChart>
    </ChartContainer>
    <div className="home-ring-center">{met ? <><Check size={20} aria-hidden="true" /><strong>52 min</strong></> : <><strong>{minutes}<small>min</small></strong><span>of 45 min</span></>}</div>
  </div>
}

function formatTotal(minutes: number) { const hours = Math.floor(minutes / 60); const rest = minutes % 60; return hours ? `${hours} h${rest ? ` ${rest} min` : ''}` : `${rest} min` }

type TooltipProps = { active?: boolean; payload?: readonly { payload?: { date: string; minutes: number; isCurrent: boolean } }[] }
function ProgressTooltip({ active, payload }: TooltipProps) {
  const point = payload?.[0]?.payload
  if (!active || !point) return null
  return <div className="home-chart-tooltip">{point.minutes} min {point.isCurrent ? 'this week' : 'that week'}</div>
}

export function HomeLearningProgress({ state }: { state: PreviewState }) {
  const [windowSize, setWindowSize] = useState<4 | 12>(12)
  const isNew = state === 'new'
  const isMet = state === 'goal-met'
  const values = useMemo(() => {
    const source = weeks.map((week, index) => ({ ...week, minutes: index === 11 && isMet ? 52 : week.minutes }))
    const selected = windowSize === 4 ? source.slice(-4) : source
    let total = 0
    return selected.map((week, index) => {
      total += week.minutes
      return { ...week, total, solid: index === selected.length - 1 ? null : total, dashed: index >= selected.length - 2 ? total : null, isCurrent: index === selected.length - 1 }
    })
  }, [windowSize, isMet])
  const total = isNew ? 0 : values[values.length - 1].total
  return <section className="panel learning-progress"><div className="progress-card-header"><div><h2>Learning progress</h2><p>Your total learning time</p></div><label className="sr-only" htmlFor="home-progress-window">Choose learning progress time range</label><select id="home-progress-window" className="progress-range" value={windowSize} onChange={event => setWindowSize(Number(event.target.value) as 4 | 12)}><option value={12}>Last 12 weeks</option><option value={4}>Last 4 weeks</option></select></div>
    <div className="progress-total-row"><strong className="progress-total">{formatTotal(total)}</strong>{!isNew && <span className="progress-week-pill"><TrendUp01 size={15} aria-hidden="true" />+{isMet ? 52 : 32} min this week</span>}</div>
    {isNew ? <p className="home-progress-empty">Your learning time will show here after your first week.</p> : <figure className="progress-figure"><figcaption className="sr-only">You have learned {formatTotal(total)} in the last {windowSize} weeks.</figcaption><ChartContainer config={chartConfig} className="home-line-chart"><ComposedChart accessibilityLayer data={values} margin={{ top: 25, right: 20, left: 0, bottom: 5 }}><CartesianGrid vertical={false} stroke="var(--line)" /><XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={10} minTickGap={25} /><YAxis tickLine={false} axisLine={false} width={42} domain={[0, windowSize === 4 ? 240 : 540]} ticks={windowSize === 4 ? [0, 60, 120, 180, 240] : [0, 180, 360, 540]} tickFormatter={value => value === 0 ? '0' : `${value / 60} h`} /><ChartTooltip cursor={false} defaultIndex={values.length - 1} content={<ProgressTooltip />} /><Area type="linear" dataKey="total" stroke="none" fill="var(--color-total)" fillOpacity={0.08} isAnimationActive={false} /><Line type="linear" dataKey="solid" stroke="var(--color-total)" strokeWidth={2} dot={{ r: 3, fill: 'var(--color-total)', stroke: 'var(--color-total)' }} activeDot={{ r: 6 }} isAnimationActive={false} /><Line type="linear" dataKey="dashed" stroke="var(--color-total)" strokeWidth={2} strokeDasharray="5 5" dot={props => <Dot key={props.index} cx={props.cx} cy={props.cy} r={props.index === values.length - 1 ? 6 : 3} fill={props.index === values.length - 1 ? 'var(--surface)' : 'var(--color-total)'} stroke="var(--color-total)" strokeWidth={2} />} activeDot={{ r: 6, fill: 'var(--surface)', stroke: 'var(--color-total)', strokeWidth: 2 }} isAnimationActive={false} /></ComposedChart></ChartContainer></figure>}
  </section>
}
