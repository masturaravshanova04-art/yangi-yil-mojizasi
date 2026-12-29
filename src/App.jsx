import Hero from './components/home/Hero.jsx';
import ChristmasTree from './components/tree/ChristmasTree.jsx';

export default function App() {
  return (
    <>
      <Hero />
      <section id="archa" className="archa-section">
        <h2>Sehrli archa</h2>
        <p>O'z archangizni bezang va chiroqlarni yoqing.</p>
        <ChristmasTree />
      </section>
    </>
  );
}