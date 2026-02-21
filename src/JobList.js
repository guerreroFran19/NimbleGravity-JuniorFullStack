import JobCard from "./JobCard";
export default function JobList({ jobs, candidate }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} candidate={candidate} />
      ))}
    </div>
  );
}
