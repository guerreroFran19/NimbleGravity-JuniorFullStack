import "./styles.css";

import React, { useState, useEffect } from "react";
import "./styles.css";
import JobList from "./JobList";
const BASE_URL =
  "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

const MY_EMAIL = "guerrerofranciscoinf@gmail.com";

export default function App() {
  const [candidate, setCandidate] = useState(null);
  const [jobs, setJobs] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [candidateRes, jobsRes] = await Promise.all([
          fetch(`${BASE_URL}/api/candidate/get-by-email?email=${MY_EMAIL}`),
          fetch(`${BASE_URL}/api/jobs/get-list`),
        ]);

        if (!candidateRes.ok)
          throw new Error("Error al obtener los datos del candidato");
        if (!jobsRes.ok)
          throw new Error("Error al obtener la lista de posiciones");

        const candidateData = await candidateRes.json();
        const jobsData = await jobsRes.json();

        setCandidate(candidateData);
        setJobs(jobsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  if (loading)
    return (
      <div className="container">
        <h2>Cargando información... ⏳</h2>
      </div>
    );
  if (error)
    return (
      <div className="container">
        <h2 style={{ color: "red" }}>❌ Error: {error}</h2>
      </div>
    );

  return (
    <div className="container">
      <h1>Nimble Gravity Challenge 🚀</h1>
      {candidate && (
        <p>
          Hola,{" "}
          <strong>
            {candidate.firstName} {candidate.lastName}
          </strong>
          . Selecciona la posición a aplicar:
        </p>
      )}

      <JobList jobs={jobs} candidate={candidate} />
    </div>
  );
}
