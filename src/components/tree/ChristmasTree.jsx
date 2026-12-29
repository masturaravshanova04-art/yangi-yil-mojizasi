import { useRef, useState } from 'react';
import { ORNAMENTS } from '../../data/ornaments.js';
import './ChristmasTree.css';

const WIDTH = 300;
const HEIGHT = 360;
const LIGHT_POSITIONS = [
  [150, 60], [120, 120], [180, 120], [95, 190],
  [150, 190], [205, 190], [70, 250], [150, 250], [230, 250],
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
    <div className="tree">
      <div className="tree__controls" role="toolbar" aria-label="Bezaklar">
        {ORNAMENTS.map((o) => (
          <button
            key={o.id}
            className="tree__swatch"
            style={{ background: o.color }}
            aria-label={o.label}
            aria-pressed={selected === o.id}
            onClick={() => setSelected(o.id)}
          />
        ))}
      </div>

      <svg
        ref={svgRef}
        className="tree__svg"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        onClick={handleTreeClick}
        onPointerMove={handleDragMove}
        onPointerUp={handleDragEnd}
        onPointerCancel={handleDragEnd}
        role="img"
        aria-label="Sehrli archa"
      >
        <rect x="132" y="300" width="36" height="40" className="tree__trunk" />
        <path
          className="tree__body"
          d="M150 20 L215 150 L185 150 L250 260 L50 260 L115 150 L85 150 Z"
        />

        {LIGHT_POSITIONS.map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r="4"
            className={lightsOn ? 'tree__light tree__light--on' : 'tree__light'}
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
              className="tree__ornament"
              onPointerDown={(e) => handleDragStart(e, item.id)}
              onDoubleClick={(e) => handleRemove(e, item.id)}
              onClick={(e) => e.stopPropagation()}
            />
          );
        })}
      </svg>

      <div className="tree__actions">
        <button onClick={() => setLightsOn((v) => !v)}>
          {lightsOn ? "Chiroqlarni o'chirish" : "Chiroqlarni yoqish"}
        </button>
        <button onClick={handleClear}>Tozalash</button>
      </div>

      <p className="tree__hint">
        Bezak qo'shish uchun archaga bosing, sudrab joylashtiring, o'chirish uchun ikki marta bosing.
      </p>
    </div>
  );
}