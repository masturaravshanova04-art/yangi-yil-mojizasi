import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import WishCard from './WishCard.jsx';
import WishForm from './WishForm.jsx';
import './Wishes.css';

const STORAGE_KEY = 'yangi-yil-tilaklar';
const MAX_WISHES = 100;

export default function WishWall() {
  const [wishes, setWishes] = useLocalStorage(STORAGE_KEY, []);

  const addWish = (wish) => {
    const item = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      ...wish,
    };
    setWishes((prev) => [item, ...prev].slice(0, MAX_WISHES));
  };

  return (
    <div className="wishes">
      <WishForm onAdd={addWish} />

      {wishes.length === 0 ? (
        <p className="wishes__empty">Hali tilaklar yo'q. Birinchi bo'lib yozing!</p>
      ) : (
        <div className="wish-grid">
          {wishes.map((wish) => (
            <WishCard key={wish.id} wish={wish} />
          ))}
        </div>
      )}
    </div>
  );
}
