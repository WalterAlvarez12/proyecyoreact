import { useCart } from "../../context/CartContext";

export const CartView = () => {
    const { cart } = useCart();

    return 
    <section clasName="cart-container">
        <h1>Tu carrito de compras</h1>

    {cart.length ? ( <>
    <CartList/> 
    <CartSummary/>
    </> 
    ) : (
        
    )
    }

    </section>
}