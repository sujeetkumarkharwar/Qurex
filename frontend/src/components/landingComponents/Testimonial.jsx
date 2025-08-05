import React from "react";

const Testimonial = () => {
  return (
    <>
      <div className="row py-5 background">
  <div className="text-center mb-4">
    <div className="tagline">Our Testimonial</div>
    <h2 className="section-title">Clients Feedback</h2>
  </div>

  <div className="col-sm-10 mx-auto">
    <div className="row g-4">
      <div className="col-sm-6 col-lg-4 d-flex">
        <div className="card border-0 shadow-lg rounded-3 p-3 feedcard w-100 d-flex flex-column">
          <span className="feedtop text-center mb-2">
            <img src="/img/testimonial1.png" alt="quote" />
          </span>
          <p className="px-2 feedtext flex-grow-1">
            "I’ve used several real estate platforms, but Quirex stands out for its transparency and ease of use. From browsing to booking a visit, everything was seamless. It’s a trustworthy platform for both buyers and investors alike."
          </p>
          <div className="row g-0 mt-3 align-items-center">
            <div className="col-4">
              <img
                src="/img/1.jpg_1.jpeg"
                className="img-fluid feedimg rounded-circle"
                alt="client"
              />
            </div>
            <div className="col-8 ps-2">
              <b>Jacob William</b>
              <p className="color1 m-0">SELLING AGENTS</p>
            </div>
          </div>
        </div>
      </div>

      <div className="col-sm-6 col-lg-4 d-flex">
        <div className="card border-0 shadow-lg rounded-3 p-3 feedcard w-100 d-flex flex-column">
          <span className="feedtop text-center mb-2">
            <img src="/img/testimonial1.png" alt="quote" />
          </span>
          <p className="px-2 feedtext flex-grow-1">
            "Quirex made my home-buying experience incredibly smooth and stress-free. The platform is user-friendly, with detailed property listings and real-time updates. Within a week, I found a property that perfectly matched my needs. I couldn’t be happier!"
          </p>
          <div className="row g-0 mt-3 align-items-center">
            <div className="col-4">
              <img
                src="/img/2.jpg_1.jpeg"
                className="img-fluid feedimg rounded-circle"
                alt="client"
              />
            </div>
            <div className="col-8 ps-2">
              <b>Kelian Anderson</b>
              <p className="color1 m-0">SELLING AGENTS</p>
            </div>
          </div>
        </div>
      </div>

      <div className="col-sm-6 col-lg-4 d-flex">
        <div className="card border-0 shadow-lg rounded-3 p-3 feedcard w-100 d-flex flex-column">
          <span className="feedtop text-center mb-2">
            <img src="/img/testimonial1.png" alt="quote" />
          </span>
          <p className="px-2 feedtext flex-grow-1">
            "As a first-time seller, I was nervous about the process, but Quirex simplified everything. The dashboard made it easy to manage listings, and I received multiple offers within days. Their support team was responsive and helpful throughout. Highly impressed!"
          </p>
          <div className="row g-0 mt-3 align-items-center">
            <div className="col-4">
              <img
                src="/img/3.jpg_2.jpeg"
                className="img-fluid feedimg rounded-circle"
                alt="client"
              />
            </div>
            <div className="col-8 ps-2">
              <b>Adam Joseph</b>
              <p className="color1 m-0">SELLING AGENTS</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

    </>
  );
};

export default Testimonial;
