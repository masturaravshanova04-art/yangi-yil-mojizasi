import { useState } from 'react';

const MAX_NAME = 30;
const MAX_TEXT = 200;

export default function WishForm({ onAdd }) {
  const [name, setName] = useState('');
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanText = text.trim();
    if (!cleanName || !cleanText) return;
    onAdd({ name: cleanName, text: cleanText });
    setName('');
    setText('');
  };

  return (
    <form className="wish-form" onSubmit={handleSubmit}>
      <h3 className="wish-form__title">O'z tilagingizni qoldiring</h3>

      <label className="wish-form__label">
        Ismingiz
        <input
          className="wish-form__input"
          type="text"
          value={name}
          maxLength={MAX_NAME}
          placeholder="Masalan: Dilshod"
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label className="wish-form__label">
        Bayram tilagi
        <textarea
          className="wish-form__input wish-form__textarea"
          value={text}
          maxLength={MAX_TEXT}
          placeholder="Yangi yil barchaga baxt va omad olib kelsin"
          onChange={(e) => setText(e.target.value)}
        />
      </label>

      <button className="wish-form__button" type="submit">
        Tilakni yuborish
      </button>
    </form>
  );
}
