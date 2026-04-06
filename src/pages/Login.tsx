import { useState } from "react";
import Input from "../components/Input.tsx";
import Button from "../components/Button.tsx";
import { useNavigate } from "react-router-dom";
// import "./Profile.tsx";
import Card from "../components/Card.tsx";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const logIn = () => {
    const existingUsers = localStorage.getItem("user_data");
    const existingUsersText = existingUsers ? JSON.parse(existingUsers) : [];

    let existingEmail = false;
    for (let i = 0; i < existingUsersText.length; i++) {
      if (existingUsersText[i].email === email) {
        if (existingUsersText[i].password === password) {
          console.log("email:", email);

          const token = email + Math.random().toString(36).substring(8);
          console.log("Token:", token);

          localStorage.setItem("auth_token", token);

          navigate("/profile");
          return;
        }
        existingEmail = true;
        break;
      }
      if (i === existingUsersText.length - 1) {
        alert("This email is not used.");
        return;
      }
    }

    if (existingEmail) {
      alert("This email is used but wrong password.");
      return;
    }
  };

  return (
    <div>
      <Card>
        <h2>Login</h2>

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
          <Button text="Login" onClick={logIn} variant="primary" />
          <span style={{ marginLeft: "10px" }}></span>
          <Button
            text="Register"
            onClick={() => navigate("/register")}
            variant="secondary"
          />
        </div>
      </Card>
    </div>
  );
}
