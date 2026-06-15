function ContentCard({ title, body, status }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "20px",
        marginBottom: "20px",
        boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h3>{title}</h3>

      <p>{body}</p>

      <span
        style={{
          backgroundColor:
            status === "PUBLISHED" ? "green" : "orange",
          color: "white",
          padding: "5px 10px",
          borderRadius: "5px",
        }}
      >
        {status}
      </span>
    </div>
  );
}

export default ContentCard;