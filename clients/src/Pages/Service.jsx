import { useState, useEffect } from "react";
import "./Service.css";

const Service = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getServices = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/data/service", {
          method: "GET",
        });
        const data = await response.json();
        if (response.ok) {
          setServices(data.services);
        } else {
          setError(data.message || "Services not available");
        }
      } catch (err) {
        console.log("services error", err);
        setError("Could not reach the server. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    getServices();
  }, []);

  return (
    <section className="service-sec">
      <div className="service-container">
        <div className="service-heading">
          <h3>What we offer</h3>
          <h1>Our Services</h1>
          <p>Solutions built around your business, from first idea to launch and beyond.</p>
        </div>

        {loading && <p className="service-status">Loading services...</p>}
        {!loading && error && <p className="service-status service-error">{error}</p>}

        {!loading && !error && (
          <div className="service-grid">
            {services.map((item) => (
              <div className="service-card" key={item._id}>
                <h2>{item.service}</h2>
                <p className="service-desc">{item.description}</p>
                <div className="service-meta">
                  <span className="service-price">Rs. {item.price}</span>
                  <span className="service-provider">by {item.provider}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Service;