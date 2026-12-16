function FavoritePopup({ isOpen, onClose }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="favorite-popup-overlay" onClick={onClose}>
      <div
        className="favorite-popup"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="favorite-popup-close"
          onClick={onClose}
        >
          ×
        </button>

        <img
          src={`${import.meta.env.BASE_URL}img/favorite-man.png`}
          alt="Мужчина с напитком"
          className="favorite-popup-image"
        />

        <h3 className="favorite-popup-title">У тебя отличный вкус!</h3>
        <p className="favorite-popup-text">Напиток добавлен в избранное.</p>
      </div>
    </div>
  );
}

export default FavoritePopup;
