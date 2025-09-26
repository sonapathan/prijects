import React, { useState, useEffect } from 'react';

const initialForm = {
  id: '',
  title: '',
  category: '',
  price: '',
  stock: '',
  image: '',
};

const ProductForm = ({ onSave, productToEdit }) => {
  const [form, setForm] = useState(initialForm);
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    if (productToEdit) {
      setForm(productToEdit);
      setImagePreview(productToEdit.image || '');
    } else {
      setForm(initialForm);
      setImagePreview('');
    }
  }, [productToEdit]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm((prevForm) => ({ ...prevForm, image: reader.result }));
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      ...form,
      id: form.id || Math.random().toString(36).substr(2, 9),
      price: parseFloat(form.price),
      stock: parseInt(form.stock),
    };

    onSave(newProduct);
    setForm(initialForm);
    setImagePreview('');
  };

  const handleReset = () => {
    setForm(initialForm);
    setImagePreview('');
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <h2>{form.id ? 'Update Product' : 'Add Product'}</h2>

      <input name="title" value={form.title} onChange={handleChange} placeholder="Title" required />
      <input name="category" value={form.category} onChange={handleChange} placeholder="Category" required />
      <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="Price" required />
      <input type="number" name="stock" value={form.stock} onChange={handleChange} placeholder="Stock" required />
      
      <input type="file" accept="image/*" onChange={handleImageChange} />
      {imagePreview && <img src={imagePreview} alt="Preview" width="100" style={{ marginTop: '10px' }} />}

      <div className="form-buttons">
        <button type="submit">{form.id ? 'Update' : 'Add'} Product</button>
        <button type="button" onClick={handleReset}>Reset</button>
      </div>
    </form>
  );
};

export default ProductForm;
