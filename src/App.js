

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';

import Navbar from './Components/Navbar';
import Footer from './Components/Footer'; // New Footer
import Home from './Components/Home';
import About from './Components/About';
import Contact from './Components/Contact';
import ProductForm from './Components/ProductForm';
import ProductList from './Components/ProductList';

const App = () => {
  const [products, setProducts] = useState([]);
  const [productToEdit, setProductToEdit] = useState(null);

  const handleSave = (product) => {
    setProducts((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      return exists
        ? prev.map((p) => (p.id === product.id ? product : p))
        : [...prev, product];
    });
    setProductToEdit(null);
  };

  const handleDelete = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  const handleUpdate = (product) => {
    setProductToEdit(product);
  };

  const handleSort = (key) => {
    const sorted = [...products].sort((a, b) =>
      key === 'price'
        ? a.price - b.price
        : a[key].localeCompare(b[key])
    );
    setProducts(sorted);
  };

  return (
    <Router>
      <div className="page-layout">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route
              path="/products"
              element={
                <>
                  <ProductForm
                    onSave={handleSave}
                    productToEdit={productToEdit}
                  />
                  <ProductList
                    products={products}
                    onDelete={handleDelete}
                    onUpdate={handleUpdate}
                    onSort={handleSort}
                  />
                </>
              }
            />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
