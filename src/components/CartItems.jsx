import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteItem } from './cartSlicer';

function CartItems() {

    let cartItems = useSelector((state)=> state.cart.cartItems);

    let totalPrice = cartItems.reduce((sum, p) => sum+p.price, 0)

    let count = useSelector((state)=> state.cart.cartCount)

    let dispatch = useDispatch()

    function reload(e){
        e.preventDefault()
    }

    // let numbers = [10,20,30]
    // numbers.reduce((sum,value)=> sum+value ,0)

  return (
    <div className='container mt-2'>
        <p className="h1 text-primary">Shopping Cart</p>

        <div className='fs-2' style={{textAlign:"right"}}>
            <span className='fs-4'>Sub Total ({count} item): <span className='fw-bold'>&#8377; {totalPrice}</span></span>
        </div>

        {
            cartItems.map((p)=>
                <div className="row shadow align-items-center bg-ingo-subtle mb-3">
                    <div className="col-lg-3">
                        <img src={p.thumbnail} alt="Image" />
                    </div>

                    <div className="col-lg-6">
                        <h4>{p.title}</h4>
                        <p>{p.category}</p>
                        <p className='text-truncate'>{p.description}</p>

                        <span className='bi bi-trash3 fs-2 text-danger' onClick={()=> {dispatch(deleteItem(p.id))}}></span>

                    </div>

                    <div className="col-lg-3">
                        <span className='fw-bold fs-1'>&#8377; {p.price}</span>
                    </div>
                    
                </div>
            )
        }

        <hr />

        <button className='btn btn-md btn-success w-25 mb-3 float-end'>Buy</button>


    </div>
  )
}

export default CartItems