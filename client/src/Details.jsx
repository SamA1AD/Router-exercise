import {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'


const Details = () => {

  let { id } = useParams()
  const [wallet, setWallet] = useState({});

  useEffect(() => {
    fetch("http://localhost:3001/")
      .then(response => response.json())
      .then(data => {
        for (let i = 0; i < data.wallets.length; i++){
          data.wallets[i].id == id ? setWallet(data.wallets[i]) : console.log("error")
        }
      })
  },[id])

  return (
    <div>
      <h1>{wallet.name}</h1>
      <ul>
        <li>
          ${wallet.price}
        </li>
        <li>
          {wallet.color}
        </li>
      </ul>
      <img src={wallet.image} alt={wallet.name} width="200px" height="200px" />
      <img src={wallet.back} alt={wallet.name} width="200px" height="200px" />

    </div>
  )
}

export default Details

// {
//   "id": 0, "image": "/images/wallet-1.jpeg", "back": "/images/wallet-1-details.jpeg", "name": "bi-fold wallet", "price": 500, "color": "black",
//     "info":
//   ["Billfold wallet in Intrecciateo Urban Leather", "Six card slots, two bill compartments, and two additional compartments", "Light Calf Interior", "Material: 100% Calfskin", "Color: Black", "Hardware: Silver finish", "Height: 8.5cm | 3.3\"", "Width: 11cm | 4.3\"", "Depth: 1cm | 0.4\"", "Made in: Italy"]
// }