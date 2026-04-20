import React, { useState } from 'react'
import '../styles/products.css'

// 👉 IMPORT LOCAL IMAGES
import product1 from '../assets/tigershrimps.png'
import product2 from '../assets/countrymutton.png'
import product3 from '../assets/freshcrabs.png'
import product4 from '../assets/cleanedsquids.png'
import product5 from '../assets/fishsteaks.png'
import product6 from '../assets/premiumfishes.png'
import product7 from '../assets/rottiandchips.png'
import product8 from '../assets/wholefish.png'
import product9 from '../assets/cleanedsquid.png'

// Sidebar categories
const categories = [
  { id: 'all', label: 'All' },
  { id: 'grains', label: 'Grains' },
  { id: 'spices', label: 'Spices' },
  { id: 'oils', label: 'Oils' },
  { id: 'pulses', label: 'Pulses' },
]

// FILTERS
const filterTabs = ['All', 'Grains', 'Spices', 'Oils', 'Pulses', 'Premium']

// PRODUCTS WITH UPDATED DETAILS
const products = [
  { 
    id: 1, 
    name: 'Premium Basmati Rice', 
    weight: '1 kg', 
    price: 189, 
    mrp: 220, 
    image: product1, 
    discount: 14, 
    category: 'grains',
    description: 'Long grain aged basmati'
  },
  { 
    id: 2, 
    name: 'Organic Turmeric Powder', 
    weight: '200 g', 
    price: 65, 
    mrp: 85, 
    image: product2, 
    discount: 24, 
    category: 'spices',
    description: 'Pure turmeric with high curcumin'
  },
  { 
    id: 3, 
    name: 'Cold Pressed Coconut Oil', 
    weight: '500 ml', 
    price: 145, 
    mrp: 180, 
    image: product3, 
    discount: 19, 
    category: 'oils',
    description: 'Virgin coconut oil'
  },
  { 
    id: 4, 
    name: 'Red Masoor Dal', 
    weight: '500 g', 
    price: 78, 
    mrp: 95, 
    image: product4, 
    discount: 18, 
    category: 'pulses',
    description: 'Split red lentils'
  },
  { 
    id: 5, 
    name: 'Cumin Seeds (Jeera)', 
    weight: '100 g', 
    price: 52, 
    mrp: 65, 
    image: product5, 
    discount: 20, 
    category: 'spices',
    description: 'Premium roasted cumin'
  },
  { 
    id: 6, 
    name: 'Chickpea Flour (Besan)', 
    weight: '500 g', 
    price: 59, 
    mrp: 72, 
    image: product6, 
    discount: 18, 
    category: 'pulses',
    description: 'Pure gram flour'
  },
  { 
    id: 7, 
    name: 'Black Sesame Seeds', 
    weight: '200 g', 
    price: 89, 
    mrp: 110, 
    image: product7, 
    discount: 19, 
    category: 'spices',
    description: 'Rich in minerals'
  },
  { 
    id: 8, 
    name: 'Extra Virgin Olive Oil', 
    weight: '500 ml', 
    price: 299, 
    mrp: 380, 
    image: product8, 
    discount: 21, 
    category: 'oils',
    description: 'Imported premium quality'
  },
  { 
    id: 9, 
    name: 'Jasmine Rice', 
    weight: '2 kg', 
    price: 315, 
    mrp: 380, 
    image: product9, 
    discount: 17, 
    category: 'grains',
    description: 'Aromatic fragrant rice'
  },
]

function ProductCard({ product }) {
  const [qty, setQty] = useState(0)

  return (
    <div className="product-card">

      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} />

        <div className="discount-badge">
          {product.discount}% OFF
        </div>
      </div>

      <div className="delivery-time">
        ● 12 MINS
      </div>

      <div className="product-info">
        <p className="product-name">{product.name}</p>
        <p className="product-weight">{product.weight}</p>
        <p className="product-description">{product.description}</p>
      </div>

      <div className="product-footer">
        <div className="price-block">
          <span className="price-current">₹{product.price}</span>
          <span className="price-original">₹{product.mrp}</span>
        </div>

        {qty === 0 ? (
          <button className="add-btn" onClick={() => setQty(1)}>ADD</button>
        ) : (
          <div className="qty-control">
            <button onClick={() => setQty(q => (q <= 1 ? 0 : q - 1))}>−</button>
            <span>{qty}</span>
            <button onClick={() => setQty(q => q + 1)}>+</button>
          </div>
        )}
      </div>
    </div>
  )
}

function Products() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = products.filter(p => {
    if (activeFilter === 'All') return true
    if (activeFilter === 'Premium') return p.price > 200
    return p.category === activeFilter.toLowerCase()
  })

  return (
    <div className="page-wrapper">

      {/* SIDEBAR */}
      <aside className="sidebar">
        {categories.map(cat => (
          <div
            key={cat.id}
            className={`sidebar-item${activeCategory === cat.id ? ' active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            <span>{cat.label}</span>
          </div>
        ))}
      </aside>

      {/* MAIN */}
      <main className="main-content">

        <div className="top-section">
          <h1 className="page-title">Premium Food Products</h1>

          <div className="filter-tabs">
            {filterTabs.map(tab => (
              <button
                key={tab}
                className={`filter-tab${activeFilter === tab ? ' active' : ''}`}
                onClick={() => setActiveFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* SCROLLABLE GRID */}
        <div className="product-scroll">
          <div className="product-grid">
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

      </main>
    </div>
  )
}

export default Products