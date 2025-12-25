function Cart({ setShowCart, cart, removeCart }) {
    return (
        <div className="cart-overlay">
            <div className="cart-box">
                <h2 className="cart-title">My Cart</h2>
                {cart.length === 0 ?
                    (<p>Your Cart is Empty</p>) : (
                        cart.map((item) => (
                            <div key={item.id} className="cart-item">
                                <p>{item.title}</p>
                                <p>$ {item.price}</p>
                                <button onClick={()=> removeCart(item)} className="remove-btn">Remove</button>
                            </div>
                        ))
                    )}
                <button onClick={() => setShowCart(false)} className="close-btn">Close</button>
            </div>
        </div>
    );
}

export default Cart;
