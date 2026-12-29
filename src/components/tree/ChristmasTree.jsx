import { useRef, useState } from 'react';
import { ORNAMENTS } from '../../data/ornaments.js';
import './ChristmasTree.css';

const WIDTH = 300;
const HEIGHT = 340;
const LIGHT_POSITIONS = [
  [150, 70], [125, 115], [175, 115],
  [100, 165], [150, 160], [200, 165],
  [70, 230], [150, 225], [230, 230],
];

export default function ChristmasTree() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(ORNAMENTS[0].id);
  const [lightsOn, setLightsOn] = useState(true);
  const [dragId, setDragId] = useState(null);
  const svgRef = useRef(null);

  const toSvgPoint = (clientX, clientY) => {
    const rect = svgRef.current.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * WIDTH,
      y: ((clientY - rect.top) / rect.height) * HEIGHT,
    };
  };

  const handleTreeClick = (e) => {
    const { x, y } = toSvgPoint(e.clientX, e.clientY);
    setItems((prev) => [...prev, { id: crypto.randomUUID(), type: selected, x, y }]);
  };

  const handleDragStart = (e, id) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragId(id);
  };

  const handleDragMove = (e) => {
    if (dragId === null) return;
    const { x, y } = toSvgPoint(e.clientX, e.clientY);
    setItems((prev) =>
      prev.map((item) => (item.id === dragId ? { ...item, x, y } : item))
    );
  };

  const handleDragEnd = () => setDragId(null);

  const handleRemove = (e, id) => {
    e.stopPropagation();
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClear = () => setItems([]);

  return (
    <section className="xmas">
      <div className="xmas__visual">
        <svg
          ref={svgRef}
          className="xmas__svg"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          onClick={handleTreeClick}
          onPointerMove={handleDragMove}
          onPointerUp={handleDragEnd}
          onPointerCancel={handleDragEnd}
          role="img"
          aria-label="Sehrli archa"
        >
          <polygon
            className="xmas__star"
            points="150,6 158,26 180,26 162,39 169,60 150,47 131,60 138,39 120,26 142,26"
          />
          <path className="xmas__tier" d="M150 36 L196 112 L104 112 Z" />
          <path className="xmas__tier" d="M150 82 L226 182 L74 182 Z" />
          <path className="xmas__tier" d="M150 146 L258 276 L42 276 Z" />
          <rect x="136" y="276" width="28" height="40" className="xmas__trunk" />

          {LIGHT_POSITIONS.map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="4"
              className={lightsOn ? 'xmas__light xmas__light--on' : 'xmas__light'}
              style={{ animationDelay: `${(i % 4) * 0.4}s` }}
            />
          ))}

          {items.map((item) => {
            const color = ORNAMENTS.find((o) => o.id === item.type)?.color;
            return (
              <circle
                key={item.id}
                cx={item.x}
                cy={item.y}
                r="7"
                fill={color}
                className="xmas__ornament"
                onPointerDown={(e) => handleDragStart(e, item.id)}
                onDoubleClick={(e) => handleRemove(e, item.id)}
                onClick={(e) => e.stopPropagation()}
              />
            );
          })}
        </svg>
        <p className="xmas__caption">Archa tayyor, bezaklarni joylang</p>
      </div>

      <div className="xmas__panel">
        <p className="xmas__eyebrow">Sehrli archa · 2027</p>
        <h3 className="xmas__title">
          Bezaklarni <em>tanlang</em> va archani bezang
        </h3>

        <div className="xmas__swatches" role="toolbar" aria-label="Bezaklar">
          {ORNAMENTS.map((o) => (
            <button
              key={o.id}
              className="xmas__swatch"
              aria-pressed={selected === o.id}
              onClick={() => setSelected(o.id)}
            >
              <span className="xmas__dot" style={{ background: o.color }} />
              {o.label}
            </button>
          ))}
        </div>

        <blockquote className="xmas__quote">
          <span className="xmas__quote-tag">Yangi yil tilagi</span>
          <p>Yangi yil har bir xonadonga tinchlik, baraka va mehr olib kelsin.</p>
        </blockquote>

        <div className="xmas__actions">
          <button className="xmas__btn xmas__btn--gold" onClick={() => setLightsOn((v) => !v)}>
            {lightsOn ? "Chiroqlarni o'chirish" : "Chiroqlarni yoqish"}
          </button>
          <button className="xmas__btn" onClick={handleClear}>
            Tozalash
          </button>
        </div>

        <p className="xmas__hint">
          Bezak qo'shish uchun archaga bosing, sudrab joylashtiring, o'chirish uchun ikki marta bosing.
        </p>
      </div>
    </section>
  );
}