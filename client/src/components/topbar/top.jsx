import { useContext, useEffect } from "react";
import "./topbar.css";
import { Link } from "react-router-dom";
import { context } from "../context/context";

function Topbar() {
  const {user,dispatch} = useContext(context)
  const handlelogout = ()=>{
    dispatch({type:"LOG_OUT"})
  }
  return (
    <div className="top">
      <div className="topbar-left">
        <i className="topIcon fa-brands fa-facebook"></i>
        <i className="topIcon fa-brands fa-x-twitter"></i>
        <i className="topIcon fa-brands fa-whatsapp"></i>
      </div>
      <div className="topbar-center">
        <ul className="toplist">
          <li className="toplist-item">
            <Link className="link" to="/">
              HOME
            </Link>
          </li>
          <li className="toplist-item">
            <Link className="link" to="/about">
              About
            </Link>
          </li>
          <li className="toplist-item">
            <Link className="link" to="/write">
              WRITE
            </Link>
          </li>
          {/* <li className="toplist-item">
            <Link className="link" to="/contact">
              CONTACT
            </Link>
          </li> */}
         
          <li className="toplist-item" onClick={handlelogout}>{user && "LOGOUT"}</li>
        </ul>
      </div>
      <div className="topbar-right">
        {user ? (
          <img className="topimg" src={user.profilePic} alt="" />
        ) : (
          <ul className="toplist">
            <li className="toplist-item">
            <Link className="link" to="/register">
              REGISTER
            </Link>
            </li>
            <li className="toplist-item">
            <Link className="link" to="/login">
              LOGIN
            </Link>
            </li>
          </ul>
        )}

        {/* <svg
          className="topSerchIcon"
          xmlns="http://www.w3.org/2000/svg"
          height="24px"
          viewBox="0 -960 960 960"
          width="24px"
          fill="#5f6368"
        >
          <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" />
        </svg> */}
      </div>
    </div>
  );
}

export default Topbar;
