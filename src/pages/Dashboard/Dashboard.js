
import React, { useState, useEffect } from "react";
import API from "../../services/api";
import Navbar from "../../Components/Navbar/Navbar";


import TripForm from '../../Components/TripForm/TripForm';
import TripCard from '../../Components/TripCard/TripCard';
import Itinerary from '../../Components/Itinerary/Itinerary';
import PackingList from '../../Components/PackingList/PackingList';
import "./Dashboard.css";

function Dashboard() {


  const [trips, setTrips] = useState([]);
  const [selectedTrip, setSelectedTrip] =
    useState(null);

const fetchTrips = async () => {
  try {
    const res = await API.get("/trips");
    setTrips(res.data);
  } catch (error) {
    console.error(error);
  }
};

  useEffect(() => {
    fetchTrips();
  }, []);

  return (
    <>
      <Navbar />

      <TripForm fetchTrips={fetchTrips} />

      <div className="dashboard">
        <div className="trip-list">
          {trips.map((trip) => (
            <TripCard
              key={trip._id}
              trip={trip}
              selectTrip={setSelectedTrip}
            />
          ))}
        </div>

        {selectedTrip && (
          <>
            <Itinerary
              itinerary={selectedTrip.itinerary}
            />

            <PackingList
              packingList={
                selectedTrip.packingList
              }
            />
          </>
        )}
      </div>
    </>
  );
}

export default Dashboard;