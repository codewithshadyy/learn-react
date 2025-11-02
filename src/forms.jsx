import { useState } from "react"


export default  function Form(){
    const [inputs, setInput] = useState({})

    function  handleChange(e){
        const name = e.target.name
        const value = e.target.value

        setInput(values => ({...values, [name]:value}))

    }

    return(
        <form action="">

            <label htmlFor="">First Name:

                <input type="text" name="firstname" onChange={handleChange} value={inputs.firstname} />
            </label>
            <label htmlFor="">Last Name:

                <input type="text" name="lastname"  onChange={handleChange} value={inputs.lastname}/>
            </label>
            <p>current Values:{inputs.lastname} {inputs.firstname}</p>
        </form>
    )
}