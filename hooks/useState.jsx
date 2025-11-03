


import { useState } from 'react';

export default function Favoritecolor(){
    const [color, setColor] = useState("red")

    return(
        <>
        <h1>my favorite color is {color}</h1>
         <div>
        <button  type='button'  onClick={() => setColor("blue")}>blue</button>
         <button  type='button' onClick={() => setColor("yellow")}>yellow</button>
          <button  type='button' onClick={() => setColor("green")}>green</button> 
          </div>
        </>
    )
}



