import { useContext } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { ThemeContext } from "./context/ThemeContext";

function Nav() {

  const{theme:theme1} = useContext(ThemeContext);

  console.log(theme1);

  let mystyle = {};

  if(theme1 === 'light') {
    mystyle = {
      backgroundColor : 'yellow'
    }
  } else {
    mystyle = {
      backgroundColor : 'red'
    }
  }
  return (
    <>
      <header>
        <nav class="navbar navbar-expand-sm " style={mystyle}>

  <div class="container-fluid bg-primary">

    <ul className="navbar-nav">
      <li className="nav-item">
        {/* <a className="nav-link" href="/home">Home</a> */}
        <NavLink className="nav-link" to={'/home'}>Home</NavLink>
      </li>
      <li className="nav-item">
        {/* <a className="nav-link" href="/about">About</a> */}
        <NavLink className="nav-link" to={'/about'}>About</NavLink>
      </li>
      <li className="nav-item">
        {/* <a className="nav-link" href="/contact">Contact</a> */}
        <NavLink className="nav-link" to={'/contact'}>Contact</NavLink>
      </li>
             <li className="nav-item">
        {/* <a className="nav-link" href="/login">Login</a> */}
        <NavLink className="nav-link" to={'/login'}>Login</NavLink>
      </li>
         <li className="nav-item">
        {/* <a className="nav-link" href="/reg">reg</a> */}
        <NavLink className="nav-link" to={'/reg'}>Reg</NavLink>
      </li>
       <li className="nav-item">
        {/* <a className="nav-link" href="/product">Product</a> */}
        <NavLink className="nav-link" to={'/product'}>Product</NavLink>
      </li>
    </ul>
  </div>

</nav>
      </header>
      <main>
        <Outlet/>
      </main>
    </>
  );
}
export default Nav;
