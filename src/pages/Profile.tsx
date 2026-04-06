/* eslint-disable react-hooks/set-state-in-effect */
import { useState } from "react";
import { useEffect } from "react";
import Button from "../components/Button.tsx";
import { useNavigate } from "react-router-dom";
// import "./Profile.tsx";
import Card from "../components/Card.tsx";

export default function Profile() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("auth_token");
    navigate("/login");
  };

  const loadProfile = () => {
    const token = localStorage.getItem("auth_token");
    if (!token) {
      navigate("/login");
      return;
    }
    const existingUsers = localStorage.getItem("user_data");
    const existingUsersText = existingUsers ? JSON.parse(existingUsers) : [];

    for (let i = 0; i < existingUsersText.length; i++) {
      const testToken: string =
        existingUsersText[i].email +
        token.substring(token.length - 4, token.length);
      console.log("testToken:", testToken);
      if (testToken === token) {
        setEmail(existingUsersText[i].email);
        setName(existingUsersText[i].name);
        return;
      }
    }
  };
  useEffect(() => {
    loadProfile();
  }, []);

  return (
    <div>
      <Card>
        <h2>Profile Page</h2>

        <div>
          <p>Full Name: {name}</p>
          <p>Email: {email}</p>
        </div>
        <Button text="Logout" onClick={logout} variant="primary" />
      </Card>
    </div>
  );
}
