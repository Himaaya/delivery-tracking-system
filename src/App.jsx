import { useState, useEffect } from "react";
import "./App.css";

export default function App() {

  
  const [deliveries, setDeliveries] = useState([]);
  const [trackingId, setTrackingId] = useState("");
  const [status, setStatus] = useState("Pending");
  const [date, setDate] = useState("");

  
  useEffect(() => {

    const savedData =
      localStorage.getItem("deliveryData");

    if (savedData !== null) {
      setDeliveries(JSON.parse(savedData));
    }

  }, []);

  
  useEffect(() => {

    localStorage.setItem(
      "deliveryData",
      JSON.stringify(deliveries)
    );

  }, [deliveries]);

  
  const addDelivery = () => {

    if (
      trackingId.trim() === "" ||
      date.trim() === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    const newDelivery = {
      id: Date.now(),
      trackingId,
      status,
      date,
    };

    setDeliveries((prev) => [
      ...prev,
      newDelivery,
    ]);

    
    setTrackingId("");
    setStatus("Pending");
    setDate("");
  };

  
  const deleteDelivery = (id) => {

    const updatedData =
      deliveries.filter(
        (item) => item.id !== id
      );

    setDeliveries(updatedData);
  };

  return (
    <div className="dashboard">

    

      {}

      <div className="main-content">

        {}

        <div className="topbar">

          <div>
            <h1>
              Delivery Tracking System
            </h1>

            <p>
              Manage all shipment tracking
              professionally
            </p>
          </div>

        </div>

        {}

        <div className="stats-grid">

          <div className="stat-card">
            <h3>Total Deliveries</h3>
            <h1>{deliveries.length}</h1>
          </div>

          <div className="stat-card">
            <h3>Delivered</h3>

            <h1>
              {
                deliveries.filter(
                  (item) =>
                    item.status ===
                    "Delivered"
                ).length
              }
            </h1>
          </div>

          <div className="stat-card">
            <h3>Pending</h3>

            <h1>
              {
                deliveries.filter(
                  (item) =>
                    item.status ===
                    "Pending"
                ).length
              }
            </h1>
          </div>

        </div>

        {}

        <div className="form-box">

          <input
            type="text"
            placeholder="Enter Tracking ID"
            value={trackingId}
            onChange={(e) =>
              setTrackingId(
                e.target.value
              )
            }
          />

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
          >
            <option>Pending</option>
            <option>Shipped</option>
            <option>
              Out for Delivery
            </option>
            <option>Delivered</option>
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) =>
              setDate(e.target.value)
            }
          />

          <button onClick={addDelivery}>
            Add Delivery
          </button>

        </div>

        {}

        <div className="card-grid">

          {deliveries.length === 0 ? (

            <div className="empty-card">

              <h2>
                No Deliveries Added
              </h2>

              <p>
                Add delivery tracking
                information
              </p>

            </div>

          ) : (

            deliveries.map((item) => (

              <div
                className="delivery-card"
                key={item.id}
              >

                <div className="card-top">

                  <div className="icon">
                    🚚
                  </div>

                  <div
                    className={`badge ${
                      item.status ===
                      "Delivered"
                        ? "green"
                        : item.status ===
                          "Pending"
                        ? "orange"
                        : "blue"
                    }`}
                  >
                    {item.status}
                  </div>

                </div>

                <h2>
                  {item.trackingId}
                </h2>

                <div className="info">
                  <span>
                    Expected Date
                  </span>

                  <strong>
                    {item.date}
                  </strong>
                </div>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteDelivery(
                      item.id
                    )
                  }
                >
                  Delete
                </button>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
}