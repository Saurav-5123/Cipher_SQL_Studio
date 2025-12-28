const assignments = [
  {
    id: 1,
    title: "Active Users",
    difficulty: "Easy",
    description: "Find all active users from the users table"
  }
];

export default function AssignmentList({ onSelect }) {
  return (
    <div className="assignment-list">
      {assignments.map(a => (
        <div key={a.id} className="assignment-card">
          <h3>{a.title}</h3>
          <p>{a.description}</p>
          <span>{a.difficulty}</span>
          <button onClick={() => onSelect(a)}>Start</button>
        </div>
      ))}
    </div>
  );
}
