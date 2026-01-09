import React from 'react'
import "./Blog.css"
const Blog = () => {
  return (
    <div>
      <section className="blog" id="blog">
  <div className="blogInner">
    <div className="blogHead">
      <h2 className="blogTitle">Recent Blog Post</h2>
      <p className="blogDesc">
        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed <br />
        dianum eirmod tempor invidunt ut labore et dolore magna
      </p>
    </div>

    <div className="blogGrid">
      <article className="blogBig">
        <div className="blogBigImg">
          <img src="./climb.jpg" alt="Blog main" />
        </div>

        <div className="blogMeta">
          <span>Posted by: <b>Michele Smith</b></span>
          <span className="dotSep">•</span>
          <span>14 June 2023</span>
        </div>

        <h3 className="blogBigH">
          Tonumy eirmod tempor invidunt ut labore et dolore magn aaliq yam erat,
          sed diam voluptua.
        </h3>

        <p className="blogBigP">
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy
          eirmod tempor invidunt ut labore et dolore magna aliquyam erat.
        </p>

        <a className="blogRead" href="#blog">Read More</a>
      </article>

      <div className="blogSide">
        <article className="blogSmall">
          <div className="blogSmallImg">
            <img src="./water.jpg" alt="Blog 1" />
          </div>

          <div className="blogSmallBody">
            <h4>Tonumy eirmod temporinvi unt ut labore et dolore</h4>
            <p>
              Lorem ipsum dolor sit ametcon setetur sadipscing elitr,
              sed diam nonumy eirmod tempor
            </p>
            <a className="blogRead" href="#blog">Read More</a>
          </div>
        </article>

        <article className="blogSmall">
          <div className="blogSmallImg">
            <img src="./hills.jpg" alt="Blog 2" />
          </div>

          <div className="blogSmallBody">
            <h4>Tonumy eirmod temporinvi unt ut labore et dolore</h4>
            <p>
              Lorem ipsum dolor sit ametcon setetur sadipscing elitr,
              sed diam nonumy eirmod tempor
            </p>
            <a className="blogRead" href="#blog">Read More</a>
          </div>
        </article>
      </div>
    </div>
  </div>
</section>
    </div>
  )
}

export default Blog
