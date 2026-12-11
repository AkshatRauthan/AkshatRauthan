
export function SpidermanLogo() {
  const text = "AKSHAT.RAUTHAN";
  return (
    <div className="sp-logo-container">
      {text.split('').map((char, index) => {
        const total = text.length;
        const middle = (total - 1) / 2;
        const diff = index - middle;
        const normalized = diff / middle;

        const translateY = -10 * (1 - normalized * normalized);
        const scaleY = 0.9 + 0.35 * (normalized * normalized);
        const scaleX = 0.95 + 0.15 * (normalized * normalized);
        const rotate = normalized * 6;

        const style = {
          display: 'inline-block',
          transform: `translateY(${translateY}px) scale(${scaleX}, ${scaleY}) rotate(${rotate}deg)`,
          transformOrigin: 'bottom center',
          transition: 'transform 0.3s ease',
        };

        if (char === '.') {
          return (
            <span key={index} className="sp-logo-dot" style={style}>
              .
            </span>
          );
        }

        return (
          <span key={index} className="sp-logo-char" style={style}>
            {char}
          </span>
        );
      })}
    </div>
  );
}
