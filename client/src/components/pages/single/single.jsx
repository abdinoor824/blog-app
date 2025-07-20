import "./single.css";
import Topbar from "../../topbar/top";
import Sidebar from "../../sidebar/sidebar";
import Singlepost from "../../singlepost/singlepost";


export default function Single() {


  return (
    <div className="single">
      <Singlepost />
      <Sidebar />
    </div>
  );
}
