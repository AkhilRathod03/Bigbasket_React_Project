import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
        <div className="banner">
            <div className="blur">
                <h1>🛒 Happy Shopping...!</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti ipsa quam libero adipisci quis. Tenetur totam assumenda, nemo blanditiis quaerat hic iure cumque illo. Aspernatur saepe explicabo dolores, cum, neque numquam delectus magnam doloremque dicta mollitia repellendus, labore maiores exercitationem illo vero quos rem ipsa aliquid expedita nemo hic dolorem!</p>

                <Link className='btn btn-danger rounded btn-sm' to='/all'>See More</Link>
            </div>
        </div>
    </div>
  )
}

export default Home