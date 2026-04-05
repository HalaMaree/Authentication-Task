import { useState } from "react";
import Input from "../components/Input.tsx";
import Button from "../components/Button.tsx";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card.tsx";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const addRegister = () => {
    const existingUsers = localStorage.getItem("user_data");
    const existingUsersText = existingUsers ? JSON.parse(existingUsers) : [];

    let existingEmail = false;
    for (let i = 0; i < existingUsersText.length; i++) {
      if (existingUsersText[i].email === email) {
        existingEmail = true;
        break;
      }
    }

    if (existingEmail) {
      alert("This email is already used.");
      return;
    }

    const user = { name, email, password };

    existingUsersText.push(user);

    localStorage.setItem("user_data", JSON.stringify(existingUsersText));

    navigate("/login");
  };

  return (
    <div>
      <Card>
        <h2>Register</h2>

        <Input
          label="Full Name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div style={{ marginTop: "20px" }}>
          <Button text="Register" onClick={addRegister} variant="primary" />
          <span style={{ marginLeft: "10px" }}></span>
          <Button
            text="Login"
            onClick={() => navigate("/login")}
            variant="secondary"
          />
        </div>
      </Card>
    </div>
  );
}
