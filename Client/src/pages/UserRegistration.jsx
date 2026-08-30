import React from 'react'
import bg from  '../assets/screen.png';
import UserRegistrationForm from '../components/UserRegistrationForm';

const UserRegistration = () => {
  return (
    <div className="bg-no-repeat flex justify-center items-center bg-border-0 bg-cover bg-center min-h-screen" style={{backgroundImage: `url(${bg})`}}>
        <UserRegistrationForm />
    </div>
  )
}

export default UserRegistration