import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Card from "../components/Card";

export default function Movielist(props) {

  const api_key = "dac398416325b165f5dded2801170f1d"
  const url = `https://api.themoviedb.org/3/movie/${props.endpoint}?api_key=${api_key}`
  const [popular, Setpopular] = useState([])
  
  console.log(popular)

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => Setpopular(data.results))
      .catch((error) => console.log("error" + error))
  }, [url])


  return (
    <>
      <h4 className="text-center mt-4 text-danger"> {props.title} movies</h4>
      <hr ></hr>
      <div className="container" >
        <div className="row">
          {popular.map((movie) =>

            <Card title={movie.title} id={movie.id} key={movie.id} des={movie.overview} path={movie.poster_path} ></Card>

          )}
        </div>
      </div>
    </>
  );
}
