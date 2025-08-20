import MovieCard from "./MovieCard";

const MovieList = ({filtredMovies}) => {
  return (
    <>
    <h1>Movies List</h1>
    <div style={{display:'flex', flexWrap: 'wrap', justifyContent:'space-around'}}>
      {filtredMovies.map((el,i) => (
        <MovieCard {...el} key={i} />
      ))}
      </div>
    </>
  );
};

export default MovieList;