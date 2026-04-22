import React from "react";
import { FaUser } from "react-icons/fa";
import "./UserCard.css";

const UserCard = ({ user, onToggle }) => {
  return (
    <div className={`card ${user.active ? "active" : "inactive"}`}>
      
      {/* ИКОНКА ВМЕСТО КАРТИНКИ */}
      <div className="avatar">
        <FaUser />
      </div>

      <h2>{user.name}</h2>
      <p>Возраст: {user.age}</p>
      <p>Город: {user.city}</p>

      {user.active ? (
        <span className="status active">Active</span>
      ) : (
        <span className="status inactive">Not Active</span>
      )}

      <button onClick={() => onToggle(user.id)}>
        Переключить
      </button>
    </div>
  );
};

export default UserCard;