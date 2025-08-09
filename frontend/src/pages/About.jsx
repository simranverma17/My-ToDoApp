import React from 'react';

export default function About(){
  return (
    <div>
      <h1>About This App</h1>
      <p style={{color:'#6b7280'}}>
        This beautiful To-Do app uses React + React Router on the frontend and a Node/Express backend connected to Firebase Firestore for persistence. It demonstrates conditional rendering, routing and real CRUD (create/read/update/delete) operations.
      </p>
    </div>
  );
}
