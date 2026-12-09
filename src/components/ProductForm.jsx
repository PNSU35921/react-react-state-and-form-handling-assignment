import { useState } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, image, price, description, email }) {
  const errors = {};

  if (name.trim() === "") {
    errors.name = "Name is required.";
  }

  if (image.trim() === "") {
    errors.image = "Image is required.";
  }

  if (price === "") {
    errors.price = "Price is required.";
  } else if (Number(price) < 0) {
    errors.price = "Price cannot be less than 0.";
  }

  if (description.trim() === "") {
    errors.description = "Description is required.";
  }

  if (email.trim() === "") {
    errors.email = "Email is required";
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = "Invalid email format.";
  }

  return errors;
}

function ProductForm() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validate({
      name,
      image,
      price,
      description,
      email,
    });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const product = {
      name: name,
      price: Number(price),
      image: image,
      description: description,
      email: email,
    };

    alert(JSON.stringify(product, null, 2));
  };

  const errorText = (field) =>
    errors[field] && <span className="error-message">{errors[field]}</span>;

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <span className="input-field">
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter name here"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            {errorText("name")}
          </span>
        </label>
      </div>
      <div className="input-container">
        <label>
          Image Url
          <span className="input-field">
            <input
              id="image"
              name="image"
              type="text"
              placeholder="Enter image url here"
              value={image}
              onChange={(event) => setImage(event.target.value)}
            />
            {errorText("image")}
          </span>
        </label>
      </div>
      <div className="input-container">
        <label>
          Price
          <span className="input-field">
            <input
              id="price"
              name="price"
              type="number"
              placeholder="Enter price here"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
            />
            {errorText("price")}
          </span>
        </label>
      </div>
      <div className="input-container">
        <label>
          Description
          <span className="input-field">
            <textarea
              id="description"
              name="description"
              type="text"
              placeholder="Enter description here"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={4}
              cols={30}
            />
            {errorText("description")}
          </span>
        </label>
      </div>
      <div className="input-container">
        <label>
          User's email
          <span className="input-field">
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email here"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            {errorText("email")}
          </span>
        </label>
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
