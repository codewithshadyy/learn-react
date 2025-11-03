

import { useState, useEffect } from "react";


export default function Hook(){
    const [count, setCount] = useState(0)
    const [calculation, setCalculation] = useState(0)


useEffect(() => {
    setCalculation(() => count * 2)
}, [count])


return(
    <>
    <h2>count: {count}</h2>
    <button onClick={() => setCount((c) => c + 1)}>+</button>
    <h3>calculation:{calculation}</h3>
    </>
)

}