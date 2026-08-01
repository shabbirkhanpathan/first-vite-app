import './App.css'
import Counter from './components/Counter';
import LikeDislike from './components/LikeDislike';
import LikeCard from './components/LikeCard';
import ProductCard from './components/ProductCard';
import Card1 from './components/ItemCard';
import ProfileCard from './components/ProfileCard.jsx';
import ProductCardV2 from './components/ProductCardV2.jsx';
import { useState } from 'react';
function App() {
 const [products, setProducts] = useState([
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    qty: 1,
  },
  {
    id: 2,
    name: "Mouse",
    price: 500,
    qty: 1,
  },
  {
    id: 3,
    name: "Keyboard",
    price: 1200,
    qty: 1,
  },
]);
const increaseQty = (id) => {
  const newArray = products.map((product) => {
    if(product.id === id){
      return {
        ...product,
        qty: product.qty  + 1
      }
     
    }
     return product;
  });
  setProducts(newArray);
}

const decreaseQty = (id) => {
  const newArray = products.map((product) => {
    if (product.id === id){
      return {
        ...product,
        qty:  (product.qty > 1 ? product.qty - 1 : product.qty )
      }
    }
    return product;
  })
  setProducts(newArray);
}

const grandTotal = products.reduce((total, product) => {
      return total + (product.price * product.qty);
},0);

const deleteProduct = (id) => {
  const newArray = products.filter((product => {
      return product.id !== id;
  }));
   setProducts(newArray);
}

  return (
    <>
     <Counter />
     <LikeDislike />
     <LikeCard name="Shabbir Khan" like={0} dislike={0}/>
     <ProductCard name="Mouse" price="450" />
     <Card1 heading="Modern Design Solutions"/>
     <Card1 heading=" Solutions" btnTxt="See More"/>
     <ProfileCard />
     {products.map((product) =>(
      <ProductCardV2  key={product.id} product={product}  increaseQty={increaseQty} grandTotal= {grandTotal} decreaseQty={decreaseQty} deleteProduct={deleteProduct} />
     ))}
     <h2>Grand Total: ₹{grandTotal}</h2>
    </>
  )
}

export default App
