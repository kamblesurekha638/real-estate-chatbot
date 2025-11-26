function Summary({ summary }) {
  if (!summary) return null;

  return (
    <div className="card p-3 mb-3">
      <h5>Summary</h5>
      <p>{summary}</p>
    </div>
  );
}

export default Summary;
