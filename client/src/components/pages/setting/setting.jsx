import "./setting.css";
import Sidebar from "../../sidebar/sidebar";

export default function Setting() {
  return (
    <div className="settings">
      <div className="setting-wrapper">
        <div className="seting-title">
          <span className="setting-update-title">update Your account</span>
          <span className="setting-delete-title">Delete your accunt </span>
        </div>
        <form className="setting-form">
          <label>profile picture</label>
          <div className="setting-pp">
            <img src="/images/IMG_4033.png" alt="" className="image" />
            <label htmlFor="file-input">
              <i className="setting-icon fa-solid fa-user"></i>
            </label>
            <input type="file" id="file-input" style={{ display: "none" }} />
          </div>
         
          <label>Username</label>
          <input type="text" placeholder="abdi" />
         
         
          <label>Email</label>
          <input type="email" placeholder="abdi@gmail.com" />
          <label>password</label>
          <input type="password" />
          <div className="setting-submit">Update</div>
        </form>
      </div>
   <div>
   <Sidebar />
   </div>
    
    </div>
  );
}
