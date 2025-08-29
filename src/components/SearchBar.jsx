export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="d-flex justify-content-center mb-4">
      <div className="col-12 col-md-6">
        <input
          type="text"
          className="form-control text-center rounded-pill"
          placeholder="🔍 Search recipes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
}
