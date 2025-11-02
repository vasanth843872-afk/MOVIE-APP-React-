import React, { useState } from "react";
import { Link, useNavigate } from 'react-router-dom'

export default function Header() {

  const [query,Setquery]=useState("")
  const navigate=useNavigate()

  function handleSearch(){
    if (query.trim==""){
      return
    }
    navigate(`/search/${encodeURIComponent(query)}`)
    Setquery("")
  }
  console.log(query)

  return (
    <div style={{ marginTop: "-8px" }} className="bg-success text-white ">
      <nav className="navbar navbar-expand-lg bg-body-tertiary bg-primary">
        <div className="container-fluid bg-primary p-2">
          <a className="navbar-brand text-dark" to="#" style={{fontWeight:'bold',fontSize:'20px'}}><i class="bi bi-film"></i> Moviehunt</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse " id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 ">
              <li className="nav-item ">
                <Link className="nav-link active text-white" aria-current="page" to="/">Home</Link>
              </li>
              <li className="nav-item ">
                <Link className="nav-link active text-white" aria-current="page" to="/top">Top Rated</Link>
              </li>
              <li className="nav-item ">
                <Link className="nav-link active text-white" aria-current="page" to="/popular">Popular</Link>
              </li>

              <li className="nav-item ">
                <Link className="nav-link active text-white" aria-current="page" to="/upcoming">Upcoming</Link>
              </li>
            </ul>
            <form className="d-flex" role="search">
              <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" value={query} onChange={(e)=>Setquery(e.target.value)}/>
              <button className="btn btn-danger text-white" type="submit" onClick={()=>handleSearch()}>Search</button>
            </form>
          </div>
        </div>
      </nav>
    </div>
  );
}
