import React from 'react'
import "./Service.css";

const Service = () => {
  return (
    <div>
      <section className="services" id="services">
  <div className="servicesInner">
    <div className="servicesHead">
      <h2 className="servicesTitle">Service We Provide</h2>
      <p className="servicesDesc">
        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed <br />
        dianum eirmod tempor invidunt ut labore et dolore magna
      </p>
    </div>

    <div className="servicesGrid">
      <div className="sCard">
        <div className="sIcon">
          <svg viewBox="0 0 24 24" width="34" height="34">
            <path
              d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16M4 12h16M7 8h2M7 16h2M11 8h2M11 16h2M15 8h2M15 16h2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3>Hotel Booking</h3>
        <p>
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed dianum
          eirmod.
        </p>
      </div>

      <div className="sCard">
        <div className="sIcon">
          <svg viewBox="0 0 24 24" width="34" height="34">
            <path
              d="M3 10l8 2 7-7 3 1-6 8 2 8-2 1-4-7-8-4 0-2Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3>Flight Booking</h3>
        <p>
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed dianum
          eirmod.
        </p>
      </div>

      <div className="sCard">
        <div className="sIcon">
          <svg viewBox="0 0 24 24" width="34" height="34">
            <path
              d="M4 15l8 4 8-4v-6l-8-3-8 3v6Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M6 20c1.2 1 2.6 1 4 0 1.4 1 2.6 1 4 0 1.4 1 2.6 1 4 0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <h3>Ship Booking</h3>
        <p>
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed dianum
          eirmod.
        </p>
      </div>

      <div className="sCard">
        <div className="sIcon">
          <svg viewBox="0 0 24 24" width="34" height="34">
            <path
              d="M4 13l2-6h12l2 6M6 13h12M7 17a1.5 1.5 0 1 0 0 .01M17 17a1.5 1.5 0 1 0 0 .01M5 13v5h2m10 0h2v-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3>Car Booking</h3>
        <p>
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed dianum
          eirmod.
        </p>
      </div>
    </div>
  </div>
</section>
    </div>
  )
}

export default Service
