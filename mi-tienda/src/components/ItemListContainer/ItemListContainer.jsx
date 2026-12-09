import { useEffect, useState } from "react";
import { ItemList } from "../ItemList/ItemList";

export const ItemListContainer = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/data/products.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Error al cargar productos");
        }
        return res.json();
      })
      .then((data) => {
        setProducts(Array.isArray(data) ? data : data.products || []);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <section>
      <ItemList products={products} />
    </section>
  );
};