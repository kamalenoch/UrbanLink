import React, { useEffect, useState } from "react";
import axios from "axios";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    const token = localStorage.getItem("token");
    const email = localStorage.getItem("email");
    console.log("HR Email from localStorage:", email);


    try {
      const res = await axios.get(`http://localhost:8080/api/hr/mybookings?email=${email}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setBookings(res.data);
    } catch (err) {
      console.error("Failed to fetch HR bookings", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📋 My Cab Bookings</h2>

      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Pickup</th>
              <th>Drop</th>
              <th>Pickup Time</th>
              <th>Cab Type</th>
              <th>Driver</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td>{b.employeeName}</td>
                <td>{b.pickup}</td>
                <td>{b.dropLocation}</td>
                <td>{b.pickupTime}</td>
                <td>{b.cabType}</td>
                <td>{b.driverEmail || "Not Assigned"}</td>
                <td>{b.status}</td>
                <td>{b.bookingDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MyBookings;
