import "./singlepost.css";
import { useLocation } from "react-router-dom";
import { useContext, useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";
import { context } from "../context/context";

export default function Singlepost() {
  const { user } = useContext(context);
  const [post, setPosts] = useState({});
  const PF = "http://localhost:3000/images/";

  const location = useLocation();
  const path = location.pathname.split("/")[2];
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [updatemode, setUpdateMode] = useState(false);
  useEffect(() => {
    const getPost = async () => {
      const res = await axios.get("http://localhost:3000/api/post/" + path);

      setPosts(res.data);
      setDesc(res.data.desc);
      setTitle(res.data.title);
    };
    getPost();
  }, []);
  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:3000/api/post/${post._id}`, {
        data: { username: user.username },
      });
      window.location.replace("/");
    } catch (err) {}
  };
  const handleUpdate = async () => {
    try {
      await axios.put(`http://localhost:3000/api/post/${post._id}`, {
        username: user.username,
        title,
        desc,
      });
      // window.location.reload();
      setUpdateMode(false);
    } catch (err) {}
  };

  return (
    <div className="single-post">
      <div className="single-wraper">
        {post.photo && <img src={PF + post.photo} alt="" className="image" />}
        {updatemode ? (
          <input
            type="text"
            value={title}
            className="single-post-title-input"
            autoFocus
            onChange={(e) => setTitle(e.target.value)}
          />
        ) : (
          <h1 className="single-post-title">
            {title}
            {post.username === user?.username && (
              <div className="single-post-edit">
                <i
                  className="single-post-icon fa-solid fa-pen-to-square"
                  onClick={() => setUpdateMode(true)}
                ></i>
                <i
                  className="single-post-icon fa-solid fa-trash"
                  onClick={handleDelete}
                ></i>
              </div>
            )}
          </h1>
        )}

        <div className="single-post-info">
          <span className="single-post-author">
            Author:
            <Link to={`/?user=${post.username}`} className="link">
              <b>{post.username}</b>
            </Link>
          </span>
          <div className="single-post-date">
            {new Date(post.createdAt).toDateString()}
          </div>
        </div>
        {updatemode ? (
          <textarea
            className="single-post-discription-input"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
        ) : (
          <p className="single-post-discription">{desc}</p>
        )}
        {updatemode && (
          <button className="single-button" onClick={handleUpdate}>
            UPDATE
          </button>
        )}
      </div>
    </div>
  );
}
