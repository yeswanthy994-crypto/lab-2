// src/components/UserCard.jsx
import React from "react";

const UserCard = ({ name, email }) => (
  <div className="user-card">
    <h3>{name}</h3>
    <p>{email}</p>
  </div>
);

export default UserCard;