
import { Link } from "react-router-dom";

function Home() {
  const role = localStorage.getItem("foodloopRole");
  const name = localStorage.getItem("foodloopName");
  const location = localStorage.getItem("foodloopLocation");

  const homeImage =
    "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=1200";

  // NGO Home Page
  if (role === "NGO") {
    return (
      <main className="home-container">
        <section className="home-hero">

          <div className="home-content">
            <span className="home-tag">
              🌿 FOODLOOP · NGO DASHBOARD
            </span>

            <h1>
              Welcome,
              <br />
              <span>{name || "NGO"}!</span>
            </h1>

            <p>
              Thank you for joining FoodLoop.
              Help us connect surplus food with people
              who need it. Explore available food donations
              and arrange pickups for your NGO.
            </p>

            <p>
              <strong>Your NGO Location:</strong>{" "}
              {location || "Location not available"}
            </p>

            <div className="home-buttons">
              <Link to="/available" className="primary-btn">
                Pickup Food →
              </Link>

              <Link to="/about" className="secondary-btn">
                Learn More
              </Link>
            </div>

            <div className="home-features">
              <div>
                <span>01</span>
                <strong>View Donations</strong>
                <small>Explore available food donations.</small>
              </div>

              <div>
                <span>02</span>
                <strong>Accept Food</strong>
                <small>Accept food for your organisation.</small>
              </div>

              <div>
                <span>03</span>
                <strong>Help People</strong>
                <small>Make sure food reaches those in need.</small>
              </div>
            </div>
          </div>

          <div className="home-image">
            <img src={homeImage} alt="Community volunteers sharing food" />

            <div className="image-caption">
              <span>♥</span>
              <div>
                <strong>Together we can fight hunger.</strong>
                <small>Every meal makes a difference.</small>
              </div>
            </div>
          </div>

        </section>
      </main>
    );
  }

  // Donor Home Page
  if (role === "DONOR") {
    return (
      <main className="home-container">
        <section className="home-hero">

          <div className="home-content">
            <span className="home-tag">
              🌿 FOODLOOP · DONOR DASHBOARD
            </span>

            <h1>
              Welcome,
              <br />
              <span>{name || "Donor"}!</span>
            </h1>

            <p>
              Share your surplus food with people in need.
              Your small contribution can make a big difference.
            </p>

            <div className="home-buttons">
              <Link to="/donate" className="primary-btn">
                Donate Food →
              </Link>

              <Link to="/available" className="secondary-btn">
                View Donations
              </Link>
            </div>

          </div>

          <div className="home-image">
            <img src={homeImage} alt="Community volunteers sharing food" />

            <div className="image-caption">
              <span>♥</span>
              <div>
                <strong>A little food can mean a lot.</strong>
                <small>Be someone's reason to smile today.</small>
              </div>
            </div>
          </div>

        </section>
      </main>
    );
  }

  // Volunteer Home Page
  if (role === "VOLUNTEER") {
    return (
      <main className="home-container">
        <section className="home-hero">

          <div className="home-content">
            <span className="home-tag">
              🌿 FOODLOOP · VOLUNTEER DASHBOARD
            </span>

            <h1>
              Welcome,
              <br />
              <span>{name || "Volunteer"}!</span>
            </h1>

            <p>
              Thank you for becoming a FoodLoop volunteer.
              Your support helps connect food donors and NGOs
              to reduce food waste and hunger.
            </p>

            <div className="home-buttons">
              <Link to="/available" className="primary-btn">
                View Available Food →
              </Link>

              <Link to="/about" className="secondary-btn">
                Learn More
              </Link>
            </div>
          </div>

          <div className="home-image">
            <img src={homeImage} alt="Community volunteers sharing food" />

            <div className="image-caption">
              <span>♥</span>
              <div>
                <strong>Help make a difference.</strong>
                <small>Every meal makes a difference.</small>
              </div>
            </div>
          </div>

        </section>
      </main>
    );
  }

  // Default Home Page for visitors
  return (
    <main className="home-container">
      <section className="home-hero">

        <div className="home-content">
          <span className="home-tag">
            🌿 FOODLOOP · FOOD WITH PURPOSE
          </span>

          <h1>
            Good Food Should
            <br />
            Feed People,
            <br />
            <span>Not Bins.</span>
          </h1>

          <p>
            Every day, good food goes to waste.
            Somewhere, someone needs a meal.
            FoodLoop brings donors, NGOs and volunteers
            together to turn surplus food into hope.
          </p>

          <div className="home-buttons">
            <Link to="/donate" className="primary-btn">
              Donate Food →
            </Link>

            <Link to="/register" className="secondary-btn">
              Become a Volunteer
            </Link>
          </div>

          <div className="home-features">
            <div>
              <span>01</span>
              <strong>Share Food</strong>
              <small>Give surplus food a purpose.</small>
            </div>

            <div>
              <span>02</span>
              <strong>Connect People</strong>
              <small>Bring donors and NGOs together.</small>
            </div>

            <div>
              <span>03</span>
              <strong>Make an Impact</strong>
              <small>Help meals reach those in need.</small>
            </div>
          </div>
        </div>

        <div className="home-image">
          <img src={homeImage} alt="Community volunteers sharing food" />

          <div className="image-caption">
            <span>♥</span>
            <div>
              <strong>A little food can mean a lot.</strong>
              <small>Be someone's reason to smile today.</small>
            </div>
          </div>
        </div>

      </section>
    </main>
  );
}

export default Home;
