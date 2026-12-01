import { submitContact } from '../../data/contact';
import React from 'react'
import './Contact.css'
import { IoMdMail } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";
import Swal from 'sweetalert2';
const Contact = () => {

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    const { data } = await submitContact(formData);

    if (data.success) {
    Swal.fire({
  title: "Message Sent!",
  text: "Thanks for reaching out. I’ll get back to you soon.",
  icon: "success"
});

      event.target.reset();
    } else {
      console.log("Error", data);
      Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Something went wrong!",
  footer: 'Try Again...'
});
    }
  };
  return (
    <div className='contact d-flex justify-content-center align-items-center' id='contact'>
        <div className="contact-title m-5">
            <h1>Contact Me</h1>

        </div>
        <div className="contact-section">
            <div className="contact-left">
               <h1>Let’s Connect</h1>
<p>
  Feel free to reach out if you’d like to discuss a project,
  collaboration, or opportunity.
</p>

                <div className="contact-details">
                   <div className="contact-detail">
                      <a href="mailto:arunbabuks03@gmail.com" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
                      <IoMdMail size={24} style={{ marginRight: "8px" }} />
                      <p style={{ margin: 0 }}>arunbabuks03@gmail.com</p>
                      </a>
                      </div>

                      <div className="contact-detail">
                      <a href="tel:+919500920812" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
                      <FaPhoneAlt size={24} style={{ marginRight: "8px" }} />
                      <p style={{ margin: 0 }}>+91 95009 20812</p>
                      </a>
                      </div>

                     

                </div>
            </div>
            <form className='contact-right'onSubmit={onSubmit}>
                <label htmlFor='name'>Name</label>
                <input type='text' id='name' placeholder='Enter your name' name='name' required/>
                <label htmlFor='email'>Email</label>
                <input type='email' id='email' placeholder='Enter your email' name='email' required/>
                <label htmlFor='message'>Message</label>
                <textarea id='message' placeholder='Enter your message' name='message' required></textarea>
              <button type='submit' className='contact-submit'>Send Message</button>

            </form>
            
        </div>
    </div>
  )
}

export default Contact