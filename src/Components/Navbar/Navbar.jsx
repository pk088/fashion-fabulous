import React, { useContext, useState } from "react";
import "./Navbar.css";
import logo from "../Assets/logo.png";
import cart_icon from "../Assets/cart_icon.png";
import { Link } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";

const Navbar = () => {
  const [menu, setMenu] = useState("shop");
  const [open, setOpen] = useState(false);
  const { getTotalCartItems } = useContext(ShopContext);

  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="" />
        <p>Fashion Fabulous</p>
      </div>

      {/* Hamburger */}
      <div className="hamburger" onClick={() => setOpen(!open)}>
        ☰
      </div>

      <ul className={`nav-menu ${open ? "active" : ""}`}>
        {["shop", "men", "women", "kid"].map((item) => (
          <li key={item} onClick={() => { setMenu(item); setOpen(false); }}>
            <Link to={item === "shop" ? "/fashion-fabulous" : `/${item}s`}>
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </Link>
            {menu === item && <hr />}
          </li>
        ))}
      </ul>

      <div className="nav-login-cart">
        <Link to="/login"><button>Login</button></Link>
        <Link to="/cart" className="cart-icon">
          <img src={cart_icon} alt="" />
          <span className="nav-cart-count">{getTotalCartItems()}</span>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;