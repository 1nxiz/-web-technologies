import React from "react";
import { User } from "../types/User";
import  "../styles/main.css";

interface Props {
  user: User;
}

const UserCard: React.FC<Props> = ({ user }) => {
  const cardStyle = {
    backgroundColor: user.age > 30 ? "#e2eafc" : "#e9fce2",
  };

  return (
    <div className="user-card" style={cardStyle}>
      <img src={user.photo} alt="Фото користувача" className="avatar" />
      <h3>
        {user.firstName} {user.lastName}
      </h3>
      <p>Посада: {user.position}</p>

      {/* аналог v-if */}
      {user.age > 18 && <p>Вік: {user.age}</p>}

      <ul>
        {/* аналог v-for */}
        {user.hobbies.map((hobby, i) => (
          <li key={i}>{hobby}</li>
        ))}
      </ul>
    </div>
  );
};

export default UserCard;
