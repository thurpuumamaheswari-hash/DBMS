function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search content..."
      value={value}
      onChange={onChange}
      style={{
        width: "100%",
        padding: "12px",
        borderRadius: "8px",
        border: "1px solid gray",
      }}
    />
  );
}

export default SearchBar;