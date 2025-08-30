import './Footer.scss'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__content">
        <p className="footer__content--text">
          Open Library  &copy; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
