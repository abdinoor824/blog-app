import { useEffect, useState } from "react";
import "./sidebar.css"
import axios from "axios";

export default function Sidebar() {
const [cats,setCats]=useState([])

useEffect(()=>{
  const getCats = async ()=>{
    const res = await axios.get("http://localhost:3000/api/category");
    setCats(res.data)

  }
  getCats();
},
[]
)

  return (
    <>
      <div className="sidebar">
        <div className="sidebar-item">
          <div className="sidebar-title">ABOUT ME</div>
          <img className="image" src="/images/IMG_4033.png" alt="my pic" />
          <p>this is my about me</p>
        </div>
        <div className="sidebar-item">
          <div className="sidebar-title">CATEGORIES</div>
          <ul className="sidebar-list">
            {cats.map((c)=>(
            //make this cat name interactive to appear at the home page with it is name
            <li   key={c._id} className="sidebar-list-item">{c.name}</li>
            ))}
           
          </ul>
        </div>
        <div className="sidebar-item">
          <div className="sidebar-title">FOLLOW US</div>
          <div className="sidebar-social-container">
            <i className="icon fa-brands fa-facebook"></i>
            <i className="icon fa-brands fa-x-twitter"></i>
            <i className="icon fa-brands fa-whatsapp"></i>
          </div>
        </div>
      </div>
    </>
  );
}
