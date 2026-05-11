import { useState } from 'react';

import emailjs from '@emailjs/browser';

function Contact() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [success, setSuccess] = useState('');

  const [errors, setErrors] = useState({});

  // Validation

  const validate = () => {

    let tempErrors = {};

    if (!formData.name.trim()) {
      tempErrors.name = "Name is required";
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Valid email required";
    }

    if (formData.message.length < 10) {
      tempErrors.message = "Message must be at least 10 characters";
    }

    setErrors(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };

  // Send Email

  const handleSubmit = (e) => {

    e.preventDefault();

    if (validate()) {

      const templateParams = {

        from_name: formData.name,

        from_email: formData.email,

        message: formData.message
      };

      emailjs.send(
        'service_gio8nh8',
        'template_xg0pf86',
        templateParams,
        '6ShaVI-kPxnH4Xczm'
      )

      .then(() => {

        setSuccess("Message Sent Successfully");

        setFormData({
          name: '',
          email: '',
          message: ''
        });

      })

      .catch((error) => {
        console.log(error);
      });

    }
  };

  return (

    <section id="contact">

      <div className="section-container">

        <h2>Contact</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Your Name"
            value={formData.name}

            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value
              })
            }
          />

          {errors.name && (
            <p className="error">{errors.name}</p>
          )}

          <input
            type="email"
            placeholder="Your Email"
            value={formData.email}

            onChange={(e) =>
              setFormData({
                ...formData,
                email: e.target.value
              })
            }
          />

          {errors.email && (
            <p className="error">{errors.email}</p>
          )}

          <textarea
            rows="5"
            placeholder="Your Message"

            value={formData.message}

            onChange={(e) =>
              setFormData({
                ...formData,
                message: e.target.value
              })
            }
          ></textarea>

          {errors.message && (
            <p className="error">{errors.message}</p>
          )}

          <button type="submit">
            Send Message
          </button>

          {success && (
            <p className="success">
              {success}
            </p>
          )}

        </form>

      </div>

    </section>
  );
}

export default Contact;