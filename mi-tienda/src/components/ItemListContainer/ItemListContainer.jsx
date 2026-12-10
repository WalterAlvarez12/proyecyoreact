import { useEffect, useState } from "react";
import { ItemList } from "../ItemList/ItemList";
import { deleteProduct, getProducts } from "../../services/productsService";

export const ItemListContainer = ({ canDelete = false }) => {
  const [products, setProducts] = useState([]);
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((error) => setErrors(error.message))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!canDelete) return;

    const confirmed = window.confirm("¿Querés eliminar este producto?");
    if (!confirmed) return;

    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((prod) => prod.id !== id));
    } catch (error) {
      setErrors("No se pudo eliminar el producto.");
    }
  };

  if (loading) return <p>Cargando...</p>;
  if (errors) return <p>{errors}</p>;

  return (
    <section>
      <h1>Productos</h1>
      <ItemList
        products={products}
        onDelete={canDelete ? handleDelete : undefined}
      />
    </section>
  );
};