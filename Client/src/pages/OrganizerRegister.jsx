import React from 'react'
import bg from  '../assets/screen.png';
import OrganizerRegistrationForm from "../components/OrganizerRegistrationForm";
const OrganizerRegister = () => {
  return (
    <div className="bg-no-repeat flex justify-center items-center bg-border-0 bg-cover bg-center min-h-screen" style={{backgroundImage: `url(${bg})`}}>
        <OrganizerRegistrationForm />
    </div>
  )
}

export default OrganizerRegister