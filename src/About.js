import "./About.css";

import React from 'react'

const About = () => {
  return (
    <div>
      <section className="about" id="about">
  <div className="aboutInner">
    <div className="aboutImgWrap">
      <img className="aboutImg" src="./girl.jpg" alt="About travel" />
    </div>

    <div className="aboutContent">
      <h2 className="aboutTitle">
        About Us <br />
        TravelLand in <span className="accentDark">Numbers</span>
      </h2>

      <p className="aboutText">
        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
        nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat
        sed diam voluptua. At vero eos et accusam et justo duo dolores etea reb.
        Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor
        sit amet. Lorem ipsum dolor sit amet.
      </p>

      <button className="aboutBtn">Read More</button>

      <div className="statsGrid">
        <div className="statCard">
          <div className="statNum">534</div>
          <div className="statLabel">Trips Done</div>
        </div>

        <div className="statCard">
          <div className="statNum">424</div>
          <div className="statLabel">Corporate Clients</div>
        </div>

        <div className="statCard">
          <div className="statNum">35</div>
          <div className="statLabel">Visited Countries</div>
        </div>

        <div className="statCard">
          <div className="statNum">15</div>
          <div className="statLabel">Team Members</div>
        </div>
      </div>
    </div>
  </div>
</section>
    </div>
  )
}

export default About


