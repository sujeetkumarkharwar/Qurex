import React from "react";
import { FaHome } from "react-icons/fa";
import Typewriter from "typewriter-effect";
import Carousel from "react-bootstrap/Carousel";

const Slider = () => {
  return (
    <>
      <div className="row bg py-5" style={{ minHeight: "400px" }}>
        <div className="col-10 mx-auto">
          <div className="row d-flex align-items-center">
            <div className="col-sm-6  mb-4 ">
              <p className="fs-5">
                <FaHome className="me-2 ic " />
                Trust Real Estate Agency
              </p>
              <b className="typewriter">
                <Typewriter
                  options={{
                    strings: ["Find Perfact Property"],
                    autoStart: true,
                    loop: true,
                  }}
                />
              </b>
              <p className="mt-3">
                Discover premium listings in the most desirable neighborhoods.
                Whether you're buying, renting, or investing — your next home is
                just a click away.
              </p>
              <button className="btn btn1">Make An Enquiry</button>
            </div>

            <div className="col-sm-6  text-center">
              <Carousel fade interval={3000}>
                <Carousel.Item>
                  <img
                    className="d-block w-100"
                    src="public/img/house (2).webp"
                    alt="First slide"
                  />
                </Carousel.Item>
                <Carousel.Item>
                  <img
                    className="d-block w-100"
                    src="public/img/21_1.png"
                    alt="Second slide"
                  />
                </Carousel.Item>
                <Carousel.Item>
                  <img
                    className="d-block w-100"
                    src="public/img/OIP.webp"
                    alt="Third slide"
                  />
                </Carousel.Item>
              </Carousel>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Slider;
