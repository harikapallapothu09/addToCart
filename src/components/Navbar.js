function Navbar({ cartsize, setShowCart }) {
  return (
    <nav className="navbar">
      <h1 >QuickCart</h1>

      <ul className="list">
        

        <li
          onClick={() => setShowCart(true)}
          
        >
          Cart <span className="cartsize">{cartsize}</span>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
