import React from 'react'
import "./Footer.css"
const Footer = () => {
  return (
    <div>
      <footer className="footer">
  <div className="footerInner">
    <div className="footerGrid">
      <div className="fCol">
        <a className="fBrand" href="#home">
          <span className="fBrandIcon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="34" height="34">
              <path
                d="M12 22s7-6.2 7-12.2A7 7 0 0 0 5 9.8C5 15.8 12 22 12 22Zm0-9.2a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span className="fBrandText">Traveland</span>
        </a>

        <p className="fText">
          Lorem ipsum dolor sifsddt amet, consetetur sadipscing elitr, sed diam
          nonumy eirmod tempor invidunt ut labore et dolore magna aliquya.
        </p>

        <div className="fSocial">
          <a className="fIcon fb" href="#" aria-label="Facebook">
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path
                d="M22 12a10 10 0 1 0-11.6 9.9v-7H8v-2.9h2.4V9.8c0-2.4 1.4-3.7 3.6-3.7
                1 0 2 .2 2 .2v2.2h-1.1c-1.1 0-1.4.7-1.4 1.4v1.7H16l-.4 2.9h-2.6v7A10 10 0 0 0 22 12Z"
                fill="currentColor"
              />
            </svg>
          </a>

          <a className="fIcon tw" href="#" aria-label="Twitter">
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path
                d="M22 5.8c-.8.4-1.6.6-2.5.8a4.3 4.3 0 0 0 1.9-2.4
                8.6 8.6 0 0 1-2.7 1 4.3 4.3 0 0 0-7.3 3v1
                A12.2 12.2 0 0 1 3 4.8a4.3 4.3 0 0 0 1.3 5.7
                4.2 4.2 0 0 1-2-.6v.1a4.3 4.3 0 0 0 3.5 4.2
                4.3 4.3 0 0 1-1.9.1 4.3 4.3 0 0 0 4 3
                A8.7 8.7 0 0 1 2 19.5a12.3 12.3 0 0 0 6.7 2
                c8 0 12.4-6.6 12.4-12.4v-.6A8.8 8.8 0 0 0 22 5.8Z"
                fill="currentColor"
              />
            </svg>
          </a>

          <a className="fIcon ig" href="#" aria-label="Instagram">
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path
                d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 5.5
                A4.5 4.5 0 1 0 16.5 12 4.5 4.5 0 0 0 12 7.5Zm6.1-.9
                a1.1 1.1 0 1 0-1.1-1.1 1.1 1.1 0 0 0 1.1 1.1Z"
                fill="currentColor"
              />
            </svg>
          </a>

          <a className="fIcon in" href="#" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path
                d="M6.5 6.8A2.1 2.1 0 1 1 6.5 2.6a2.1 2.1 0 0 1 0 4.2ZM4.7 21.4V9h3.6v12.4H4.7ZM9.9 9h3.4v1.7h.1
                c.5-1 1.7-2 3.5-2 3.8 0 4.5 2.5 4.5 5.7v7H17.8v-6.2c0-1.5 0-3.4-2.1-3.4
                -2.1 0-2.4 1.6-2.4 3.3v6.3H9.9V9Z"
                fill="currentColor"
              />
            </svg>
          </a>
        </div>
      </div>

      <div className="fCol">
        <h4 className="fTitle">Quick Link</h4>
        <ul className="fList">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#packages">Trip Package</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#gallery">Gallery</a></li>
        </ul>
      </div>

      <div className="fCol">
        <h4 className="fTitle">Support</h4>
        <ul className="fList">
          <li><a href="#contact">Customer Support</a></li>
          <li><a href="#contact">Privacy &amp; Policy</a></li>
          <li><a href="#contact">Terms &amp; Condition</a></li>
          <li><a href="#contact">Forum</a></li>
          <li><a href="#team">Tour Guide</a></li>
        </ul>
      </div>

      <div className="fCol">
        <h4 className="fTitle">Subscribe Newsletter</h4>
        <p className="fText small">
          Lorem ipsum dolor sit amet, consetetur sadip scing elitr, sed diam.
        </p>

        <form className="fNews" onSubmit={(e) => e.preventDefault()}>
          <input className="fInput" type="email" placeholder="Enter email" />
          <button className="fSend" type="submit" aria-label="Subscribe">
            →
          </button>
        </form>
      </div>
    </div>

    <div className="fBottom">
      Designed and Developed by <span>HUZAIFA</span>
    </div>
  </div>
</footer>
    </div>
  )
}

export default Footer
