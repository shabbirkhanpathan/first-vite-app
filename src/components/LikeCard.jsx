import { useState } from "react";

function LikeCard ({name,like,dislike}){
const [count, setCount] = useState(like);
const [countDis, setCountDis] = useState(dislike);
    return (<>
        <h3>{name}</h3>
        <p onClick={() => setCount(() => (count < 20 ? count + 1 : count))}> {count} ❤️</p>
        <p>{count === 20 ? "Maximum likes reached!" : ""}</p>
        <p onClick={() => setCountDis(() => (countDis < 10 ? countDis + 1 : countDis) )}> {countDis} 👎</p>
         <p>{countDis === 10 ? "Too many dislikes!" : ""}</p>

         <button onClick={() => {
  setCount(0);
  setCountDis(0);
}}>Reset</button>
    </>);
}

export default LikeCard;