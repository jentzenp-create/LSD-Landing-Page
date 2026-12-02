// How the system fits together: three sources of conversations feed one agent layer, which ends on
// the calendar and the CRM. Wires flow toward the calendar (FigureMotion).
export function AgentFigure() {
  const inputs = [
    { y: 70, label: 'SEO', sub: 'searches and AI answers' },
    { y: 200, label: 'COLD EMAIL', sub: 'prospect replies' },
    { y: 330, label: 'WEBSITE', sub: 'forms, chats, calls' },
  ];
  const wire = (y: number) => `M200 ${y} C 262 ${y}, 262 200, 322 200`;
  return (
    <svg className="layer__fig" viewBox="0 0 660 400" role="img" aria-labelledby="fig-title fig-desc">
      <title id="fig-title">How a Local Sun growth system works</title>
      <desc id="fig-desc">
        SEO, cold email and the website each create conversations. All of them flow into one AI agent layer that replies,
        qualifies and follows up, then books the appointment on your calendar and logs it in your CRM.
      </desc>
      {inputs.map((n) => (
        <g key={n.label}>
          <path className="wire" d={wire(n.y)} />
          <path className="wire wire--live" data-wire d={wire(n.y)} />
          <rect className="node" x="6" y={n.y - 36} width="194" height="72" />
          <text x="22" y={n.y - 6}>{n.label}</text>
          <text className="fig-muted" x="22" y={n.y + 17} style={{ fontSize: 12, textTransform: 'none', letterSpacing: 0 }}>{n.sub}</text>
        </g>
      ))}
      <circle className="core" cx="392" cy="200" r="70" />
      <circle cx="392" cy="200" r="70" fill="none" stroke="rgb(242 183 5 / 0.35)" strokeDasharray="2 6" data-core-ring />
      <text x="392" y="195" textAnchor="middle">AI AGENTS</text>
      <text className="fig-muted" x="392" y="216" textAnchor="middle" style={{ fontSize: 12, textTransform: 'none', letterSpacing: 0 }}>reply, qualify,</text>
      <text className="fig-muted" x="392" y="232" textAnchor="middle" style={{ fontSize: 12, textTransform: 'none', letterSpacing: 0 }}>follow up</text>
      <path className="wire" d="M462 200 L 512 200" />
      <path className="wire wire--live" data-wire d="M462 200 L 512 200" />
      <rect className="out" x="512" y="160" width="142" height="80" rx="40" />
      <text className="out-text" x="583" y="196" textAnchor="middle">BOOKED</text>
      <text className="out-text" x="583" y="216" textAnchor="middle" style={{ fontSize: 12, fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>calendar + CRM</text>
    </svg>
  );
}
