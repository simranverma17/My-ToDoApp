import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound(){
  return (
    <div style={{textAlign:'center', padding:40}}>
      <h1>404 — Page Not Found</h1>
      <p style={{color:'#6b7280'}}>The page you're looking for doesn't exist.</p>
      <Link to="/" style={{marginTop:12, display:'inline-block', padding:'10px 16px', background:'#6366f1', color:'white', borderRadius:10}}>Go Home</Link>
    </div>
  );
}
