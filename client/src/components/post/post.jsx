import "./post.css"
import { Link } from "react-router-dom";

export default function Post({post}) {
  const PF =(import.meta.env.VITE_API_URL || "http://localhost:3000") + "/images/";
  
  return (
    <div className="post">
      {post.photo &&
      <img className="post-image" src={PF+  post.photo}
       alt="" />
      }

       <div className="post-info">
        <div className="post-cats">
          {post.categories.map((c)=>(

            <span className="post-cat">{c.name}</span>
         
          ))}
        </div>
        <Link to={`/post/${post._id}`} className="link">
       <span className="post-title">{post.title}</span>
        </Link>
       <hr />
       <span className="post-date">{new Date(post.createdAt).toDateString()}</span>
       </div>
       <div className="post-discription">
     {post.desc}
       </div>

    </div>
  )
}
