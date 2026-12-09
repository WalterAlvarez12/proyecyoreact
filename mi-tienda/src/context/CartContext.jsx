import { createContext } from "react";
import { useNavigate } from "react-router-dom";
const CartContext = createContext();



export const useCartContext = () => {
    const context = useContext(CartContext);

    if(!context) {
        throw new Error("useCartContext must be used within a CartProvider");
    }

    return context;
};

export const CartProvider = ({ children }) => {
    const navigate = useNavigate();
    const [cart, setCart] = useState([]);

    const isInCart = () => {
        const inCart = cart.some((element) => element.id === item.id);
        return inCart;
    }

    const addItem = (item) => {
        if(isInCart(item)) {
            alert("El producto ya está en el carrito");
            return;
        }
        setCart([...cart, item]);
        alert("Producto agregado al carrito💕");
    }

    const removeItem = (id) => {
        const updatedCart = cart.filter((element) => element.id !== id);
        setCart(updatedCart);
        alert("Producto eliminado del carrito🗑️");
    }

    const clearCart = () => {
        setCart([]);
        alert("Carrito vaciado🗑️");
    }

    const getTotalItems = () => {
        return cart.length;
    };

    const getCartTotal = () => {
        return cart.reduce((acc, element) => acc + element.price, 0);
    };

    const checkout = () => {
        alert("Gracias por su compra!💖");
        clearCart();
        navigate("/");
    };

    const values = {
        cart, addItem, clearCart, removeItem, getCartTotal, getTotalItems, checkout,
        
    }

    return <CartContext.Provider value={{}}>
  {children}
    </CartContext.Provider>;
};