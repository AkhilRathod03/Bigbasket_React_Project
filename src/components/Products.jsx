import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

function Products() {

    const[products, setProducts] = useState([]);

    const[form, setForm] = useState({
        id:"",
        title:"",
        price:"",
        thumbnail:"",
    })

    const[editId, setEditId] = useState(null)

    // Fetch Products
    function getProducts(){
        axios.get("http://localhost:4000/products")
        .then((res)=>setProducts(res.data))
        .catch((error)=> console.log(error))
    }

    useEffect(()=>{
        getProducts()
    },[])


    // Handle Input
    function handleChange(e){
        setForm({
            ...form,
            [e.target.name] : e.target.value
        })
    }

    // Add / Update Product
    function handleSubmit(e){
        e.preventDefault()

        if(editId){
            // Update
            axios.put(`http://localhost:4000/products/${editId}`, form)
            .then(()=>{
                getProducts()
                setForm({id:"", title:"", price:"", thumbnail:""})
                setEditId(null)
            })
        }

        else{
            // Add
            axios.post("http://localhost:4000/products",form)
            .then(()=>{
                getProducts()
                setForm({id:"", title:"", price:"", thumbnail:""})
                
            })
        }
    }

    // Delete Product
    function handleDelete(id){
        axios.delete(`http://localhost:4000/products/${id}`)
        .then(()=> getProducts())
        .catch((error)=>console.log(error));
    }

    // Edit Product
    function handleEdit(item){
        setForm({
            id : item.id,
            title : item.title,
            price: item.price,
            thumbnail : item.thumbnail,
        })
        setEditId(item.id)
    }



  return (
    <div className='container mt-3'>

        <p className="h2">Product CRUD</p>

        {/* Form */}

        <form action="" onSubmit={handleSubmit} className='mb-3'>
            
            <input type="text" className='form-control mb-2' name='id' placeholder='Product ID' value={form.id} onChange={handleChange} />
            <input type="text" className='form-control mb-2' name='title' placeholder='Title' value={form.title} onChange={handleChange} />
            <input type="text" className='form-control mb-2' name='price' placeholder='Price' value={form.price} onChange={handleChange} />
            <input type="text" className='form-control mb-2' name='thumbnail' placeholder='Thumbnail' value={form.thumbnail} onChange={handleChange} />

            <button className='btn btn-primary w-100' >{editId ? "Update Product" : "Add Product"}</button>

        </form>


        <Link to='/dashboard' className='btn btn-md btn-dark mb-3'>Back to DashBoard</Link>



        {/* Table */}

        <table className='table table-bordered text-center table-striped table-info '>
            <thead >
                <tr>
                    <th className='bg-primary text-white'>ID</th>
                    <th className='bg-primary text-white'>Title</th>
                    <th className='bg-primary text-white'>Price</th>
                    <th className='bg-primary text-white'>Image</th>
                    <th className='bg-primary text-white'>Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    products.map((item)=>(
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.title}</td>
                            <td> &#8377; {item.price}</td>
                            <td>
                                <img src={item.thumbnail} width={100} height={80} alt="Image" />
                            </td>

                            <td>
                                <button className='btn btn-warning btn-sm me-2' onClick={()=>handleEdit(item)}>Edit</button>
                                <button className='btn btn-danger btn-sm ' onClick={()=>handleDelete(item.id)}>Delete</button>
                            </td>
                        </tr>
                    ))
                }
            </tbody>
        </table>



    </div>
  )
}

export default Products