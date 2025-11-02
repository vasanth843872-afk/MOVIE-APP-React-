import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function Moviedetails(props) {
  const navigate=useNavigate()
  const { movieid } = useParams()
  const api_key = "dac398416325b165f5dded2801170f1d"
  const url = `https://api.themoviedb.org/3/movie/${movieid}?api_key=${api_key}`
  const [details, Setdetails] = useState([])
  console.log(details)
  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => Setdetails(data))
      .catch((er) => console.log("error is " + er))
  }, [])



  return (
    <>


      <h4 className="mt-3 text-center text-danger">{details.title}</h4>
      <hr></hr>

      <div className="container-fluid d-flex">
        <div className="card mb-3 mx-auto " style={{ marginTop: "50px", maxWidth: "700px" }}>
          <div className="row g-0 d-flex">
            <div className="col-md-4 col-lg-4 col-sm-4">
              <img src={`https://image.tmdb.org/t/p/w300/${details.poster_path}`} className="img-fluid rounded-start" alt="..." style={{ width: "100%", height: "100%", marginTop: "0px", objectFit: "cover" }} />
            </div>
            <div className="col-md-8 col-lg-8 col-sm-8">
              <div className="card-body">
                <h5 className="card-title">{details.title}</h5>
                <p className="card-text">{details.overview}</p>

                
               
               <button className="btn btn-danger px-4 d-flex  mx-auto mt-5" onClick={()=>navigate(`/`)} >BACK</button>
               

              </div>

            </div>

          </div>

        </div>

      </div>



    </>
  );
}
