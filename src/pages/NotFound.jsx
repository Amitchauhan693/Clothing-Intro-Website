import React from "react";
import { Link } from "react-router-dom";
import Reveal from "../Components/Reveal";
import "./NotFound.css";

function NotFound() {
  return (
    <section className="notfound-page">
      <Reveal className="notfound-card rl-glass">
        <p className="gold-text">PAGE NOT FOUND</p>
        <h1>404</h1>
        <p className="notfound-text">
          The page you are looking for has moved or no longer exists.
        </p>
        <Link to="/" className="gold-btn">
          RETURN HOME
        </Link>
      </Reveal>
    </section>
  );
}

export default NotFound;
