import { useState } from 'react';
import { GREETINGS } from '../../data/greetings.js';
import GreetingModal from '../village/GreetingModal.jsx';
import { DedMoroz, SnowMaiden } from '../village/Characters.jsx';
import './FeatureCards.css';

function TreeIllustration() {
  return (
    <svg viewBox="0 0 120 140" aria-hidden="true">
      <polygon
        points="60,4 65,16 78,16 68,24 72,36 60,28 48,36 52,24 42,16 55,16"
        fill="#C9A24B"
      />
      <path d="M60 30 L90 66 L30 66 Z" fill="#2F7A5A" />
      <path d="M60 56 L100 104 L20 104 Z" fill="#2F7A5A" />
      <rect x="54" y="104" width="12" height="18" fill="#5A3E2B" />
      <circle cx="60" cy="50" r="3.5" fill="#B8323A" />
      <circle cx="46" cy="84" r="3.5" fill="#F5EFE0" />
      <circle cx="74" cy="84" r="3.5" fill="#C9A24B" />
      <circle cx="60" cy="112" r="3.5" fill="#B8323A" />
    </svg>
  );
}

const CARDS = [
  {
    id: 'qorbobo',
    tag: 'Sehrli mehmon',
    title: 'Qorbobo',
    text: 'Yangi yil xonadoningizga tinchlik va baraka olib kelsin.',
    button: 'Tabrik olish',
    action: 'greeting',
    Figure: DedMoroz,
  },
  {
    id: 'qorqiz',
    tag: 'Bayram yordamchisi',
    title: 'Qorqiz',
    text: 'Sehrli hassasi bilan osmonni bayram salutlari bilan bezaydi.',
    button: 'Tabrik olish',
    action: 'greeting',
    Figure: SnowMaiden,
  },
  {
    id: 'archa',
    tag: '2027',
    title: 'Bayram archasi',
    text: 'Oilaviy bayram uchun go\'zal archa va taklifnoma tayyorlang.',
    button: 'Taklifnoma yozish',
    action: 'scroll',
    Figure: TreeIllustration,
  },
];

export default function FeatureCards() {
  const [greeting, setGreeting] = useState(null);

  const handleAction = (card) => {
    if (card.action === 'scroll') {
      document.getElementById('tilaklar')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const index = Math.floor(Math.random() * GREETINGS.length);
    setGreeting(GREETINGS[index]);
  };

  return (
    <div className="feature-cards">
      {CARDS.map((card) => {
        const Figure = card.Figure;
        return (
          <article key={card.id} className="feature-card">
            <div className="feature-card__art">
              <Figure />
            </div>
            <div className="feature-card__body">
              <span className="feature-card__tag">{card.tag}</span>
              <h3 className="feature-card__title">{card.title}</h3>
              <p className="feature-card__text">{card.text}</p>
              <button
                className="feature-card__button"
                onClick={() => handleAction(card)}
              >
                {card.button}
              </button>
            </div>
          </article>
        );
      })}

      {greeting && <GreetingModal text={greeting} onClose={() => setGreeting(null)} />}
    </div>
  );
}
