import React, { useRef, useState } from 'react'
import { set } from 'zod'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Home from './Components/Home'
import About from './Components/About'

function App() {
  // copy using spread operator
  // 1.
  // let numbers = [1,2,3,4,5];
  // let newarr = [...numbers]
  // newarr[1] = 10
  // console.log(newarr);
  // console.log(numbers);

  // 2.
  // let user = {name:"AURA"}
  // let updateuser = {...user, age:20}
  // updateuser.age = 99
  // console.log(updateuser);
  
  // let fullnameinputref = useRef()
  // let [name, setName] = useState("")
  // const [list,setList] = useState(["vimalraj","Tarun Raj"])
  
  // let [flag, setflag] = useState(false)
  // let [users, setusers] = useState([])
  // const [formdata,setformdata] = useState({
  //   fullname: "",
  //   age: null,
  //   email: ""
  // })
  // const [error,seterror] = useState({
  //   fullnameError: "",
  //   ageError: "",
  //   emailError: ""
  // })
  // function handlesubmit(event){
  //   event.preventDefault()
  //   console.log(formdata)
  //   let newError = {};
  //   if (formdata.email.length ==0){
  //     newError.emailError = "Full email is required"
  //   }
  //   if (formdata.fullname.length ==0){
  //     newError.fullnameError = "Full name is required"
  //   }
  //   if (formdata.age==null){
  //     newError.ageError = "Enter required age"
  //   }
  //   seterror(newError)
  // }
  // let [Myname,setMyname] = useState("")
  // let [Myname1,setMyname1] = useState("")
  // const typing = (event)=>{
  //   let val = event.target.value
  //   setMyname(val)
  // }
  // function handlechange(event) {
  //       setformdata({
  //         ...formdata,
  //         [event.target.name]:event.target.value
  //       })
  // }
  // function handlesubmit(event) {
  //   event.preventDefault()
  //   setusers([...users,formdata])
  //   setformdata({
  //     fullname: "",
  //     age: null,
  //     email: ""
  //   })
  //   setflag(true)
  // }
  // return (
  //   <div>
      {/* using reference */}
      {/* <form onSubmit={(e)=>{
        e.preventDefault()
        let input = e.current.value
        console.log(fullnameinputref)
        let newlist = [...list,input]
        setName(input)
        setList(newlist)
      }}>
        <input type="text" placeholder='Enter your name' ref={fullnameinputref} />
        <h1>{name}</h1>
        <ol>
          {
              list.map((e)=>{
                return <li>{e}</li>
              })
          }
        </ol>
        <button type='submit'>Submit</button>

       </form> */}
       {/* without using reference */}
       {/* <form onSubmit={(e)=>{
            e.preventDefault()
            
            setMyname1(Myname)
          }}>
          <input onChange={typing} type='text' placeholder='Enter anything' />
          <h1>{Myname1}</h1>
          <button>submit</button>
       </form> */}
       
       {/* <form  onSubmit={handlesubmit}>
          <input placeholder='Enter your name' name='fullname' type='text' value={formdata.name} onChange={handlechange}/><br/>
          <p>{error.fullnameError}</p>
          <input placeholder='Enter your email id' name='email' type='email' value={formdata.email} onChange={handlechange}/><br/>
          <p>{error.emailError}</p>
          <input placeholder='Enter your age' name='age' type='number' value={formdata.age} onChange={handlechange}/><br/>
          <p>{error.ageError}</p>

          <button>Submit</button>
          
       </form>  */}
       {/* { flag &&
                <table border={1} style={{margin:"auto"}}>
                  <tr>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Age</th>
                  </tr>
                  {users.map((e,i)=>{
                    return (
                          <tr key={i}>
                            <td>{e.fullname}</td>
                            <td>{e.email}</td>
                            <td>{e.age}</td>
                          </tr>
                          )
                  })}
                </table>
          } */}
  //   </div>
  // )
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/about" element={<About/>} />
    </Routes>
  </BrowserRouter>
  
}

export default App
