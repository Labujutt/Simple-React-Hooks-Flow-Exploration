// 📘 Definition (English):
// App component is the main component that connects and renders all other components.

// 📗 Roman Urdu:
// App main component hota hai jo sab components ko ek sath run karta hai.

// ⭐ Key Points:
// 1. Root component hota hai
// 2. Sab components yahan import hote hain
// 3. UI ka structure banata hai
// 4. Reusability allow karta hai
// 5. Application control karta hai

import React from "react";
import FetchUsers from "./FetchUsers";
import AxiosUsers from "./AxiosUsers";

function App() {

  return (
    <div>

      <h1>Handson Week 7 - API</h1>

      <FetchUsers />
      {/* Fetch API component */}

      <AxiosUsers />
      {/* Axios API component */}

    </div>
  );
}

export default App;