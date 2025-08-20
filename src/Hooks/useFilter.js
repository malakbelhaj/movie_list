const useFilter = (movieList, title, rating) => {
    console.log(typeof(rating))
 const filtredMovies =  movieList.filter((el) =>
    el.title.toLowerCase().includes(title.toLowerCase())
  ).filter((el) => el.rating >= rating);

  return filtredMovies
};

export default useFilter;