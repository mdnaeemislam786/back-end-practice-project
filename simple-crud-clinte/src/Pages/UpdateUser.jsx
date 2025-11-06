import React from "react";
import { Link, useLoaderData } from "react-router";

const UpdateUser = () => {
  const user = useLoaderData();
  //   console.log(user);

  const handleUpdateUser = (event) => {
    event.preventDefault();
    const name = event.target.name.value;
    const email = event.target.email.value;
    const UpdateUserInfo = { name, email };
    console.log(name, email);
    fetch(`http://localhost:5000/users/${user._id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(UpdateUserInfo),
    })
      .then((res) => res.json)
      .then((data) => console.log(data));
  };

  return (
    <div>
      <h1>Update User information</h1>
      <form onSubmit={handleUpdateUser}>
        <input
          name="name"
          type="text"
          defaultValue={user.name}
          placeholder="Enter Your Name"
        />
        <br />
        <input
          name="email"
          type="Email"
          defaultValue={user.email}
          placeholder="Enter Your Email"
        />
        <br />
        <button>Edite</button>
      </form>
      <br />
      <Link to="/">Go Home</Link>
    </div>
  );
};

export default UpdateUser;
