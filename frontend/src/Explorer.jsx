
import axios from 'axios';
import {useState,useEffect} from 'react';

export default function Explorer(){
  const token = localStorage.getItem("token");
  const [transactions,setTransactions] = useState([]);
  const [search,setSearch] = useState("");
  const [category,setCategory] = useState("");
  const [page,setPage] = useState(1);
  const [loading,setLoading] = useState(false);

  useEffect(()=>{ fetchData(); },[search,category,page]);

  const fetchData = async()=>{
    setLoading(true);
    const res = await axios.get(import.meta.env.VITE_API_URL + "/transactions",{
      headers:{Authorization:`Bearer ${token}`},
      params:{search,category,page}
    });
    setTransactions(res.data.transactions);
    setLoading(false);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    await axios.delete(import.meta.env.VITE_API_URL + "/transactions/" + id,{
      headers:{Authorization:`Bearer ${token}`}
    });

    fetchData();
  };

  return (
    <div style={{background:"#fff",padding:"20px",borderRadius:"10px",boxShadow:"0 4px 10px rgba(0,0,0,0.1)"}}>
      <h2>Transaction Explorer</h2>

      <input placeholder="Search" value={search} onChange={e=>{setPage(1);setSearch(e.target.value)}}/>
      <input placeholder="Category Filter" value={category} onChange={e=>{setPage(1);setCategory(e.target.value)}}/>

      {loading && <p>Loading...</p>}
      {!loading && transactions.length===0 && <p>No results found</p>}

      <ul>
        {transactions.map(t=>(
          <li key={t._id}>
            {t.title} ₹{t.amount} ({t.category})
            <button onClick={()=>handleDelete(t._id)}>Delete</button>
          </li>
        ))}
      </ul>

      <button onClick={()=>setPage(page+1)}>Load More</button>
    </div>
  )
}
