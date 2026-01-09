import React from "react";
import Nav from "./Nav";
import "./AboutPage.css";
import { useState } from "react";
import Footer from "./Footer";


export default function AboutPage() {
  return (
    <>
      <Nav />

      <div className="aboutPage">
        <section className="aboutHero">
          <div className="aboutHeroOverlay"></div>

          <div className="aboutHeroContent">
            <h1 className="aboutHeroTitle">About Us</h1>

            <p className="aboutHeroSub">
              Traveland is a modern tourism company helping people explore the
              world with comfort, safety, and unforgettable memories.
            </p>

            <div className="aboutHeroBtns">
              <a className="aboutHeroBtn primary" href="/contact">
                Contact Us
              </a>

              <a className="aboutHeroBtn ghost" href="/">
                Back to Home
              </a>
            </div>
          </div>
        </section>
      </div>

<section className="aboutStory">
  <div className="aboutStoryInner">
    <div className="aboutStoryImgWrap">
      <img className="aboutStoryImg" src="/story.jpg" alt="Our story" />
    </div>

    <div className="aboutStoryContent">
      <h2 className="aboutStoryTitle">
        Our Story <br />
        <span>Why Traveland?</span>
      </h2>

      <p className="aboutStoryText">
        Traveland was created to make travel simple, safe, and unforgettable.
        From family trips to adventure tours, we plan everything—so you can enjoy
        the journey without stress.
      </p>

      <p className="aboutStoryText">
        Our expert team, trusted partners, and carefully designed itineraries
        help you explore new destinations with comfort and confidence.
      </p>

      <div className="aboutStoryBtns">
        <a className="aboutStoryBtn primary" href="/contact">
          Get in Touch
        </a>
        <a className="aboutStoryBtn ghost" href="/blog">
          View Blog
        </a>
      </div>
      <div className="aboutMiniStats">
        <div className="miniStat">
          <div className="miniStatNum">10+</div>
          <div className="miniStatLabel">Years Experience</div>
        </div>

        <div className="miniStat">
          <div className="miniStatNum">500+</div>
          <div className="miniStatLabel">Happy Travelers</div>
        </div>

        <div className="miniStat">
          <div className="miniStatNum">30+</div>
          <div className="miniStatLabel">Destinations</div>
        </div>
      </div>
    </div>
  </div>
</section>


<section className="aboutMVV">
  <div className="aboutMVVInner">
    <div className="aboutMVVHead">
      <h2 className="aboutMVVTitle">
        Our <span>Mission</span> &amp; Values
      </h2>
      <p className="aboutMVVDesc">
        We focus on comfort, safety, and unforgettable experiences — with
        transparent pricing and trusted guides.
      </p>
    </div>

    <div className="aboutMVVGrid">
      <div className="mvvCard">
        <div className="mvvIcon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="30" height="30">
            <path
              d="M12 22a10 10 0 1 1 10-10 10 10 0 0 1-10 10Zm0-4.2a5.8 5.8 0 1 0-5.8-5.8 5.8 5.8 0 0 0 5.8 5.8Zm0-3.2a2.6 2.6 0 1 0-2.6-2.6 2.6 2.6 0 0 0 2.6 2.6Z"
              fill="currentColor"
            />
          </svg>
        </div>
        <h3 className="mvvTitle">Our Mission</h3>
        <p className="mvvText">
          To make travel easy and enjoyable by providing well-planned packages,
          reliable support, and memorable journeys for everyone.
        </p>
      </div>

      <div className="mvvCard">
        <div className="mvvIcon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="30" height="30">
            <path
              d="M12 5c5.8 0 9.9 5.2 10.1 5.4.2.3.2.9 0 1.2C21.9 11.8 17.8 17 12 17S2.1 11.8 1.9 11.6a1 1 0 0 1 0-1.2C2.1 10.2 6.2 5 12 5Zm0 10a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0-2.2A1.8 1.8 0 1 1 13.8 11 1.8 1.8 0 0 1 12 12.8Z"
              fill="currentColor"
            />
          </svg>
        </div>
        <h3 className="mvvTitle">Our Vision</h3>
        <p className="mvvText">
          To become a trusted tourism brand that connects people with beautiful
          destinations through quality service and authentic experiences.
        </p>
      </div>

      <div className="mvvCard">
        <div className="mvvIcon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="30" height="30">
            <path
              d="M12 21s-7.2-4.5-9.5-9C.6 8.5 3 5.5 6.5 5.5c2 0 3.4 1.1 4.2 2.2.8-1.1 2.2-2.2 4.2-2.2C18.4 5.5 20.8 8.5 21.5 12c-2.3 4.5-9.5 9-9.5 9Z"
              fill="currentColor"
            />
          </svg>
        </div>
        <h3 className="mvvTitle">Our Values</h3>
        <p className="mvvText">
          Safety first, honest pricing, respectful culture, and friendly support
          — we treat every traveler like family.
        </p>
      </div>
    </div>
  </div>
</section>


<section className="aboutChoose">
  <div className="aboutChooseInner">
    <div className="aboutChooseImgWrap">
      <img className="aboutChooseImg"src="./choose.jpg" alt="Why choose Traveland"/>
    </div>

    <div className="aboutChooseContent">
      <h2 className="aboutChooseTitle">
        Why Choose <span>Traveland</span>
      </h2>

      <p className="aboutChooseDesc">
        We plan every trip with comfort, safety, and value in mind. From
        experienced guides to clear packages — you enjoy the journey, we handle
        the rest.
      </p>

      <div className="aboutChooseList">
        <div className="chooseItem">
          <span className="chooseTick">✓</span>
          <div>
            <h4>Experienced Tour Guides</h4>
            <p>Friendly, trained guides for smooth and safe travel.</p>
          </div>
        </div>

        <div className="chooseItem">
          <span className="chooseTick">✓</span>
          <div>
            <h4>Best Price Guarantee</h4>
            <p>Transparent packages with no hidden charges.</p>
          </div>
        </div>

        <div className="chooseItem">
          <span className="chooseTick">✓</span>
          <div>
            <h4>24/7 Customer Support</h4>
            <p>Support before, during, and after your trip.</p>
          </div>
        </div>

        <div className="chooseItem">
          <span className="chooseTick">✓</span>
          <div>
            <h4>Handpicked Destinations</h4>
            <p>Top places selected for unique experiences.</p>
          </div>
        </div>
      </div>

      <div className="chooseStats">
        <div className="chooseStat">
          <div className="chooseNum">10k+</div>
          <div className="chooseLabel">Happy Travelers</div>
        </div>
        <div className="chooseStat">
          <div className="chooseNum">120+</div>
          <div className="chooseLabel">Trips Completed</div>
        </div>
        <div className="chooseStat">
          <div className="chooseNum">4.8</div>
          <div className="chooseLabel">Average Rating</div>
        </div>
      </div>
    </div>
  </div>
</section>


<section className="aboutTeam">
  <div className="aboutTeamInner">
    <div className="aboutTeamHead">
      <h2 className="aboutTeamTitle">Our Tour Guides</h2>
      <p className="aboutTeamDesc">
        Meet our experienced team — friendly guides who make your trip smooth,
        safe and unforgettable.
      </p>
    </div>

    <div className="aboutTeamGrid">
      <div className="aTeamCard">
        <img className="aTeamImg" src="./m1.jpg" alt="Guide 1" />
        <div className="aTeamOverlay">
          <h3>Samad</h3>
          <p>Senior Guide</p>

          <div className="aTeamSocial">
            <a className="aSIcon" href="#" aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path
                  d="M22 12a10 10 0 1 0-11.6 9.9v-7H8v-2.9h2.4V9.8c0-2.4 1.4-3.7 3.6-3.7
                  1 0 2 .2 2 .2v2.2h-1.1c-1.1 0-1.4.7-1.4 1.4v1.7H16l-.4 2.9h-2.6v7A10 10 0 0 0 22 12Z"
                  fill="currentColor"
                />
              </svg>
            </a>

            <a className="aSIcon" href="#" aria-label="Twitter">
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

            <a className="aSIcon" href="#" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path
                  d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 5.5
                  A4.5 4.5 0 1 0 16.5 12 4.5 4.5 0 0 0 12 7.5Zm6.1-.9
                  a1.1 1.1 0 1 0-1.1-1.1 1.1 1.1 0 0 0 1.1 1.1Z"
                  fill="currentColor"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="aTeamCard">
        <img className="aTeamImg" src="./m2.jpg" alt="Guide 2" />
        <div className="aTeamOverlay">
          <h3>Salman</h3>
          <p>Travel Expert</p>
          <div className="aTeamSocial">
            <a className="aSIcon" href="#" aria-label="Facebook">F</a>
            <a className="aSIcon" href="#" aria-label="Twitter">T</a>
            <a className="aSIcon" href="#" aria-label="Instagram">I</a>
          </div>
        </div>
      </div>

      <div className="aTeamCard">
        <img className="aTeamImg" src="./m3.jpg" alt="Guide 3" />
        <div className="aTeamOverlay">
          <h3>Danish</h3>
          <p>Tour Manager</p>
          <div className="aTeamSocial">
            <a className="aSIcon" href="#" aria-label="Facebook">F</a>
            <a className="aSIcon" href="#" aria-label="Twitter">T</a>
            <a className="aSIcon" href="#" aria-label="Instagram">I</a>
          </div>
        </div>
      </div>

      <div className="aTeamCard">
        <img className="aTeamImg" src="./m4.jpg" alt="Guide 4" />
        <div className="aTeamOverlay">
          <h3>Mirza</h3>
          <p>Coordinator</p>
          <div className="aTeamSocial">
            <a className="aSIcon" href="#" aria-label="Facebook">F</a>
            <a className="aSIcon" href="#" aria-label="Twitter">T</a>
            <a className="aSIcon" href="#" aria-label="Instagram">I</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


<section className="aboutFaq">
  <div className="aboutFaqInner">
    <div className="aboutFaqHead">
      <h2 className="aboutFaqTitle">
        Frequently Asked <span>Questions</span>
      </h2>
      <p className="aboutFaqDesc">
        Here are some common questions travelers ask before booking with us.
      </p>
    </div>

    <FaqBox />
  </div>
</section>


<section className="aboutCTA">
  <div className="aboutCTAOverlay"></div>

  <div className="aboutCTAInner">
    <h2 className="aboutCTATitle">
      Ready to Explore the World with <span>Traveland</span>?
    </h2>

    <p className="aboutCTADesc">
      Book your next trip with trusted guides, best packages, and 24/7 support.
      Let’s plan something unforgettable for you.
    </p>

    <div className="aboutCTABtns">
      <a className="aboutCTABtn primary" href="/contact">
        Contact Us
      </a>
      <a className="aboutCTABtn dark" href="/">
        Back to Home
      </a>
    </div>
  </div>
</section>

<Footer />

    </>
  );
}



function FaqBox() {
  const faqs = [
    {
      q: "How do I book a trip with Traveland?",
      a: "You can book directly from our website or contact us through the form. We will confirm availability, share the package details, and finalize your booking.",
    },
    {
      q: "Do you offer customized tour packages?",
      a: "Yes. Tell us your destination, dates, budget, and preferences. We can create a custom itinerary including hotels, transport, and activities.",
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept bank transfer and other common local payment methods. Payment details are shared after booking confirmation.",
    },
    {
      q: "Is customer support available during the trip?",
      a: "Yes, we provide 24/7 support during the trip. Our team remains available for guidance and emergency help.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faqGrid">
      <div className="faqImgWrap">
        <img className="faqImg" src="/asked.jpg" alt="FAQ travel" />
      </div>

      <div className="faqAcc">
        {faqs.map((item, i) => {
          const open = openIndex === i;
          return (
            <div key={i} className={`faqItem ${open ? "open" : ""}`}>
              <button
                type="button"
                className="faqQ"
                onClick={() => setOpenIndex(open ? -1 : i)}
              >
                <span>{item.q}</span>
                <span className="faqPlus">{open ? "−" : "+"}</span>
              </button>

              <div className="faqA">
                <p>{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
