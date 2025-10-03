import { useEffect, useRef } from "react";
import { Form, useActionData, useNavigate, useNavigation } from "react-router";

export async function action({request})
{
  const formdata= await request.formData()
  const username = formdata.get("username")
  const email = formdata.get("email")
  const password = formdata.get("password")
  console.log(username,password,email)
  const res =  await fetch("http://localhost:5000/api/user/signup" , {method:"POST",
    headers:{"Content-Type": "application/json"},
    body: JSON.stringify({username:username , email:email , password:password})
  })
  const data = await res.json()
  return data.message ; 
} 

export default function Signup()
{
  const uref = useRef(null)
  const emref = useRef(null)
  const pref = useRef(null)
  const eref = useRef(null)
  const navigate = useNavigate()
  const navigation = useNavigation()
  const creating = navigation.state==="submitting"
  const ans = useActionData()
  useEffect(()=>{
    if(ans==="account created successfully")
    {
      navigate("/login")
    }
    else if(ans==="User already exists or username taken")
    {
      uref.current.value=""
      emref.current.value=""
      pref.current.value=""
      eref.current.innerText = "User Already Exists"
    }
  },[ans] )
  return <main>
    <Form className="login-main" method="post">
    <div className="login-user">
      <label>UserName</label>
      <input ref={uref} type="text" name="username"></input>
    </div>
    <div className="login-email">
      <label>Email</label>
      <input ref={emref} type="email" name="email"></input>
    </div>
    <div className="login-password">
      <label>Password</label>
      <input ref={pref} type="password" name="password"></input>
    </div>
    <button className="login-button" type="submit">CreateAccount</button>
    <div ref={eref}className="wrong"></div>
    </Form>
    
  </main>
}
