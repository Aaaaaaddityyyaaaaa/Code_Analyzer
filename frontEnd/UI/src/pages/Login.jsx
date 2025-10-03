import { Form, useActionData, useNavigate } from "react-router";
import { saveUser } from "../../util";
import { useEffect, useRef } from "react";
export  async function action({request})
{
  const formdata=await request.formData()
  const username = formdata.get("username")
  const password = formdata.get("password")
  const res = await fetch("http://localhost:5000/api/user/login" , {method :'POST',
    headers:{"Content-Type": "application/json"},
    body:JSON.stringify({
      username:username,
      password:password
    })
  })
  const {uname , token } = await res.json()  ;
  const str1= "failed"
  if(uname && token)
    {
      saveUser({username:uname ,token})
      return "loggedin"
    } 
    return str1

}
export default function Login()
{
  const userref = useRef(null)
  const passref = useRef(null)
  const eref = useRef(null)
  const status = useActionData()
  const navigate = useNavigate()
  useEffect(()=>{
    if(status==="loggedin")
    {
      navigate("/chat")
    }
    else if(status==="failed")
    {
      const user = userref.current
      const pass = passref.current
      const message = eref.current 
      user.value = ""
      pass.value = ""
      message.innerText="Wrong username or password"
    }
    
  } , [status])
  return <main ><Form className="login-main" method="post">
  <div className="login-user">
  <label>UserName</label>
  <input type="text" name="username" ref= {userref} placeholder="username...."></input>
  </div>
  <div className="login-password">
  <label>Password</label>
  <input type="password" name="password" ref={passref}></input>
  </div>
  <button className="login-button" type="submit">Login</button>
  <div className="wrong" ref={eref}></div>
  </Form>
  
  </main>
}