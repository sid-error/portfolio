function Contact() {
  return (
    <section>
      <h2>Contact</h2>
      <p>
        Email:{" "}
        <a href="mailto:sidharthsnair14dec@gmail.com" className="contact-link">
          sidharthsnair14dec@gmail.com
        </a>
      </p>
      <p>
        LinkedIn:{" "}
        <a 
          href="https://linkedin.com/in/sidharth-s-nair-a550953a5" 
          target="_blank" 
          rel="noopener noreferrer"
          className="contact-link"
        >
          linkedin.com/in/sidharth-s-nair-a550953a5
        </a>
      </p>
      <p>
        GitHub:{" "}
        <a 
          href="https://github.com/sid-error" 
          target="_blank" 
          rel="noopener noreferrer"
          className="contact-link"
        >
          github.com/sid-error
        </a>
      </p>
    </section>
  );
}

export default Contact;