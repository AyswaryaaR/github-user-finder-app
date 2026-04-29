import { useState } from "react";
import "../styles/userSearch.css";
const SearchBar = ({ setUser, setRepos, setError, setLoading }) => {
  const [username, setUsername] = useState("");
  const handleSearch = async () => {
    if (!username) return;
    setLoading(true);
    setError("");
    setUser(null);
    setRepos([]);
    const userRes = await fetch(`https://api.github.com/users/${username}`);
    const userData = await userRes.json();
    if (userData.message === "Not Found") {
      setError("User not found");
      setLoading(false);
      return;
    }
    const repoRes = await fetch(
      `https://api.github.com/users/${username}/repos`,
    );
    const repoData = await repoRes.json();
    setUser(userData);
    setRepos(repoData);
    setUsername("");
    setLoading(false);
  };
  return (
    <>
      <span>
        <input
          type="text"
          value={username}
          className="search"
          placeholder="Enter github user"
          onChange={(e) => setUsername(e.target.value)}
        />
        <button className="search" onClick={handleSearch}>
          Search
        </button>
      </span>
    </>
  );
};
export default SearchBar;
