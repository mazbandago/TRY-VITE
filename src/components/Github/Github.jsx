import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Github() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [username, setUsername] = useState("");

  function add() {
    setCount(count + 1);
  }
  const handleSubmit =(event)=>{
    event.preventDefault();

    
  }
console.log(username)
  useEffect(() => {
    if (!username) return;

    const fetchData = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await axios.get(`https://api.github.com/users/${username}`);
        setData(response.data);
      } catch (error) {
        setError("Cannot fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className='p-6 max-w-xl mx-auto'>
      <button onClick={add}>Click me</button>
      <p>Count: {count}</p>
      <input
        onSubmit={handleSubmit}
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter GitHub username"
      />
      <button type='submit'>submit</button>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {data && (
        <div>
          <h2>{data.name || data.login}</h2>
          <img src={data.avatar_url} alt={data.login} width="100" />
          <p>{data.bio}</p>
          <a href={data.html_url} target="_blank" rel="noopener noreferrer">View Profile</a>
        </div>
      )}
    </div>
  );
}

export default Github;
