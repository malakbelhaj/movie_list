import Form from "react-bootstrap/Form";
import ReactStars from "react-stars";

const SearchMovie = ({setSearchTitle, setSearchRating}) => {
const ratingChanged = (newRating) => {
    setSearchRating(newRating);
  };


  return (
    <>
      <Form.Control type="text" placeholder="Search by title" onChange={(e) => setSearchTitle(e.target.value)} />
      <ReactStars
        count={5}
        size={24}
        color2={"#ffd700"}
        onChange={ratingChanged}
      />
    </>
  );
};

export default SearchMovie;

