import React from 'react';
import './App.css';
import UserForm from './UserForm';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Завдання: Форма користувача (Варіант 5)</h1>
      </header>
      
      {}
      <UserForm 
        defaultName="Іван" 
        defaultAge={25} 
        textColor="darkgreen" 
      />
    </div>
  );
}

export default App;