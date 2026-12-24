/** Brand marks that Lucide does not ship, plus the InteractUp bubble mark redrawn from the official logo. */
export const BubbleMark = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 48 40" className={className} aria-hidden="true" fill="none">
    <path
      d="M31.500 11.500C39 12.300 45 17.600 45 24c0 3.500-1.800 6.600-4.600 8.900L41.500 39l-6.700-3.200c-5.200.9-10.500-.6-13.600-3.600"
      stroke="currentColor"
      strokeWidth="2.800"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
    <path
      d="M18 2C9.200 2 2 7.600 2 14.700c0 4 2.200 7.500 5.700 9.800L6.400 31.500l7.700-4.300c1.300.2 2.600.3 3.900.3 8.800 0 16-5.700 16-12.800S26.800 2 18 2z"
      fill="currentColor"
    />
    <g className="fill-(--dots)">
      <circle cx="11.500" cy="14.700" r="2.200" />
      <circle cx="18" cy="14.700" r="2.200" />
      <circle cx="24.500" cy="14.700" r="2.200" />
    </g>
  </svg>
)

export const LinkedInIcon = ({ className = 'size-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M4.980 3.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zM3 9.500h4V21H3zM9.500 9.500h3.800v1.600c.6-1 1.900-1.900 3.800-1.900 4 0 4.900 2.500 4.900 5.900V21h-4v-5.200c0-1.300 0-2.900-1.900-2.900s-2.100 1.400-2.100 2.800V21h-4.500z" />
  </svg>
)

export const InstagramIcon = ({ className = 'size-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.300" cy="6.700" r="0.600" fill="currentColor" />
  </svg>
)

export const WhatsAppIcon = ({ className = 'size-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.900" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 21l1.500-4.600A9 9 0 1 1 8 19.800z" />
    <path d="M9 8.200c-.6.500-.9 1.300-.6 2.200a8 8 0 0 0 5.200 5.200c.9.300 1.700 0 2.200-.6l-2-1.500-1 .7a6 6 0 0 1-3-3l.7-1z" fill="currentColor" strokeWidth="0.800" />
  </svg>
)
