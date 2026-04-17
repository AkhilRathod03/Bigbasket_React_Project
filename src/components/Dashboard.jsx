import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'

function Dashboard() {

  let navigate = useNavigate()

  const[form, setForm] = useState({
    id:"",
    title:"",
    category:"",
    price:"",
    thumbnail:"",
  })

  function handleChange(e){
    setForm({
      ...form,
      [e.target.name] : e.target.value
    })
  }

  const loggedAdmin = localStorage.getItem("adminname");

  function handleSubmit(e){
    e.preventDefault()

    axios.post("http://localhost:4000/products",form)
    .then(()=>{
      alert("Product is added..!"),
      navigate("/products"),
      setForm({
        id:"",
        title:"",
        category:"",
        price:"",
        thumbnail:"",
      })
    })
    .catch(()=>alert("Error"));
  }


  return (
    <div className='container mt-2'>

      {/* <pre>
        {
          JSON.stringify(form)
        }
      </pre> */}

        <div className='mt-3'>
            <p className="h1">Welcome To Dashboard</p>
            <p className="fs-5" style={{textAlign:"justify"}}>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eum tempora nam voluptate distinctio magni, officiis deserunt tenetur vel qui aspernatur ratione blanditiis voluptatibus doloribus soluta tempore a quae neque odio? Lorem ipsum dolor sit amet, consectetur adipisicing elit. Deleniti sit fuga corrupti quasi eos sed doloribus quam reiciendis eaque placeat.</p>


            <form action="" className='border-1 shadow p-4 w-50 m-auto' onSubmit={handleSubmit}>
              
              <div>
                <h3 className="text-dark">Enter Product Details</h3>
              </div>

              <div className="mt-2">
                <input type="text" placeholder='ID' name='id' onChange={handleChange} value={form.id} className="form-control" />
              </div>

              <div className="mt-2">
                <input type="text" placeholder='Title' name='title' onChange={handleChange} value={form.title} className="form-control" />
              </div>

              <div className="mt-2">
                <input type="text" placeholder='Category' name='category' onChange={handleChange} value={form.category} className="form-control" />
              </div>

              <div className="mt-2">
                <input type="text" placeholder='Price' name='price' onChange={handleChange} value={form.price} className="form-control" />
              </div>

              <div className="mt-2">
                <input type="text" placeholder='Image' name='thumbnail' onChange={handleChange} value={form.thumbnail} className="form-control" />
              </div>

              <div className="mt-2">
                <input type="submit" value="Add to Product" className="btn btn-success btn-md mt-2" />
                <Link to='/products' className='btn btn-md btn-dark float-end mt-2'>Show Products</Link>
              </div>

            </form>

        </div>
    </div>
  )
}

export default Dashboard