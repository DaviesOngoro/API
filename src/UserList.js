import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      });
  }, []);

  return (
    <div className="container">
      <h1 className="title">User List</h1>

      {listOfUser.map((user) => (
        <div className="user-card" key={user.id}>
          <h3 className="user-name">{user.name}</h3>
          <p className="user-email">{user.email}</p>
        </div>
      ))}
    </div>
  );
}

export default UserList;