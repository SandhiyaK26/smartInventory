import axios from 'axios';

// Create an Axios instance with a base URL
const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// *** Products ***

// Fetch all products
export const getProducts = async () => {
  try {
    const response = await API.get('/products');
    return response.data;  // Return the data from the API response
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;  // Propagate the error
  }
};

// Add a new product
export const addProduct = async (product) => {
  try {
    const response = await API.post('/products', product);
    return response.data;  // Return the created product data
  } catch (error) {
    console.error('Error adding product:', error);
    throw error;  // Propagate the error
  }
};

// *** Sales ***

// Fetch all sales
export const getSales = async () => {
  try {
    const response = await API.get('/sales');
    return response.data;  // Return the sales data
  } catch (error) {
    console.error('Error fetching sales:', error);
    throw error;  // Propagate the error
  }
};

// Add a new sale
export const addSale = async (sale) => {
  try {
    const response = await API.post('/sales', sale);
    return response.data;  // Return the created sale data
  } catch (error) {
    console.error('Error adding sale:', error);
    throw error;  // Propagate the error
  }
};

// *** Purchase Orders ***

// Fetch all purchase orders
// *** Purchase Orders ***

export const getPurchaseOrders = async () => {
  const response = await API.get('/orders');
  return response.data;
};

export const createPurchaseOrder = async (order) => {
  const response = await API.post('/orders', order);
  return response.data;
};

export const deletePurchaseOrder = async (orderId) => {
  const response = await API.delete(`/orders/${orderId}`);
  return response.data;
};

// *** Auth ***

// Login
export const login = async (credentials) => {
  try {
    const response = await API.post('/auth/login', credentials);
    return response.data;  // Return the login response data (e.g., token)
  } catch (error) {
    console.error('Error during login:', error);
    throw error;  // Propagate the error
  }
};
