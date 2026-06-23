import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddOpportunity() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    customerName: "",
    requirement: "",
    stage: "Lead",
    estimatedValue: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/opportunities",
        formData
      );

      alert("Opportunity Saved Successfully");
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Failed to save opportunity");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Opportunity</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Customer Name</label>
          <br />
          <input
            type="text"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            required
          />
        </div>

        <br />

        <div>
          <label>Requirement</label>
          <br />
          <input
            type="text"
            name="requirement"
            value={formData.requirement}
            onChange={handleChange}
            required
          />
        </div>

        <br />

        <div>
          <label>Stage</label>
          <br />
          <select
            name="stage"
            value={formData.stage}
            onChange={handleChange}
          >
            <option value="Lead">Lead</option>
            <option value="Proposal">Proposal</option>
            <option value="Negotiation">Negotiation</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        <br />

        <div>
          <label>Estimated Value</label>
          <br />
          <input
            type="number"
            name="estimatedValue"
            value={formData.estimatedValue}
            onChange={handleChange}
          />
        </div>

        <br />

        <button type="submit">
          Save Opportunity
        </button>
      </form>
    </div>
  );
}

export default AddOpportunity;