import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { gsap } from "gsap";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronDown,
  ChevronRight,
  Menu,
  Minus,
  Pause,
  Plus,
  Play,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { categories, formatPrice, products } from "./data/products.js";
import "./styles.css";

function readSavedBag() {
  try {
    return JSON.parse(localStorage.getItem("saundarya-bag") || "{}");
  } catch {
    return {};
  }
}

function Mark() {
  return (
    <span className="mark" aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <path d="M20 4c5.2 5.2 5.2 10.1 0 13.7C14.8 14.1 14.8 9.2 20 4Z" />
        <path d="M36 20c-5.2 5.2-10.1 5.2-13.7 0C25.9 14.8 30.8 14.8 36 20Z" />
        <path d="M20 36c-5.2-5.2-5.2-10.1 0-13.7 5.2 3.6 5.2 8.5 0 13.7Z" />
        <path d="M4 20c5.2-5.2 10.1-5.2 13.7 0C14.1 25.2 9.2 25.2 4 20Z" />
        <circle cx="20" cy="20" r="2.3" />
      </svg>
    </span>
  );
}

const ritualCards = [
  {
    category: "Face",
    title: "Start with the essentials.",
    detail: "Cleanse. Treat. Keep it simple.",
    productId: "daily-cleanser",
  },
  {
    category: "Body",
    title: "Make room to reset.",
    detail: "A softer, slower kind of everyday.",
    productId: "body-wash",
  },
  {
    category: "Hair",
    title: "Care, down to the roots.",
    detail: "Thoughtful care for scalp and beard.",
    productId: "scalp-beard-oil",
  },
];

const beautyFilms = [
  {
    id: "the-texture",
    chapter: "Texture",
    title: "Care has a texture.",
    description: "A close-up of the little details that make a routine feel like yours.",
    source: "https://www.pexels.com/download/video/6693869/",
    poster: "https://images.pexels.com/videos/6693869/free-video-6693869.jpg?auto=compress&cs=tinysrgb&w=1600",
    creator: "Monstera Production",
    page: "https://www.pexels.com/video/high-angle-shot-of-cosmetic-bottles-6693869/",
  },
  {
    id: "the-ritual",
    chapter: "Ritual",
    title: "A moment to come back to you.",
    description: "Simple products, slow gestures, a few minutes that are yours.",
    source: "https://www.pexels.com/download/video/4351020/",
    poster: "https://images.pexels.com/videos/4351020/free-video-4351020.jpg?auto=compress&cs=tinysrgb&w=1600",
    creator: "KoolShooters",
    page: "https://www.pexels.com/video/cream-patches-skin-care-face-care-4351020/",
  },
  {
    id: "the-everyday-edit",
    chapter: "Everyday care",
    title: "Keep the good things close.",
    description: "An everyday edit for the routines you come back to.",
    source: "https://www.pexels.com/download/video/7317447/",
    poster: "https://images.pexels.com/videos/7317447/free-video-7317447.jpg?auto=compress&cs=tinysrgb&w=1600",
    creator: "Angela Roma",
    page: "https://www.pexels.com/video/hand-bottles-white-lotion-7317447/",
  },
];

