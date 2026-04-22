import React, { useEffect, useState } from "react";
import UserCard from "./UserCard";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [showActiveOnly, setShowActiveOnly] = useState(false);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((user) => ({
          id: user.id,
          name: user.name,
          age: Math.floor(Math.random() * 10) + 18,
          city: user.address.city,
          active: Math.random() > 0.5,
          img: `https://i.pravatar.cc/150?img=${user.id}`,
        }));

        setUsers(formatted);
      });
  }, []);

  const toggleActive = (id) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id
          ? { ...user, active: !user.active }
          : user
      )
    );
  };

  const filteredUsers = showActiveOnly
    ? users.filter((u) => u.active)
    : users;

  return (
    <div>
      <button onClick={() => setShowActiveOnly(!showActiveOnly)}>
        {showActiveOnly ? "Показать всех" : "Только активные"}
      </button>

      <div className="user-list">
        {filteredUsers.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onToggle={toggleActive}
          />
        ))}
      </div>
    </div>
  );
};

export default UserList;