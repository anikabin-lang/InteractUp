import { Plus } from 'lucide-react'
import { type CSSProperties, useEffect, useRef, useState } from 'react'
import { ButtonLink } from '@/components/ui/Button.tsx'
import { VoiceHeading } from '@/components/ui/VoiceHeading.tsx'
import { type ChapterId, chapterById, chapters } from '@/data/chapters.ts'
import { type Initiative, initiatives } from '@/data/initiatives.ts'
import { useNear } from '@/hooks/useNear.ts'
import { onOpenInitiative } from '@/lib/openInitiative.ts'
import { holdInPlace } from '@/lib/viewport.ts'

type Filter = ChapterId | 'all'

export function Explorer() {
  const [filter, setFilter] = useState<Filter>('all')
  const [open, setOpen] = useState<string | null>('core')
  const root = useRef<HTMLElement>(null)
  const near = useNear(root)
  useEffect(
    () =>
      onOpenInitiative((id) => {
        setFilter('all')
        setOpen(id)
      }),
    [],
  )
  const shown = initiatives.filter((i) => filter === 'all' || i.chapter === filter)
  const chapter = filter === 'all' ? null : chapterById[filter]

  const choose = (f: Filter) => {
    setFilter(f)
    setOpen(initiatives.find((i) => f === 'all' || i.chapter === f)?.id ?? null)
  }

  return (
    <section id="initiatives" ref={root} aria-labelledby="initiatives-title" className="wrap py-(--section)">
      <VoiceHeading id="initiatives-title" className="max-w-[14ch]">
        Thirteen initiatives to choose from
      </VoiceHeading>

      <div className="verbs" role="group" aria-label="Filter initiatives">
        <button type="button" aria-pressed={filter === 'all'} onClick={() => choose('all')} style={{ '--field': 'var(--color-ink)', '--on': 'var(--color-chalk)' } as CSSProperties}>
          All
        </button>
        {chapters.map((c) => (
          <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => choose(c.id)} style={{ '--field': c.field, '--on': c.on } as CSSProperties}>
            {c.verb}
            <span className="verb-up"> up</span>
          </button>
        ))}
      </div>
      <p className="mt-5 min-h-[3.2em] max-w-[60ch] text-slate sm:min-h-[1.6em]" aria-live="polite">
        {chapter ? `${chapter.title}: ${shown.length} initiatives.` : 'All 13 initiatives. Pick a verb to narrow them down.'}
      </p>

      <ul className="mt-6 border-t-2 border-ink">
        {shown.map((i) => (
          <Row key={i.id} item={i} open={open === i.id} near={near} onToggle={() => setOpen(open === i.id ? null : i.id)} />
        ))}
      </ul>
    </section>
  )
}

function Row({ item, open, near, onToggle }: { item: Initiative; open: boolean; near: boolean; onToggle: () => void }) {
  const c = chapterById[item.chapter]
  return (
    <li id={`row-${item.id}`} className="row border-b-2 border-ink" data-open={open} style={{ '--field': c.field, '--on': c.on } as CSSProperties}>
      <h3>
        <button type="button" className="row-head" aria-expanded={open} aria-controls={`init-${item.id}`} onClick={(e) => { holdInPlace(e.currentTarget); onToggle() }}>
          <span className="row-name">{item.name}</span>
          <span className="row-focus">{item.focus}</span>
          <span className="row-cost">{item.cost}</span>
          <Plus className="row-icon size-6 shrink-0" aria-hidden="true" />
        </button>
      </h3>
      <div className="row-panel" id={`init-${item.id}`} inert={!open}>
        <div className="overflow-hidden">
          <div className="row-body">
            <img src={item.image} alt="" width={560} height={316} loading={near ? 'eager' : 'lazy'} className="bubble bg-ink/10 aspect-16/9 w-full object-cover" />
            <div>
              <p className="text-title font-medium">{item.description}</p>
              <p className="mt-4 max-w-[60ch] text-lead">{item.format}</p>
              <p className="mt-4 text-body">
                <strong className="font-semibold">{item.rhythmLabel}</strong>, under {c.title.toLowerCase()}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {item.actions.map((a, n) => (
                  <ButtonLink key={a.label} href={a.href} tone={n ? 'outline' : item.chapter === 'speak' ? 'marigold' : 'ink'}>
                    {a.label}
                  </ButtonLink>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}
