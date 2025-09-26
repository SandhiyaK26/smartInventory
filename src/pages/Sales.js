import React, { useState, useEffect } from 'react';
import { getProducts, addSale, getSales } from '../utils/api';

const Sales = () => {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [form, setForm] = useState({ productId: '', quantitySold: '', totalPrice: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const prodData = await getProducts();
        const salesData = await getSales();
        setProducts(prodData);
        setSales(salesData);
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.productId || !form.quantitySold || form.quantitySold <= 0 || !form.totalPrice || form.totalPrice <= 0) {
      setError('Please select a product and enter valid quantity and total price');
      return;
    }

    // Add the current date to the sale data
    const saleData = {
      ...form,
      date: new Date().toISOString()  // Automatically set the current date
    };

    try {
      await addSale(saleData);
      setForm({ productId: '', quantitySold: '', totalPrice: '' });
      setSuccess('Sale recorded successfully!');
      
      // Fetch updated sales
      const updatedSales = await getSales();
      setSales(updatedSales);
    } catch (err) {
      console.error(err);
      setError('Failed to record sale');
    }
  };

  if (loading) return <p style={{ padding: '20px' }}>Loading sales data...</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Record Sales</h1>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}

      <form onSubmit={handleSubmit} style={{ marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
        <select value={form.productId} onChange={e => setForm({ ...form, productId: e.target.value })}>
          <option value="">Select Product</option>
          {products.map(p => (
            <option key={p._id} value={p._id}>{p.name}</option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Quantity Sold"
          value={form.quantitySold}
          onChange={e => setForm({ ...form, quantitySold: e.target.value })}
        />
        <input
          type="number"
          placeholder="Total Price"
          value={form.totalPrice}
          onChange={e => setForm({ ...form, totalPrice: e.target.value })}
        />
        <button
          type="submit"
          style={{
            padding: '5px 10px',
            background: '#273c75',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Add Sale
        </button>
      </form>

      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ background: '#f0f0f0' }}>
          <tr>
            <th>Product</th>
            <th>Quantity Sold</th>
            <th>Total Price</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {sales.length === 0 ? (
            <tr><td colSpan="4" style={{ textAlign: 'center' }}>No sales recorded</td></tr>
          ) : (
            sales.map(s => (
              <tr key={s._id}>
                <td>{s.productId?.name}</td>
                <td>{s.quantitySold}</td>
                <td>{s.totalPrice}</td>
                <td>{new Date(s.date).toLocaleDateString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Sales;
