
import { useEffect, useState } from 'react';
import './App.css';
import { useDispatch } from 'react-redux';
import authService from './appwrite/auth/auth';
import { Login ,Logout } from './store/authstore';
import { Footer, Header } from './Components/Index';
import { Outlet } from 'react-router-dom';
//import { Provider } from 'react-redux';
//import store from './store/store';
//import dotenv from  'dotenv'
//import path from 'path'

function App() {
  const [loading, setLoading]= useState(true);
  const dispatch =useDispatch();

  useEffect(() => {
    authService.getCurrentUser()
    .then((user)=>{
      if(user){
        dispatch(Login({userData: user}))
      }else{
        dispatch(Logout());
      }
    })
    .finally(()=>setLoading(false));

  },[dispatch])
  return !loading? (
      <div className='min-h-screen flex  flex-wrap content-between bg-gray-400 '>
      <div className='w-full block '>
        <Header></Header>
        <main> 
          <Outlet></Outlet>
        </main>
        <Footer></Footer>
      </div>
      
      </div>
      
    
  ):null;
}
    
 export default App;
