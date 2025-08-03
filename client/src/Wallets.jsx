import { useState, useEffect } from 'react'
import Navbar from './Navbar.jsx'
import {Link} from 'react-router-dom'

const Wallets = () => {
  const [list, setList] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/")
      .then(response => response.json())
      .then(data => setList(data.wallets))
  })

  if (Array.isArray(list)) {
    return (
      <ul>
        {list.map((wallet, index) => (
          <li key={index} >
            <Link to={`/wallets/${wallet.id}`} > {wallet.name} </Link>
           <img src={wallet.image} alt={wallet.name} width="200px" height="200px" />
          </li>
        ))}
      </ul>
    )
  } else {
    return (
      <div>
        <h1>There was an error loading wallets</h1>
      </div>
    )
  }
}
export default Wallets