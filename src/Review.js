import React, { useState } from "react";
import "./Review.css";

export default function Review() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonialsInner">
        <div className="testimonialsHead">
          <h2 className="testimonialsTitle">Testimonials</h2>
          <p className="testimonialsDesc">
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed <br />
            dianum eirmod tempor invidunt ut labore et dolore magna
          </p>
        </div>

        <TestimonialSlider />
      </div>
    </section>
  );
}

function TestimonialSlider() {
  const slides = [
    {
      name: "Samad",
      role: "Nomad",
      img: "/m1.jpg",
      text:
        "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo dolores ea rebum stet clita kasd gubergren sea.",
    },
    {
      name: "Salman",
      role: "Professional",
      img: "/m2.jpg",
      text:
        "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo dolores ea rebum stet clita kasd gubergren sea.",
    },
    {
      name: "Danish",
      role: "Traveler",
      img: "/m3.jpg",
      text:
        "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.",
    },
    {
      name: "Mirza",
      role: "Explorer",
      img: "/m4.jpg",
      text:
        "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.",
    },
    {
      name: "Salman",
      role: "Nomad",
      img: "/m2.jpg",
      text:
        "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna.",
    },
  ];

  // 4 dots (same like your UI)
  const totalDots = 4;

  const [page, setPage] = useState(0);

  // 2 cards visible; pages move 1-by-1 like your earlier logic
  const start = page;
  const visible = slides.slice(start, start + 2);

  return (
    <>
      <div className="testimonialSlider">
        {visible.map((item, idx) => (
          <div className="tCard" key={idx}>
            <div className="tTop">
              <img className="tAvatar" src={item.img} alt={item.name} />
              <div className="tQuotes" aria-hidden="true">
                <span>❝</span>
                <span>❞</span>
              </div>
            </div>

            <h3 className="tName">{item.name}</h3>
            <div className="tRole">{item.role}</div>

            <p className="tText">{item.text}</p>
          </div>
        ))}
      </div>

      <div className="tDots">
        {Array.from({ length: totalDots }).map((_, i) => (
          <button
            key={i}
            type="button"
            className={page === i ? "dot active" : "dot"}
            onClick={() => setPage(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </>
  );
}
