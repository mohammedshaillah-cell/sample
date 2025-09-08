import React, { useContext } from 'react';
import { Usercontact } from './App';

let Contextapi = () => {
  let { user } = useContext(Usercontact);  // Accessing user from context
  
  return (
    <div>
      <h1>Username: {user.uname}</h1>
      <p>Age: {user.age}</p>
      <p>Email: {user.email}</p>
    </div>
  );
};

export  default  Contextapi;



