import "./Item.css";

export const Item = ({ id, name, price, description, image, onDelete, children }) => {
  return (
    <article className="card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>{description}</p>
      <p>${price}</p>

      {onDelete && (
        <button
          type="button"
          className="btn-delete"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onDelete(id);
          }}
        >
          Eliminar
        </button>
      )}

      {/* Podemos usar children y reutilizar este componente */}
      {children}
    </article>
  );
};