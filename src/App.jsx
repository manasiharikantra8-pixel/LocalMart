
import { useCallback, useEffect, useState } from 'react'
import './App.css'

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:5000'

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500'

const categories = [
  ['Rice & Grains', 'à²…à²•à³à²•à²¿ à²®à²¤à³à²¤à³ à²§à²¾à²¨à³à²¯à²—à²³à³', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500'],
  ['Pulses & Dal', 'à²¬à³‡à²³à³†à²•à²¾à²³à³à²—à²³à³', 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=500'],
  ['Flour & Powders', 'à²¹à²¿à²Ÿà³à²Ÿà³ à²®à²¤à³à²¤à³ à²ªà³à²¡à²¿à²—à²³à³', 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=500'],
  ['Fresh Vegetables', 'à²¤à²¾à²œà²¾ à²¤à²°à²•à²¾à²°à²¿à²—à²³à³', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500'],
  ['Cooking Essentials', 'à²…à²¡à³à²—à³† à²¸à²¾à²®à²—à³à²°à²¿à²—à²³à³', 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500']
]

const sampleProducts = [
  ['Rice (Akki)', 'à²…à²•à³à²•à²¿', 'â‚¹60 / kg', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500', 'Rice & Grains'],
  ['Boiled Rice', 'à²•à³à²šà³à²šà²²à²•à³à²•à²¿', 'â‚¹55 / kg', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500', 'Rice & Grains'],
  ['Raw Rice', 'à²¸à³‹à²¨à²¾à²®à²¸à³‚à²°à²¿ à²…à²•à³à²•à²¿', 'â‚¹58 / kg', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500', 'Rice & Grains'],
  ['Wheat', 'à²—à³‹à²§à²¿', 'â‚¹40 / kg', 'https://images.unsplash.com/photo-1663025293688-322e16b6cb66?w=500', 'Rice & Grains'],
  ['Ragi', 'à²°à²¾à²—à²¿', 'â‚¹45 / kg', 'https://images.unsplash.com/photo-1620827792322-5960fe216618?w=500', 'Rice & Grains'],

  ['Urad Dal', 'à²‰à²¦à³à²¦à²¿à²¨ à²¬à³‡à²³à³†', 'â‚¹120 / kg', 'https://images.unsplash.com/photo-1653511774008-b191fd19347b?w=500', 'Pulses & Dal'],
  ['Toor Dal', 'à²¤à³Šà²—à²°à²¿ à²¬à³‡à²³à³†', 'â‚¹150 / kg', 'https://images.unsplash.com/photo-1724418020207-144b3ba54d2d?w=500', 'Pulses & Dal'],
  ['Moong Dal', 'à²¹à³†à²¸à²°à³ à²¬à³‡à²³à³†', 'â‚¹120 / kg', 'https://images.unsplash.com/photo-1577110563838-e408b455c91d?w=500', 'Pulses & Dal'],
  ['Chana Dal', 'à²•à²¡à²²à³† à²¬à³‡à²³à³†', 'â‚¹85 / kg', 'https://images.unsplash.com/photo-1724418020207-144b3ba54d2d?w=500', 'Pulses & Dal'],
  ['Masoor Dal', 'à²®à²¸à³‚à²° à²¬à³‡à²³à³†', 'â‚¹90 / kg', 'https://images.unsplash.com/photo-1770617476260-1addeea7c826?w=500', 'Pulses & Dal'],
  ['Green Gram', 'à²¹à³†à²¸à²°à³ à²•à²¾à²³à³', 'â‚¹110 / kg', 'https://images.unsplash.com/photo-1577110563838-e408b455c91d?w=500', 'Pulses & Dal'],

  ['Wheat Flour', 'à²—à³‹à²§à²¿ à²¹à²¿à²Ÿà³à²Ÿà³', 'â‚¹45 / kg', 'https://flourworks.in/cdn/shop/files/SehoreSharbattiFront_1.png?v=1781789857&width=1100', 'Flour & Powders'],
  ['Maida', 'à²®à³ˆà²¦à²¾', 'â‚¹40 / kg', 'https://shop.theanilgroup.com/cdn/shop/files/Anil_Maida_500g_front.jpg?v=1774877080&width=300', 'Flour & Powders'],
  ['Ragi Flour', 'à²°à²¾à²—à²¿ à²¹à²¿à²Ÿà³à²Ÿà³', 'â‚¹50 / kg', 'https://shop.theanilgroup.com/cdn/shop/files/Anil_finger_millet_flour__500g_front.jpg?v=1774876547&width=300', 'Flour & Powders'],

  ['Tomato', 'à²Ÿà³Šà²®à³‡à²Ÿà³Š', 'â‚¹40 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/Tomato%20(1).jpg?width=500', 'Fresh Vegetables'],
  ['Potato', 'à²†à²²à³‚à²—à²¡à³à²¡à³†', 'â‚¹30 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/A%20Potato.jpg?width=500', 'Fresh Vegetables'],
  ['Onion', 'à²ˆà²°à³à²³à³à²³à²¿', 'â‚¹35 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/Onions%20700x530.jpg?width=500', 'Fresh Vegetables'],
  ['Cabbage', 'à²Žà²²à³†à²•à³‹à²¸à³', 'â‚¹30 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/Cabbage.jpg?width=500', 'Fresh Vegetables'],
  ['Cauliflower', 'à²¹à³‚à²•à³‹à²¸à³', 'â‚¹40 / piece', 'https://commons.wikimedia.org/wiki/Special:FilePath/19%20-%20cauliflower.jpg?width=500', 'Fresh Vegetables'],
  ['Carrot', 'à²•à³à²¯à²¾à²°à³†à²Ÿà³', 'â‚¹50 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/CARROT.jpg?width=500', 'Fresh Vegetables'],

  ['Salt', 'à²‰à²ªà³à²ªà³', 'â‚¹20 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/Salt%20in%20a%20bowl.jpg?width=500', 'Cooking Essentials'],
  ['Sugar', 'à²¸à²•à³à²•à²°à³†', 'â‚¹45 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/Bowl%20of%20white%20sugar.jpg?width=500', 'Cooking Essentials'],
  ['Cooking Oil', 'à²…à²¡à³à²—à³† à²Žà²£à³à²£à³†', 'â‚¹150 / litre', 'https://commons.wikimedia.org/wiki/Special:FilePath/Cooking%20oil.jpg?width=500', 'Cooking Essentials'],
  ['Jaggery', 'à²¬à³†à²²à³à²²', 'â‚¹60 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/Jaggery%20cubes.jpg?width=500', 'Cooking Essentials'],
  ['Turmeric Powder', 'à²…à²°à²¿à²¶à²¿à²¨ à²ªà³à²¡à²¿', 'â‚¹80 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/Turmeric-powder.jpg?width=500', 'Cooking Essentials'],
  ['Chilli Powder', 'à²®à³†à²£à²¸à²¿à²¨ à²ªà³à²¡à²¿', 'â‚¹100 / kg', 'https://commons.wikimedia.com/wiki/Special:FilePath/Red%20chilli%20powder.jpg?width=500', 'Cooking Essentials'],
  ['Garam Masala', 'à²—à²°à²‚ à²®à²¸à²¾à²²à²¾', 'â‚¹120 / kg', 'https://commons.wikimedia.org/wiki/Special:FilePath/Garam%20masala.jpg?width=500', 'Cooking Essentials']
]

// Convert backend product data into the frontend format
const formatApiProduct = (product) => ({
  id: product.id,
  name: product.product_name,
  kannada: product.product_name,
  price: `â‚¹${product.price}`,
  image: product.image_url || FALLBACK_IMAGE,
  category: product.category,
  isFromDatabase: true
})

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

  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerAddress, setCustomerAddress] = useState('')

  // Backend state
  const [apiProducts, setApiProducts] = useState([])
  const [sellerEmail, setSellerEmail] = useState('')
  const [sellerPassword, setSellerPassword] = useState('')
  const [token, setToken] = useState(
    () => localStorage.getItem('localmart_token') || ''
  )
  const [dashboardData, setDashboardData] = useState(null)
  const [apiMessage, setApiMessage] = useState('')
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [savingProduct, setSavingProduct] = useState(false)
  const [myProducts, setMyProducts] = useState([])
  const [editingProduct, setEditingProduct] = useState(null)
  const [editProductName, setEditProductName] = useState('')
  const [editProductPrice, setEditProductPrice] = useState('')
  const [editProductCategory, setEditProductCategory] = useState('Rice & Grains')
  const [savingEdit, setSavingEdit] = useState(false)

  // Load products from SQLite through Flask
  const loadProducts = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/api/products/`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not load products')
      }

      setApiProducts((data.products || []).map(formatApiProduct))
    } catch (error) {
      console.error('Product loading error:', error)
      setApiMessage('Could not load database products. Check whether Flask is running.')
    } finally {
      setLoadingProducts(false)
    }
  }, [])

  useEffect(() => {
    Promise.resolve().then(loadProducts)
  }, [loadProducts])

  // Load actual vendor dashboard information
  const loadDashboard = useCallback(async (authToken) => {
    try {
      const response = await fetch(`${API_BASE}/api/vendors/dashboard`, {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not load dashboard')
      }

      setDashboardData(data.dashboard)
    } catch (error) {
      setDashboardData(null)
      setApiMessage(error.message)
    }
  }, [])

  // Load only the products owned by the logged-in vendor
  const loadMyProducts = useCallback(async (authToken) => {
    try {
      const response = await fetch(`${API_BASE}/api/vendors/my-products`, {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not load your products')
      }

      setMyProducts(data.products || [])
    } catch (error) {
      setMyProducts([])
      setApiMessage(error.message)
    }
  }, [])

  // Record product views and clicks in the backend
  const recordProductActivity = async (product, eventType) => {
    if (!product?.isFromDatabase) return

    try {
      const response = await fetch(
        `${API_BASE}/api/products/${product.id}/activity`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            event_type: eventType
          })
        }
      )

      if (!response.ok) {
        console.error('Could not record product activity')
        return
      }

      if (token) {
        await loadDashboard(token)
      }
    } catch (error) {
      console.error('Activity tracking error:', error)
    }
  }

  // Load vendor information when the login token changes
  useEffect(() => {
    if (token) {
      Promise.resolve().then(() => {
        loadDashboard(token)
        loadMyProducts(token)
      })
    }
  }, [token, loadDashboard, loadMyProducts])

  // Vendor login
  const handleLogin = async () => {
    if (!sellerEmail.trim() || !sellerPassword) {
      setApiMessage('Enter your vendor email and password.')
      return
    }

    try {
      const response = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: sellerEmail.trim(),
          password: sellerPassword
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      localStorage.setItem('localmart_token', data.token)
      setToken(data.token)
      setSellerPassword('')
      setApiMessage('Vendor login successful!')
    } catch (error) {
      setApiMessage(error.message)
    }
  }

  // Vendor logout
  const handleLogout = () => {
    localStorage.removeItem('localmart_token')
    setToken('')
    setDashboardData(null)
    setMyProducts([])
    setApiMessage('Logged out successfully.')
  }

  // Add a product to the backend database
  const handleAddProduct = async () => {
    if (
      !newProductName.trim() ||
      !newProductPrice ||
      !Number.isFinite(Number(newProductPrice)) ||
      Number(newProductPrice) <= 0
    ) {
      alert('Enter a valid product name and price.')
      return
    }

    if (!token) {
      alert('Please login as a vendor first.')
      return
    }

    setSavingProduct(true)

    try {
      const response = await fetch(`${API_BASE}/api/products/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          product_name: newProductName.trim(),
          description: '',
          category: newProductCategory,
          price: Number(newProductPrice),
          image_url: ''
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not add product')
      }

      await loadProducts()
      await loadDashboard(token)
      await loadMyProducts(token)

      setNewProductName('')
      setNewProductPrice('')
      setNewProductCategory('Rice & Grains')
      setShowAddProduct(false)
      setApiMessage('Product added successfully!')
    } catch (error) {
      alert(error.message)
    } finally {
      setSavingProduct(false)
    }
  }

  // Open the edit form with the selected product's current details
  const openEditProduct = (product) => {
    setEditingProduct(product)
    setEditProductName(product.product_name)
    setEditProductPrice(String(product.price))
    setEditProductCategory(product.category)
  }

  // Save product changes through the backend PUT endpoint
  const handleUpdateProduct = async () => {
    if (
      !editingProduct ||
      !editProductName.trim() ||
      !editProductPrice ||
      !Number.isFinite(Number(editProductPrice)) ||
      Number(editProductPrice) <= 0
    ) {
      alert('Enter a valid product name and price.')
      return
    }

    setSavingEdit(true)

    try {
      const response = await fetch(
        `${API_BASE}/api/products/${editingProduct.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            product_name: editProductName.trim(),
            category: editProductCategory,
            price: Number(editProductPrice)
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not update product')
      }

      await loadProducts()
      await loadMyProducts(token)
      await loadDashboard(token)
      setEditingProduct(null)
      setApiMessage('Product updated successfully!')
    } catch (error) {
      alert(error.message)
    } finally {
      setSavingEdit(false)
    }
  }

  // Delete is implemented by the backend as a soft delete
  const handleDeleteProduct = async (product) => {
    const confirmed = window.confirm(
      `Delete "${product.product_name}" from your products?`
    )

    if (!confirmed) return

    try {
      const response = await fetch(
        `${API_BASE}/api/products/${product.id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not delete product')
      }

      await loadProducts()
      await loadMyProducts(token)
      await loadDashboard(token)
      setApiMessage('Product deleted successfully.')
    } catch (error) {
      alert(error.message)
    }
  }

  // Combine sample products with database products
  const allProducts = [
    ...sampleProducts.map((product, index) => ({
      id: `sample-${index}`,
      name: product[0],
      kannada: product[1],
      price: product[2],
      image: product[3],
      category: product[4],
      isFromDatabase: false
    })),
    ...apiProducts
  ]

  // Search and category filtering
  const filteredProducts = allProducts.filter(product => {
    const matchesSearch =
      `${product.name} ${product.kannada}`
        .toLowerCase()
        .includes(search.toLowerCase())

    const matchesCategory =
      selectedCategory === 'All' ||
      product.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const cartTotal = cart.reduce((total, item) => {
    const price = Number(item.price.replace(/[^\d.]/g, ''))
    return total + price * item.quantity
  }, 0)

  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <h2>ðŸŒ¿ LocalMart</h2>

        <div className="nav-links">
          <a href="#">{language === 'en' ? 'Home' : 'à²®à³à²–à²ªà³à²Ÿ'}</a>
          <a href="#categories">{language === 'en' ? 'Categories' : 'à²µà²°à³à²—à²—à²³à³'}</a>
          <a href="#products">{language === 'en' ? 'Products' : 'à²‰à²¤à³à²ªà²¨à³à²¨à²—à²³à³'}</a>
          <a href="#sellers">{language === 'en' ? 'Local Sellers' : 'à²¸à³à²¥à²³à³€à²¯ à²®à²¾à²°à²¾à²Ÿà²—à²¾à²°à²°à³'}</a>
          <a href="#about">{language === 'en' ? 'About' : 'à²¨à²®à³à²® à²¬à²—à³à²—à³†'}</a>
        </div>

        <button
          className="lang-btn"
          onClick={() => setLanguage(language === 'en' ? 'kn' : 'en')}
        >
          {language === 'en' ? 'à²•à²¨à³à²¨à²¡' : 'English'}
        </button>

        <button
          className="cart-btn"
          onClick={() => setShowCart(!showCart)}
        >
          ðŸ›’ Cart ({cart.reduce((total, item) => total + item.quantity, 0)})
        </button>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <p className="tag">
            {language === 'en' ? 'YOUR LOCAL MARKETPLACE' : 'à²¨à²¿à²®à³à²® à²¸à³à²¥à²³à³€à²¯ à²®à²¾à²°à³à²•à²Ÿà³à²Ÿà³†'}
          </p>

          <h1>
            {language === 'en' ? (
              <>Fresh Essentials.<br /><span>Local Connections.</span></>
            ) : (
              <>à²¤à²¾à²œà²¾ à²…à²—à²¤à³à²¯ à²µà²¸à³à²¤à³à²—à²³à³.<br /><span>à²¸à³à²¥à²³à³€à²¯ à²¸à²‚à²ªà²°à³à²•à²—à²³à³.</span></>
            )}
          </h1>

          <p>
            {language === 'en'
              ? 'Discover quality groceries, grains, pulses and fresh vegetables from your trusted local shops.'
              : 'à²¨à²¿à²®à³à²® à²¨à²‚à²¬à²¿à²•à²¸à³à²¥ à²¸à³à²¥à²³à³€à²¯ à²…à²‚à²—à²¡à²¿à²—à²³à²¿à²‚à²¦ à²‰à²¤à³à²¤à²® à²—à³à²£à²®à²Ÿà³à²Ÿà²¦ à²¦à²¿à²¨à²¸à²¿, à²§à²¾à²¨à³à²¯à²—à²³à³, à²¬à³‡à²³à³†à²•à²¾à²³à³à²—à²³à³ à²®à²¤à³à²¤à³ à²¤à²¾à²œà²¾ à²¤à²°à²•à²¾à²°à²¿à²—à²³à²¨à³à²¨à³ à²–à²°à³€à²¦à²¿à²¸à²¿.'}
          </p>

          <a href="#products" className="explore-btn">
            {language === 'en' ? 'Explore Products â†’' : 'à²‰à²¤à³à²ªà²¨à³à²¨à²—à²³à²¨à³à²¨à³ à²µà³€à²•à³à²·à²¿à²¸à²¿ â†’'}
          </a>
        </div>
      </section>

      {/* Categories */}
      <section className="categories" id="categories">
        <h2>{language === 'en' ? 'Shop By Category' : 'à²µà²°à³à²—à²—à²³ à²ªà³à²°à²•à²¾à²° à²–à²°à³€à²¦à²¿à²¸à²¿'}</h2>

        <p>
          {language === 'en'
            ? 'Everything you need, from your local market.'
            : 'à²¨à²¿à²®à³à²® à²¸à³à²¥à²³à³€à²¯ à²®à²¾à²°à³à²•à²Ÿà³à²Ÿà³†à²¯à²²à³à²²à²¿ à²¨à²¿à²®à²—à³† à²¬à³‡à²•à²¾à²¦ à²Žà²²à³à²²à²µà³‚.'}
        </p>

        <div className="category-grid">
          {categories.map(([item, kannada, image]) => (
            <div
              className="category-card"
              key={item}
              onClick={() => {
                setSelectedCategory(item)
                document.getElementById('products').scrollIntoView({
                  behavior: 'smooth'
                })
              }}
              style={{ cursor: 'pointer' }}
            >
              <img src={image} alt={item} />
              <h3>{language === 'en' ? item : kannada}</h3>
              <p>{language === 'en' ? 'Explore Products â†’' : 'à²‰à²¤à³à²ªà²¨à³à²¨à²—à²³à²¨à³à²¨à³ à²µà³€à²•à³à²·à²¿à²¸à²¿ â†’'}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="products" id="products">
        <h2>{language === 'en' ? 'Popular Products' : 'à²œà²¨à²ªà³à²°à²¿à²¯ à²‰à²¤à³à²ªà²¨à³à²¨à²—à²³à³'}</h2>

        <button
          className="reset-btn"
          onClick={() => {
            setSelectedCategory('All')
            setSearch('')
          }}
        >
          {language === 'en' ? 'Show All Products' : 'à²Žà²²à³à²²à²¾ à²‰à²¤à³à²ªà²¨à³à²¨à²—à²³à²¨à³à²¨à³ à²¤à³‹à²°à²¿à²¸à²¿'}
        </button>

        <div className="search-box">
          <input
            type="text"
            placeholder={
              language === 'en'
                ? 'Search rice, dal, vegetables...'
                : 'à²…à²•à³à²•à²¿, à²¬à³‡à²³à³†, à²¤à²°à²•à²¾à²°à²¿à²—à²³à²¨à³à²¨à³ à²¹à³à²¡à³à²•à²¿...'
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <p>
          {language === 'en'
            ? 'Sample prices for demonstration only. Actual prices may vary by seller.'
            : 'à²‡à²µà³ à²ªà³à²°à²¦à²°à³à²¶à²¨à²•à³à²•à²¾à²—à²¿ à²¨à³€à²¡à²¿à²°à³à²µ à²®à²¾à²¦à²°à²¿ à²¬à³†à²²à³†à²—à²³à³ à²®à²¾à²¤à³à²°. à²¨à²¿à²œà²µà²¾à²¦ à²¬à³†à²²à³†à²—à²³à³ à²®à²¾à²°à²¾à²Ÿà²—à²¾à²°à²° à²†à²§à²¾à²°à²¦ à²®à³‡à²²à³† à²¬à²¦à²²à²¾à²—à²¬à²¹à³à²¦à³.'}
        </p>

        {loadingProducts && <p>Loading database products...</p>}

        <div className="product-grid">
          {filteredProducts.map(product => (
            <div className="product-card" key={product.id}>
              <div className="product-placeholder">
                <img src={product.image} alt={product.name} />
              </div>

              <h3>
                {language === 'en' ? product.name : product.kannada}
              </h3>

              <p>{product.price}</p>

              <button onClick={() => {
                setSelectedProduct(product)
                recordProductActivity(product, 'view')
              }}>
                {language === 'en' ? 'View Product' : 'à²‰à²¤à³à²ªà²¨à³à²¨ à²µà³€à²•à³à²·à²¿à²¸à²¿'}
              </button>
            </div>
          ))}
        </div>

        {!loadingProducts && filteredProducts.length === 0 && (
          <p>
            {language === 'en'
              ? 'No products found.'
              : 'à²¯à²¾à²µà³à²¦à³‡ à²‰à²¤à³à²ªà²¨à³à²¨à²—à²³à³ à²•à²‚à²¡à³à²¬à²‚à²¦à²¿à²²à³à²².'}
          </p>
        )}
      </section>

      {/* Cart */}
      {showCart && (
        <div className="modal-overlay">
          <div className="product-modal">
            <button className="close-btn" onClick={() => setShowCart(false)}>
              âœ•
            </button>

            <h2>{language === 'en' ? 'My Cart ðŸ›’' : 'à²¨à²¨à³à²¨ à²•à²¾à²°à³à²Ÿà³ ðŸ›’'}</h2>

            {cart.length === 0 ? (
              <p>{language === 'en' ? 'Your cart is empty.' : 'à²¨à²¿à²®à³à²® à²•à²¾à²°à³à²Ÿà³ à²–à²¾à²²à²¿à²¯à²¾à²—à²¿à²¦à³†.'}</p>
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
                    }}>
                      âˆ’
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => {
                      setCart(cart.map((product, i) =>
                        i === index
                          ? { ...product, quantity: product.quantity + 1 }
                          : product
                      ))
                    }}>
                      +
                    </button>
                  </div>

                  <button onClick={() => {
                    setCart(cart.filter((_, i) => i !== index))
                  }}>
                    {language === 'en' ? 'Remove' : 'à²¤à³†à²—à³†à²¦à³à²¹à²¾à²•à²¿'}
                  </button>
                </div>
              ))
            )}

            {cart.length > 0 && <h3>Total: â‚¹{cartTotal.toFixed(2)}</h3>}

            {cart.length > 0 && (
              <button
                className="checkout-btn"
                onClick={() => {
                  setShowCart(false)
                  setShowCheckout(true)
                }}
              >
                {language === 'en' ? 'Proceed to Checkout' : 'à²®à³à²‚à²¦à³à²µà²°à²¿à²¯à²¿à²°à²¿'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {showAddProduct && (
        <div className="modal-overlay">
          <div className="product-modal">
            <button
              className="close-btn"
              onClick={() => setShowAddProduct(false)}
            >
              âœ•
            </button>

            <h2>
              {language === 'en' ? 'Add New Product' : 'à²¹à³Šà²¸ à²‰à²¤à³à²ªà²¨à³à²¨ à²¸à³‡à²°à²¿à²¸à²¿'}
            </h2>

            <input
              type="text"
              placeholder={language === 'en' ? 'Product Name' : 'à²‰à²¤à³à²ªà²¨à³à²¨à²¦ à²¹à³†à²¸à²°à³'}
              value={newProductName}
              onChange={(e) => setNewProductName(e.target.value)}
            />

            <input
              type="number"
              min="0.01"
              step="0.01"
              placeholder={language === 'en' ? 'Price (â‚¹)' : 'à²¬à³†à²²à³† (â‚¹)'}
              value={newProductPrice}
              onChange={(e) => setNewProductPrice(e.target.value)}
            />

            <select
              value={newProductCategory}
              onChange={(e) => setNewProductCategory(e.target.value)}
            >
              {categories.map(([category]) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <button onClick={() => setShowAddProduct(false)}>
              {language === 'en' ? 'Close' : 'à²®à³à²šà³à²šà²¿'}
            </button>

            <button onClick={handleAddProduct} disabled={savingProduct}>
              {savingProduct
                ? 'Saving...'
                : language === 'en'
                  ? 'Save Product'
                  : 'à²‰à²¤à³à²ªà²¨à³à²¨ à²‰à²³à²¿à²¸à²¿'}
            </button>
          </div>
        </div>
      )}

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="modal-overlay">
          <div className="product-modal">
            <button
              className="close-btn"
              onClick={() => setEditingProduct(null)}
            >
              âœ•
            </button>

            <h2>Edit Product</h2>

            <input
              type="text"
              placeholder="Product Name"
              value={editProductName}
              onChange={(e) => setEditProductName(e.target.value)}
            />

            <input
              type="number"
              min="0.01"
              step="0.01"
              placeholder="Price (â‚¹)"
              value={editProductPrice}
              onChange={(e) => setEditProductPrice(e.target.value)}
            />

            <select
              value={editProductCategory}
              onChange={(e) => setEditProductCategory(e.target.value)}
            >
              {categories.map(([category]) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <button onClick={() => setEditingProduct(null)}>
              Cancel
            </button>
            <button onClick={handleUpdateProduct} disabled={savingEdit}>
              {savingEdit ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      )}

      {/* Checkout */}
      {showCheckout && (
        <div className="modal-overlay">
          <div className="product-modal">
            <button
              className="close-btn"
              onClick={() => setShowCheckout(false)}
            >
              âœ•
            </button>

            <h2>
              {language === 'en' ? 'Checkout Details' : 'à²†à²°à³à²¡à²°à³ à²µà²¿à²µà²°à²—à²³à³'}
            </h2>

            <input
              type="text"
              placeholder={language === 'en' ? 'Your Name' : 'à²¨à²¿à²®à³à²® à²¹à³†à²¸à²°à³'}
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />

            <input
              type="tel"
              placeholder={language === 'en' ? 'Phone Number' : 'à²«à³‹à²¨à³ à²¨à²‚à²¬à²°à³'}
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
            />

            <textarea
              placeholder={language === 'en' ? 'Delivery Address' : 'à²µà²¿à²³à²¾à²¸'}
              value={customerAddress}
              onChange={(e) => setCustomerAddress(e.target.value)}
            />

            <button onClick={() => {
              if (!customerName || !customerPhone || !customerAddress) {
                alert('Please fill all details.')
                return
              }

              if (!/^[0-9]{10}$/.test(customerPhone)) {
                alert('Enter a valid 10-digit phone number.')
                return
              }

              alert('Order placed successfully!')

              setCart([])
              setCustomerName('')
              setCustomerPhone('')
              setCustomerAddress('')
              setShowCheckout(false)
            }}>
              {language === 'en' ? 'Place Order' : 'à²†à²°à³à²¡à²°à³ à²®à²¾à²¡à²¿'}
            </button>
          </div>
        </div>
      )}

      {/* Selected Product */}
      {selectedProduct && (
        <div className="modal-overlay">
          <div className="product-modal">
            <button
              className="close-btn"
              onClick={() => setSelectedProduct(null)}
            >
              âœ•
            </button>

            <img src={selectedProduct.image} alt={selectedProduct.name} />

            <h2>
              {language === 'en'
                ? selectedProduct.name
                : selectedProduct.kannada}
            </h2>

            <h3>{selectedProduct.price}</h3>

            <p>
              {language === 'en'
                ? 'Quality grocery product from your local market.'
                : 'à²¨à²¿à²®à³à²® à²¸à³à²¥à²³à³€à²¯ à²®à²¾à²°à³à²•à²Ÿà³à²Ÿà³†à²¯ à²‰à²¤à³à²¤à²® à²—à³à²£à²®à²Ÿà³à²Ÿà²¦ à²¦à²¿à²¨à²¸à²¿ à²‰à²¤à³à²ªà²¨à³à²¨.'}
            </p>

            <button onClick={() => setSelectedProduct(null)}>
              {language === 'en' ? 'Close' : 'à²®à³à²šà³à²šà²¿'}
            </button>

            <button onClick={() => {
              recordProductActivity(selectedProduct, 'click')
              setCart([...cart, { ...selectedProduct, quantity: 1 }])
              setSelectedProduct(null)
            }}>
              {language === 'en' ? 'Add to Cart ðŸ›’' : 'à²•à²¾à²°à³à²Ÿà³â€Œà²—à³† à²¸à³‡à²°à²¿à²¸à²¿ ðŸ›’'}
            </button>
          </div>
        </div>
      )}

      {/* Local Sellers */}
      <section className="seller" id="sellers">
        <h2>
          {language === 'en'
            ? 'Support Your Local Sellers'
            : 'à²¨à²¿à²®à³à²® à²¸à³à²¥à²³à³€à²¯ à²®à²¾à²°à²¾à²Ÿà²—à²¾à²°à²°à²¨à³à²¨à³ à²¬à³†à²‚à²¬à²²à²¿à²¸à²¿'}
        </h2>

        <p>
          {language === 'en'
            ? 'Discover local grocery businesses and their products.'
            : 'à²¸à³à²¥à²³à³€à²¯ à²¦à²¿à²¨à²¸à²¿ à²…à²‚à²—à²¡à²¿à²—à²³à³ à²®à²¤à³à²¤à³ à²…à²µà³à²—à²³ à²‰à²¤à³à²ªà²¨à³à²¨à²—à²³à²¨à³à²¨à³ à²…à²¨à³à²µà³‡à²·à²¿à²¸à²¿.'}
        </p>

        <h3>N. K. G. Kudva & P. V. Shenoy</h3>

        <p>
          {language === 'en'
            ? 'General Merchants Â· Panemangalore'
            : 'à²¸à²—à²Ÿà³ à²®à²¤à³à²¤à³ à²šà²¿à²²à³à²²à²°à³† à²µà³à²¯à²¾à²ªà²¾à²°à²¿à²—à²³à³ Â· à²ªà²¾à²£à³†à²®à²‚à²—à²³à³‚à²°à³'}
        </p>
      </section>

      {/* Footer and Seller Dashboard */}
      <footer id="about">
        <h2>LocalMart</h2>

        <p>
          {language === 'en'
            ? 'Promoting local businesses, connecting communities.'
            : 'à²¸à³à²¥à²³à³€à²¯ à²µà³à²¯à²¾à²ªà²¾à²°à²—à²³à²¨à³à²¨à³ à²‰à²¤à³à²¤à³‡à²œà²¿à²¸à²¿, à²¸à²®à³à²¦à²¾à²¯à²—à²³à²¨à³à²¨à³ à²¸à²‚à²ªà²°à³à²•à²¿à²¸à³à²¤à³à²¤à³‡à²µà³†.'}
        </p>

        <p>
          {language === 'en'
            ? 'Â© 2026 LocalMart. All rights reserved.'
            : 'Â© 2026 LocalMart. à²Žà²²à³à²²à²¾ à²¹à²•à³à²•à³à²—à²³à²¨à³à²¨à³ à²•à²¾à²¯à³à²¦à²¿à²°à²¿à²¸à²²à²¾à²—à²¿à²¦à³†.'}
        </p>

        <section className="seller-dashboard">
          <h2>
            {language === 'en' ? 'Seller Dashboard' : 'à²®à²¾à²°à²¾à²Ÿà²—à²¾à²°à²° à²¡à³à²¯à²¾à²¶à³â€Œà²¬à³‹à²°à³à²¡à³'}
          </h2>

          <p>
            {language === 'en'
              ? 'Manage your grocery products and track your business.'
              : 'à²¨à²¿à²®à³à²® à²¦à²¿à²¨à²¸à²¿ à²‰à²¤à³à²ªà²¨à³à²¨à²—à²³à²¨à³à²¨à³ à²¨à²¿à²°à³à²µà²¹à²¿à²¸à²¿ à²®à²¤à³à²¤à³ à²µà³à²¯à²µà²¹à²¾à²°à²µà²¨à³à²¨à³ à²—à²®à²¨à²¿à²¸à²¿.'}
          </p>

          {!token ? (
            <div className="seller-login">
              <h3>Vendor Login</h3>

              <input
                type="email"
                placeholder="Vendor Email"
                value={sellerEmail}
                onChange={(e) => setSellerEmail(e.target.value)}
              />

              <input
                type="password"
                placeholder="Password"
                value={sellerPassword}
                onChange={(e) => setSellerPassword(e.target.value)}
              />

              <button onClick={handleLogin}>Login</button>
            </div>
          ) : (
            <>
              <p>Logged in as vendor</p>

              <button
                className="add-product-btn"
                onClick={() => setShowAddProduct(true)}
              >
                + {language === 'en' ? 'Add New Product' : 'à²¹à³Šà²¸ à²‰à²¤à³à²ªà²¨à³à²¨ à²¸à³‡à²°à²¿à²¸à²¿'}
              </button>

              <button className="add-product-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}

          {apiMessage && <p className="api-message">{apiMessage}</p>}

          {/* Seller Dashboard Statistics */}
          <div className="dashboard-cards">

            <div className="dashboard-card">
              <h3>ðŸ“¦</h3>
              <h2>{dashboardData?.total_products ?? 0}</h2>
              <p>
                {language === 'en' ? 'Total Products' : 'à²’à²Ÿà³à²Ÿà³ à²‰à²¤à³à²ªà²¨à³à²¨à²—à²³à³'}
              </p>
            </div>

            <div className="dashboard-card">
              <h3>ðŸ‘ï¸</h3>
              <h2>{dashboardData?.total_views ?? 0}</h2>
              <p>
                {language === 'en' ? 'Total Views' : 'à²’à²Ÿà³à²Ÿà³ à²µà³€à²•à³à²·à²£à³†à²—à²³à³'}
              </p>
            </div>

            <div className="dashboard-card">
              <h3>ðŸ–±ï¸</h3>
              <h2>{dashboardData?.total_clicks ?? 0}</h2>
              <p>
                {language === 'en' ? 'Total Clicks' : 'à²’à²Ÿà³à²Ÿà³ à²•à³à²²à²¿à²•à³â€Œà²—à²³à³'}
              </p>
            </div>

            <div className="dashboard-card">
              <h3>ðŸ›’</h3>
              <h2>0</h2>
              <p>
                {language === 'en' ? 'Orders Received' : 'à²¸à³à²µà³€à²•à²°à²¿à²¸à²¿à²¦ à²†à²°à³à²¡à²°à³â€Œà²—à²³à³'}
              </p>
            </div>

            <div className="dashboard-card">
              <h3>ðŸŸ¢</h3>
              <h2>{language === 'en' ? 'Active' : 'à²¸à²•à³à²°à²¿à²¯'}</h2>
              <p>
                {language === 'en' ? 'Business Status' : 'à²µà³à²¯à²µà²¹à²¾à²°à²¦ à²¸à³à²¥à²¿à²¤à²¿'}
              </p>
            </div>

          </div>

          {/* My Products */}
          {token && (
            <div className="my-products-section">
              <h3>My Products</h3>
              <p>Products added by your vendor account.</p>

              {myProducts.length === 0 ? (
                <p className="empty-products">You have not added any products yet.</p>
              ) : (
                <div className="my-products-list">
                  {myProducts.map((product) => (
                    <div className="my-product-row" key={product.id}>
                      <div className="my-product-details">
                        <h4>{product.product_name}</h4>
                        <p>{product.category} Â· â‚¹{product.price}</p>
                        <span className={product.is_available ? 'product-status available' : 'product-status unavailable'}>
                          {product.is_available ? 'Available' : 'Unavailable'}
                        </span>
                      </div>

                      <div className="my-product-actions">
                        <button
                          className="edit-product-btn"
                          onClick={() => openEditProduct(product)}
                          disabled={!product.is_available}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-product-btn"
                          onClick={() => handleDeleteProduct(product)}
                          disabled={!product.is_available}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </footer>
    </div>
  )
}

export default App

