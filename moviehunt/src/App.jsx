import "./App.css";
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Card from "./components/Card";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MovieList from './pages/Movielist'
import Moviedetails from "./pages/Moviedetails";
import Search from "./pages/Search";
import Pagenotfound from "./pages/Pagenotfound";

function App() {
  return (
    <>
      <BrowserRouter>

        <Header></Header>



        <Routes>
          <Route path="/" element={<MovieList title={'All'} endpoint={'now_playing'}></MovieList>} />
          <Route path="/top" element={<MovieList title={"Top rated"} endpoint={'top_rated'}></MovieList>} />
          <Route path="/popular" element={<MovieList title={"Popular"} endpoint={'popular'}></MovieList>} />
          <Route path="/upcoming" element={<MovieList title={"Upcoming"} endpoint={'upcoming'}></MovieList>} />

          <Route path="/details/:movieid" element={<Moviedetails></Moviedetails>}></Route>
          <Route path='/search/:query'  element={<Search></Search>}/>
          
          <Route path='*' element={<Pagenotfound></Pagenotfound>}/>
        </Routes>

      </BrowserRouter>
    </>
  );
}

export default App;
