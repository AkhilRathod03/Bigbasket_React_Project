import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useSearchParams } from 'react-router-dom'
import API_URL from '../api'

function Products() {
    const [products, setProducts] = useState([]);
    const [searchParams, setSearchParams] = useSearchParams();
    const editUrlId = searchParams.get("edit");

    const [form, setForm] = useState({
        id: "",
        title: "",
        price: "",
        thumbnail: "",
        category: "groceries"
    })
    const [editId, setEditId] = useState(null)

    function getProducts() {
        axios.get(`${API_URL}/products`)
            .then((res) => setProducts(res.data))
            .catch((error) => console.log(error))
    }

    useEffect(() => {
        getProducts()
    }, [])

    // Handle Auto-Edit from URL
    useEffect(() => {
        if (editUrlId && products.length > 0) {
            const itemToEdit = products.find(p => String(p.id) === String(editUrlId));
            if (itemToEdit) {
                setForm({ ...itemToEdit });
                setEditId(itemToEdit.id);
                window.scrollTo({top: 0, behavior: 'smooth'});
                // Clear URL param after loading
                setSearchParams({});
            }
        }
    }, [editUrlId, products, setSearchParams]);

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    function handleSubmit(e) {
        e.preventDefault()
        if (editId) {
            axios.put(`${API_URL}/products/${editId}`, form)
                .then(() => {
                    alert("Product updated!");
                    getProducts();
                    setForm({ id: "", title: "", price: "", thumbnail: "", category: "groceries" })
                    setEditId(null)
                })
        } else {
            axios.post(`${API_URL}/products`, form)
                .then(() => {
                    alert("Product added!");
                    getProducts();
                    setForm({ id: "", title: "", price: "", thumbnail: "", category: "groceries" })
                })
        }
    }

    function handleDelete(id) {
        if (window.confirm("Are you sure you want to delete this product?")) {
            axios.delete(`${API_URL}/products/${id}`).then(() => getProducts());
        }
    }

    function handleEdit(item) {
        setForm({ ...item });
        setEditId(item.id);
        window.scrollTo({top: 0, behavior: 'smooth'});
    }

    return (
        <div className='container my-5'>
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4 gap-3">
                <div className="d-flex align-items-center gap-3">
                    <Link to="/dashboard" className="btn btn-outline-dark btn-sm rounded-circle p-2 d-flex align-items-center justify-content-center" style={{width:'40px', height:'40px'}}>
                        <i className="bi bi-arrow-left fs-5"></i>
                    </Link>
                    <h2 className='fw-bold text-dark mb-0'>
                        Inventory Management
                    </h2>
                </div>
                <div className="d-flex gap-2">
                    <Link to='/dashboard' className='btn btn-success fw-bold rounded-pill px-4'>
                        <i className="bi bi-speedometer2 me-2 small"></i>Dashboard
                    </Link>
                </div>
            </div>

            {/* Quick Edit Form - Pulsing when active */}
            {editId && (
                <div className={`card shadow border-0 mb-5 bg-light p-4 rounded-4 animate-fade-in ${editId ? 'edit-highlight' : ''}`}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="fw-bold mb-0 text-success"><i className="bi bi-pencil-square me-2"></i>Editing: {form.title}</h5>
                        <button type="button" className="btn-close" onClick={() => setEditId(null)}></button>
                    </div>
                    <form onSubmit={handleSubmit} className='row g-3'>
                        <div className="col-md-3">
                            <label className="small fw-bold text-muted">Title</label>
                            <input type="text" className='form-control' name='title' value={form.title} onChange={handleChange} required />
                        </div>
                        <div className="col-md-2">
                            <label className="small fw-bold text-muted">Price (₹)</label>
                            <input type="number" className='form-control' name='price' value={form.price} onChange={handleChange} required />
                        </div>
                        <div className="col-md-3">
                            <label className="small fw-bold text-muted">Image URL</label>
                            <input type="text" className='form-control' name='thumbnail' value={form.thumbnail} onChange={handleChange} required />
                        </div>
                        <div className="col-md-2">
                            <label className="small fw-bold text-muted">Category</label>
                            <select name="category" className="form-select" onChange={handleChange} value={form.category}>
                                <option value="groceries">Groceries</option>
                                <option value="beauty">Beauty</option>
                                <option value="fragrances">Fragrances</option>
                                <option value="furniture">Furniture</option>
                            </select>
                        </div>
                        <div className="col-md-2 d-flex align-items-end">
                            <button className='btn btn-success w-100 fw-bold'>Save Changes</button>
                        </div>
                    </form>
                </div>
            )}

            {/* Premium Table */}
            <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
                <div className="table-responsive">
                    <table className='table table-hover align-middle mb-0'>
                        <thead className='bg-dark text-white'>
                            <tr>
                                <th className="ps-4 py-3">S.No</th>
                                <th className="py-3">Product Details</th>
                                <th className="py-3 text-center">Category</th>
                                <th className="py-3 text-center">Price</th>
                                <th className="py-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.length > 0 ? (
                                products.map((item, index) => (
                                    <tr key={item.id} className="table-row-large">
                                        <td className="ps-4 fw-bold text-muted">{index + 1}</td>
                                        <td>
                                            <div className="d-flex align-items-center gap-3">
                                                <img src={item.thumbnail} className="inventory-img rounded shadow-sm border" alt="" />
                                                <div>
                                                    <div className="fw-bold text-dark text-truncate" style={{maxWidth:'250px'}}>{item.title}</div>
                                                    <small className="text-muted">ID: {item.id}</small>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-center"><span className="badge bg-light text-dark border px-3 py-2">{item.category}</span></td>
                                        <td className="text-center fw-bold text-success fs-5">&#8377; {item.price}</td>
                                        <td className="text-center">
                                            <div className="d-flex justify-content-center gap-1">
                                                <button className='btn btn-sm btn-outline-primary border-0 fs-5 rounded-circle p-2' onClick={() => handleEdit(item)} title="Edit">
                                                    <i className="bi bi-pencil-square"></i>
                                                </button>
                                                <button className='btn btn-sm btn-outline-danger border-0 fs-5 rounded-circle p-2' onClick={() => handleDelete(item.id)} title="Delete">
                                                    <i className="bi bi-trash3"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="text-center py-5">
                                        <i className="bi bi-inbox fs-1 text-muted"></i>
                                        <p className="mt-2 text-muted">No products found in inventory.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Products
