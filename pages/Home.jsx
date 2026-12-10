import axios from "axios";
import React, { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";

function Home() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [errorMsg, setErrorMsg] = useState(null);
  const [searchQuery, setSearchQuery] = useState("")
  async function fetchRecipes(skipCount, query) {
    setLoading(true);
    try {
      let url = `https://dummyjson.com/recipes?limit=6&skip=${skipCount}`
      if(query){
        url = `https://dummyjson.com/recipes/search?q=${query}&limit=6&skip=${skipCount}`
        setSearchQuery(query);
      }
      const { data } = await axios.get(url);
      setRecipes(skipCount == 0 ? data.recipes : (prev) => [...prev, ...data.recipes]);
      setTotal(() => data.total);
      setLoading(false);
    } catch (error) {
      setErrorMsg(() => "Error Occured, Couldn't find the page")
    }
  }

  useEffect(() => {
    fetchRecipes(0);
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const query = form.get("query").trim();
    // if(query){
      fetchRecipes(0,query);
    // }
  }

  if (loading) {
    return <p className="text-center py-6 text-muted">Loading....</p>;
  }

  if(errorMsg){
    return <p className="text-accent py-5 text-center">{errorMsg}</p>
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <form
        onSubmit={
          handleSearch
        }
        className="flex gap-2 max-w-md mx-auto mb-8"
      >
        <input
          type="text"
          placeholder="Search recipes..."
          name="query"
          className="flex-1 border border-border rounded px-3 py-2 bg-card text-text outline-none focus:border-accent"
        />
        <button
          type="submit"
          className="bg-accent hover:bg-accent-hover text-white rounded px-4 py-2 font-medium"
        >
          Search
        </button>
      </form>
      {recipes.length == 0 && <p className="text-muted py-5 text-center">No recipes found for "{searchQuery}"</p>}
  
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((r) => (
          <RecipeCard key={r.id} recipe={r}></RecipeCard>
        ))}
      </div>

      {recipes.length < total && recipes.length > 5 && (
        <div className="text-center mt-8">
          <button
            type="button"
            className="bg-accent hover:bg-accent-hover text-white rounded px-6 py-2 font-medium"
            onClick={() => fetchRecipes(recipes.length, searchQuery)}
          >
            Load More
          </button>
        </div>
      )}
    </main>
  );
}

export default Home;
