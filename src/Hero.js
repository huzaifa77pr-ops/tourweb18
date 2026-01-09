import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="heroOverlay" />
      <div className="heroContent">
        <h1 className="heroTitle">
          Explore The World <br />
          with <span className="accent">Traveland</span>
        </h1>

        <p className="heroDesc">
          Travel with us
        </p>

        <button className="cta">Book Now</button>
      </div>
    </section>
  );
}
