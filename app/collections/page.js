import LegacyScripts from "../LegacyScripts";

export const metadata = {
  title: "Collections | Saree Elegance",
  description:
    "Explore our saree collections, including silk, cotton, Banarasi and bridal sarees. Find the perfect saree for every occasion.",
};

export default function Collections() {
  return (
    <>
<div id="site-header"></div>

    <main>

        {/* Collections Page Heading */}
        <section className="page-hero">
            <div className="container">
                <p className="crumbs">
                    <a href="index.html">Home</a> / Collections
                </p>

                <h1>Our Saree <em>Collections</em></h1>

                <p>
                    Discover beautiful sarees for every occasion.
                    From traditional handlooms to elegant designer collections.
                </p>
            </div>
        </section>

        {/* Collections and Products */}
        <section className="collections">
            <div className="container shop-layout">

                {/* Sidebar Filters */}
                <aside className="filters" aria-label="Product filters">

                    <div className="filter-group">
                        <h4>Categories</h4>

                        <div
                            className="tabs"
                            id="tabs"
                            role="tablist"
                            aria-label="Saree categories">
                        </div>
                    </div>

                    <div className="filter-group">
                        <h4>Price Range</h4>

                        <select
                            id="price-filter"
                            className="filter-select"
                            aria-label="Filter sarees by price">

                            <option value="all">All prices</option>
                            <option value="0-2000">Under ₹2,000</option>
                            <option value="2000-4000">₹2,000 – ₹4,000</option>
                            <option value="4000-8000">₹4,000 – ₹8,000</option>
                            <option value="8000-999999">Above ₹8,000</option>

                        </select>
                    </div>

                    <button className="link-btn" data-clear-filters>
                        Clear all filters
                    </button>

                </aside>

                {/* Main Product Section */}
                <div className="shop-main">

                    {/* Category Introduction */}
                    <div className="cat-intro" id="cat-intro">

                        <h3 id="cat-title">All Sarees</h3>

                        <p id="cat-tag">
                            Our complete range of handpicked sarees
                        </p>

                    </div>

                    {/* Sorting and Product Count */}
                    <div className="toolbar">

                        <p className="result-count" id="result-count"></p>

                        <label className="select">
                            <span>Sort by</span>

                            <select id="sort">
                                <option value="featured">Featured</option>
                                <option value="low">Price: Low to High</option>
                                <option value="high">Price: High to Low</option>
                                <option value="rating">Top Rated</option>
                                <option value="name">Name: A to Z</option>
                            </select>
                        </label>

                    </div>

                    {/* Products are loaded using JavaScript */}
                    <div className="grid" id="product-grid"></div>

                    {/* Empty Search Results */}
                    <div className="empty" id="empty" hidden>

                        <div className="empty-icon">🔍</div>

                        <h3>No sarees found</h3>

                        <p>
                            Try a different search or clear the filters.
                        </p>

                        <button className="btn btn-primary" id="clear-filters">
                            Clear Filters
                        </button>

                    </div>

                    {/* Recently Viewed Products */}
                    <div className="recent" id="recent" hidden>

                        <div className="recent-head">
                            <h3>Recently Viewed</h3>

                            <button className="link-btn" data-clearrecent>
                                Clear
                            </button>
                        </div>

                        <div className="recent-grid" id="recent-grid"></div>

                    </div>

                </div>

            </div>
        </section>

    </main>

    <div id="site-footer"></div>

    <div id="overlay-root"></div>

      <LegacyScripts page="collections" />
    </>
  );
}