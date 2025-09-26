import React, { useEffect, useState } from 'react';
import { getProducts, getSales } from '../utils/api';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const prodData = await getProducts();
        const salesData = await getSales();
        setProducts(prodData);
        setSales(salesData);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const lowStock = products.filter(p => p.stockQuantity < 5);
  const totalSales = sales.reduce((acc, s) => acc + s.totalPrice, 0);

  if (loading) return <p style={{ padding: '20px' }}>Loading dashboard...</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Dashboard</h1>

      <section style={{ marginTop: '20px' }}>
        <h2>Low Stock Alerts</h2>
        {lowStock.length === 0 ? (
          <p>All products have sufficient stock.</p>
        ) : (
          <ul>
            {lowStock.map(p => (
              <li key={p._id}>
                {p.name} - {p.stockQuantity} left
              </li>
            ))}
          </ul>
        )}
      </section>

      <section style={{ marginTop: '20px' }}>
        <h2>Sales Summary</h2>
        <p><strong>Total Sales:</strong> ${totalSales.toFixed(2)}</p>
        <p><strong>Total Products:</strong> {products.length}</p>
      </section>
    </div>
  );
};

export default Dashboard;
