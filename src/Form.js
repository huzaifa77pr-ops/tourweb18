import React from 'react'
import "./Form.css"
const Form = () => {
  return (
    <div>
      <section className="contact" id="contact">
  <div className="contactInner">
    <div className="contactHead">
      <h2 className="contactTitle">Get in Touch</h2>
      <p className="contactDesc">
        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed <br />
        dianum eirmod tempor invidunt ut labore et dolore magna
      </p>
    </div>

    <form className="contactForm" onSubmit={(e) => e.preventDefault()}>
      <div className="contactGrid">
        <input className="cInput" type="text" placeholder="Name" />
        <input className="cInput" type="tel" placeholder="Phone" />

        <input className="cInput" type="email" placeholder="Email" />

        <div className="selectWrap">
          <select className="cSelect" defaultValue="">
            <option value="" disabled>
              Select Trip
            </option>
            <option>Tokyo, Japan</option>
            <option>Beijing, China</option>
            <option>Hawaii, USA</option>
            <option>Bangkok, Thailand</option>
          </select>
          <span className="selectArrow">⌄</span>
        </div>

        <textarea
          className="cTextarea"
          placeholder="Message"
          rows="8"
        ></textarea>
      </div>

      <button className="contactBtn" type="submit">
        Send Message
      </button>
    </form>
  </div>
</section>
    </div>
  )
}

export default Form
