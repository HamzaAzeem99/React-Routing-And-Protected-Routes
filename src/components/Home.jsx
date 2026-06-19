import React from "react";
import "./Home.css";
import LikeButton from "./LikeButton";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <header className="navbar">
        <h2>My Website</h2>

        <nav>
          <a href="/">Home</a>
          <a href="/login">Login</a>
          <a href="/admin">Admin</a>
        </nav>
      </header>

      <section className="hero">
        <h1>Welcome,</h1>
        <h2>To Our Website</h2>
      </section>
    </div>
  );
}

export default Home;