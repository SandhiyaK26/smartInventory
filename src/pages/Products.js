import React, { useState, useEffect } from 'react';
import { getProducts, deleteProduct } from '../utils/api';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleDelete = async (id) => {
    if(window.confirm('Are you sure to delete this product?')) {
      await deleteProduct(id);
      fetchProducts();
    }
  };

  return (
    <>
      <Navbar />
      <div className="products-page">
        <h2>Products <Link to="/add-product" className="btn-add">+ Add Product</Link></h2>
        <table>
          <thead>
            <tr>
              <th>Name</th><th>Category</th><th>SKU</th><th>Stock</th><th>Price</th><th>Supplier</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>{p.SKU}</td>
                <td>{p.stockQuantity}</td>
                <td>${p.price}</td>
                <td>{p.supplier?.name}</td>
                <td>
                  <Link to={`/edit-product/${p._id}`} className="btn-edit">Edit</Link>
                  <button onClick={()=>handleDelete(p._id)} className="btn-delete">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Footer />
    </>
  );
};

export default Products;
