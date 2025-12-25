import './Cart.css'

function ProductCard({ item, addtoCart }) {

    return (
        <>
            <div className="product-card">
                <h3 className="product-title">{item.title}</h3>
                <img src={item.image} alt={item.title} className="product-img"/>
                <p className="product-description"><strong>Description: </strong>{item.description}</p>
                <p className="product-price"><strong>Price: </strong>$ {item.price}</p>
                <button className="btn" onClick={()=>addtoCart(item)}>Add to Cart</button>
            </div>
        </>
    )
}

export default ProductCard;