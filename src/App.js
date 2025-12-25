import ProductList from './components/ProductList'
import './components/Cart.css'
import Navbar from './components/Navbar'
import Cart from './components/Cart'
import { useState } from 'react'

function App() {

  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)

  const addtoCart = (product) => {
    const alreadyAdded = cart.find(item => item.id === product.id)

    if (alreadyAdded) {
      alert('Product is already in the cart')
      return
    }

    setCart([...cart, product])
  }


  const removeCart = (product)=>{
    setCart(cart.filter((item)=> item.id !== product.id))
  }

  return (
    <>
      <Navbar cartsize={cart.length} setShowCart={setShowCart} />

      <ProductList addtoCart={addtoCart} />

      {showCart && <Cart setShowCart={setShowCart} cart= {cart} removeCart={removeCart} />}

    </>
  )
}

export default App
