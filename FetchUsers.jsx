// 📘 Definition (English):
// Fetch API is a built-in JavaScript method used to request data from a server using HTTP.

// 📗 Roman Urdu:
// Fetch API JavaScript ka built-in method hai jo server (API) se data lane ke liye use hota hai.

// ⭐ Key Points (5 Marks):
// 1. Built-in hota hai (install ki zarurat nahi)
// 2. Promise based hota hai
// 3. .then() use hota hai
// 4. JSON convert karna parta hai
// 5. Mostly GET request ke liye use hota hai

import React, { useEffect, useState } from "react";

function FetchUsers() {

  const [users, setUsers] = useState([]); 
  // users state banayi data store karne ke liye

  useEffect(() => {
    // component load hone par API call chalegi

    fetch("https://jsonplaceholder.typicode.com/users")
      // API se data fetch kiya

      .then((res) => res.json())
      // response ko JSON me convert kiya

      .then((data) => setUsers(data));
      // data state me store kiya

  }, []);

  return (
    <div>
      <h2>Fetch API Users</h2>

      {users.map((user) => (
        <p key={user.id}>
          {user.name}
        </p>
      ))}
      {/* map use karke list display ki */}
    </div>
  );
}

export default FetchUsers;