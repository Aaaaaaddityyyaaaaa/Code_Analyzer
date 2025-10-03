import { Link, Outlet } from "react-router";

export default function Header()
{
  return<><header className="main-header">
    <h1>Code_Analyzer</h1>
    <div className="link">
      <Link className="nav-link" to={"/"}>Home</Link>
      <Link className="nav-link" to={"about"}>About</Link>
      <Link className="nav-link" to={"authenticate"}>Login/Signup</Link>
    </div>
  </header>
  <Outlet/>
  </>
}