import React from "react";
import Nav from "./Nav";
import "./BlogPage.css";
import Footer from "./Footer";


export default function BlogPage() {
  return (
    <>
      <Nav />

      <div className="blogPage">
        <section className="blogHero">
          <div className="blogHeroOverlay" />
          <div className="blogHeroInner">
            <p className="blogHeroKicker">TRAVEL BLOG</p>
            <h1 className="blogHeroTitle">Our Latest Blog Posts</h1>
            <p className="blogHeroSub">
              Tips, stories, and guides to help you plan your next adventure.
            </p>

            <div className="blogHeroMeta">
              <span className="blogMetaChip">Destinations</span>
              <span className="blogMetaChip">Guides</span>
              <span className="blogMetaChip">Tips</span>
            </div>
          </div>
        </section>
      </div>

<section className="blogSection">
  <div className="blogSectionInner">
    <div className="blogTopBar">
      <div className="blogSearch">
        <span className="blogSearchIcon" aria-hidden="true">⌕</span>
        <input
          className="blogSearchInput"
          type="text"
          placeholder="Search blog posts..."
        />
      </div>

      <div className="blogCats">
        <button className="blogCatBtn active" type="button">All</button>
        <button className="blogCatBtn" type="button">Destinations</button>
        <button className="blogCatBtn" type="button">Guides</button>
        <button className="blogCatBtn" type="button">Tips</button>
      </div>
    </div>

    <div className="blogGrid2">
      <article className="blogCard2">
        <div className="blogCardImg">
          <img src="/b1.jpg" alt="Blog 1" />
          <span className="blogBadge">Destinations</span>
        </div>
        <div className="blogCardBody">
          <div className="blogCardMeta">
            <span>14 June 2023</span>
            <span className="metaDot">•</span>
            <span>By Huzaifa</span>
          </div>
          <h3 className="blogCardTitle">Top 10 Places to Visit in 2026</h3>
          <p className="blogCardText">
            Discover breathtaking destinations for your next trip — beaches,
            mountains, cities and hidden gems.
          </p>
          <a className="blogReadMore" href="#!">Read More →</a>
        </div>
      </article>

      <article className="blogCard2">
        <div className="blogCardImg">
          <img src="/b2.jpg" alt="Blog 2" />
          <span className="blogBadge">Tips</span>
        </div>
        <div className="blogCardBody">
          <div className="blogCardMeta">
            <span>05 May 2023</span>
            <span className="metaDot">•</span>
            <span>By Traveland</span>
          </div>
          <h3 className="blogCardTitle">Travel Packing Checklist (Simple)</h3>
          <p className="blogCardText">
            A practical checklist that saves time and helps you pack smarter for
            any destination.
          </p>
          <a className="blogReadMore" href="#!">Read More →</a>
        </div>
      </article>

      <article className="blogCard2">
        <div className="blogCardImg">
          <img src="/b3.jpg" alt="Blog 3" />
          <span className="blogBadge">Guides</span>
        </div>
        <div className="blogCardBody">
          <div className="blogCardMeta">
            <span>22 April 2023</span>
            <span className="metaDot">•</span>
            <span>By Team</span>
          </div>
          <h3 className="blogCardTitle">How to Plan a Budget Friendly Trip</h3>
          <p className="blogCardText">
            Learn the best ways to save money while still enjoying a premium
            travel experience.
          </p>
          <a className="blogReadMore" href="#!">Read More →</a>
        </div>
      </article>

      <article className="blogCard2">
        <div className="blogCardImg">
          <img src="/b4.jpg" alt="Blog 4" />
          <span className="blogBadge">Destinations</span>
        </div>
        <div className="blogCardBody">
          <div className="blogCardMeta">
            <span>10 March 2023</span>
            <span className="metaDot">•</span>
            <span>By Admin</span>
          </div>
          <h3 className="blogCardTitle">Best Beaches for Family Vacation</h3>
          <p className="blogCardText">
            Family-friendly beaches with safe spots, fun activities and amazing
            views.
          </p>
          <a className="blogReadMore" href="#!">Read More →</a>
        </div>
      </article>

      <article className="blogCard2">
        <div className="blogCardImg">
          <img src="/b5.jpg" alt="Blog 5" />
          <span className="blogBadge">Guides</span>
        </div>
        <div className="blogCardBody">
          <div className="blogCardMeta">
            <span>18 Feb 2023</span>
            <span className="metaDot">•</span>
            <span>By Traveland</span>
          </div>
          <h3 className="blogCardTitle">Solo Travel Safety Tips</h3>
          <p className="blogCardText">
            Simple safety rules and planning tips for solo travelers — travel
            smart and confident.
          </p>
          <a className="blogReadMore" href="#!">Read More →</a>
        </div>
      </article>

      <article className="blogCard2">
        <div className="blogCardImg">
          <img src="/b6.jpg" alt="Blog 6" />
          <span className="blogBadge">Tips</span>
        </div>
        <div className="blogCardBody">
          <div className="blogCardMeta">
            <span>01 Jan 2023</span>
            <span className="metaDot">•</span>
            <span>By Team</span>
          </div>
          <h3 className="blogCardTitle">Best Time to Travel (Seasons Guide)</h3>
          <p className="blogCardText">
            When to visit different destinations for the best weather and
            experiences.
          </p>
          <a className="blogReadMore" href="#!">Read More →</a>
        </div>
      </article>
    </div>
  </div>
</section>


<section className="blogSection3">
  <div className="blogSection3Inner">
    <article className="blogFeatured">
      <div className="blogFeaturedImg">
        <img src="/best.jpg" alt="Featured blog" />
        <span className="featuredBadge">Featured</span>
      </div>

      <div className="blogFeaturedBody">
        <div className="blogCardMeta">
          <span>20 July 2023</span>
          <span className="metaDot">•</span>
          <span>By Traveland</span>
        </div>

        <h2 className="blogFeaturedTitle">
          Complete Guide to Planning Your Dream Vacation
        </h2>

        <p className="blogFeaturedText">
          Planning a vacation can feel overwhelming. This complete guide will
          help you choose destinations, manage budgets, book hotels, and enjoy
          stress-free travel experiences.
        </p>

        <a href="#!" className="blogReadMore">
          Read Full Article →
        </a>
      </div>
    </article>

    <aside className="blogSidebar">
      <div className="sidebarBox">
        <h3 className="sidebarTitle">Recent Posts</h3>

        <div className="recentPost">
          <img src="/fet1.jpg" alt="recent" />
          <div>
            <h4>Travel Packing Checklist</h4>
            <span>05 May 2023</span>
          </div>
        </div>

        <div className="recentPost">
          <img src="/fet2.jpg" alt="recent" />
          <div>
            <h4>Budget Friendly Travel Tips</h4>
            <span>22 April 2023</span>
          </div>
        </div>

        <div className="recentPost">
          <img src="/fet3.jpg" alt="recent" />
          <div>
            <h4>Best Family Vacation Spots</h4>
            <span>10 March 2023</span>
          </div>
        </div>
      </div>

      <div className="sidebarBox">
        <h3 className="sidebarTitle">Popular Tags</h3>
        <div className="tagList">
          <span className="tag">Travel</span>
          <span className="tag">Tour</span>
          <span className="tag">Beach</span>
          <span className="tag">Mountain</span>
          <span className="tag">Budget</span>
          <span className="tag">Guide</span>
        </div>
      </div>
    </aside>
  </div>
</section>


<section className="blogPagination">
  <div className="blogPaginationInner">
    <button className="pageBtn">‹</button>
    <button className="pageBtn active">1</button>
    <button className="pageBtn">2</button>
    <button className="pageBtn">3</button>
    <button className="pageBtn">›</button>
  </div>
</section>

<section className="blogNewsletter">
  <div className="blogNewsletterInner">
    <h2>Subscribe to Our Newsletter</h2>
    <p>
      Get latest travel tips, destination guides and exclusive offers directly
      in your inbox.
    </p>

    <form
      className="newsletterForm"
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        type="email"
        placeholder="Enter your email"
        required
      />
      <button type="submit">Subscribe</button>
    </form>
  </div>
</section>

<Footer />

    </>
  );
}
