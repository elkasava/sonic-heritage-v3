export default function TickerBar() {
  const items = [
    'NIEUW: Laatste releases', '★',
    'Surinaamse muziek wereldwijd', '★',
    'Poku Lobi Club — exclusief', '★',
    'Sync licenties beschikbaar', '★',
    'NIEUW: Laatste releases', '★',
    'Surinaamse muziek wereldwijd', '★',
    'Poku Lobi Club — exclusief', '★',
    'Sync licenties beschikbaar', '★',
  ];

  return (
    <div className="ticker-bar">
      <div className="ticker-track">
        {items.map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}
