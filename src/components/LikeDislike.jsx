import { useState } from "react";

function LikeDislike () {
    const [count, setCount] = useState(0);
    return (
        <>
            <p style={{cursor: "pointer"}} onClick={() => setCount((value) => (value < 10 ? value + 1 : value))}>❤️</p>

            <p style={{color:"red"}}> {count === 10 ? "You can't go beyond the limit of 10." : ""}  </p>
            <p style={{cursor: "pointer"}} onClick={() => setCount((value) => (value > 0 ? value - 1 : value))}>👎</p>

            <h3 className="text-3xl font-bold underline">Total Liked : {count}</h3>
        </>
    )
}

export default LikeDislike;