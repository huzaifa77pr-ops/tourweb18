import React from "react";
import Nav from "./Nav";
import "./PackagesPage.css";
import Footer from "./Footer";


export default function PackagesPage() {
  return (
    <>
      <Nav />

      <div className="packagesPage">
        <section className="packagesHero">
          <div className="packagesHeroOverlay" />

          <div className="packagesHeroInner">
            <p className="packagesHeroKicker">TRIP PACKAGES</p>
            <h1 className="packagesHeroTitle">Choose Your Best Trip</h1>
            <p className="packagesHeroSub">
              Explore our handpicked travel packages with the best prices,
              trusted guides, and unforgettable experiences.
            </p>

            <div className="packagesHeroBtns">
              <a className="packagesHeroBtn primary" href="#packages-list">
                View Packages
              </a>
              <a className="packagesHeroBtn ghost" href="/contact">
                Contact Us
              </a>
            </div>
          </div>
        </section>
      </div>

<section className="packagesList" id="packages-list">
  <div className="packagesListInner">
    <div className="packagesFilter">
      <h2 className="packagesListTitle">Our Popular Packages</h2>

      <div className="packagesFilterBtns">
        <button className="pkgFilterBtn active">All</button>
        <button className="pkgFilterBtn">Asia</button>
        <button className="pkgFilterBtn">Europe</button>
        <button className="pkgFilterBtn">America</button>
        <button className="pkgFilterBtn">Budget</button>
      </div>
    </div>

    <div className="packagesGridPage">
      <div className="pkgCard">
        <div className="pkgImg">
          <img src="/tok.jpg" alt="Tokyo Package" />
          <span className="pkgPrice">$799</span>
        </div>

        <div className="pkgBody">
          <h3>Tokyo, Japan</h3>
          <p className="pkgDays">5 Days / 4 Nights</p>

          <p className="pkgDesc">
            Explore Tokyo city, culture, shopping districts and traditional
            temples with expert guides.
          </p>

          <div className="pkgBottom">
            <span className="pkgRating">★★★★★</span>
            <a href="#!" className="pkgBtn">Book Now</a>
          </div>
        </div>
      </div>

      <div className="pkgCard">
        <div className="pkgImg">
          <img src="/paris.jpg" alt="Paris Package" />
          <span className="pkgPrice">$1299</span>
        </div>

        <div className="pkgBody">
          <h3>Paris, France</h3>
          <p className="pkgDays">6 Days / 5 Nights</p>

          <p className="pkgDesc">
            Visit Eiffel Tower, museums, romantic streets and enjoy European
            cuisine.
          </p>

          <div className="pkgBottom">
            <span className="pkgRating">★★★★☆</span>
            <a href="#!" className="pkgBtn">Book Now</a>
          </div>
        </div>
      </div>

      <div className="pkgCard">
        <div className="pkgImg">
          <img src="/dubai.jpg" alt="Dubai Package" />
          <span className="pkgPrice">$599</span>
        </div>

        <div className="pkgBody">
          <h3>Dubai, UAE</h3>
          <p className="pkgDays">4 Days / 3 Nights</p>

          <p className="pkgDesc">
            Desert safari, luxury shopping, Burj Khalifa and modern city vibes.
          </p>

          <div className="pkgBottom">
            <span className="pkgRating">★★★★★</span>
            <a href="#!" className="pkgBtn">Book Now</a>
          </div>
        </div>
      </div>

      <div className="pkgCard">
        <div className="pkgImg">
          <img src="/usa.jpg" alt="New York Package" />
          <span className="pkgPrice">$1499</span>
        </div>

        <div className="pkgBody">
          <h3>New York, USA</h3>
          <p className="pkgDays">7 Days / 6 Nights</p>

          <p className="pkgDesc">
            Experience city life, landmarks, Broadway shows and famous streets.
          </p>

          <div className="pkgBottom">
            <span className="pkgRating">★★★★☆</span>
            <a href="#!" className="pkgBtn">Book Now</a>
          </div>
        </div>
      </div>

      <div className="pkgCard">
        <div className="pkgImg">
          <img src="/thailand.jpg" alt="Thailand Package" />
          <span className="pkgPrice">$699</span>
        </div>

        <div className="pkgBody">
          <h3>Bangkok, Thailand</h3>
          <p className="pkgDays">5 Days / 4 Nights</p>

          <p className="pkgDesc">
            Enjoy beaches, nightlife, temples and delicious street food.
          </p>

          <div className="pkgBottom">
            <span className="pkgRating">★★★★★</span>
            <a href="#!" className="pkgBtn">Book Now</a>
          </div>
        </div>
      </div>

      <div className="pkgCard">
        <div className="pkgImg">
          <img src="/mala.jpg" alt="Malaysia Package" />
          <span className="pkgPrice">$749</span>
        </div>

        <div className="pkgBody">
          <h3>Kuala Lumpur, Malaysia</h3>
          <p className="pkgDays">5 Days / 4 Nights</p>

          <p className="pkgDesc">
            Modern city, cultural landmarks and beautiful nature experiences.
          </p>

          <div className="pkgBottom">
            <span className="pkgRating">★★★★☆</span>
            <a href="#!" className="pkgBtn">Book Now</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


<section className="pkgWhy">
  <div className="pkgWhyInner">
    <div className="pkgWhyHead">
      <h2 className="pkgWhyTitle">
        Why Choose Our <span>Packages</span>
      </h2>
      <p className="pkgWhyDesc">
        We offer carefully planned trips with trusted partners, comfortable
        stays, and expert support — so you travel stress-free.
      </p>
    </div>

    <div className="pkgWhyGrid">
      <div className="pkgWhyCard">
        <div className="pkgWhyIcon">✓</div>
        <h3>Best Price Guarantee</h3>
        <p>Transparent pricing with no hidden costs.</p>
      </div>

      <div className="pkgWhyCard">
        <div className="pkgWhyIcon">✓</div>
        <h3>Handpicked Hotels</h3>
        <p>Comfortable stays selected for quality and safety.</p>
      </div>

      <div className="pkgWhyCard">
        <div className="pkgWhyIcon">✓</div>
        <h3>Expert Tour Guides</h3>
        <p>Experienced guides to make your journey smooth.</p>
      </div>

      <div className="pkgWhyCard">
        <div className="pkgWhyIcon">✓</div>
        <h3>24/7 Support</h3>
        <p>Help available anytime before and during your trip.</p>
      </div>
    </div>

    <div className="pkgStatsRow">
      <div className="pkgStat">
        <div className="pkgStatNum">10k+</div>
        <div className="pkgStatLabel">Happy Travelers</div>
      </div>

      <div className="pkgStat">
        <div className="pkgStatNum">120+</div>
        <div className="pkgStatLabel">Trips Completed</div>
      </div>

      <div className="pkgStat">
        <div className="pkgStatNum">30+</div>
        <div className="pkgStatLabel">Top Destinations</div>
      </div>

      <div className="pkgStat">
        <div className="pkgStatNum">4.8</div>
        <div className="pkgStatLabel">Average Rating</div>
      </div>
    </div>
  </div>
</section>


<section className="pkgFaq">
  <div className="pkgFaqInner">
    <div className="pkgFaqHead">
      <h2 className="pkgFaqTitle">
        Packages <span>FAQ</span>
      </h2>
      <p className="pkgFaqDesc">
        Common questions travelers ask before booking our tour packages.
      </p>
    </div>

    <div className="pkgFaqList">
      <details open>
        <summary>What is included in the package price?</summary>
        <p>
          Our packages include accommodation, guided tours, transportation
          during the trip, and basic support. Flights may vary depending on the
          package.
        </p>
      </details>

      <details>
        <summary>Can I customize a package?</summary>
        <p>
          Yes. You can customize destinations, hotels, trip duration, and
          activities according to your preferences.
        </p>
      </details>

      <details>
        <summary>Are packages suitable for families?</summary>
        <p>
          Absolutely. We offer family-friendly packages with safe locations and
          activities suitable for all age groups.
        </p>
      </details>

      <details>
        <summary>How can I make a booking?</summary>
        <p>
          Click the “Book Now” button or contact us directly. Our team will guide
          you through the booking process.
        </p>
      </details>
    </div>
  </div>
</section>

<section className="pkgCTA">
  <div className="pkgCTAOverlay"></div>

  <div className="pkgCTAInner">
    <h2>
      Ready to Book Your <span>Next Trip</span>?
    </h2>
    <p>
      Choose your favorite package today and let us take care of everything.
    </p>

    <div className="pkgCTABtns">
      <a href="/contact" className="pkgCTABtn primary">
        Contact Us
      </a>
      <a href="#packages-list" className="pkgCTABtn dark">
        View Packages
      </a>
    </div>
  </div>
</section>

<Footer />

    </>
  );
}
