import { useState } from "react";
import API from '../../services/api';
import "./TripForm.css";

function TripForm({ fetchTrips }) {
  const [destination, setDestination] = useState("");
  const [durationDays, setDurationDays] = useState("");
  const [budgetTier, setBudgetTier] = useState("Medium");
  const [interests, setInterests] = useState("");

  const submitTrip = async (e) => {
    e.preventDefault();

    try {
      await API.post("/trips", {
        destination,
        durationDays,
        budgetTier,
        interests: interests.split(","),
      });

      fetchTrips();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form className="trip-form" onSubmit={submitTrip}>
      <input
        placeholder="Destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />

      <input
        type="number"
        placeholder="Days"
        value={durationDays}
        onChange={(e) => setDurationDays(e.target.value)}
      />

      <select
        value={budgetTier}
        onChange={(e) => setBudgetTier(e.target.value)}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <input
        placeholder="Interests"
        value={interests}
        onChange={(e) => setInterests(e.target.value)}
      />

      <button>Create Trip</button>
    </form>
  );
}

export default TripForm;