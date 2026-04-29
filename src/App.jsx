import { useState } from "react";
import UserProfile from "./components/UserProfile";
import SearchBar from "./components/SearchBar";
import RepoList from "./components/RepoList";
function App() {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  return (
    <>
      <div className="app">
        <h3>GitHub API Project</h3>
        <SearchBar
          setUser={setUser}
          setRepos={setRepos}
          setError={setError}
          setLoading={setLoading}
        />
        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}
        {user && <UserProfile user={user} />}
        {repos.length > 0 && <RepoList repos={repos} />}
      </div>
    </>
  );
}

export default App;
