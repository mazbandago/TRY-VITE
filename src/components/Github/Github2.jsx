import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';

function Github2() {
  const [username, setUsername] = useState('mazbandago'); // Default user
  const [searchTerm, setSearchTerm] = useState('');

  // 🔹 React Query fetch function
  const fetchUser = async () => {
    const response = await fetch(`https://api.github.com/users/${username}`);
    if (!response.ok) throw new Error('User not found');
    return response.json();
  };

  // 🔹 useQuery hook
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['githubUser', username],
    queryFn: fetchUser,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  // 🔹 Handle search
  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setUsername(searchTerm.trim()); // Updates queryKey
      refetch(); // Optional: triggers immediate refetch
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">GitHub Profile Viewer</h2>

      <form onSubmit={handleSubmit} className="space-y-4 mb-6">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Enter GitHub username"
          className="w-full p-2 border rounded"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Search
        </button>
      </form>

      {isLoading && <p>Loading...</p>}
      {isError && <p className="text-red-500">User not found</p>}

      {data && (
        <div className="border p-4 rounded-2xl shadow-xl">
          <img src={data.avatar_url} alt={data.login} className="w-30 h-30 rounded-full mb-4" />
          <h3 className="text-lg font-semibold">{data.name || data.login}</h3>
          <p><strong>Bio:</strong> {data.bio || 'No bio available'}</p>
          <p><strong>Location:</strong> {data.location || 'Unknown'}</p>
          <p><strong>Public Repos:</strong> {data.public_repos}</p>
          <a href={data.html_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
            View GitHub Profile
          </a>
        </div>
      )}
    </div>
  );
}

export default Github2;


//  import React, { useEffect, useState } from 'react';

// function Github2() {
//   const [username, setUsername] = useState('');
//   const [userData, setUserData] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   // 🔹 Fetch default user on page load
//   useEffect(() => {
//     fetchUser('mazbandago'); // You can change this to any default username
//   }, []);

//   // 🔹 Fetch user by username
//   const fetchUser = async (name) => {
//     setLoading(true);
//     setError('');
//     try {
//       const response = await fetch(`https://api.github.com/users/${name}`);
//       if (!response.ok) {
//         throw new Error('User not found');
//       }
//       const data = await response.json();
//       setUserData(data);
//     } catch (err) {
//       setError(err.message);
//       setUserData(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🔹 Handle form submission
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (username.trim()) {
//       fetchUser(username.trim());
//     }
//   };

//   return (
//     <div className="p-6 max-w-xl mx-auto">
//       <h2 className="text-2xl font-bold mb-4">GitHub Profile Viewer</h2>

//       <form onSubmit={handleSubmit} className="space-y-4 mb-6">
//         <input
//           type="text"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           placeholder="Enter GitHub username"
//           className="w-full p-2 border rounded"
//         />
//         <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
//           Search
//         </button>
//       </form>

//       {loading && <p>Loading...</p>}
//       {error && <p className="text-red-500">Error: {error}</p>}

//       {userData && (
//         <div className="border p-4 rounded shadow">
//           <img src={userData.avatar_url} alt={userData.login} className="w-24 h-24 rounded-full mb-4" />
//           <h3 className="text-lg font-semibold">{userData.name || userData.login}</h3>
//           <p><strong>Bio:</strong> {userData.bio || 'No bio available'}</p>
//           <p><strong>Location:</strong> {userData.location || 'Unknown'}</p>
//           <p><strong>Public Repos:</strong> {userData.public_repos}</p>
//           <a href={userData.html_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
//             View GitHub Profile
//           </a>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Github2;
