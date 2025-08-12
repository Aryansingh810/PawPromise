import "./Adoption.css";
import journey from "../../assets/Images/journey.png";

const Adoption = () => {
  return (
    <div>
      <div className="adoption-steps container my-5">
        <div className="text-center mb-4">
          <h2 className="section-title montserrat-text">
            Begin your Pet adoption journey with <strong>🐶 pawPromise</strong>
          </h2>
        </div>
        <div className="row align-items-center">
          <div className="col-md-5 text-center mb-4 mb-md-0">
            <img src={journey} alt="Adopt Dog" className="img-fluid adopt-dog-img" />
          </div>
          <div className="col-md-7">
            <div className="step d-flex mb-4 align-items-start gap-3">
              <i className="bi bi-search-heart-fill fs-2 text-primary mt-1"></i>
              <div>
                <h5 className="fw-bold">Search</h5>
                <p>
                  Start your journey by discovering the perfect furry friend waiting just for you. Whether it’s a playful pup or a gentle cat, simply enter your city and explore loving pets in need of a forever home.
                </p>
              </div>
            </div>
            <div className="step d-flex mb-4 align-items-start gap-3">
              <i className="bi bi-chat-heart-fill fs-2 text-success mt-1"></i>
              <div>
                <h5 className="fw-bold">Connect</h5>
                <p>
                  Build a heartfelt bond with your future pet. Each interaction brings you closer to a lifelong companion filled with love and loyalty.
                </p>
              </div>
            </div>
            <div className="step d-flex mb-4 align-items-start gap-3">
              <i className="bi bi-heart-fill fs-2 text-danger mt-1"></i>
              <div>
                <h5 className="fw-bold">AdoptLove</h5>
                <p>
                  Adopt love by clicking on "Adopt a Pet": start your journey toward giving a homeless animal a forever home. One small click can lead to a lifetime of loyalty, joy, and unconditional companionship.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Adoption;
