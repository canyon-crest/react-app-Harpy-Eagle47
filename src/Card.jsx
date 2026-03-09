import './Card.css'
import { useState } from 'react'

function Card({Name,Description}){

    const [count, setCount] = useState(0)
    return(
        <div className='infoCards'>
            <h2>{Name}</h2>
            <p>Description: {Description}</p>
            <button onClick={() => setCount(count+1)}> Add {Name} to cart</button>
            <button onClick={() => setCount(0)}>Reset</button>
            <p>Total {Name}: {count}</p>
        </div>
    )
}
export default Card