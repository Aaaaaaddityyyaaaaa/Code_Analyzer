import { use } from "react"
import { useNavigate } from "react-router"

export default function Home()
{
  const navigate = useNavigate()
  function reRoute()
  {
    navigate("/chat")
  }
  return <main className="home-main">
    <h1>We Analyze and Help you Write Better code</h1>
    <button onClick={reRoute}>Analyze Code</button>
  </main>
}