import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import SearchBar from "../components/SearchBar";

function Search() {

  const [query, setQuery] = useState("");

  return (
    <MainLayout>

      <h1>Semantic Search</h1>

      <SearchBar
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <br />

      <button>
        Search
      </button>

    </MainLayout>
  );
}

export default Search;