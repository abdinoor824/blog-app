
import { useContext } from 'react';
import './App.css'

import Home from './components/pages/home/Home';
import Login from './components/pages/login/login';
import Register from './components/pages/register/register';
import Setting from './components/pages/setting/setting';
import Single from './components/pages/single/single';

import Write from './components/pages/write/write';
import Topbar from './components/topbar/top';
import { BrowserRouter as Router, Routes,  Route, Link} from 'react-router-dom';
import { context } from './components/context/context';

function App() {
 const {user} = useContext(context)

  return (
  <>
<Topbar />
 <Routes>
 <Route  path='/' exact element={<Home />} />
 <Route  path='/register' element= { user ? <Home />: <Register />} />
 <Route  path='/login' element={user ? <Home />: <Login />} />
 <Route  path='/write'  element={user ? <Write />: <Register />} />
 <Route  path='/settings' element={user ? <Setting />:<Register />} />
 <Route  path='/post/:postId' element={<Single />} />
 
 </Routes>
  </>

 


    
  
     




  
  

     
  
  
  );
}

export default App;
