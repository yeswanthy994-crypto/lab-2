// src/components/UserList.jsx
import React from "react";
import UserCard from "./UserCard"; // make sure UserCard.jsx also exists

const UserList = ({ users }) => (
  <div className="user-list">
    {users.map(({ id, name, email }) => (
      <UserCard key={id} name={name} email={email} />
    ))}
  </div>
);

export default UserList;