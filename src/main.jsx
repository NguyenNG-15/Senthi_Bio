import React from "react";
import { createRoot } from "react-dom/client";
import { FaFacebook } from "react-icons/fa";
import { SiZalo } from "react-icons/si";
import "./style.css";

const profile = {
  name: "Sen Thi",
  username: "@senthi",
  bio: "👇 Link của mình ở đây",
  avatar: "https://ui-avatars.com/api/?name=Sen+Thi&background=111827&color=fff&size=256",
  facebook: "https://www.facebook.com/senthi22.113",
  zalo: "0936516171",
};

function App() {
  return (
    <main className="page">
      <div className="card">
        <div className="top">
          <img className="avatar" src={profile.avatar} alt="Avatar" />
          <h1>{profile.name}</h1>
          <p className="username">{profile.username}</p>
          <p className="bio">{profile.bio}</p>
        </div>

        <div className="links">
          <a className="link facebook" href={profile.facebook} target="_blank" rel="noreferrer">
            <FaFacebook size={22} />
            <span>Facebook</span>
          </a>

          <a
            className="link zalo"
            href={`https://zalo.me/${profile.zalo}`}
            target="_blank"
            rel="noreferrer"
          >
            <SiZalo size={26} />
            <span>{profile.zalo}</span>
          </a>
        </div>

        <footer>© 2026 {profile.name}</footer>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);