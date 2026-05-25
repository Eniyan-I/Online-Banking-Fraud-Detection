import Sidebar from "./Sidebar";
import { Outlet,useParams } from "react-router-dom";
import { useState,useEffect } from "react";

function Layout() {
  const { id } = useParams()
  const [data,setData]=useState([])
  const getUser=(id)=>{
        fetch(`http://localhost:3000/api/user/${id}`)
        .then(response => {
            return response.json();
        })
        .then(data=>{console.log(data);
        setData(data)})
        .catch(error => console.error('There was an error!', error));
    }


    useEffect(()=>{
        getUser(id);
    },[])


  return (
    <div style={{ display: "flex",width: '100vw',height: '100vh',overflow: 'hidden'}}>
      <Sidebar />
      <main style={{ marginLeft: "260px", padding: "20px", flex: 1 , overflowY: 'auto' ,backgroundColor:"white"}}>
        <Outlet context={data} />
      </main>
    </div>
  );
}

export default Layout