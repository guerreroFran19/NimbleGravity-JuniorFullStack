import React, { useState } from "react";

export default function JobCard({ job, candidate }) {
  const [repoUrl, setRepoUrl] = useState("");

  // Estados locales para el botón de submit de esta tarjeta específica
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [submitMessage, setSubmitMessage] = useState("");

  // Step 5: Enviar la postulación
  const handleSubmit = async (e) => {
    e.preventDefault(); // Evita que la página se recargue
    if (!repoUrl) return;

    setIsSubmitting(true);
    setSubmitStatus(null);
    setSubmitMessage("");

    try {
      const response = await fetch(`${BASE_URL}/api/candidate/apply-to-job`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          uuid: candidate.uuid,
          jobId: job.id,
          candidateId: candidate.candidateId,
          repoUrl: repoUrl,
        }),
      });

      const data = await response.json();

      // Manejo de errores basado en la respuesta de la API (Tip del mail)
      if (!response.ok || !data.ok) {
        throw new Error(
          data.message || "Ocurrió un error al enviar la postulación."
        );
      }

      setSubmitStatus("success");
      setSubmitMessage("¡Postulación enviada con éxito! 🎉");
      setRepoUrl(""); // Limpiamos el input
    } catch (err) {
      setSubmitStatus("error");
      setSubmitMessage(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.card}>
      <h3 style={{ margin: "0 0 10px 0" }}>{job.title}</h3>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", gap: "10px", alignItems: "center" }}
      >
        <input
          type="url"
          placeholder="https://github.com/guerreroFran19/NimbleGravity-JuniorFullStack.git"
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
          required
          disabled={isSubmitting || submitStatus === "success"}
          style={styles.input}
        />
        <button
          type="submit"
          disabled={isSubmitting || submitStatus === "success"}
          style={{
            ...styles.button,
            opacity: isSubmitting || submitStatus === "success" ? 0.6 : 1,
          }}
        >
          {isSubmitting ? "Enviando..." : "Submit"}
        </button>
      </form>

      {/* Feedback visual para el usuario */}
      {submitStatus === "success" && (
        <p style={{ color: "green", fontSize: "14px", marginTop: "10px" }}>
          {submitMessage}
        </p>
      )}
      {submitStatus === "error" && (
        <p style={{ color: "red", fontSize: "14px", marginTop: "10px" }}>
          ❌ {submitMessage}
        </p>
      )}
    </div>
  );
}
const styles = {
  card: {
    border: "1px solid #e0e0e0",
    borderRadius: "8px",
    padding: "15px",
    backgroundColor: "#fefefe",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  },
  input: {
    flex: 1,
    padding: "8px 12px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  button: {
    padding: "8px 16px",
    backgroundColor: "#0070f3",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "14px",
  },
};
