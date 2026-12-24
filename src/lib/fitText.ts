export interface Fit {
  stretch: number
  size: number
  spacing: number
}

/**
 * Finds the width-axis value at which `text` fills `target` pixels.
 * Anybody runs from 50% to 150%, so most words fit without changing height.
 * Longer words also drop in size; very short ones pick up letter spacing.
 */
export function fitText(text: string, target: number, size: number, weight = 900): Fit {
  const probe = document.createElement('span')
  probe.textContent = text
  probe.style.cssText = `position:absolute;visibility:hidden;transition:none !important;white-space:nowrap;font-family:var(--font-display);font-weight:${weight};line-height:1`
  document.body.append(probe)
  // Condensed letters need a little air; wide ones can sit closer.
  const tracking = (stretch: number) => 0.012 - 0.032 * Math.min(1, Math.max(0, (stretch - 60) / 50))
  const width = (stretch: number, px: number) => {
    probe.style.letterSpacing = `${tracking(stretch)}em`
    probe.style.fontStretch = `${stretch}%`
    probe.style.fontSize = `${px}px`
    return probe.getBoundingClientRect().width
  }

  let fit: Fit
  const narrowest = width(50, size)
  const widest = width(150, size)
  if (narrowest > target) {
    fit = { stretch: 50, size: (size * target) / narrowest, spacing: tracking(50) }
  } else if (widest < target) {
    const extra = (target - widest) / Math.max(1, text.length - 1) / size
    fit = { stretch: 150, size, spacing: -0.02 + Math.min(extra, 0.06) }
  } else {
    let lo = 50
    let hi = 150
    for (let i = 0; i < 9; i++) {
      const mid = (lo + hi) / 2
      if (width(mid, size) > target) hi = mid
      else lo = mid
    }
    fit = { stretch: lo, size, spacing: tracking(lo) }
  }
  probe.remove()
  return fit
}