function ProductCard({ product, onAdd, added }) {
  const cardRef = useRef(null);

  function moveCard(y) {
    if (!cardRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.to(cardRef.current, { y, duration: 0.24, ease: "power2.out", overwrite: true });
  }

  return (
    <article
      ref={cardRef}
      className="product-card"
      onMouseEnter={() => moveCard(-2)}
      onMouseLeave={() => moveCard(0)}
    >
      <div className="product-card__photo m-zoom">
        <img
          src={product.image}
          alt={product.alt}
          width="900"
          height="900"
          loading="lazy"
          data-source="stand-in"
          data-subject={`${product.category.toLowerCase()} care packaging`}
          style={{ objectPosition: product.imagePosition }}
        />
        <span className="product-card__type">{product.category}</span>
      </div>
      <div className="product-card__details">
        <div className="product-card__name-line">
          <h3>{product.name}</h3>
          <span>{product.size}</span>
        </div>
        <div className="product-card__buy-line">
          <span className="product-card__price">{formatPrice(product.price)}</span>
          <button
            className={`add-button${added ? " is-added" : ""}`}
            type="button"
            onClick={() => onAdd(product.id)}
            aria-label={`${added ? "Add another" : "Add"} ${product.name} to bag`}
          >
            {added ? <Check size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
            <span>{added ? "Added" : "Add to bag"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

function RitualDeck({ activeCategory, onHoverCategory, onChooseCategory }) {
  return (
    <section className="section ritual-deck-section" id="edits" aria-labelledby="edits-title">
      <div className="wrap">
        <div className="ritual-deck-heading">
          <div>
            <p className="eyebrow">The Saundarya edit</p>
            <h2 id="edits-title">Good skin is personal.</h2>
          </div>
          <p>Find your kind of care.<br />Start wherever you are.</p>
        </div>
        <div className="ritual-deck" role="group" aria-label="Choose a care category">
          {ritualCards.map((card, index) => {
            const product = products.find((item) => item.id === card.productId);
            const active = activeCategory === card.category;
            return (
              <button
                className={`ritual-card${active ? " is-active" : ""}`}
                key={card.category}
                type="button"
                aria-pressed={active}
                onMouseEnter={() => onHoverCategory(card.category)}
                onFocus={() => onHoverCategory(card.category)}
                onClick={() => onChooseCategory(card.category)}
              >
                <img src={product.image} alt="" width="1000" height="1200" loading="lazy" />
                <span className="ritual-card__shade" aria-hidden="true" />
                <span className="ritual-card__meta"><span>0{index + 1}</span><span>{card.category} care</span></span>
                <span className="ritual-card__body">
                  <span className="ritual-card__title">{card.title}</span>
                  <span className="ritual-card__detail">{card.detail}</span>
                  <span className="ritual-card__action">Explore the edit <ArrowRight size={16} aria-hidden="true" /></span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="ritual-deck-note">Face <span>·</span> body <span>·</span> hair — care for every kind of day.</p>
      </div>
    </section>
  );
}

function BeautyFilmGallery({ onShopCollection }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [clipUnavailable, setClipUnavailable] = useState(false);
  const videoRef = useRef(null);
  const film = beautyFilms[index];

  function changeFilm(nextIndex) {
    setPlaying(false);
    setClipUnavailable(false);
    setIndex((current) => (nextIndex + beautyFilms.length) % beautyFilms.length);
  }

  async function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      video.pause();
      return;
    }
    try {
      await video.play();
    } catch {
      setClipUnavailable(true);
    }
  }

  return (
    <section className="section media-section" id="films" aria-labelledby="films-title">
      <div className="wrap">
        <div className="media-section__heading">
          <div>
            <p className="eyebrow">A closer look</p>
            <h2 id="films-title">Beauty, in motion.</h2>
          </div>
          <p>Small rituals. Good textures.<br />A little room to breathe.</p>
        </div>
        <div className="film-player">
          <div className="film-player__screen">
            <video
              key={film.id}
              ref={videoRef}
              src={film.source}
              poster={film.poster}
              preload="none"
              muted
              playsInline
              loop
              aria-label={`${film.chapter} beauty film: ${film.title}`}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={() => setClipUnavailable(true)}
            />
            {!clipUnavailable && (
              <button
                className="film-player__toggle"
                type="button"
                onClick={togglePlayback}
                aria-label={playing ? `Pause ${film.title}` : `Play ${film.title}`}
              >
                {playing ? <Pause size={20} fill="currentColor" aria-hidden="true" /> : <Play size={20} fill="currentColor" aria-hidden="true" />}
              </button>
            )}
            {clipUnavailable && (
              <div className="film-player__fallback" role="status">
                <p>This clip can’t load right now.</p>
                <a href={film.page} target="_blank" rel="noreferrer">View the film on Pexels <ArrowRight size={15} aria-hidden="true" /></a>
              </div>
            )}
            <span className="film-player__label">{film.chapter} / the beauty edit</span>
          </div>
          <div className="film-player__copy" aria-live="polite">
            <p className="eyebrow">0{index + 1} — {film.chapter}</p>
            <h3>{film.title}</h3>
            <p>{film.description}</p>
            <button className="media-shop-link" type="button" onClick={onShopCollection}>
              Shop the collection <ArrowRight size={16} aria-hidden="true" />
            </button>
            <div className="film-player__controls">
              <span className="film-player__count">0{index + 1}<span> / 0{beautyFilms.length}</span></span>
              <div className="film-player__arrows">
                <button type="button" onClick={() => changeFilm(index - 1)} aria-label="Previous beauty film">
                  <ChevronLeft size={19} aria-hidden="true" />
                </button>
                <button type="button" onClick={() => changeFilm(index + 1)} aria-label="Next beauty film">
                  <ChevronRight size={19} aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="film-player__progress" role="group" aria-label="Choose a beauty film">
              {beautyFilms.map((item, itemIndex) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Show film ${itemIndex + 1}: ${item.title}`}
                  aria-pressed={itemIndex === index}
                  className={itemIndex === index ? "is-active" : ""}
                  onClick={() => changeFilm(itemIndex)}
                />
              ))}
            </div>
          </div>
        </div>
        <p className="media-section__note">
          Editorial films by <a href={film.page} target="_blank" rel="noreferrer">{film.creator} on Pexels</a>.
          &nbsp;Saundarya product films coming soon.
        </p>
      </div>
    </section>
  );
}

function BagDrawer({ bag, onClose, onQuantity }) {
  const items = products.filter((product) => bag[product.id] > 0);
  const total = items.reduce((sum, product) => sum + product.price * bag[product.id], 0);
  const drawerRef = useRef(null);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const animation = gsap.fromTo(
      drawer,
      { x: 28, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.38, ease: "power3.out" },
    );
    return () => animation.kill();
  }, []);

  return (
    <div className="drawer-backdrop" onMouseDown={onClose}>
      <aside
        ref={drawerRef}
        className="bag-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="bag-drawer__head">
          <div>
            <p className="eyebrow">Your edit</p>
            <h2 id="bag-title">Shopping bag</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close shopping bag">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        {items.length ? (
          <>
            <ul className="bag-items">
              {items.map((product) => (
                <li className="bag-item" key={product.id}>
                  <img src={product.image} alt="" width="88" height="88" />
                  <div className="bag-item__body">
                    <div className="bag-item__top">
                      <div>
                        <h3>{product.name}</h3>
                        <p>{product.size}</p>
                      </div>
                      <span>{formatPrice(product.price * bag[product.id])}</span>
                    </div>
                    <div className="quantity-control" aria-label={`Quantity for ${product.name}`}>
                      <button type="button" onClick={() => onQuantity(product.id, -1)} aria-label={`Remove one ${product.name}`}>
                        <Minus size={13} aria-hidden="true" />
                      </button>
                      <span aria-live="polite">{bag[product.id]}</span>
                      <button type="button" onClick={() => onQuantity(product.id, 1)} aria-label={`Add one ${product.name}`}>
                        <Plus size={13} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="bag-drawer__foot">
              <div className="subtotal-line"><span>Subtotal</span><strong>{formatPrice(total)}</strong></div>
              <button className="btn btn--secondary bag-continue" type="button" onClick={onClose}>
                Continue shopping <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </>
        ) : (
          <div className="bag-empty">
            <span className="bag-empty__icon"><ShoppingBag size={22} aria-hidden="true" /></span>
            <h3>Your bag is empty.</h3>
            <p>Add a product to start your routine.</p>
            <button className="btn btn--primary" type="button" onClick={onClose}>Shop the collection</button>
          </div>
        )}
      </aside>
    </div>
  );
}

export function App() {
  const [category, setCategory] = useState("All products");
  const [activeRitual, setActiveRitual] = useState("Face");
  const [sort, setSort] = useState("featured");
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [bag, setBag] = useState(readSavedBag);
  const [lastAdded, setLastAdded] = useState("");
  const [notice, setNotice] = useState("");
  const heroRef = useRef(null);
  const heroImageRef = useRef(null);
  const productGridRef = useRef(null);
  const hasMountedGridRef = useRef(false);
  const searchRef = useRef(null);
  const noticeTimer = useRef(null);

  useEffect(() => {
    localStorage.setItem("saundarya-bag", JSON.stringify(bag));
  }, [bag]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const elements = hero.querySelectorAll("[data-hero-enter]");
    const timeline = gsap.timeline();
    timeline.fromTo(heroImageRef.current, { scale: 1.065, opacity: 0.55 }, { scale: 1, opacity: 1, duration: 1.25, ease: "power2.out" }, 0);
    timeline.fromTo(elements, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.78, stagger: 0.1, ease: "power3.out" }, 0.16);
    return () => timeline.kill();
  }, []);

  useEffect(() => {
    const grid = productGridRef.current;
    if (!grid) return undefined;
    if (!hasMountedGridRef.current) {
      hasMountedGridRef.current = true;
      return undefined;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const cards = grid.querySelectorAll(".product-card");
    if (!cards.length) return undefined;
    const animation = gsap.fromTo(cards, { y: 12, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: 0.38,
      stagger: 0.045,
      ease: "power2.out",
      overwrite: true,
    });
    return () => animation.kill();
  }, [category, sort]);

  useEffect(() => {
    const moduleScript = document.createElement("script");
    moduleScript.type = "module";
    moduleScript.src = "/assets/moments/moments.js";
    document.head.append(moduleScript);
    return () => moduleScript.remove();
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setBagOpen(false);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => () => window.clearTimeout(noticeTimer.current), []);

  const bagCount = Object.values(bag).reduce((sum, quantity) => sum + quantity, 0);
  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesCategory = category === "All products" || product.category === category;
      const matchesSearch = !query || `${product.name} ${product.category}`.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
    if (sort === "price-low") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "price-high") return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [category, search, sort]);

  function addToBag(id) {
    const product = products.find((item) => item.id === id);
    setBag((current) => ({ ...current, [id]: (current[id] || 0) + 1 }));
    setLastAdded(id);
    setNotice(`${product.name} added to your bag`);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(".bag-count", { scale: 0.72 }, { scale: 1, duration: 0.35, ease: "back.out(2)" });
    }
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => {
      setLastAdded("");
      setNotice("");
    }, 1800);
  }

  function changeQuantity(id, delta) {
    setBag((current) => {
      const next = { ...current };
      const quantity = (next[id] || 0) + delta;
      if (quantity <= 0) delete next[id];
      else next[id] = quantity;
      return next;
    });
  }

  function chooseCategory(value) {
    setCategory(value);
    setActiveRitual(value === "All products" ? "Face" : value);
    setMobileOpen(false);
    document.getElementById("shop")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  }

  const selectedCrumb = category === "All products" ? "All products" : `${category} care`;

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="announcement"><span>Face · body · hair</span><span className="announcement__right">Care that feels like your own</span></div>
      <header className={`nav${mobileOpen ? " is-open" : ""}`}>
        <div className="wrap nav__bar">
          <a className="nav__logo" href="#top" aria-label="Saundarya home">
            <Mark /><span>Saundarya</span>
          </a>
          <nav className="nav__links" aria-label="Shop categories">
            {categories.map((item) => (
              <a
                key={item}
                className="nav__link"
                href="#shop"
                aria-current={category === item ? "page" : undefined}
                onClick={() => chooseCategory(item)}
              >
                {item === "All products" ? "Shop" : item}
              </a>
            ))}
            <a className="nav__link nav__films" href="#films" onClick={() => setMobileOpen(false)}>Films</a>
            <a className="nav__link nav__journal" href="#ritual" onClick={() => setMobileOpen(false)}>The ritual</a>
          </nav>
          <div className="nav__actions">
            <button className="icon-button search-toggle" type="button" onClick={() => setSearchOpen((open) => !open)} aria-label={searchOpen ? "Close product search" : "Search products"} aria-expanded={searchOpen}>
              {searchOpen ? <X size={19} aria-hidden="true" /> : <Search size={19} aria-hidden="true" />}
            </button>
            <button className="bag-button" type="button" onClick={() => setBagOpen(true)} aria-label={`Open shopping bag, ${bagCount} items`}>
              <ShoppingBag size={18} aria-hidden="true" /><span>Bag</span><span className="bag-count">{bagCount}</span>
            </button>
            <a className="btn btn--primary nav-shop" href="#shop" onClick={() => chooseCategory("All products")}>Shop the collection</a>
          </div>
          <button className="nav__toggle" type="button" onClick={() => setMobileOpen((open) => !open)} aria-expanded={mobileOpen} aria-label={mobileOpen ? "Close menu" : "Open menu"}>
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <main id="main-content">
        <section className="hero hero--photo" id="top" data-calm="left" aria-labelledby="hero-title" ref={heroRef}>
          <img
            ref={heroImageRef}
            className="hero__bg"
            src="https://images.unsplash.com/photo-1613803745799-ba6c10aace85?auto=format&fit=crop&w=2200&q=88"
            alt="A dropper bottle and cream jar arranged on a bright surface"
            width="2200"
            height="1500"
            fetchPriority="high"
            data-source="stand-in"
            data-subject="skincare products"
            style={{ "--ly-pos": "64% 50%", "--ly-pos-phone": "68% 50%" }}
          />
          <div className="wrap">
            <div className="hero-text">
              <div className="hero__text">
                <p className="hero__kicker" data-hero-enter><span className="dot" aria-hidden="true" />Face · body · hair</p>
                <h1 id="hero-title" data-hero-enter>Skincare for every body</h1>
                <p className="hero__lead" data-hero-enter>Face, body and hair care for routines of all kinds, across every gender and every day.</p>
                <div className="btn-row" data-hero-enter>
                  <a className="btn btn--primary" href="#shop" onClick={() => chooseCategory("All products")}>Shop the collection <ArrowRight size={16} aria-hidden="true" /></a>
                  <a className="btn btn--secondary" href="#ritual">See the ritual <ArrowDown size={15} aria-hidden="true" /></a>
                </div>
                <p className="hero__signature" data-hero-enter><span>01</span> A considered edit for the everyday.</p>
              </div>
            </div>
          </div>
        </section>

        <RitualDeck
          activeCategory={activeRitual}
          onHoverCategory={setActiveRitual}
          onChooseCategory={chooseCategory}
        />
        <BeautyFilmGallery onShopCollection={() => chooseCategory("All products")} />

        <section className="section shop-section" id="shop" aria-labelledby="shop-title" style={{ "--h": 1 }}>
          <div className="wrap">
            <div className="shop-topline">
              <nav aria-label="Breadcrumb">
                <ol className="breadcrumbs">
                  <li><a href="#top">Home</a></li>
                  <li aria-hidden="true">/</li>
                  <li><a href="#shop" onClick={() => setCategory("All products")}>Shop</a></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">{selectedCrumb}</li>
                </ol>
              </nav>
              <span className="product-total">{visibleProducts.length.toString().padStart(2, "0")} products</span>
            </div>
            <div className="shop-heading-row">
              <div className="section-head">
                <p className="eyebrow">The collection</p>
                <h2 id="shop-title">The everyday collection.</h2>
                <p className="shop-intro">A considered edit for face, body and hair.</p>
              </div>
              <div className="shop-tools">
                <div className="category-tabs" role="group" aria-label="Filter products by category">
                  {categories.map((item) => (
                    <button
                      type="button"
                      key={item}
                      className={`category-tab${category === item ? " is-active" : ""}`}
                      aria-pressed={category === item}
                        onClick={() => { setCategory(item); setActiveRitual(item === "All products" ? "Face" : item); }}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <label className="sort-control">
                  <span>Sort by</span>
                  <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products">
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: low to high</option>
                    <option value="price-high">Price: high to low</option>
                  </select>
                  <ChevronDown size={14} aria-hidden="true" />
                </label>
              </div>
            </div>
            {searchOpen && (
              <div className="search-row">
                <Search size={18} aria-hidden="true" />
                <label className="visually-hidden" htmlFor="product-search">Search the collection</label>
                <input
                  ref={searchRef}
                  id="product-search"
                  type="search"
                  placeholder="Search the collection"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
                {search && <button type="button" onClick={() => setSearch("")} aria-label="Clear product search"><X size={16} aria-hidden="true" /></button>}
              </div>
            )}
            {visibleProducts.length ? (
              <div className="goods-grid" ref={productGridRef}>
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onAdd={addToBag} added={lastAdded === product.id} />
                ))}
              </div>
            ) : (
              <div className="no-products">
                <p>No products match that search.</p>
                <button className="link" type="button" onClick={() => { setSearch(""); setCategory("All products"); }}>Show all products <ArrowRight size={15} aria-hidden="true" /></button>
              </div>
            )}
          </div>
        </section>

        <section className="section ritual-section" id="ritual" aria-labelledby="ritual-title" style={{ "--h": 1 }}>
          <div className="wrap grid grid--top">
            <div className="ritual-copy span-5">
              <p className="eyebrow">A simple place to start</p>
              <h2 id="ritual-title">Face care, in three steps.</h2>
              <p>Start with a cleanse, follow with serum, then finish with moisturiser. Keep the routine that feels right for your skin.</p>
              <a className="link" href="#shop" onClick={() => chooseCategory("Face")}>Shop face care <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
            <figure className="develop span-6 start-7" data-moment="picture-develops" data-moment-opts='{"look":"film","duration":1600}' style={{ aspectRatio: "1.2 / 1" }}>
              <img
                src="https://images.unsplash.com/photo-1673482211560-01ce35700c24?auto=format&fit=crop&w=1600&q=84"
                alt="A white skincare bottle on a soft blush surface"
                width="1600"
                height="1200"
                loading="lazy"
                data-source="stand-in"
                data-subject="skincare bottle"
              />
            </figure>
          </div>
        </section>
      </main>

      <footer className="footer closing" id="footer" aria-labelledby="close-title">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <p className="eyebrow">Saundarya</p>
              <h2 id="close-title">Find your everyday care.</h2>
            </div>
            <a className="btn btn--primary btn--xl" href="#shop" onClick={() => chooseCategory("All products")}>
              Shop the collection <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="closing__links">
            <div className="footer-grid">
              <div className="footer-brand">
                <a className="nav__logo" href="#top"><Mark /><span>Saundarya</span></a>
                <p>Face, body and hair care.</p>
              </div>
              <div className="footer__col">
                <h3>Shop</h3>
                <ul>
                  <li><a href="#shop" onClick={() => chooseCategory("Face")}>Face care</a></li>
                  <li><a href="#shop" onClick={() => chooseCategory("Body")}>Body care</a></li>
                  <li><a href="#shop" onClick={() => chooseCategory("Hair")}>Hair care</a></li>
                </ul>
              </div>
              <div className="footer__col">
                <h3>Follow your routine</h3>
                <ul>
                  <li><a href="#ritual">The ritual</a></li>
                  <li><button type="button" onClick={() => setSearchOpen(true)}>Search products</button></li>
                  <li><button type="button" onClick={() => setBagOpen(true)}>Open your bag</button></li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>© 2026 Saundarya</span>
              <span className="media-credits"><a className="photo-credit" href="https://unsplash.com" target="_blank" rel="noreferrer">Photographs via Unsplash</a><span> · </span><a className="photo-credit" href="https://www.pexels.com" target="_blank" rel="noreferrer">Films via Pexels</a></span>
            </div>
          </div>
        </div>
      </footer>

      {bagOpen && <BagDrawer bag={bag} onClose={() => setBagOpen(false)} onQuantity={changeQuantity} />}
      <div className={`live-notice${notice ? " is-visible" : ""}`} role="status" aria-live="polite">
        <Check size={16} aria-hidden="true" /><span>{notice}</span>
      </div>
    </>
  );
}

const appRoot = typeof document === "undefined" ? null : document.getElementById("root");
if (appRoot) createRoot(appRoot).render(<App />);
