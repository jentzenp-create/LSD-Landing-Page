// The sun from the Local Sun Digital logo, redrawn as SVG so it can move and be lit.
export function SunMark({ className, rays = true, title }: { className?: string; rays?: boolean; title?: string }) {
  const angles = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg className={className} viewBox="0 0 200 200" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      {rays && (
        <g data-sun-rays stroke="#F2B705" strokeWidth="9" strokeLinecap="round" style={{ transformOrigin: '100px 100px' }}>
          {angles.map((a) => (
            <line key={a} x1="100" y1="8" x2="100" y2="30" transform={`rotate(${a} 100 100)`} />
          ))}
        </g>
      )}
      <circle cx="100" cy="100" r="47" fill="#F2B705" />
    </svg>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg className={className} width="1em" height="1em" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
