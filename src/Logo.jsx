// The mark: S and Ț set in Geist Bold. The comma under the T — the letter
// only Romanian has — is the one coloured element, in the accent. The same
// paths render the header mark, the favicons, the CV and the 3D hero.

export const MARK_INK = 'M35.50 1.60L35.50 1.60Q21.70 1.60 13.85 -5.20Q6.00 -12.00 5.20 -23.40L5.20 -23.40L20.50 -24.10Q21.40 -17.80 25.10 -14.40Q28.80 -11.00 35.70 -11.00L35.70 -11.00Q41.30 -11.00 44.45 -13.05Q47.60 -15.10 47.60 -19.20L47.60 -19.20Q47.60 -21.70 46.40 -23.55Q45.20 -25.40 41.80 -26.95Q38.40 -28.50 31.80 -30.00L31.80 -30.00Q22.70 -32.10 17.15 -34.70Q11.60 -37.30 9.10 -41.25Q6.60 -45.20 6.60 -51.20L6.60 -51.20Q6.60 -57.50 9.75 -62.35Q12.90 -67.20 18.90 -69.90Q24.90 -72.60 33.20 -72.60L33.20 -72.60Q42.00 -72.60 48.10 -69.50Q54.20 -66.40 57.60 -61.00Q61.00 -55.60 61.80 -48.60L61.80 -48.60L46.60 -47.80Q46.00 -53.30 42.55 -56.65Q39.10 -60.00 33.00 -60.00L33.00 -60.00Q27.80 -60.00 24.85 -57.70Q21.90 -55.40 21.90 -51.70L21.90 -51.70Q21.90 -49.10 23.20 -47.35Q24.50 -45.60 27.70 -44.30Q30.90 -43.00 36.70 -41.80L36.70 -41.80Q46.60 -39.80 52.30 -36.75Q58.00 -33.70 60.45 -29.50Q62.90 -25.30 62.90 -19.90L62.90 -19.90Q62.90 -13.30 59.55 -8.45Q56.20 -3.60 50.05 -1.00Q43.90 1.60 35.50 1.60ZM99.70 0.00L84.40 0.00L84.40 -58.20L63.20 -58.20L63.20 -71.00L121.00 -71.00L121.00 -58.20L99.70 -58.20L99.70 0.00Z'
export const MARK_COMMA = 'M92.60 25.30L83.80 25.30L89.00 16.50L85.50 16.50L85.50 4.90L98.50 4.90L98.50 15.40L92.60 25.30Z'
// glyph box in font units (y up is negative): x 5.2–121, y −72.6–25.3
export const MARK_BOX = { x: 5.2, y: -72.6, w: 115.8, h: 97.9 }

export default function Logo({ size = 28, tile = false, title = 'Sergiu Țigan', style }) {
  if (tile) {
    return (
      <svg viewBox='0 0 128 128' width={size} height={size} style={style} role='img' aria-label={title}>
        <rect width='128' height='128' rx='28' fill='var(--ink)' />
        <g transform='translate(13.5 86) scale(0.8)'>
          <path fill='var(--bg)' d={MARK_INK} />
          <path fill='var(--accent)' d={MARK_COMMA} />
        </g>
      </svg>
    )
  }
  return (
    <svg viewBox='4 -74 118 100' height={size} width={size * 1.18} style={style} role='img' aria-label={title}>
      <path fill='currentColor' d={MARK_INK} />
      <path fill='var(--accent)' d={MARK_COMMA} />
    </svg>
  )
}
