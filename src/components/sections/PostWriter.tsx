import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { Button, ButtonLink } from '@/components/ui/Button.tsx'
import { LinkedInIcon } from '@/components/ui/Icons.tsx'
import { achievements, type AchievementId, draftPost } from '@/lib/post.ts'

/** Turns a win into a short LinkedIn draft. The visitor edits, copies and posts it. */
export function PostWriter() {
  const [id, setId] = useState<AchievementId>('fluency')
  const [detail, setDetail] = useState('')
  const [edited, setEdited] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const text = edited ?? draftPost(id, detail)

  const change = (fn: () => void) => {
    fn()
    setEdited(null)
    setCopied(false)
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      window.prompt('Copy your post:', text)
    }
  }

  return (
    <div className="on-dark bg-ink text-chalk">
      <div className="wrap grid gap-10 py-[clamp(4rem,8vw,8rem)] lg:grid-cols-[1fr_1.2fr] lg:gap-[clamp(3rem,7vw,8rem)]">
        <div>
          <h3 className="display text-[clamp(1.75rem,2.9vw,2.9rem)] leading-none">Tell people about it</h3>
          <p className="mt-5 max-w-[44ch] text-lead">Pick what you did, add one sentence in your own words, and take a LinkedIn draft with you.</p>
          <div className="mt-8 grid gap-5">
            <label className="field">
              What did you do?
              <select value={id} onChange={(e) => change(() => setId(e.target.value as AchievementId))}>
                {achievements.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              What happened, in one sentence?
              <input value={detail} maxLength={180} placeholder="My topic was pineapple on pizza" onChange={(e) => change(() => setDetail(e.target.value))} />
            </label>
          </div>
        </div>
        <div className="post">
          <label className="font-semibold" htmlFor="post-draft">
            Your draft, ready to edit
          </label>
          <textarea
            id="post-draft"
            value={text}
            rows={9}
            onChange={(e) => {
              setEdited(e.target.value)
              setCopied(false)
            }}
          />
          <div className="flex flex-wrap gap-3">
            <Button onClick={copy}>
              {copied ? <Check className="size-5" aria-hidden="true" /> : <Copy className="size-5" aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy the post'}
            </Button>
            <ButtonLink tone="outline" href="https://www.linkedin.com/feed/">
              <LinkedInIcon /> Open LinkedIn
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  )
}
