import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './AdminPanel.css';

const AdminPanel = () => {
    const [products, setProducts] = useState([]);
    const [formData, setFormData] = useState({ id: '', name: '', description: '', price: '' });
    const [isEditing, setIsEditing] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await api.get('/products');
            setProducts(response.data);
        } catch (error) {
            console.error('Failed to fetch products', error);
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await api.put(`/products/${formData.id}`, formData);
                setMessage('Product updated successfully!');
            } else {
                await api.post('/products', formData);
                setMessage('Product added successfully!');
            }
            setFormData({ id: '', name: '', description: '', price: '' });
            setIsEditing(false);
            fetchProducts();
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            setMessage('Operation failed. Ensure you have Admin rights.');
        }
    };

    const handleEdit = (product) => {
        setFormData(product);
        setIsEditing(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await api.delete(`/products/${id}`);
                setMessage('Product deleted successfully!');
                fetchProducts();
                setTimeout(() => setMessage(''), 3000);
            } catch (error) {
                setMessage('Failed to delete product.');
            }
        }
    };

    const cancelEdit = () => {
        setFormData({ id: '', name: '', description: '', price: '' });
        setIsEditing(false);
    };

    return (
        <div className="admin-container">
            <h1>Admin Panel</h1>

            {message && <div className="admin-message">{message}</div>}

            <div className="admin-card">
                <h2>{isEditing ? 'Edit Product' : 'Add New Product'}</h2>
                <form onSubmit={handleSubmit} className="admin-form">
                    <div className="form-group">
                        <label>Product Name</label>
                        <input name="name" value={formData.name} onChange={handleInputChange} required />
                    </div>
                    <div className="form-group">
                        <label>Description</label>
                        <textarea name="description" value={formData.description} onChange={handleInputChange} required />
                    </div>
                    <div className="form-group">
                        <label>Price</label>
                        <input type="number" step="0.01" name="price" value={formData.price} onChange={handleInputChange} required />
                    </div>
                    <div className="form-actions">
                        <button type="submit" className="btn-admin-primary">{isEditing ? 'Update Product' : 'Save Product'}</button>
                        {isEditing && (
                            <button type="button" className="btn-admin-secondary" onClick={cancelEdit}>Cancel</button>
                        )}
                    </div>
                </form>
            </div>

            <div className="admin-list-card">
                <h2>Manage Products</h2>
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => (
                            <tr key={product.id}>
                                <td>{product.id}</td>
                                <td>{product.name}</td>
                                <td>${product.price}</td>
                                <td>
                                    <button className="btn-edit" onClick={() => handleEdit(product)}>Edit</button>
                                    <button className="btn-delete" onClick={() => handleDelete(product.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                        {products.length === 0 && (
                            <tr>
                                <td colSpan="4" className="text-center">No products found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminPanel;
