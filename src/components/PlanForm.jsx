import React from "react";
import Section from "./Section";

export default function PlanForm({ plan, setPlan }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setPlan({ ...plan, [name]: value });
  };

  return (
    <Section title="New Show Update Form">
      <div className="form-field">
        <label>Movie Title</label>
        <input
          type="text"
          name="title"
          maxLength="30"
          value={plan.title}
          onChange={handleChange}
        />
        <span className="char-count">{plan.title.length}/30</span>
      </div>

      <div className="form-field">
        <label>Date</label>
        <input
          type="date"
          name="date"
          value={plan.date}
          onChange={handleChange}
        />
      </div>

      <div className="form-field">
        <label>Location</label>
        <input
          type="text"
          name="location"
          value={plan.location}
          onChange={handleChange}
        />
      </div>
    </Section>
  );
}
