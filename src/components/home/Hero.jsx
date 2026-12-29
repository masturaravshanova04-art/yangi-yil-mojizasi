import { useEffect, useState } from 'react';
import './Hero.css';

const TARGET = new Date('2027-01-01T00:00:00');

function getTimeLeft() {
  const diff = Math.max(0, TARGET - new Date());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Hero() {
  const [left, setLeft] = useState(getTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const units = [
    { label: 'KUN', value: left.days, variant: 'cream' },
    { label: 'SOAT', value: left.hours, variant: 'pink' },
    { label: 'DAQIQA', value: left.minutes, variant: 'green' },
    { label: 'SONIYA', value: left.seconds, variant: 'red' },
  ];

  return (
    <section className="hero">
      <header className="hero__nav">
        <div className="hero__logo">
          ★ Yangi Yil <span>2027</span>
        </div>
        <nav className="hero__links">
          <a href="#archa">Qahramonlar</a>
          <a href="#qishloq">Qishloq</a>
          <a href="#tilaklar">Tilaklar</a>
        </nav>
        <button className="hero__cta" onClick={() => scrollTo('tilaklar')}>
          Taklifnoma olish
        </button>
      </header>

      <p className="hero__badge">Bayram qo'shimchasi · 31.12.2026</p>

      <div className="hero__bottom">
        <div className="hero__content">
          <h1 className="hero__title">
            <span className="hero__title-main">YANGI YIL:</span>
            <span className="hero__title-accent">mo'jizalar</span>
            <span className="hero__title-sub">bilan kelmoqda</span>
          </h1>
          <p className="hero__text">
            Archa, qor va sehrli tunlar bilan yangi yilni birga kutaylik.
          </p>
          <div className="hero__actions">
            <button
              className="hero__button hero__button--primary"
              onClick={() => scrollTo('archa')}
            >
              Mo'jizani boshlash
            </button>
            <button className="hero__button" onClick={() => scrollTo('archa')}>
              Sehrli archa ↓
            </button>
          </div>
        </div>

        <div className="hero__countdown" aria-label="Yangi yilgacha qolgan vaqt">
          {units.map((u) => (
            <div key={u.label} className={`hero__unit hero__unit--${u.variant}`}>
              <span className="hero__num">{String(u.value).padStart(2, '0')}</span>
              <span className="hero__unit-label">{u.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}