import React from 'react';
import TodoList from '../components/TodoList';

export default function Home(){
  return (
    <div>
      <h1 style={{marginBottom:12}}>Your Task List</h1>
      <p style={{marginTop:0, marginBottom:18, color:'#6b7280'}}>Add tasks, mark them done by clicking, and remove when complete.</p>
      <TodoList />
    </div>
  );
}
