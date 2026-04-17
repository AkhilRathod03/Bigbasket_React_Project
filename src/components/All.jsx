import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { addtoCart } from './cartSlicer'
import { useDispatch } from 'react-redux'

function All() {

    const[all, setAll] = useState([])

    let dispatch = useDispatch()

    function loadProducts(){
        axios.get("http://localhost:4000/products")
        .then((res)=>{
            setAll(res.data)
        })
        .catch((error)=>console.log(error))
    }

    useEffect(()=>{
        loadProducts()
    },[])



  return (
    <div className='container mt-2'>

        <h1>All Products</h1>

        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti excepturi facilis atque cupiditate qui modi ad ab eaque nemo tempore quam optio corporis at molestias architecto, ut maxime veritatis quo, nobis illo fuga non a. Sapiente nostrum dolorem reprehenderit deserunt?</p>

        <div className="row">
            {
                all.map((p)=>
                <div className="col-lg-3 mt-2">
                    <div className="card shadow ">
                        <img src={p.thumbnail} className='bg-info-subtle' alt="Image" />
                        <div className="card-header bg-info-subtle">
                            <h6>{p.title}</h6>
                        </div>
                        <div className="card-body">
                            <dt >Price</dt>
                            <dd className='fw-bold'>&#8377; {p.price}</dd>

                            <dt>Category</dt>
                            <dd className='text-capitalize'>{p.category}</dd>

                            <dt>Rating</dt>
                            <dd className='badge bg-success'>{p.rating}</dd>
                        </div>

                        <div className="card-footer bg-info-subtle">
                            <button className='btn btn-sm btn-primary' onClick={()=>{dispatch(addtoCart(p))}}>Add To  Cart</button>
                        </div>
                    </div>
                </div>
            )
            }
        </div>

    </div>
  )
}

export default All