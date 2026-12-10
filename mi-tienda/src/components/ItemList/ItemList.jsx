import { Link } from "react-router-dom";
import { Item } from "../Item/Item";
import "./ItemList.css";

export const ItemList = ({ products = [], onDelete }) => {
  const safeProducts = Array.isArray(products) ? products : [];

  if (!safeProducts.length) {
    return <p>No hay productos</p>;
  }

  return (
    <div className="products-container">
      {safeProducts.map((product) => (
        <Link to={`/product/${product.id}`} key={product.id}>
          <Item {...product} onDelete={onDelete} />
        </Link>
      ))}
    </div>
  );
};