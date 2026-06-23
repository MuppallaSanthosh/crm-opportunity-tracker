import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function EditOpportunity() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState("");
  const [requirement, setRequirement] = useState("");
  const [estimatedValue, setEstimatedValue] = useState("");
  const [stage, setStage] = useState("Lead");

  useEffect(() => {
    fetchOpportunity();
  }, []);

  const fetchOpportunity = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/opportunities/${id}`
      );

      setCustomerName(res.data.customerName);
      setRequirement(res.data.requirement);
      setEstimatedValue(res.data.estimatedValue);
      setStage(res.data.stage);
    } catch (error) {
      console.error(error);
      alert("Failed to load opportunity");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/opportunities/${id}`,
        {
          customerName,
          requirement,
          estimatedValue,
          stage,
        }
      );

      alert("Updated Successfully");
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Failed to update");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Edit Opportunity</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          required
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Requirement"
          value={requirement}
          onChange={(e) => setRequirement(e.target.value)}
          required
        />

        <br />
        <br />

        <input
          type="number"
          placeholder="Estimated Value"
          value={estimatedValue}
          onChange={(e) => setEstimatedValue(e.target.value)}
          required
        />

        <br />
        <br />

        <select
          value={stage}
          onChange={(e) => setStage(e.target.value)}
        >
          <option value="Lead">Lead</option>
          <option value="Proposal">Proposal</option>
          <option value="Negotiation">Negotiation</option>
          <option value="Closed">Closed</option>
        </select>

        <br />
        <br />

        <button type="submit">
          Update Opportunity
        </button>
      </form>
    </div>
  );
}

export default EditOpportunity;