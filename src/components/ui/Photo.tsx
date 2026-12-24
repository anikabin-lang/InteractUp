interface Props {
  name: string
  alt: string
  sizes?: string
  className?: string
  eager?: boolean
}

/** Responsive photograph from /media/photos, in two widths. Fills its parent. */
export function Photo({ name, alt, sizes = '100vw', className = '', eager }: Props) {
  return (
    <img
      src={`/media/photos/${name}-800.webp`}
      srcSet={`/media/photos/${name}-800.webp 800w, /media/photos/${name}-1800.webp 1800w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`size-full object-cover ${className}`}
    />
  )
}
