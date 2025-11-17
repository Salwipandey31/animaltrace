import React from "react";
import "./Features.css";

const features = [
  { title: "AI Recognition", text: "Automatic identification of animals using machine learning." },
  { title: "QR-Based Tracking", text: "Unique QR codes for each animal to scan and access profiles." },
  { title: "Movement Monitoring", text: "Tracks locations, sightings, and activity patterns." },
  { title: "Health Insights", text: "Detects unusual behavior and potential health issues." },
  { title: "Animal Database", text: "Stores animal profiles, photos, health notes, and records." },
  { title: "Interactive Dashboard", text: "Provides analytics, insights, and movement history." }
];

const Features = () => {
  return (
    <section className="feature-section aos-up">
      <h2 className="feature-title">Key Features</h2>

      <div className="features-grid">
        {features.map((item, i) => (
          <div className="feature-box aos-up" style={{ animationDelay: `${i * 0.15}s` }}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
