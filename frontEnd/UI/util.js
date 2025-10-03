export function saveUser({username , token})
{
  localStorage.setItem("username" ,username)
  localStorage.setItem("token" , token)
}

export async function checkUser()
{
  const username = localStorage.getItem("username")
  const token = localStorage.getItem("token")
  if(username&&token)
  {
    const res  = await fetch("http://localhost:5000/api/user/verify" , {method:"GET" ,headers:{"authorization":`Bearer ${token}`}})
    const data = await res.json()
    if(data.message==="valid")
    {
      return true ; 
    }
    else{
      return false 
    }
  }
  return false
}

export function removeUser()
{
  localStorage.removeItem("username")
  localStorage.removeItem("token")
}

