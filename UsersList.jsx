// 📘 Definition (English):
// Displaying list means rendering multiple items using array.map() method.

// 📗 Roman Urdu:
// List display ka matlab hai array ke data ko map() ke through screen par dikhana.

// ⭐ Key Points:
// 1. map() use hota hai
// 2. Har item ka unique key hota hai
// 3. Dynamic data show hota hai
// 4. Reusable component hota hai
// 5. Clean UI banata hai

import React from "react";

function UsersList({ users }) {
  // props se users receive ho rahe hain

  return (
    <div>
      <h3>Users List Component</h3>

      {users.map((user) => (
        <p key={user.id}>
          {user.name}
        </p>
      ))}
    </div>
  );
}

export default UsersList;