import { useState } from "react";
import LoginForm from "./LoginForm";    //Used when the user is not  logged in.
import Dashboard from "./Dashboard";    //Used when the user is logged in.
import "./App.css";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));    //application checks the browser's localStorage for a saved token

  return token ? (
    <Dashboard token={token} onLogout={() => setToken(null)} />     //ternery operator
  ) : (
    <LoginForm onLogin={setToken} />
  );
}

export default App;
