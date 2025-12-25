import { useEffect, useState } from "react";
import ProductCard from './ProductCard'
import './Cart.css'
function ProductList({addtoCart}) {

    const [product, setProduct] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {

            try {
                const response = await fetch('https://fakestoreapi.com/products');
                const data = await response.json();
                setProduct(data);
            }
            catch (error) {
                setError(error.message)
            }
            finally {
                setLoading(false)
            }
        }
        fetchData();
    },[])

    if (loading) return <h2>Products Data is Loading....</h2>
    if (error) return <h2>Error....{error}</h2>
    return (
        <>


            <div className="container">

                {product.map((item) => (
                    <ProductCard key={item.id} item={item} addtoCart= {addtoCart}/>
                ))}
            </div>

        </>
    )
}

export default ProductList;