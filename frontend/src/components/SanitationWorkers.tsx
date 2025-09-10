import React, { useState } from "react";

const sanitationWorkersData = [
  { id: 1, name: "Rajesh Kumar", status: "On Duty", zone: "Zone A" },
  { id: 2, name: "Sunita Sharma", status: "Available", zone: "Zone B" },
  { id: 3, name: "Vikas Singh", status: "On Break", zone: "Zone C" },
];

const SanitationWorkers: React.FC = () => {
  const [workers, setWorkers] = useState(sanitationWorkersData);

  const handleAssignTask = (workerId: number) => {
    alert(`Assigning task to worker with ID: ${workerId}`);
    // Implement your assignment logic here
  };

  return (
    <div style={{
      maxWidth: 900,
      margin: "40px auto",
      padding: 24,
      backgroundColor: "#f8fafc",
      borderRadius: 10,
      boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      color: "#1e293b",
    }}>
      <h1 style={{ marginBottom: 24, color: "#0f172a" }}>Sanitation Workers</h1>
      <p style={{ marginBottom: 32, fontSize: 16, color: "#334155" }}>
        Manage sanitation workforce with real-time location tracking, task scheduling, and zone management.
      </p>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {workers.map(worker => (
          <li key={worker.id} style={{
            backgroundColor: "#ffffff",
            padding: 18,
            marginBottom: 16,
            borderRadius: 8,
            boxShadow: "0 4px 16px rgba(0,0,0,0.05)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            <div>
              <strong style={{ fontSize: 17 }}>{worker.name}</strong>
              <div style={{ fontSize: 14, color: "#64748b" }}>
                Status: {worker.status} | Zone: {worker.zone}
              </div>
            </div>
            <button
              style={{
                backgroundColor: "#2563eb",
                color: "#fff",
                border: "none",
                padding: "10px 18px",
                borderRadius: 8,
                fontWeight: "600",
                cursor: "pointer",
                transition: "background-color 0.3s"
              }}
              onClick={() => handleAssignTask(worker.id)}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = "#1e40af"}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = "#2563eb"}
            >
              Assign Task
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SanitationWorkers;
