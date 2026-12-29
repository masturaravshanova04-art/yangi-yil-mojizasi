export default function WishCard({ wish }) {
  return (
    <article className="wish-card">
      <p className="wish-card__text">{wish.text}</p>
      <footer className="wish-card__footer">
        <span className="wish-card__name">{wish.name}</span>
      </footer>
    </article>
  );
}
