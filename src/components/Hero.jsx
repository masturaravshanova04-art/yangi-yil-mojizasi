import './Hero.css';

export default function Hero() {
  const handleStart = () => {
    document.getElementById('archa')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero__content">
        <p className="hero__eyebrow">2027 · Bayram tabrigi</p>
        <h1 className="hero__title">
          Yangi yil <span>mo'jizasi</span>
        </h1>
        <p className="hero__text">
          Qor, archa va sehrli tunlar bilan yangi yilni birga kutaylik.
          Bayram kayfiyatini his qiling va do'stlaringizga iliq tilaklar yuboring.
        </p>
        <button className="hero__button" onClick={handleStart}>
          Mo'jizani boshlash
        </button>
      </div>
    </section>
  );
}