import { useNavigate } from "react-router"

export default function Auth()
{
  const navigate =useNavigate()
  function login()
  {
    navigate("/login")
  }
  function signup()
  {
    navigate("/signup")
  }
  return <main className="authenticate-main">
    <div>
      <h1>Create an Account</h1>
      <button onClick={signup}>SignUp</button>
    </div>
    <div>
      <h1>Already a User</h1>
      <button onClick={login}>Login</button>
    </div>
  </main>
}