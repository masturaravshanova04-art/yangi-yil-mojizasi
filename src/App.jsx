import Hero from './components/home/Hero.jsx';
import ChristmasTree from './components/tree/ChristmasTree.jsx';
import FeatureCards from './components/cards/FeatureCards.jsx';
import WishWall from './components/wishes/WishWall.jsx';
import Companions from './components/village/Companions.jsx';

export default function App() {
  return (
    <>
      <Hero />
      <section id="archa" className="archa-section">
        <h2>Sehrli archa</h2>
        <p>O'z archangizni bezang va chiroqlarni yoqing.</p>
        <ChristmasTree />
      </section>
      <section id="qishloq" className="archa-section">
        <h2>Bayram qahramonlari</h2>
        <FeatureCards />
      </section>
      <section id="tilaklar" className="archa-section">
        <h2>Tilaklar devori</h2>
        <WishWall />
      </section>
      <Companions />
    </>
  );
}