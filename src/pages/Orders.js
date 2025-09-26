import React, { useState, useEffect } from 'react';
import { getProducts, getPurchaseOrders, createPurchaseOrder } from '../utils/api';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ productId: '', quantity: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const prodData = await getProducts();
        const orderData = await getPurchaseOrders();
        setProducts(prodData);
        setOrders(orderData);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch data');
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

    if (!form.productId || !form.quantity || form.quantity <= 0) {
      setError('Please select a product and enter a valid quantity');
      return;
    }

    try {
      const newOrder = await createPurchaseOrder(form);
      setOrders((prev) => [...prev, newOrder]);
      setForm({ productId: '', quantity: '' });
      setSuccess('Purchase order created successfully!');
    } catch (err) {
      console.error(err);
      setError('Failed to create order');
    }
  };

  if (loading) return <p>Loading orders...</p>;

  return (
    <div>
      <h1>Purchase Orders</h1>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}

      <form onSubmit={handleSubmit}>
        <select
          value={form.productId}
          onChange={(e) => setForm({ ...form, productId: e.target.value })}
        >
          <option value="">Select Product</option>
          {products.map((p) => (
            <option key={p._id} value={p._id}>{p.name}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Quantity"
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
        />

        <button type="submit">Create Order</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Quantity</th>
            <th>Supplier</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr><td colSpan="5">No orders found</td></tr>
          ) : (
            orders.map((o) => (
              <tr key={o._id}>
                <td>{o.productId?.name}</td>
                <td>{o.quantity}</td>
                <td>{o.supplier?.name}</td>
                <td>{o.status}</td>
                <td>{new Date(o.orderDate).toLocaleDateString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;
