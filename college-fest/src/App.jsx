import React, { useState, useEffect } from "react";
import "./App.css";

const events = [
  {
    id: 1,
    name: "Coding Competition",
    category: "Technical",
    date: "25 Dec 2026",
    icon: "💻",
  },
  {
    id: 2,
    name: "Dance Battle",
    category: "Cultural",
    date: "26 Dec 2026",
    icon: "💃",
  },
  {
    id: 3,
    name: "Quiz Competition",
    category: "Technical",
    date: "27 Dec 2026",
    icon: "🧠",
  },
  {
    id: 4,
    name: "Singing Competition",
    category: "Cultural",
    date: "28 Dec 2026",
    icon: "🎤",
  },
];

function App() {
  const [category, setCategory] = useState("All");
  const [time, setTime] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Countdown timer
  useEffect(() => {
    const targetDate = new Date("December 25, 2026 09:00:00").getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance <= 0) {
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(timer);
        return;
      }

      setTime({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / (1000 * 60)) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Event filtering
  const filteredEvents =
    category === "All"
      ? events
      : events.filter((event) => event.category === category);

  // Registration
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <nav className="navbar navbar-dark bg-dark px-4">
        <a className="navbar-brand fw-bold" href="#home">
          College Fest 2026
        </a>
        <div className="d-flex gap-3">
          <a href="#home">Home</a>
          <a href="#events">Events</a>
          <a href="#schedule">Schedule</a>
          <a href="#gallery">Gallery</a>
          <a href="#register">Register</a>
        </div>
      </nav>

      <section id="home" className="hero text-center">
        <h1>Welcome to College Fest 2026</h1>
        <p>Celebrate Talent, Creativity and Technology!</p>
        <h3>Fest Starts In</h3>
        <h2>
          {time.days ?? 0} Days : {time.hours ?? 0} Hours : {time.minutes ?? 0}{" "}
          Minutes : {time.seconds ?? 0} Seconds
        </h2>
        <a href="#events" className="btn btn-warning mt-3">
          Explore Events
        </a>
      </section>

      <section id="events" className="container py-5">
        <h2 className="text-center mb-4">Our Events</h2>

        <div className="text-center mb-4">
          {["All", "Technical", "Cultural"].map((item) => (
            <button
              key={item}
              className="btn btn-primary mx-2"
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="row">
          {filteredEvents.map((event) => (
            <div className="col-md-3 mb-3" key={event.id}>
              <div className="card event-card p-3 text-center h-100">
                <h1>{event.icon}</h1>
                <h5>{event.name}</h5>
                <p>{event.category}</p>
                <p>{event.date}</p>
                <a href="#register" className="btn btn-dark">
                  Register
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="schedule" className="container py-5">
        <h2 className="text-center">Event Schedule</h2>
        <table className="table table-bordered mt-4">
          <thead>
            <tr>
              <th>Date</th>
              <th>Event</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>25 Dec</td>
              <td>Coding Competition</td>
              <td>10 AM</td>
            </tr>
            <tr>
              <td>26 Dec</td>
              <td>Dance Battle</td>
              <td>11 AM</td>
            </tr>
            <tr>
              <td>27 Dec</td>
              <td>Quiz Competition</td>
              <td>2 PM</td>
            </tr>
            <tr>
              <td>28 Dec</td>
              <td>Singing Competition</td>
              <td>3 PM</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section id="gallery" className="container py-5">
        <h2 className="text-center">Gallery</h2>
        <div className="row text-center mt-4">
          {["🎭", "🎸", "🏆", "🎨"].map((item, index) => (
            <div className="col-md-3 mb-3" key={index}>
              <div className="gallery-box">{item}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="register" className="container py-5">
        <h2 className="text-center mb-4">Event Registration</h2>

        {submitted ? (
          <div className="alert alert-success text-center">
            Registration Successful! Thank you for registering.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="registration-form">
            <input
              className="form-control mb-3"
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              className="form-control mb-3"
              type="email"
              placeholder="Your Email"
              required
            />

            <select className="form-select mb-3" required>
              <option value="">Select Event</option>
              {events.map((event) => (
                <option key={event.id}>{event.name}</option>
              ))}
            </select>

            <button className="btn btn-primary w-100">
              Submit Registration
            </button>
          </form>
        )}
      </section>

      <footer className="bg-dark text-white text-center p-3">
        © 2026 College Fest. All Rights Reserved.
      </footer>
    </div>
  );
}

export default App;
