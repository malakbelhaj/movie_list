import Card from "react-bootstrap/Card";
import ReactStars from "react-stars";

const MovieCard = ({ title, description, posterURL, rating }) => {
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img variant="top" src={posterURL} />
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{description}</Card.Text>
        <Card.Text>
          <ReactStars
            count={5}
            size={24}
            color2={"#ffd700"}
            value={rating}
            edit={false}
          />
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;