import React, { useState } from 'react';
import { addProduct } from '../utils/api';  // Assuming this is calling your backend

const AddProduct = () => {
  const [form, setForm] = useState({
    name: '',
    category: '',
    SKU: '',
    stockQuantity: '',
    price: '',
    supplier: { name: '', email: '' },
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Simple validation
    if (!form.name || !form.category || !form.SKU || !form.stockQuantity || !form.price || !form.supplier.name || !form.supplier.email) {
      setError('Please fill all fields');
      return;
    }

    try {
      // API call to add the product
      await addProduct(form);
      
      // Reset form after successful submission
      setForm({
        name: '',
        category: '',
        SKU: '',
        stockQuantity: '',
        price: '',
        supplier: { name: '', email: '' },
      });

      setSuccess('Product added successfully!');
    } catch (err) {
      console.error(err);
      setError('Failed to add product');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <h1>Add Product</h1>
      
      {/* Display error/success messages */}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />
        <input
          placeholder="SKU"
          value={form.SKU}
          onChange={(e) => setForm({ ...form, SKU: e.target.value })}
        />
        <input
          type="number"
          placeholder="Stock Quantity"
          value={form.stockQuantity}
          onChange={(e) => setForm({ ...form, stockQuantity: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <input
          placeholder="Supplier Name"
          value={form.supplier.name}
          onChange={(e) => setForm({ ...form, supplier: { ...form.supplier, name: e.target.value } })}
        />
        <input
          placeholder="Supplier Email"
          value={form.supplier.email}
          onChange={(e) => setForm({ ...form, supplier: { ...form.supplier, email: e.target.value } })}
        />
        <button
          type="submit"
          style={{
            padding: '10px',
            background: '#273c75',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
          }}
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
