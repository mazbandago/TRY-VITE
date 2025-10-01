import React, { useEffect,useState } from 'react'
import Github2 from '../Github/Github2';


function Contact() {
const [orgData, setOrgData] = useState({});
const [loading, setLoading] = useState(true)



useEffect(() =>{
    const fetchOrgData = async () =>{
try {
    const response = await fetch("https://api.github.com/orgs/nodejs");
    const data = await response.json();
    console.log(data); 
    setOrgData(data);
} catch (error) {
    console.error("Error fetching organization data:", error);
}finally{
    setLoading(false);
}
    }
    fetchOrgData();
}, []);

  return (
    < main className='bg-blue-400'>
    <div className='p-6 max-w-xl mx-auto'>
    <h2 className='p-2 font-bold text-xl border-b-2 text-shadow-sm/500 text-sky-900'>Node.js Organization</h2>
    {loading && <p className=''>Loading......</p>}
    {orgData && (
        <div>
           <img className='my-4' src={orgData.avatar_url} alt="Node.js" width="100" />
           <p><strong>Name:</strong> {orgData.name}</p>
           <p><strong>Description:</strong> {orgData.description}</p>
           <p><strong>Blog:</strong> {orgData.blog}</p>
           <a href={orgData.url}target='_blank' className='text-blue-400 underline'><strong>Click to view GithubProfile</strong></a>
        </div>
    )}
    </div>

    <Github2 />
    </main>
  )
}

export default Contact;
