import React from 'react';

const ProductList = ({ products, onDelete, onUpdate, onSort }) => {
  return (
    <div className="product-list">
      <div className="sort-buttons">
        <button onClick={() => onSort('title')}>Sort by Title</button>
        <button onClick={() => onSort('price')}>Sort by Price</button>
      </div>
      <ul>
        {products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          products.map((product) => (
            <li key={product.id}>
              <img src={product.image} alt={product.title} />
              <div>
                <h3>{product.title}</h3>
                <p>Category: {product.category}</p>
                <p>Price: ${product.price}</p>
                <p>Stock: {product.stock}</p>
              </div>
              <button onClick={() => onUpdate(product)}>Edit</button>
              <button onClick={() => onDelete(product.id)}>Delete</button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default ProductList;
