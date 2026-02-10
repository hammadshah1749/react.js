import { useState } from "react"

const SimpleForm=()=>{


    const prntValue =(e)=>{
        e.preventDefault()
        console.log ('name'+ name)
        console.log ('email'+ email)
        console.log ('password'+ password)

    }

const [form,setForm] = useState({
name :'',
email:'',
password:''
})


 
  return (<div>

<form action="" onSubmit={prntValue}>
<label htmlFor="">name</label>
<input type="text" name="" id="" value={name} 
onChange={(e)=> setName(e.target.value)}/>

<label htmlFor="">email</label>
<input type="email" name="" id="" value={email} 
onChange={(e)=> setEmail(e.target.value)}/>

<label htmlFor="">password</label>
<input type="password" name="" id=" " value={password}
onChange={(e)=> setPassword(e.target.value)}/>

<button type="submit"> submit</button>
</form>

    </div>
)}

export default SimpleForm