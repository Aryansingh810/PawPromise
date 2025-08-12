import './Footer.css';

const Footer = () => {
  return (
    <footer id="footer"className="paw-footer text-center text-lg-start">
      <section className="footer-top d-flex justify-content-center justify-content-lg-between p-4 border-bottom">
        <div className="me-5 d-none d-lg-block">
          <span>🐾 Connect with us on social media:</span>
        </div>
        <div className="social-icons">
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-youtube"></i></a>
          <a href="#"><i className="fab fa-pinterest"></i></a>
        </div>
      </section>

      <section>
        <div className="container text-center text-md-start mt-5">
          <div className="row mt-3">
            <div className="col-md-3 col-lg-4 col-xl-3 mx-auto mb-4">
              <h6 className="text-uppercase fw-bold mb-4">🐶 PawPromise</h6>
              <p>PawPromise is dedicated to connecting loving families with their perfect furry companions.</p>
            </div>

            <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
              <h6 className="text-uppercase fw-bold mb-4">Adopt</h6>
              <p><a href="#">Dogs</a></p>
              <p><a href="#">Cats</a></p>
              <p><a href="#">Small Pets</a></p>
              <p><a href="#">Senior Pets</a></p>
            </div>

            <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
              <h6 className="text-uppercase fw-bold mb-4">Support</h6>
              <p><a href="#">FAQ</a></p>
              <p><a href="#">Donate</a></p>
              <p><a href="#">Volunteer</a></p>
              <p><a href="#">Contact Us</a></p>
            </div>

            <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
              <h6 className="text-uppercase fw-bold mb-4">Contact</h6>
              <p><i className="fas fa-home me-3"></i> Mumbai, India</p>
              <p><i className="fas fa-envelope me-3"></i> support@pawpromise.com</p>
              <p><i className="fas fa-phone me-3"></i> +91 98765 43210</p>
              <p><i className="fas fa-print me-3"></i> +91 12345 67890</p>
            </div>
          </div>
        </div>
      </section>

      <div className="footer-bottom text-center p-4">
        © {new Date().getFullYear()} PawPromise. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
