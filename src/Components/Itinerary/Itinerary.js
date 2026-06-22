import "./Itinerary.css";

function Itinerary({ itinerary }) {
  return (
    <div>
      <h2>Itinerary</h2>

      {itinerary?.map((day) => (
        <div key={day.dayNumber}>
          <h3>Day {day.dayNumber}</h3>

          {day.activities.map((activity, index) => (
            <div key={index}>
              <h4>{activity.title}</h4>

              <p>{activity.description}</p>

              <span>
                ${activity.estimatedCostUSD}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Itinerary;