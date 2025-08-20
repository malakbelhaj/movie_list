import { useState, useRef } from "react";
import Modal from "react-modal";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import ReactStars from "react-stars";

const customStyles = {
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
  },
};

Modal.setAppElement("#root");

const AddMovie = ({ handleAdd }) => {
  let subtitle;
  const [modalIsOpen, setIsOpen] = useState(false);

  const titleRef = useRef();
  const descriptionRef = useRef();
  const posterRef = useRef();

  function toggleModal() {
    setIsOpen(!modalIsOpen);
  }

  function afterOpenModal() {
    // references are now sync'd and can be accessed.
    subtitle.style.color = "#f00";
  }

  const handleSubmit = () => {
    const newMovie = {
      title: titleRef.current.value,
      description: descriptionRef.current.value,
      posterURL: posterRef.current.value,
      rating: newRating,
    };
    handleAdd(newMovie);
    toggleModal();
  };

  const ratingChanged = (newRating) => {
    setRating(newRating)
  }

  const [newRating, setRating] = useState(0)

  return (
    <>
      <button onClick={toggleModal}>Add movie</button>
      <Modal
        isOpen={modalIsOpen}
        onAfterOpen={afterOpenModal}
        onRequestClose={toggleModal}
        style={customStyles}
        contentLabel="Example Modal"
      >
        <h2 ref={(_subtitle) => (subtitle = _subtitle)}>Add new movie</h2>
        <button onClick={toggleModal}>close</button>
        <Form>
          <Row className="mb-3">
            <Form.Group as={Col} md="4">
              <Form.Label>Title</Form.Label>
              <Form.Control
                required
                type="text"
                placeholder="Title"
                ref={titleRef}
              />
            </Form.Group>
            <Form.Group as={Col} md="4" controlId="validationCustom02">
              <Form.Label>Description</Form.Label>
              <Form.Control
                required
                type="text"
                placeholder="Description"
                ref={descriptionRef}
              />
            </Form.Group>
            <Form.Group as={Col} md="4">
              <Form.Label>PosterUrl</Form.Label>
              <Form.Control
                required
                type="text"
                placeholder="Poster URL"
                ref={posterRef}
              />
            </Form.Group>
          </Row>
          <Row className="mb-3">
            <Form.Group as={Col} md="6">
              <Form.Label>Rating</Form.Label>
              <ReactStars
                count={5}
                size={24}
                color2={"#ffd700"}
                onChange={ratingChanged}
              />
            </Form.Group>
          </Row>
          <Button onClick={handleSubmit}>Add</Button>
        </Form>
      </Modal>
    </>
  );
};

export default AddMovie;