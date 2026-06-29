import { About } from "./About";
import "./home.css";
import { useNavigate } from "react-router-dom";

export const Home = () => {
  const navigate = useNavigate();

  return (
    <>
      <main className="hero-section">
        <div className="container grid grid-two-cols">
          <div className="hero-content">
            <p className="hero-subtitle">Explore The World</p>

            <h1 className="hero-heading">
              Discover Countries Around The Globe
            </h1>

            <p className="hero-description">
              Learn about different countries, their cultures, populations,
              capitals, languages, and much more. Explore detailed information
              from every corner of the world in one place.
            </p>

            <div className="hero-btns">
              <button className="btn" onClick={() => navigate("/about")}>
                Explore Now
              </button>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1"
              alt="World Map"
            />
          </div>
        </div>
      </main>
      <About />
    </>
  );
};
