import { useContext, useState } from "react"
import "./write.css"
import {context} from "../../context/context"
import axios from "axios"

export default function Write() {
const [title, setTitle] = useState("")
const [desc, setDesc] = useState("")
const [file, setFile] = useState(null)
const {user}= useContext(context)

const handlesubmit = async (e)=>{
  e.preventDefault()
  const newPost ={
    username :user.username,
    title,
    desc
  };
  if (file){
    const data = new FormData();
    const filename= Date.now() + file.name;
    data.append("name",filename);
    data.append("file",file);
    newPost.photo= filename;
    try{
    await axios.post("http://localhost:3000/api/upload",data)

    }catch(err){
  console.log(err)
    } try{
      const res = await axios.post("http://localhost:3000/api/post",newPost);
      window.location.replace(`/post/${res.data._id}`  );
    }catch(err){
       console.log(err)
    }
    
  }
}


  return (
    <div>
      <div className="write">
        {file &&
        <img className="image" 
        src={URL.createObjectURL(file)} alt="" />
}
        <form  className="write-form"onSubmit={handlesubmit} >
           <div className="write-form-group">
            <label htmlFor="file-input">
            <i className="write-icon fa-sharp fa-solid fa-plus"></i>
            </label>
            <input
             type="file"
              id="file-input" 
              style={{display:"none"}}
              onChange={e =>setFile(e.target.files[0])}
               />
            <input 
            type="text"  
            placeholder="Title"
             className="write-input" 
              autoFocus={true}
              onChange={e =>setTitle(e.target.value)}
              />
           </div>
           <div
            className="write-form-group">
            <textarea 
            placeholder="Tell your story" 
            type="text"className="write-input write-text"
            onChange={e =>setDesc(e.target.value)}
             ></textarea>
           </div>
           <button className="write-submit" type="submit"> puplish</button>
        </form>
      </div>
    </div>
  )
}
