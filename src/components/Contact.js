import { useState } from 'react';

function Contact() {

  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({});

  const [success, setSuccess] = useState('');

  // Output Encoding
  const encodeHTML = (str) => {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  };

  // Validation
  const validate = () => {

    let tempErrors = {};

    if (!form.name.trim()) {
      tempErrors.name = "Name is required";
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      tempErrors.email = "Valid email required";
    }

    if (form.message.length < 10) {
      tempErrors.message = "Message must be at least 10 characters";
    }

    setErrors(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (validate()) {

      const safeData = {
        name: encodeHTML(form.name),
        email: encodeHTML(form.email),
        message: encodeHTML(form.message)
      };

      console.log(safeData);

      setSuccess("Message sent successfully");

      setForm({
        name: '',
        email: '',
        message: ''
      });
    }
  };

  return (
    <section id="contact">

      <div className="container">

        <h2>Contact</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          {errors.name && (
            <p className="error">{errors.name}</p>
          )}

          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          {errors.email && (
            <p className="error">{errors.email}</p>
          )}

          <textarea
            rows="5"
            placeholder="Your Message"
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
          ></textarea>

          {errors.message && (
            <p className="error">{errors.message}</p>
          )}

          <button type="submit">
            Send Message
          </button>

          {success && (
            <p className="success">{success}</p>
          )}

        </form>

      </div>

    </section>
  );
}

export default Contact;