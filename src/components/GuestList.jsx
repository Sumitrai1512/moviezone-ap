import React, { useState } from "react";

export default function GuestList() {
  const guestsArray = ["Alice", "Bob", "Charlie", "Dana", "Eve"];
  const [guests, setGuests] = useState([]);

  const addRandomGuest = () => {
    const remainingGuests = guestsArray.filter(
      (guest) => !guests.includes(guest)
    );

    if (remainingGuests.length === 0) {
      alert("All guests have been added!");
      return;
    }

    const randomGuest =
      remainingGuests[Math.floor(Math.random() * remainingGuests.length)];
    setGuests([...guests, randomGuest]);
  };

  const clearGuests = () => {
    setGuests([]);
  };

  return (
    <div className="guest-list section">
      <h3>Guest List</h3>
      <button onClick={addRandomGuest}>Add Random Guest</button>
      <button onClick={clearGuests}>Clear List</button>
      <ul>
        {guests.map((guest, index) => (
          <li key={index}>{guest}</li>
        ))}
      </ul>
    </div>
  );
}
