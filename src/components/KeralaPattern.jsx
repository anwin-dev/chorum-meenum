/**
 * A subtle, tileable traditional Kerala-style pattern (kolam dots + a simple
 * mango/paisley curve) rendered as a low-opacity background layer. Pure CSS
 * background-image via an inline SVG data URI — no extra image asset needed,
 * and it scales cleanly at any section size.
 */
export default function KeralaPattern({ className = '', opacity = 0.08 }) {
  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'>
      <g fill='none' stroke='%23FFD54F' stroke-width='1.2'>
        <circle cx='20' cy='20' r='3' fill='%23FFD54F' stroke='none' />
        <circle cx='60' cy='20' r='3' fill='%23FFD54F' stroke='none' />
        <circle cx='100' cy='20' r='3' fill='%23FFD54F' stroke='none' />
        <circle cx='20' cy='60' r='3' fill='%23FFD54F' stroke='none' />
        <circle cx='60' cy='60' r='3' fill='%23FFD54F' stroke='none' />
        <circle cx='100' cy='60' r='3' fill='%23FFD54F' stroke='none' />
        <circle cx='20' cy='100' r='3' fill='%23FFD54F' stroke='none' />
        <circle cx='60' cy='100' r='3' fill='%23FFD54F' stroke='none' />
        <circle cx='100' cy='100' r='3' fill='%23FFD54F' stroke='none' />
        <path d='M40,20 C55,20 55,40 40,40 C25,40 25,60 40,60' />
        <path d='M80,60 C95,60 95,80 80,80 C65,80 65,100 80,100' />
      </g>
    </svg>
  `.replace(/\s+/g, ' ');

  return (
    <div
      className={`pointer-events-none ${className}`}
      style={{
        backgroundImage: `url("data:image/svg+xml,${svg}")`,
        backgroundRepeat: 'repeat',
        opacity,
      }}
    />
  );
}
