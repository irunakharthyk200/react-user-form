import React, { useState } from 'react';

function UserForm(props) {

  const [name, setName] = useState(props.defaultName || '');
  const [age, setAge] = useState(props.defaultAge || '');


  const handleNameChange = (event) => {
    setName(event.target.value);
  };

  const handleAgeChange = (event) => {
    setAge(event.target.value);
  };

  return (
    <div>
      <h2>Форма користувача</h2>
      
      {}
      <div>
        <label>
          Ім'я:
          <input 
            type="text" 
            value={name} 
            onChange={handleNameChange}
          />
        </label>
      </div>

      <div>
        <label>
          Вік:
          <input 
            type="number" 
            value={age} 
            onChange={handleAgeChange}
          />
        </label>
      </div>

      {}
      <div style={{ color: props.textColor }}>
        <p>Ім'я: {name}</p>
        <p>Вік: {age}</p>
      </div>
    </div>
  );
}

export default UserForm;