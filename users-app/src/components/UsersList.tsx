import React, { useState } from "react";
import { User } from "../types/User";
import UserCard from "./UserCard";

const UsersList: React.FC = () => {
  const [genderFilter, setGenderFilter] = useState<"all" | "male" | "female">("all");

  const users: User[] = [
    { id: 1, firstName: "Іван", lastName: "Коваль", gender: "male", age: 25, position: "Програміст", photo: "https://randomuser.me/api/portraits/men/11.jpg", hobbies: ["Футбол", "ІТ", "Музика"] },
    { id: 2, firstName: "Оля", lastName: "Шевченко", gender: "female", age: 21, position: "Дизайнер", photo: "https://randomuser.me/api/portraits/women/22.jpg", hobbies: ["Малювання", "Подорожі"] },
    { id: 3, firstName: "Марія", lastName: "Бондар", gender: "female", age: 19, position: "Тестувальниця", photo: "https://randomuser.me/api/portraits/women/25.jpg", hobbies: ["Музика", "Волейбол"] },
    { id: 4, firstName: "Петро", lastName: "Лисенко", gender: "male", age: 31, position: "Менеджер", photo: "https://randomuser.me/api/portraits/men/30.jpg", hobbies: ["Шахи", "Велоїзда", "Риболовля"] },
    { id: 5, firstName: "Аліна", lastName: "Демчук", gender: "female", age: 24, position: "Маркетолог", photo: "https://randomuser.me/api/portraits/women/44.jpg", hobbies: ["Кулінарія", "Мода"] },
    { id: 6, firstName: "Олег", lastName: "Мельник", gender: "male", age: 35, position: "Адміністратор", photo: "https://randomuser.me/api/portraits/men/40.jpg", hobbies: ["Футбол", "Авто", "Подорожі"] },
    { id: 7, firstName: "Юлія", lastName: "Коваленко", gender: "female", age: 28, position: "Редактор", photo: "https://randomuser.me/api/portraits/women/35.jpg", hobbies: ["Книги", "Йога"] },
    { id: 8, firstName: "Сергій", lastName: "Пономаренко", gender: "male", age: 27, position: "Розробник", photo: "https://randomuser.me/api/portraits/men/32.jpg", hobbies: ["ІТ", "Спорт"] },
    { id: 9, firstName: "Ірина", lastName: "Білик", gender: "female", age: 30, position: "Аналітик", photo: "https://randomuser.me/api/portraits/women/50.jpg", hobbies: ["Подорожі", "Фотографія"] },
    { id: 10, firstName: "Дмитро", lastName: "Орленко", gender: "male", age: 22, position: "DevOps", photo: "https://randomuser.me/api/portraits/men/55.jpg", hobbies: ["ІТ", "Музика"] },
  ];

  const filteredUsers =
    genderFilter === "all"
      ? users
      : users.filter((u) => u.gender === genderFilter);

  return (
    <div className="users-list">
      <div className="toolbar">
        <button onClick={() => setGenderFilter("all")}>Всі</button>
        <button onClick={() => setGenderFilter("male")}>Чоловіки</button>
        <button onClick={() => setGenderFilter("female")}>Жінки</button>
      </div>

      {filteredUsers.length === 0 ? (
        <p>Список користувачів пустий</p>
      ) : (
        <div className="users-container">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
};

export default UsersList;
