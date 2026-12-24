import { useState } from 'react'
import { Button } from '@/components/ui/Button.tsx'
import { VoiceHeading } from '@/components/ui/VoiceHeading.tsx'
import { WhatsAppIcon } from '@/components/ui/Icons.tsx'
import { whatsappMessage } from '@/data/links.ts'
import { collegeBenefits, companyBenefits, type EnquiryKind, enquiryKinds } from '@/data/partners.ts'

type Side = 'colleges' | 'companies'
const sides: { id: Side; label: string }[] = [
  { id: 'colleges', label: 'For colleges' },
  { id: 'companies', label: 'For companies' },
]

export function Partner() {
  const [side, setSide] = useState<Side>('colleges')
  const [kind, setKind] = useState<EnquiryKind>('chapter')
  const pick = (s: Side) => {
    setSide(s)
    setKind(s === 'colleges' ? 'chapter' : 'project')
  }
  const benefits = side === 'colleges' ? collegeBenefits : companyBenefits

  return (
    <section id="partner" aria-labelledby="partner-title" className="wrap py-(--section)">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <VoiceHeading id="partner-title" className="lg:col-span-8">
          Bring InteractUp to your campus or company
        </VoiceHeading>
        <div role="tablist" aria-label="Partnership type" className="tabs lg:col-span-4 lg:justify-self-end">
          {sides.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              id={`tab-${s.id}`}
              aria-selected={side === s.id}
              aria-controls="partner-panel"
              tabIndex={side === s.id ? 0 : -1}
              onClick={() => pick(s.id)}
              onKeyDown={(e) => {
                if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return
                const other = side === 'colleges' ? 'companies' : 'colleges'
                pick(other)
                document.getElementById(`tab-${other}`)?.focus()
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div id="partner-panel" role="tabpanel" aria-labelledby={`tab-${side}`} className="mt-[clamp(2.5rem,5vw,5rem)] grid gap-x-[clamp(2.5rem,6vw,7rem)] gap-y-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div>
          <p className="max-w-[40ch] text-title font-medium">
            {side === 'colleges'
              ? 'Open an official InteractUp chapter, and your students get the community, the competitions and the field work without leaving campus.'
              : 'Give us a brief. Trained student cohorts carry it out across Indian cities, with structured reporting.'}
          </p>
          <dl className="mt-10 border-t-2 border-ink">
            {benefits.map((b) => (
              <div key={b.name} className="grid gap-1 border-b-2 border-ink/15 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <dt className="text-lg font-semibold leading-snug">{b.name}</dt>
                <dd className="text-slate">{b.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <EnquiryForm side={side} kind={kind} onKind={setKind} />
      </div>
    </section>
  )
}

/** Writes a WhatsApp message to the official number. Nothing is stored, and the visitor presses send. */
function EnquiryForm({ side, kind, onKind }: { side: Side; kind: EnquiryKind; onKind: (k: EnquiryKind) => void }) {
  const [form, setForm] = useState({ name: '', org: '', city: '', note: '' })
  const [opened, setOpened] = useState('')
  const field = (key: keyof typeof form) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [key]: e.target.value }),
  })
  const orgLabel = side === 'colleges' ? 'College or university' : 'Company or brand'

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const opener = enquiryKinds.find((k) => k.id === kind)!.opener
    const details = [
      `Name: ${form.name.trim()}`,
      `${orgLabel}: ${form.org.trim()}`,
      form.city.trim() && `City: ${form.city.trim()}`,
      form.note.trim() && `Details: ${form.note.trim()}`,
    ].filter(Boolean)
    const url = whatsappMessage(`${opener}\n\n${details.join('\n')}`)
    setOpened(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={submit} className="on-dark bubble-lg self-start bg-emerald p-[clamp(1.5rem,3vw,2.75rem)] text-chalk lg:sticky lg:top-24">
      <h3 className="display text-title">Start the conversation</h3>
      <p className="mt-3">Fill this in and we’ll write the WhatsApp message for you. You check it and press send.</p>
      <div className="mt-7 grid gap-5">
        <label className="field">
          What would you like to do?
          <select value={kind} onChange={(e) => onKind(e.target.value as EnquiryKind)}>
            {enquiryKinds.map((k) => (
              <option key={k.id} value={k.id}>
                {k.label}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          Your name
          <input required autoComplete="name" maxLength={80} {...field('name')} />
        </label>
        <label className="field">
          {orgLabel}
          <input required autoComplete="organization" maxLength={120} {...field('org')} />
        </label>
        <label className="field">
          City (optional)
          <input autoComplete="address-level2" maxLength={80} {...field('city')} />
        </label>
        <label className="field">
          Anything we should know? (optional)
          <textarea rows={3} maxLength={600} {...field('note')} />
        </label>
      </div>
      <Button tone="marigold" type="submit" className="mt-7 w-full">
        <WhatsAppIcon /> Open in WhatsApp
      </Button>
      <p className="mt-4" role="status">
        {opened && (
          <>
            Your message is ready. If WhatsApp did not open,{' '}
            <a className="link font-semibold" href={opened} target="_blank" rel="noopener noreferrer">
              open it here
            </a>
            .
          </>
        )}
      </p>
    </form>
  )
}
