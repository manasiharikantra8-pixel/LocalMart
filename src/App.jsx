
import { useState } from 'react'
import './App.css'

function App() {
  const [language, setLanguage] = useState('en')
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [newProductName, setNewProductName] = useState('')
const [newProductPrice, setNewProductPrice] = useState('')
const [newProductCategory, setNewProductCategory] = useState('Rice & Grains')
const [sellerProducts, setSellerProducts] = useState([])
  const [customerName, setCustomerName] = useState('')
const [customerPhone, setCustomerPhone] = useState('')
const [customerAddress, setCustomerAddress] = useState('')
  return (
    <div className="app">
      <nav className="navbar">
        <h2>🌿 LocalMart</h2>
        <div className="nav-links">
          <a href="#">{language === 'en' ? 'Home' : 'ಮುಖಪುಟ'}</a>
          <a href="#categories">{language === 'en' ? 'Categories' : 'ವರ್ಗಗಳು'}</a>
<a href="#products">{language === 'en' ? 'Products' : 'ಉತ್ಪನ್ನಗಳು'}</a>
<a href="#sellers">{language === 'en' ? 'Local Sellers' : 'ಸ್ಥಳೀಯ ಮಾರಾಟಗಾರರು'}</a>
<a href="#about">{language === 'en' ? 'About' : 'ನಮ್ಮ ಬಗ್ಗೆ'}</a>
        </div>
        <button
  className="lang-btn"
  onClick={() => setLanguage(language === 'en' ? 'kn' : 'en')}
>
   {language === 'en' ? 'ಕನ್ನಡ' : 'English'}
</button>

<button
  className="cart-btn"
  onClick={() => setShowCart(!showCart)}
>
  🛒 Cart ({cart.reduce((total, item) => total + item.quantity, 0)})
</button></nav>

      <section className="hero">
        <div className="hero-content">
          <p className="tag">
  {language === 'en' ? 'YOUR LOCAL MARKETPLACE' : 'ನಿಮ್ಮ ಸ್ಥಳೀಯ ಮಾರುಕಟ್ಟೆ'}
</p>
          <h1>
  {language === 'en' ? (
    <>Fresh Essentials.<br /><span>Local Connections.</span></>
  ) : (
    <>ತಾಜಾ ಅಗತ್ಯ ವಸ್ತುಗಳು.<br /><span>ಸ್ಥಳೀಯ ಸಂಪರ್ಕಗಳು.</span></>
  )}
</h1>
          <p>
            {language === 'en'
  ? 'Discover quality groceries, grains, pulses and fresh vegetables from your trusted local shops.'
  : 'ನಿಮ್ಮ ನಂಬಿಕಸ್ಥ ಸ್ಥಳೀಯ ಅಂಗಡಿಗಳಿಂದ ಉತ್ತಮ ಗುಣಮಟ್ಟದ ದಿನಸಿ, ಧಾನ್ಯಗಳು, ಬೇಳೆಕಾಳುಗಳು ಮತ್ತು ತಾಜಾ ತರಕಾರಿಗಳನ್ನು ಖರೀದಿಸಿ.'}
          </p>
          <a href="#products" className="explore-btn">
            {language === 'en' ? 'Explore Products →' : 'ಉತ್ಪನ್ನಗಳನ್ನು ವೀಕ್ಷಿಸಿ →'}
          </a>
        </div>
      </section>

      <section className="categories" id="categories">
        <h2>{language === 'en' ? 'Shop By Category' : 'ವರ್ಗಗಳ ಪ್ರಕಾರ ಖರೀದಿಸಿ'}</h2>
        <p>
  {language === 'en'
    ? 'Everything you need, from your local market.'
    : 'ನಿಮ್ಮ ಸ್ಥಳೀಯ ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ನಿಮಗೆ ಬೇಕಾದ ಎಲ್ಲವೂ.'}
</p>
        <div className="category-grid">
  {[
  ['Rice & Grains', 'ಅಕ್ಕಿ ಮತ್ತು ಧಾನ್ಯಗಳು', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500'],
  ['Pulses & Dal', 'ಬೇಳೆಕಾಳುಗಳು', 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=500'],
  ['Flour & Powders', 'ಹಿಟ್ಟು ಮತ್ತು ಪುಡಿಗಳು', 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=500'],
  ['Fresh Vegetables', 'ತಾಜಾ ತರಕಾರಿಗಳು', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500'],
  ['Cooking Essentials', 'ಅಡುಗೆ ಸಾಮಗ್ರಿಗಳು', 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500']
].map(([item, kannada, image]) => (
    <div
  className="category-card"
  key={item}
  onClick={() => {
    setSelectedCategory(item)
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' })
  }}
  style={{ cursor: 'pointer' }}
>
      <img src={image} alt={item} />
      <h3>{language === 'en' ? item : kannada}</h3>
      <p>{language === 'en' ? 'Explore Products →' : 'ಉತ್ಪನ್ನಗಳನ್ನು ವೀಕ್ಷಿಸಿ →'}</p>
    </div>
  ))}
</div>
      </section>
        <section className="products" id="products">
<h2>{language === 'en' ? 'Popular Products' : 'ಜನಪ್ರಿಯ ಉತ್ಪನ್ನಗಳು'}</h2>

  <button
    onClick={() => {
  setSelectedCategory('All')
  setSearch('')
}}
    className="reset-btn"
  >
    {language === 'en' ? 'Show All Products' : 'ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳನ್ನು ತೋರಿಸಿ'}
  </button>

  <div className="search-box">
  <input
    type="text"
    placeholder={language === 'en' ? 'Search rice, dal, vegetables...' : 'ಅಕ್ಕಿ, ಬೇಳೆ, ತರಕಾರಿಗಳನ್ನು ಹುಡುಕಿ...'}
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>
        <p>
  {language === 'en'
    ? 'Sample prices for demonstration only. Actual prices may vary by seller.'
    : 'ಇವು ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ನೀಡಿರುವ ಮಾದರಿ ಬೆಲೆಗಳು ಮಾತ್ರ. ನಿಜವಾದ ಬೆಲೆಗಳು ಮಾರಾಟಗಾರರ ಆಧಾರದ ಮೇಲೆ ಬದಲಾಗಬಹುದು.'}
</p>
        
<div className="product-grid">
    {[
    ['Rice (Akki)', 'ಅಕ್ಕಿ', '₹60 / kg', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500', 'Rice & Grains'],
['Boiled Rice', 'ಕುಚ್ಚಲಕ್ಕಿ', '₹55 / kg', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500', 'Rice & Grains'],
['Raw Rice', 'ಸೋನಾಮಸೂರಿ ಅಕ್ಕಿ', '₹58 / kg', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500', 'Rice & Grains'],
['Wheat', 'ಗೋಧಿ', '₹40 / kg', 'https://images.unsplash.com/photo-1663025293688-322e16b6cb66?w=500', 'Rice & Grains'],
['Ragi', 'ರಾಗಿ', '₹45 / kg', 'https://images.unsplash.com/photo-1620827792322-5960fe216618?w=500', 'Rice & Grains'],

  ['Urad Dal', 'ಉದ್ದಿನ ಬೇಳೆ', '₹120 / kg', 'https://images.unsplash.com/photo-1653511774008-b191fd19347b?w=500', 'Pulses & Dal'],
['Toor Dal', 'ತೊಗರಿ ಬೇಳೆ', '₹150 / kg', 'https://images.unsplash.com/photo-1724418020207-144b3ba54d2d?w=500', 'Pulses & Dal'],
['Moong Dal', 'ಹೆಸರು ಬೇಳೆ', '₹120 / kg', 'https://images.unsplash.com/photo-1577110563838-e408b455c91d?w=500', 'Pulses & Dal'],
['Chana Dal', 'ಕಡಲೆ ಬೇಳೆ', '₹85 / kg', 'https://images.unsplash.com/photo-1724418020207-144b3ba54d2d?w=500', 'Pulses & Dal'],
['Masoor Dal', 'ಮಸೂರ ಬೇಳೆ', '₹90 / kg', 'https://images.unsplash.com/photo-1770617476260-1addeea7c826?w=500', 'Pulses & Dal'],
['Green Gram', 'ಹೆಸರು ಕಾಳು', '₹110 / kg', 'https://images.unsplash.com/photo-1577110563838-e408b455c91d?w=500', 'Pulses & Dal'],

  ['Wheat Flour', 'ಗೋಧಿ ಹಿಟ್ಟು', '₹45 / kg', 'https://flourworks.in/cdn/shop/files/SehoreSharbattiFront_1.png?v=1781789857&width=1100', 'Flour & Powders'],

['Maida', 'ಮೈದಾ', '₹40 / kg', 'https://shop.theanilgroup.com/cdn/shop/files/Anil_Maida_500g_front.jpg?v=1774877080&width=300', 'Flour & Powders'],

['Ragi Flour', 'ರಾಗಿ ಹಿಟ್ಟು', '₹50 / kg', 'https://shop.theanilgroup.com/cdn/shop/files/Anil_finger_millet_flour__500g_front.jpg?v=1774876547&width=300', 'Flour & Powders'],
  ['Tomato', 'ಟೊಮೇಟೊ', '₹40 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/Tomato%20(1).jpg?width=500', 'Fresh Vegetables'],

['Potato', 'ಆಲೂಗಡ್ಡೆ', '₹30 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/A%20Potato.jpg?width=500', 'Fresh Vegetables'],

['Onion', 'ಈರುಳ್ಳಿ', '₹35 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/Onions%20700x530.jpg?width=500', 'Fresh Vegetables'],

['Cabbage', 'ಎಲೆಕೋಸು', '₹30 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/Cabbage.jpg?width=500', 'Fresh Vegetables'],

['Cauliflower', 'ಹೂಕೋಸು', '₹40 / piece', 'https://commons.wikimedia.org/wiki/Special:FilePath/19%20-%20cauliflower.jpg?width=500', 'Fresh Vegetables'],

['Carrot', 'ಕ್ಯಾರೆಟ್', '₹50 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/CARROT.jpg?width=500', 'Fresh Vegetables'],
  
['Salt', 'ಉಪ್ಪು', '₹20 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/Salt%20in%20a%20bowl.jpg?width=500', 'Cooking Essentials'],

['Sugar', 'ಸಕ್ಕರೆ', '₹45 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/Bowl%20of%20white%20sugar.jpg?width=500', 'Cooking Essentials'],

['Cooking Oil', 'ಅಡುಗೆ ಎಣ್ಣೆ', '₹150 / litre', 'https://commons.wikimedia.org/wiki/Special:FilePath/Cooking%20oil.jpg?width=500', 'Cooking Essentials'],

['Jaggery', 'ಬೆಲ್ಲ', '₹60 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/Jaggery%20cubes.jpg?width=500', 'Cooking Essentials'],

['Turmeric Powder', 'ಅರಿಶಿನ ಪುಡಿ', '₹80 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/Turmeric-powder.jpg?width=500', 'Cooking Essentials'],

['Chilli Powder', 'ಮೆಣಸಿನ ಪುಡಿ', '₹100 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/Red%20chilli%20powder.jpg?width=500', 'Cooking Essentials'],

['Garam Masala', 'ಗರಂ ಮಸಾಲಾ', '₹120 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/Garam%20masala.jpg?width=500', 'Cooking Essentials'],    ...sellerProducts.map((product) => [
  product.name,
  product.kannada,
  product.price,
  product.image,
  product.category
]),]
.filter(([name, kannada, price, image, category]) =>
  `${name} ${kannada}`.toLowerCase().includes(search.toLowerCase()) &&
  (selectedCategory === 'All' || category === selectedCategory)
)
.map(([name, kannada, price, image]) => ( 
    <div className="product-card" key={name}>
      <div className="product-placeholder">
        <img src={image} alt={name} />
      </div>
      <h3>{language === 'en' ? name : kannada}</h3>
      <p>{price}</p>
      <button onClick={() => setSelectedProduct({ name, kannada, price, image })}>
  {language === 'en' ? 'View Product' : 'ಉತ್ಪನ್ನ ವೀಕ್ಷಿಸಿ'}
</button>
    </div>
  ))}
</div>
      {![
  ['Rice (Akki)', 'ಅಕ್ಕಿ', 'Rice & Grains'],
  ['Boiled Rice', 'ಕುಚ್ಚಲಕ್ಕಿ', 'Rice & Grains'],
  ['Raw Rice', 'ಸೋನಾಮಸೂರಿ ಅಕ್ಕಿ', 'Rice & Grains'],
  ['Wheat', 'ಗೋಧಿ', 'Rice & Grains'],
  ['Ragi', 'ರಾಗಿ', 'Rice & Grains'],
  ['Urad Dal', 'ಉದ್ದಿನ ಬೇಳೆ', 'Pulses & Dal'],
  ['Toor Dal', 'ತೊಗರಿ ಬೇಳೆ', 'Pulses & Dal'],
  ['Moong Dal', 'ಹೆಸರು ಬೇಳೆ', 'Pulses & Dal'],
  ['Chana Dal', 'ಕಡಲೆ ಬೇಳೆ', 'Pulses & Dal'],
  ['Masoor Dal', 'ಮಸೂರ ಬೇಳೆ', 'Pulses & Dal'],
  ['Green Gram', 'ಹೆಸರು ಕಾಳು', 'Pulses & Dal'],
  ['Wheat Flour', 'ಗೋಧಿ ಹಿಟ್ಟು', 'Flour & Powders'],
  ['Maida', 'ಮೈದಾ', 'Flour & Powders'],
  ['Ragi Flour', 'ರಾಗಿ ಹಿಟ್ಟು', 'Flour & Powders'],
  ['Tomato', 'ಟೊಮೇಟೊ', 'Fresh Vegetables'],
  ['Potato', 'ಆಲೂಗಡ್ಡೆ', 'Fresh Vegetables'],
  ['Onion', 'ಈರುಳ್ಳಿ', 'Fresh Vegetables'],
  ['Cabbage', 'ಎಲೆಕೋಸು', 'Fresh Vegetables'],
  ['Cauliflower', 'ಹೂಕೋಸು', 'Fresh Vegetables'],
  ['Carrot', 'ಕ್ಯಾರೆಟ್', 'Fresh Vegetables'],
  ['Salt', 'ಉಪ್ಪು', 'Cooking Essentials'],
  ['Sugar', 'ಸಕ್ಕರೆ', 'Cooking Essentials'],
  ['Cooking Oil', 'ಅಡುಗೆ ಎಣ್ಣೆ', 'Cooking Essentials'],
  ['Jaggery', 'ಬೆಲ್ಲ', 'Cooking Essentials'],
  ['Turmeric Powder', 'ಅರಿಶಿನ ಪುಡಿ', 'Cooking Essentials'],
  ['Chilli Powder', 'ಮೆಣಸಿನ ಪುಡಿ', 'Cooking Essentials'],
  ['Garam Masala', 'ಗರಂ ಮಸಾಲಾ', 'Cooking Essentials'],
  ...sellerProducts.map(p => [p.name, p.kannada, p.category])
].some(([name, kannada, category]) =>
  `${name} ${kannada}`.toLowerCase().includes(search.toLowerCase()) &&
  (selectedCategory === 'All' || category === selectedCategory)
) && (
  <p>{language === 'en' ? 'No products found.' : 'ಯಾವುದೇ ಉತ್ಪನ್ನಗಳು ಕಂಡುಬಂದಿಲ್ಲ.'}</p>
)}
</section>

      {showCart && (
  <div className="modal-overlay">
    <div className="product-modal">
      <button
        className="close-btn"
        onClick={() => setShowCart(false)}
      >
        ✕
      </button>

      <h2>{language === 'en' ? 'My Cart 🛒' : 'ನನ್ನ ಕಾರ್ಟ್ 🛒'}</h2>

      {cart.length === 0 ? (
        <p>{language === 'en' ? 'Your cart is empty.' : 'ನಿಮ್ಮ ಕಾರ್ಟ್ ಖಾಲಿಯಾಗಿದೆ.'}</p>
      ) : (
        cart.map((item, index) => (
  <div className="cart-item" key={index}>
    <p>
  {language === 'en' ? item.name : item.kannada} - {item.price}
</p>

<div className="quantity-controls">
  <button onClick={() => {
    setCart(cart.map((product, i) =>
      i === index
        ? { ...product, quantity: Math.max(1, product.quantity - 1) }
        : product
    ))
  }}>−</button>

  <span>{item.quantity}</span>

  <button onClick={() => {
    setCart(cart.map((product, i) =>
      i === index
        ? { ...product, quantity: product.quantity + 1 }
        : product
    ))
  }}>+</button>
</div>

    <button onClick={() => {
      setCart(cart.filter((_, i) => i !== index))
    }}>
      {language === 'en' ? 'Remove' : 'ತೆಗೆದುಹಾಕಿ'}
    </button>
  </div>
))
      )}{cart.length > 0 && (
  <h3>
    Total: ₹{cart.reduce((total, item) => {
return total + Number(item.price.replace(/[^\d]/g, '')) * item.quantity    }, 0)}
  </h3>
)}
{cart.length > 0 && (
  <button
    className="checkout-btn"
    onClick={() => {
  setShowCart(false)
  setShowCheckout(true)
}}
  >
    {language === 'en' ? 'Proceed to Checkout' : 'ಮುಂದುವರಿಯಿರಿ'}
  </button>
)}
    </div>
  </div>
)}
{showAddProduct && (
  <div className="modal-overlay">
    <div className="product-modal">

      <button
        className="close-btn"
        onClick={() => setShowAddProduct(false)}
      >
        ✕
      </button>

      <h2>
        {language === 'en' ? 'Add New Product' : 'ಹೊಸ ಉತ್ಪನ್ನ ಸೇರಿಸಿ'}
      </h2>

      <input
        type="text"
        placeholder={language === 'en' ? 'Product Name' : 'ಉತ್ಪನ್ನದ ಹೆಸರು'}
        value={newProductName}
        onChange={(e) => setNewProductName(e.target.value)}
      />

      <input
        type="number"
        placeholder={language === 'en' ? 'Price (₹)' : 'ಬೆಲೆ (₹)'}
        value={newProductPrice}
        onChange={(e) => setNewProductPrice(e.target.value)}
      />

      <select
        value={newProductCategory}
        onChange={(e) => setNewProductCategory(e.target.value)}
      >
        <option value="Rice & Grains">Rice & Grains</option>
        <option value="Pulses & Dal">Pulses & Dal</option>
        <option value="Flour & Powders">Flour & Powders</option>
        <option value="Fresh Vegetables">Fresh Vegetables</option>
        <option value="Cooking Essentials">Cooking Essentials</option>
      </select>

      <button onClick={() => setShowAddProduct(false)}>
  {language === 'en' ? 'Close' : 'ಮುಚ್ಚಿ'}
</button>

<button
  onClick={() => {
    if (!newProductName.trim() || !newProductPrice || Number(newProductPrice) <= 0) {
      alert(language === 'en'
        ? 'Enter a valid product name and price.'
        : 'ಸರಿಯಾದ ಉತ್ಪನ್ನದ ಹೆಸರು ಮತ್ತು ಬೆಲೆಯನ್ನು ನಮೂದಿಸಿ.')
      return
    }

    setSellerProducts([
      ...sellerProducts,
      {
        name: newProductName,
        kannada: newProductName,
        price: `₹${newProductPrice} / kg`,
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500',
        category: newProductCategory
      }
    ])

    setNewProductName('')
    setNewProductPrice('')
    setShowAddProduct(false)
  }}
>
  {language === 'en' ? 'Save Product' : 'ಉತ್ಪನ್ನ ಉಳಿಸಿ'}
</button>

    </div>
  </div>
)}{showCheckout && (
  <div className="modal-overlay">
    <div className="product-modal">
      <button
        className="close-btn"
        onClick={() => setShowCheckout(false)}
      >
        ✕
      </button>

      <h2>
        {language === 'en' ? 'Checkout Details' : 'ಆರ್ಡರ್ ವಿವರಗಳು'}
      </h2>

      <input
  type="text"
  placeholder={language === 'en' ? 'Your Name' : 'ನಿಮ್ಮ ಹೆಸರು'}
  value={customerName}
  onChange={(e) => setCustomerName(e.target.value)}
/>

<input
  type="tel"
  placeholder={language === 'en' ? 'Phone Number' : 'ಫೋನ್ ನಂಬರ್'}
  value={customerPhone}
  onChange={(e) => setCustomerPhone(e.target.value)}
/>

<textarea
  placeholder={language === 'en' ? 'Delivery Address' : 'ವಿಳಾಸ'}
  value={customerAddress}
  onChange={(e) => setCustomerAddress(e.target.value)}
/>

      <button
  onClick={() => {
    if (!customerName || !customerPhone || !customerAddress) {
      alert(language === 'en'
        ? 'Please fill all details.'
        : 'ದಯವಿಟ್ಟು ಎಲ್ಲಾ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.')
      return
    }

    if (!/^[0-9]{10}$/.test(customerPhone)) {
      alert(language === 'en'
        ? 'Enter a valid 10-digit phone number.'
        : 'ಸರಿಯಾದ 10 ಅಂಕಿಯ ಫೋನ್ ನಂಬರ್ ನಮೂದಿಸಿ.')
      return
    }

    alert(language === 'en'
      ? 'Order placed successfully!'
      : 'ಆರ್ಡರ್ ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ!')

    setCart([])
    setCustomerName('')
    setCustomerPhone('')
    setCustomerAddress('')
    setShowCheckout(false)
  }}
>
  {language === 'en' ? 'Place Order' : 'ಆರ್ಡರ್ ಮಾಡಿ'}
</button>
    </div>
  </div>
)}{selectedProduct && (
  <div className="modal-overlay">
    <div className="product-modal">
      <button
        className="close-btn"
        onClick={() => setSelectedProduct(null)}
      >
        ✕
      </button>

      <img src={selectedProduct.image} alt={selectedProduct.name} />

      <h2>{language === 'en' ? selectedProduct.name : selectedProduct.kannada}</h2>

      <h3>{selectedProduct.price}</h3>

      <p>
        {language === 'en'
          ? 'Quality grocery product from your local market.'
          : 'ನಿಮ್ಮ ಸ್ಥಳೀಯ ಮಾರುಕಟ್ಟೆಯ ಉತ್ತಮ ಗುಣಮಟ್ಟದ ದಿನಸಿ ಉತ್ಪನ್ನ.'}
      </p>

      <button onClick={() => setSelectedProduct(null)}>
        {language === 'en' ? 'Close' : 'ಮುಚ್ಚಿ'}
      </button>
    <button
  onClick={() => {
    setCart([...cart, { ...selectedProduct, quantity: 1 }])
    setSelectedProduct(null)
  }}
>
  {language === 'en' ? 'Add to Cart 🛒' : 'ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ 🛒'}
</button></div>
  </div>
)}<section className="seller" id="sellers">
        <h2>{language === 'en' ? 'Support Your Local Sellers' : 'ನಿಮ್ಮ ಸ್ಥಳೀಯ ಮಾರಾಟಗಾರರನ್ನು ಬೆಂಬಲಿಸಿ'}</h2>
        <p>
  {language === 'en'
    ? 'Discover local grocery businesses and their products.'
    : 'ಸ್ಥಳೀಯ ದಿನಸಿ ಅಂಗಡಿಗಳು ಮತ್ತು ಅವುಗಳ ಉತ್ಪನ್ನಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.'}
</p>
        <h3>N. K. G. Kudva & P. V. Shenoy</h3>
        <p>
  {language === 'en'
    ? 'General Merchants · Panemangalore'
    : 'ಸಗಟು ಮತ್ತು ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರಿಗಳು · ಪಾಣೆಮಂಗಳೂರು'}
</p>
      </section>

      <footer id="about">
  <h2>LocalMart</h2>
  <p>
    {language === 'en'
      ? 'Promoting local businesses, connecting communities.'
      : 'ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಗಳನ್ನು ಉತ್ತೇಜಿಸಿ, ಸಮುದಾಯಗಳನ್ನು ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.'}
  </p>
  <p>
    {language === 'en'
      ? '© 2026 LocalMart. All rights reserved.'
      : '© 2026 LocalMart. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.'}
  </p>
<section className="seller-dashboard">
  <h2>
    {language === 'en' ? 'Seller Dashboard' : 'ಮಾರಾಟಗಾರರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್'}
  </h2>
  <p>
    {language === 'en'
      ? 'Manage your grocery products and track your business.'
      : 'ನಿಮ್ಮ ದಿನಸಿ ಉತ್ಪನ್ನಗಳನ್ನು ನಿರ್ವಹಿಸಿ ಮತ್ತು ವ್ಯವಹಾರವನ್ನು ಗಮನಿಸಿ.'}
  </p>
  <button
  className="add-product-btn"
  onClick={() => setShowAddProduct(true)}
>
  + {language === 'en' ? 'Add New Product' : 'ಹೊಸ ಉತ್ಪನ್ನ ಸೇರಿಸಿ'}
</button>
<div className="dashboard-cards">

  <div className="dashboard-card">
    <h3>📦</h3>
    <h2>{27 + sellerProducts.length}</h2>
    <p>{language === 'en' ? 'Total Products' : 'ಒಟ್ಟು ಉತ್ಪನ್ನಗಳು'}</p>
  </div>

  <div className="dashboard-card">
    <h3>🛒</h3>
    <h2>0</h2>
    <p>{language === 'en' ? 'Orders Received' : 'ಸ್ವೀಕರಿಸಿದ ಆರ್ಡರ್‌ಗಳು'}</p>
  </div>

  <div className="dashboard-card">
    <h3>🟢</h3>
    <h2>{language === 'en' ? 'Active' : 'ಸಕ್ರಿಯ'}</h2>
    <p>{language === 'en' ? 'Business Status' : 'ವ್ಯವಹಾರದ ಸ್ಥಿತಿ'}</p>
  </div>

</div>
</section></footer>
    </div>
  )
}

export default App
