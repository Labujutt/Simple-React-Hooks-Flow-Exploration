// 📘 Definition (English):
// Axios is a third-party library used to make HTTP requests easily.

// 📗 Roman Urdu:
// Axios ek external library hai jo API calls ko easy aur short bana deti hai.

// ⭐ Key Points (5 Marks):
// 1. External library hai
// 2. Install karna parta hai
// 3. Easy syntax hota hai
// 4. Direct response data milta hai
// 5. Error handling easy hoti hai

import React, { useEffect, useState } from "react";
import axios from "axios";

function AxiosUsers() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    axios.get("https://jsonplaceholder.typicode.com/users")
      // API call axios se

      .then((res) => setUsers(res.data));
      // direct data milta hai

  }, []);

  return (
    <div>
      <h2>Axios Users</h2>

      {users.map((user) => (
        <p key={user.id}>
          {user.email}
        </p>
      ))}
    </div>
  );
}

export default AxiosUsers;