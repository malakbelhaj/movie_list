import './App.css';
import MovieList from './MovieList';
import AddMovie from './addMovie';
import { useState } from 'react';
import movies from './movies';
import SearchMovie from './searchMovie';
import useFilter from './Hooks/useFilter';

function App() {
  const [moviesData, setMovies] = useState(movies)
  const [searchTitle, setSearchTitle] = useState("")
  const [searchRating, setSearchRating] = useState(0)

  const filtredMovies = useFilter(moviesData, searchTitle, searchRating)

  const handleAdd = (newMovie) => {
    setMovies([...moviesData, newMovie])
  }

  return (
    <div className="App">
      <h2>Search</h2>
      <SearchMovie setSearchTitle={setSearchTitle} setSearchRating={setSearchRating}/>
      <MovieList filtredMovies={filtredMovies}/>
      <AddMovie handleAdd={handleAdd}/>
    </div>
  );
}

export default App;
