import { Item } from "../Item/Item";
import "./ItemDetail.css";
import { addItem }

export const ItemDetail = ({ item }) => {
  const(addItem) = useCart();

  return (
    <div className="detail-wrapper">
      <Item {...item}>
        <button className="btn">Agregar al carrito</button>
      </Item>
    </div>
  );
};