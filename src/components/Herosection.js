import React from "react";

const HeroSection = () => {
  return (
    <>
      <section className="py-5 bg-light" id="testimonials">
        <div className="container">
          <h2 className="text-center mb-4">Testimonials</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <p className="card-text">
                    "Working with Landlord Realty Partners was an exceptional experience. Their professionalism made the process smooth and stress-free."
                  </p>
                  <p className="fw-bold mb-0 mt-3">Jessica M.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <p className="card-text">
                    "I highly recommend Landlord Realty Partners for their top-notch service and dedication to finding the perfect property for their clients."
                  </p>
                  <p className="fw-bold mb-0 mt-3">Michael K.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <p className="card-text">
                    "Landlord Realty Partners exceeded my expectations with their knowledge of the market and commitment to helping me find my dream home."
                  </p>
                  <p className="fw-bold mb-0 mt-3">Sarah L.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 text-center" id="about">
        <div className="container">
          <h2>Landlord Realty Partners</h2>
        </div>
      </section>

      <footer className="bg-dark text-white pt-5 pb-3">
        <div className="container">
          <div className="row text-center text-md-start">
            <div className="col-md-4 mb-3">
              <h5>Contact Info</h5>
              <p className="mb-1">123-456-7890</p>
              <p>info@mysite.com</p>
            </div>

            <div className="col-md-4 mb-3">
              <h5>Address</h5>
              <p className="mb-1">500 Terry Francine St.</p>
              <p>San Francisco, CA 94158</p>
            </div>

            <div className="col-md-4 mb-3">
              <h5>Links</h5>
              <a href="#" className="text-white d-block mb-1">
                Privacy Policy
              </a>
              <a href="#" className="text-white d-block mb-3">
                Accessibility Statement
              </a>
              <p className="small mb-0">
                &copy; 2035 by Landlord Realty Partners.
                <br />
                Powered and secured by{" "}
                <a
                  href="https://www.wix.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white text-decoration-underline"
                >
                  Wix
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default HeroSection;
