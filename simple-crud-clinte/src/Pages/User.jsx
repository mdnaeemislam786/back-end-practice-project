import React, { useState } from "react";
import { Link } from "react-router";

const User = () => {
  const [user, setUser] = useState([]);

  fetch("http://localhost:5000/users")
    .then((res) => res.json())
    .then((data) => setUser(data));

  const handleAddUser = (event) => {
    event.preventDefault();
    const name = event.target.name.value;
    const email = event.target.email.value;
    console.log(name, email);
    const newUser = { name, email };

    fetch("http://localhost:5000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        event.target.reset();
        console.log(data);
      });
  };

  const handleDeleteUser = (id) => {
    console.log(id);
    fetch(`http://localhost:5000/users/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => console.log(data));
  };
  return (
    <div>
      <h2>Add new User</h2>

      <h2>total User: ({user.length})</h2>
      <form onSubmit={handleAddUser}>
        <label htmlFor="name">Name : </label>
        <input required name="name" id="name" type="text" />
        <br />
        <label htmlFor="email">Email : </label>
        <input required name="email" id="email" type="email" />
        <br />
        <br />
        <button>Add User</button>
      </form>
      {user.map((user) => (
        <h2 key={user._id}>
          <Link to={`/user-details/${user._id}`}>Details </Link>
          <Link to={`/update/${user._id}`}> Edite </Link>
          {user.name}: {user.email}{" "}
          <button onClick={() => handleDeleteUser(user._id)}>x</button>
        </h2>
      ))}
    </div>
  );
};

export default User;
