import React, { useEffect } from 'react';
import img from '../assets/react.svg'
import { NavLink, useNavigate } from 'react-router-dom';
import './card.css'

export default function Card(props) {
  const navigate = useNavigate()

  return (
    <>


      <div className="col-lg-4 col-sm-12 col-md-6 mt-3" >
        <div className="card h-100">
          <img src={`https://image.tmdb.org/t/p/w300/${props.path}`} className="card-img-top mt-0 " alt="..." title={props.title} />
          <div className="card-body" title={props.title}>
            <h5 className="card-title">{props.title.length > 30 ?
              props.title.slice(0, 30) + "..." :
              props.title}</h5>
            <p className="card-text">{props.des.length > 100 ?
              props.des.slice(0, 100) + "..." :
              props.des}</p>
            <button className='btn btn-primary' onClick={() => navigate(`/details/${props.id}`)}>Read more</button>
          </div>
        </div>
      </div>



    </>
  );
}
