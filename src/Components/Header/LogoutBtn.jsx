import React from 'react'
import { useDispatch } from 'react-redux'
import authService from '../../appwrite/auth/auth'
import { Logout } from '../../store/authstore'

function LogoutBtn() {
  const dispatch = useDispatch();

  const LogoutHandler = () => {
    authService.Logout().then(() => {
      dispatch(Logout());
    });
  };

  return (
    <button
      onClick={LogoutHandler}
      className='inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'
    >
      Logout
    </button>
  );
}

export default LogoutBtn;
