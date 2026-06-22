import "./TripCard.css";

function TripCard({ trip, selectTrip }) {
  return (
    <div
      className="trip-card"
      onClick={() => selectTrip(trip)}
    >
      <h3>{trip.destination}</h3>

      <p>{trip.durationDays} Days</p>

      <span>{trip.budgetTier}</span>
    </div>
  );
}

export default TripCard;