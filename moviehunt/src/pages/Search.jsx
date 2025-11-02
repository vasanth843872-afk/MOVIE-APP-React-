import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Card from '../components/Card';

export default function Search() {

  const api_key="dac398416325b165f5dded2801170f1d"

  const {query}=useParams()

  const [movies,Setmovies]=useState([])

  useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/search/movie?api_key=${api_key}&query=${encodeURIComponent(query)}`)
    .then((res)=>res.json())
    .then((data)=>Setmovies(data.results))
  })

  console.log(movies)
  return (
    <>
        <h4 className='text-center mt-3 text-danger'>Results  for {query} </h4>
        <hr />

        <div className="container" >
        <div className="row">
          {movies.length>0 ? (movies.map((movie) =>

            <Card title={movie.title} id={movie.id} key={movie.id} des={movie.overview} path={movie.poster_path}></Card>

          )):(
            <div className="d-flex" style={{justifyContent:"center",alignItems:"center",height:"60vh",color:'red'}}>
            <h1  >NO RESULTS FOUND</h1>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
