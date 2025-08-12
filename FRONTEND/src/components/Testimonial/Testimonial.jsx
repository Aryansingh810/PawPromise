import "./Testimonial.css";
import dogImage from "../../assets/Images/dogImage.jpg";
import ladyImage from "../../assets/Images/ladyImage.jpg";
import maleImage from "../../assets/Images/maleImage.jpg";

const Testimonial = () => {
  return (
    <section id="testimonials" className="py-5">
      <div className="container text-center">
        <h1 className="mb-5 testimonial-heading">What Our PawParents Say 🐾</h1>

        <div
          id="carouselExample"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
          
            <div className="carousel-item active">
              <h2 className="testimonial-text mb-4">
                “Adopting through PawPromise changed our lives. Max, our rescue, is now part of the family.”
              </h2>
              <div className="testimonial-stars mb-3">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <img
                className="testimonial-image mb-2"
                src={dogImage}
                alt="dog-profile"
              />
              <em className="testimonial-author">Pebbles, New York</em>
            </div>

          
            <div className="carousel-item">
              <h2 className="testimonial-text mb-4">
“We saw Oreo’s photo and instantly fell in love. This site helped us connect with the perfect companion.”              </h2>
              <div className="testimonial-stars mb-3">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="far fa-star"></i>
              </div>
              <img
                className="testimonial-image mb-2"
                src={ladyImage}
                alt="lady-profile"
              />
              <em className="testimonial-author">Beverly, Illinois</em>
            </div>

              <div className="carousel-item">
              <h2 className="testimonial-text mb-4">
“From browsing to adoption, the experience was smooth and heartfelt. We met Bruno and instantly knew he was ours.”              </h2>
              <div className="testimonial-stars mb-3">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="far fa-star"></i>
              </div>
              <img
                className="testimonial-image mb-2"
                src={maleImage}
                alt="Male-profile"
              />
              <em className="testimonial-author">Atharv Dubey, indore</em>
            </div>
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExample"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExample"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
