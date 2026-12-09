import { useState } from "react";

const initialForm = {
  name: "",
  image: "",
  price: "",
  description: "",
  email: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form) {
  const errors = {};

  if (form.name.trim() === "") {
    errors.name = "Name is required.";
  }

  if (form.image.trim() === "") {
    errors.image = "Image is required.";
  }

  if (form.price === "") {
    errors.price = "Price is required.";
  } else if (Number(form.price) < 0) {
    errors.price = "Price cannot be less than 0.";
  }

  if (form.description.trim() === "") {
    errors.description = "Description is required.";
  }

  if (form.email.trim() === "") {
    errors.email = "Email is required";
  } else if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = "Invalid email format.";
  }

  return errors;
}

function ProductForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const product = {
      name: form.name,
      price: Number(form.price),
      image: form.image,
      description: form.description,
      email: form.email,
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
              value={form.name}
              onChange={handleChange}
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
              value={form.image}
              onChange={handleChange}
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
              value={form.price}
              onChange={handleChange}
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
              value={form.description}
              onChange={handleChange}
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
              value={form.email}
              onChange={handleChange}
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
