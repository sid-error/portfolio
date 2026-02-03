function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Sidharth S Nair</p>

      <div className="footer-links">
        <a
          href="https://github.com/sid-error"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/sidharth-s-nair-a550953a5/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
        <a href="mailto:sidharthsnair14dec@gmail.com">Email</a>
      </div>
    </footer>
  )
}

export default Footer
