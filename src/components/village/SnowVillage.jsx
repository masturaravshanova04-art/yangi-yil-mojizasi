import { useState } from 'react';
import { GREETINGS } from '../../data/greetings.js';
import { useMusic } from '../../hooks/useMusic.js';
import GreetingModal from './GreetingModal.jsx';
import SnowFall from './SnowFall.jsx';
import { DedMoroz, SnowMaiden, Walker } from './Characters.jsx';
import './SnowVillage.css';

const HOUSES = [
  { id: 1, x: 60, y: 130 },
  { id: 2, x: 185, y: 110 },
  { id: 3, x: 310, y: 135 },
  { id: 4, x: 430, y: 115 },
];

function House({ x, y, visited, onOpen }) {
  const handleKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen();
    }
  };

  return (
    <g
      className={`village__house${visited ? ' village__house--visited' : ''}`}
      transform={`translate(${x} ${y})`}
      onClick={onOpen}
      onKeyDown={handleKey}
      role="button"
      tabIndex={0}
      aria-label="Uyni bosing va tabrikni oching"
    >
      <rect x="0" y="40" width="70" height="50" className="village__wall" />
      <path d="M-8 42 L35 5 L78 42 Z" className="village__roof" />
      <path d="M-8 42 L35 5 L78 42 L72 42 L35 12 L-2 42 Z" className="village__snow" />
      <rect x="28" y="62" width="14" height="28" className="village__door" />
      <rect x="10" y="52" width="12" height="12" className="village__window" />
      <rect x="48" y="52" width="12" height="12" className="village__window" />
    </g>
  );
}

export default function SnowVillage() {
  const [greeting, setGreeting] = useState(null);
  const [visited, setVisited] = useState([]);
  const { playing, toggle } = useMusic();

  const openHouse = (id) => {
    const index = Math.floor(Math.random() * GREETINGS.length);
    setGreeting(GREETINGS[index]);
    setVisited((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="village">
      <SnowFall />

      <div className="village__stage">
        <svg className="village__svg" viewBox="0 0 540 240" role="img" aria-label="Qorli qishloq">
          <path
            d="M0 200 Q140 175 270 195 T540 190 L540 240 L0 240 Z"
            className="village__ground"
          />
          {HOUSES.map((h) => (
            <House
              key={h.id}
              x={h.x}
              y={h.y}
              visited={visited.includes(h.id)}
              onOpen={() => openHouse(h.id)}
            />
          ))}
        </svg>

        <Walker delay={0}>
          <DedMoroz />
        </Walker>
        <Walker delay={-7}>
          <SnowMaiden />
        </Walker>
      </div>

      <div className="village__controls">
        <p className="village__hint">Uylarga bosing va bayram tabrigini oching.</p>
        <button className="village__music" onClick={toggle}>
          {playing ? "Musiqani o'chirish" : 'Musiqani yoqish'}
        </button>
      </div>

      {greeting && <GreetingModal text={greeting} onClose={() => setGreeting(null)} />}
    </div>
  );
}
