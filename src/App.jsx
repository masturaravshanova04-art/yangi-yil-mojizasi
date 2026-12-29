import Hero from './components/home/Hero.jsx';
import ChristmasTree from './components/tree/ChristmasTree.jsx';
import SnowVillage from './components/village/SnowVillage.jsx';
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
        <h2>Qorli qishloq</h2>
        <SnowVillage />
      </section>
      <Companions />
    </>
  );
}
