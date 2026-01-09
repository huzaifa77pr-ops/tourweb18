import React from 'react'
import "./Trip.css";

const Trip = () => {
  return (
    <div>
      <section className="packages" id="packages">
  <div className="packagesInner">
    <div className="packagesHead">
      <h2 className="packagesTitle">Trip Packages</h2>
      <p className="packagesDesc">
        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed <br />
        dianum eirmod tempor invidunt ut labore et dolore magna
      </p>
    </div>

    <div className="packagesGrid">
      <div className="pCard">
        <div className="pImg">
          <img src="./tokyo.jpg" alt="Tokyo, Japan" />
          <button className="pBook">Book Now</button>
        </div>
        <div className="pBody">
          <div>
            <h3>Tokyo, Japan</h3>
            <p>From $399</p>
          </div>
          <span className="pArrow">›</span>
        </div>
      </div>

      <div className="pCard">
        <div className="pImg">
          <img src="./china.jpg" alt="Beijing, China" />
          <button className="pBook">Book Now</button>
        </div>
        <div className="pBody">
          <div>
            <h3>Beijing, China</h3>
            <p>From $599</p>
          </div>
          <span className="pArrow">›</span>
        </div>
      </div>

      <div className="pCard">
        <div className="pImg">
          <img src="./hawaii.jpg" alt="Hawaii, USA" />
          <button className="pBook">Book Now</button>
        </div>
        <div className="pBody">
          <div>
            <h3>Hawaii, USA</h3>
            <p>From $799</p>
          </div>
          <span className="pArrow">›</span>
        </div>
      </div>

      <div className="pCard">
        <div className="pImg">
          <img src="./malaysia.jpg" alt="Semporna, Malaysia" />
          <button className="pBook">Book Now</button>
        </div>
        <div className="pBody">
          <div>
            <h3>Semporna, Malaysia</h3>
            <p>From $999</p>
          </div>
          <span className="pArrow">›</span>
        </div>
      </div>

      <div className="pCard">
        <div className="pImg">
          <img src="./bangkok.jpg" alt="Bangkok, Thailand" />
          <button className="pBook">Book Now</button>
        </div>
        <div className="pBody">
          <div>
            <h3>Bangkok, Thailand</h3>
            <p>From $499</p>
          </div>
          <span className="pArrow">›</span>
        </div>
      </div>

      <div className="pCard">
        <div className="pImg">
          <img src="./singapor.jpg" alt="Yushin, Singapore" />
          <button className="pBook">Book Now</button>
        </div>
        <div className="pBody">
          <div>
            <h3>Yushin, Singapore</h3>
            <p>From $299</p>
          </div>
          <span className="pArrow">›</span>
        </div>
      </div>
    </div>
  </div>
</section>
    </div>
  )
}

export default Trip
