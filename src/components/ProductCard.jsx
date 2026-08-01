import { useState } from "react";


export default function ProductCard({name,price}) {
    const [qty, setQty] = useState(1);
  return (
    <div>
      <h5>{name}</h5>
      <h5>{price}</h5>
      <h6>{qty}</h6>
      <p>{qty < 1 ? "mininum quantity 1 is mandatory" : ""}</p>
      <button onClick={() => setQty(prev => prev + 1)}>+</button>
      <button onClick={() => setQty(prev => (prev > 1 ? prev - 1 : prev))}>-</button>
      <h5>Total : ₹{price * qty}</h5>
    </div>
  )
}

