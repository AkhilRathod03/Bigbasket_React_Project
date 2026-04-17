import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

function Header() {

    let count = useSelector((state)=> state.cart.cartCount)


  return (
    <React.Fragment>

        <header className='bg-light shadow d-flex justify-content-between align-items-center px-5 py-2 sticky-top top-0'>

            <div className='btn '>
                <span className='text-danger fw-bold fs-4'>Big</span>
                <span className='fw-medium fs-5'>Basket</span>
            </div>

            <div>
               <div className='input-group'>
                    <span className='bi bi-search input-group-text text-success'></span>
                    <input type="search" className='form-control' placeholder='Search Products' style={{width:"500px"}}/>
               </div>
            </div>

            <div>
                <Link className='btn btn-success m-1' to='/login'>Admin Login</Link>
                <button className='btn btn-dark m-1'>User Login/SignUp</button>
            </div>

            <div>
                <Link to='/cartItems' className='btn btn-md btn-danger position-relative'>Cart Items
                    <span className='badge bg-success position-absolute translate-middle start-100 top-0 rounded-circle'>{count}</span>
                </Link>
                {/* <span className='bi bi-cart4 fs-3 text-secondary'></span> */}
            </div>




        </header>

    </React.Fragment>
  )
}

export default Header