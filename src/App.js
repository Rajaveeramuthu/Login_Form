import { useState } from 'react';
import './App.css';

function App() {
  const [user, setUser] = useState({
    name: "",
    password: ""
  });

  const [users, setUsers] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (user.password.length >= 6) {
      if (user.name != user.password) {

        alert("Login Successful");
        setUsers([...users, user]);
      }
      else{
        alert("Username and Password are same");
      }
    }
    else {
      alert("Password must be at least 6 characters");
    }



    setUser({
      name: "",
      password: ""
    });
  };

  return (
    <div>
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Username"
          value={user.name}
          onChange={(e) =>
            setUser({ ...user, name: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={user.password}
          onChange={(e) =>
            setUser({ ...user, password: e.target.value })
          }
        />

        <button type="submit">Login</button>
      </form>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Password</th>
          </tr>
        </thead>
        <tbody>
          {users.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.password}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;