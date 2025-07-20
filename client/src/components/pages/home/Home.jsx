import { useEffect } from "react";
import Header from "../../header/header";
import Posts from "../../posts/posts";
import Sidebar from "../../sidebar/sidebar";


import "./home.css";
import axios from "axios";
import { useState } from "react";
import { useLocation } from "react-router-dom";


export default function Home() {
  const [ posts, setPosts ] = useState([]);
  const {search} = useLocation();
  

  useEffect(()=>{
    const fetchePOst = async ()=>{
      const res= await axios.get("http://localhost:3000/api/post" + search)
     
      setPosts(res.data);
    }
    fetchePOst();
  },[search])

  return (
    <div>
      <Header />
      <div className="home">
        <Posts posts={posts} />
        <Sidebar />
      </div>
    </div>
  );
}

// export default Home;
