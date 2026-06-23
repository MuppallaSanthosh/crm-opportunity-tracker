import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Dashboard() {
  const [opportunities, setOpportunities] = useState([]);
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("");

  const fetchOpportunities = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/opportunities"
      );
      setOpportunities(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load opportunities");
    }
  };

  useEffect(() => {
    fetchOpportunities();
  }, []);

  const deleteOpportunity = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/opportunities/${id}`
      );

      fetchOpportunities();
    } catch (error) {
      console.error(error);
      alert("Failed to delete opportunity");
    }
  };

  const filteredOpportunities = opportunities
    .filter((opp) =>
      opp.customerName
        ?.toLowerCase()
        .includes(search.toLowerCase())
    )
    .filter((opp) =>
      stageFilter === ""
        ? true
        : opp.stage === stageFilter
    );

  const totalOpportunities = opportunities.length;

  const totalValue = opportunities.reduce(
    (sum, opp) =>
      sum + Number(opp.estimatedValue || 0),
    0
  );

  const leadCount = opportunities.filter(
    (opp) => opp.stage === "Lead"
  ).length;

  const closedCount = opportunities.filter(
    (opp) => opp.stage === "Closed"
  ).length;

  return (
    <div style={{ padding: "20px" }}>
      <h1>CRM Dashboard</h1>

      <Link to="/add">
        <button>Add Opportunity</button>
      </Link>

      <br />
      <br />

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            border: "1px solid black",
            padding: "15px",
            minWidth: "180px",
          }}
        >
          <h3>Total Opportunities</h3>
          <p>{totalOpportunities}</p>
        </div>

        <div
          style={{
            border: "1px solid black",
            padding: "15px",
            minWidth: "180px",
          }}
        >
          <h3>Total Value</h3>
          <p>₹ {totalValue}</p>
        </div>

        <div
          style={{
            border: "1px solid black",
            padding: "15px",
            minWidth: "180px",
          }}
        >
          <h3>Lead Count</h3>
          <p>{leadCount}</p>
        </div>

        <div
          style={{
            border: "1px solid black",
            padding: "15px",
            minWidth: "180px",
          }}
        >
          <h3>Closed Count</h3>
          <p>{closedCount}</p>
        </div>
      </div>

      <input
        type="text"
        placeholder="Search Customer Name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={stageFilter}
        onChange={(e) =>
          setStageFilter(e.target.value)
        }
        style={{ marginLeft: "10px" }}
      >
        <option value="">All Stages</option>
        <option value="Lead">Lead</option>
        <option value="Proposal">Proposal</option>
        <option value="Negotiation">Negotiation</option>
        <option value="Closed">Closed</option>
      </select>

      <br />
      <br />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Customer Name</th>
            <th>Requirement</th>
            <th>Stage</th>
            <th>Estimated Value</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredOpportunities.map((opp) => (
            <tr key={opp._id}>
              <td>{opp.customerName}</td>
              <td>{opp.requirement}</td>
              <td>{opp.stage}</td>
              <td>{opp.estimatedValue}</td>

              <td>
                <Link to={`/edit/${opp._id}`}>
                  <button>Edit</button>
                </Link>

                <button
                  onClick={() =>
                    deleteOpportunity(opp._id)
                  }
                  style={{ marginLeft: "5px" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    );
}

export default Dashboard;