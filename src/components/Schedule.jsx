import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import './Schedule.css';

const PROGRAM = [
  {
    id: 'p1',
    time: '19:30',
    title: "Qorbobo va Qorqiz kutib olish",
    text: "Ertak qahramonlari bilan yoqimli musiqa va bolalar uchun o'yinlar.",
  },
  {
    id: 'p2',
    time: '21:00',
    title: "Bayram konserti",
    text: "Yangi yilning sevimli qo'shiqlari va raqslar.",
  },
  {
    id: 'p3',
    time: '22:30',
    title: "Tilaklar aytish",
    text: "Har bir mehmon o'z tilagini ovoz chiqarib aytadi.",
  },
  {
    id: 'p4',
    time: '23:55',
    title: "Yangi yil sanog'i",
    text: "Soat 00:00 da hamma birga sanab, yangi yilni qarshi oladi.",
  },
];

export default function Schedule() {
  const [reminders, setReminders] = useLocalStorage('yangi-yil-eslatmalar', []);

  const toggle = (id) => {
    setReminders((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="schedule">
      <p className="schedule__date">31.12.2026 · Bayram kechasi</p>
      <h3 className="schedule__title">
        <em>2027</em>-yil bayram kechasi dasturi
      </h3>

      <div className="schedule__grid">
        {PROGRAM.map((item) => {
          const active = reminders.includes(item.id);
          return (
            <article key={item.id} className="schedule__card">
              <span className="schedule__time">{item.time}</span>
              <h4 className="schedule__name">{item.title}</h4>
              <p className="schedule__text">{item.text}</p>
              <button
                className={`schedule__btn${active ? ' schedule__btn--on' : ''}`}
                onClick={() => toggle(item.id)}
                aria-pressed={active}
              >
                {active ? '✓ Eslatma qo‘yildi' : 'Eslatma qo‘yish'}
              </button>
            </article>
          );
        })}
      </div>

      <p className="schedule__count">Sizning eslatmalaringiz: {reminders.length} ta</p>
    </div>
  );
}