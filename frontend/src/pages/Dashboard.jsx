import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await api.get('/products');
            setProducts(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Failed to fetch products', error);
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="loading">Loading products...</div>;
    }

    return (
        <div className="dashboard-container">
            <h1>All Products</h1>
            <div className="products-grid">
                {products.map((product) => (
                    <div key={product.id} className="product-card">
                        <div className="product-image-placeholder">
                            <span className="product-placeholder-text">Image</span>
                        </div>
                        <div className="product-details">
                            <h3 className="product-name">{product.name}</h3>
                            <p className="product-description">{product.description}</p>
                            <p className="product-price">${product.price?.toFixed(2)}</p>
                            <button className="btn-add-to-cart">Add to Cart</button>
                        </div>
                    </div>
                ))}
                {products.length === 0 && (
                    <p>No products available yet.</p>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
