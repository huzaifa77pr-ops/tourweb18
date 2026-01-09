import React from 'react'
import "./Gallery.css"
const Gallery = () => {
  return (
    <div>
      <section className="gallery" id="gallery">
  <div className="galleryInner">
    <div className="galleryHead">
      <h2 className="galleryTitle">Trip Gallary</h2>
      <p className="galleryDesc">
        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed <br />
        dianum eirmod tempor invidunt ut labore et dolore magna
      </p>
    </div>

    <div className="galleryGrid">
      <div className="galleryItem big">
        <img src="./man.jpg" alt="gallery" />
        <div className="galleryOverlay">
          <span className="galleryPlus">+</span>
        </div>
      </div>

      <div className="galleryItem">
        <img src="./family.jpg" alt="gallery" />
        <div className="galleryOverlay">
          <span className="galleryPlus">+</span>
        </div>
      </div>

      <div className="galleryItem">
        <img src="./jump.jpg" alt="gallery" />
        <div className="galleryOverlay">
          <span className="galleryPlus">+</span>
        </div>
      </div>

      <div className="galleryItem">
        <img src="./baloons.jpg" alt="gallery" />
        <div className="galleryOverlay">
          <span className="galleryPlus">+</span>
        </div>
      </div>

      <div className="galleryItem">
        <img src="./ship.jpg" alt="gallery" />
        <div className="galleryOverlay">
          <span className="galleryPlus">+</span>
        </div>
      </div>
    </div>
  </div>
</section>
    </div>
  )
}

export default Gallery
