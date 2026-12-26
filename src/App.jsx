import { useEffect, useRef, useState } from 'react'
import C from './content.json'
import {
  ArrowRightIcon,
  AwardIcon,
  BandBottomWave,
  BandTopWave,
  BulbIcon,
  CapsuleIcon,
  CardSwoosh,
  CartIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CornerLeafCluster,
  DropletIcon,
  DualLeafIcon,
  EcoCycleIcon,
  FlaskIcon,
  FooterGoldWave,
  GlobeIcon,
  HandshakeIcon,
  HeadsetIcon,
  HeartIcon,
  HeartPulseIcon,
  HeroWave,
  LeafIcon,
  MailIcon,
  MortarIcon,
  PhoneIcon,
  PlayCircleIcon,
  ProductsPackIcon,
  SealCheckIcon,
  SearchIcon,
  ShieldCheckIcon,
  SocialIcon,
  UserIcon,
  UsersIcon,
  WhyConnectors,
} from './Icons.jsx'

const img = (name) => `/img/${name}.jpg`

const CATEGORIES = ['All Products', 'Capsules', 'Powders', 'Oils', 'Supplements']
const NAV_HREFS = ['#home', '#about', '#products', '#trending', '#products', '#contact']
const TREND_ORDER = [4, 5, 6, 1, 2, 3]
const SOCIALS = ['Instagram', 'YouTube', 'Facebook', 'WhatsApp']

const BAND_ICONS = [LeafIcon, SealCheckIcon, FlaskIcon, GlobeIcon]
const HERO_POINT_ICONS = [LeafIcon, FlaskIcon, ShieldCheckIcon]
const STAT_ICONS = [AwardIcon, UsersIcon, ProductsPackIcon, ShieldCheckIcon]

const CATEGORY_ICONS = {
  Capsules: CapsuleIcon,
  Powders: MortarIcon,
  Oils: DropletIcon,
  Supplements: DualLeafIcon,
}

function renderWhyIcon(index) {
  switch (index) {
    case 0:
      return <DualLeafIcon />
    case 1:
      return <ShieldCheckIcon plus />
    case 2:
      return <FlaskIcon />
    case 3:
      return <HeartPulseIcon />
    case 4:
      return <AwardIcon />
    case 5:
      return <BulbIcon />
    case 6:
      return <UsersIcon />
    case 7:
      return <HandshakeIcon />
    default:
      return <EcoCycleIcon />
  }
}

function renderValueIcon(index) {
  switch (index) {
    case 0:
      return <ShieldCheckIcon />
    case 1:
      return <FlaskIcon withLeaf />
    case 2:
      return <UsersIcon />
    case 3:
      return <HandshakeIcon />
    default:
      return <DualLeafIcon />
  }
}

function formatProductName(name) {
  return name.split(/(\bgm\b)/g).map((part, idx) =>
    part === 'gm' ? (
      <span key={idx} className="unit-lower">
        gm
      </span>
    ) : (
      part
    )
  )
}

function SectionHead({ eyebrow, topLeaf = false, a, b, sub }) {
  return (
    <header className="section-head">
      {eyebrow && (
        <span className="eyebrow-pill">
          <LeafIcon filled />
          <span>{eyebrow}</span>
        </span>
      )}
      {topLeaf && (
        <span className="top-leaf" aria-hidden="true">
          <LeafIcon filled />
        </span>
      )}
      <div className="head-row">
        <span className="head-rule" aria-hidden="true" />
        <h2>
          {a} <em>{b}</em>
        </h2>
        <span className="head-rule" aria-hidden="true" />
      </div>
      <p>{sub}</p>
    </header>
  )
}

function ProductCard({ product: [name, price, , pic, isNew], onAdd, liked, onToggleLike }) {
  const [justAdded, setJustAdded] = useState(false)

  const handleAdd = () => {
    onAdd()
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 750)
  }

  return (
    <article className="card product-card">
      <div className="product-media">
        {isNew && <span className="badge-new">New</span>}
        <button
          type="button"
          className={`heart-btn${liked ? ' is-liked' : ''}`}
          aria-label={`Save ${name}`}
          aria-pressed={liked}
          onClick={onToggleLike}
        >
          <HeartIcon filled={liked} />
        </button>
        <img src={img(pic)} alt={name} className={pic === 'fem' ? 'img-fem' : ''} />
      </div>
      <div className="product-body">
        <h3>{formatProductName(name)}</h3>
        <b className="price">₹ {price.toLocaleString('en-IN')}</b>
        <button type="button" className={`btn btn-forest btn-cart${justAdded ? ' is-added' : ''}`} onClick={handleAdd}>
          <CartIcon />
          <span>Add to Cart</span>
        </button>
      </div>
    </article>
  )
}

export default function App() {
  const [cart, setCart] = useState(0)
  const [likedMap, setLikedMap] = useState({})
  const [start, setStart] = useState(0)
  const [cat, setCat] = useState('All Products')
  const [activeNav, setActiveNav] = useState('Home')
  const [productsMenuOpen, setProductsMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [heroFocus, setHeroFocus] = useState(0)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const navMenuRef = useRef(null)
  const searchInputRef = useRef(null)

  useEffect(() => {
    const onDocClick = (e) => {
      if (navMenuRef.current && !navMenuRef.current.contains(e.target)) {
        setProductsMenuOpen(false)
      }
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setProductsMenuOpen(false)
        setSearchOpen(false)
      }
    }
    document.addEventListener('click', onDocClick)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('click', onDocClick)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }, [searchOpen])

  const addToCart = () => setCart((c) => c + 1)
  const toggleLike = (name) =>
    setLikedMap((prev) => ({
      ...prev,
      [name]: !prev[name],
    }))

  const moveCarousel = (delta) =>
    setStart((prev) => (prev + delta + TREND_ORDER.length) % TREND_ORDER.length)

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const shownProducts = C.products.slice(0, 6).filter((p) => {
    const matchCategory = cat === 'All Products' || p[2] === cat
    const matchQuery = !normalizedQuery || p[0].toLowerCase().includes(normalizedQuery)
    return matchCategory && matchQuery
  })

  const selectCategory = (category) => {
    setCat(category)
    setProductsMenuOpen(false)
    setActiveNav('Products')
    const el = document.getElementById('products')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const el = document.getElementById('products')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const handleNewsletter = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  const activeDot = Math.floor(start / 2)

  return (
    <div className="page-shell">
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-left">
            <LeafIcon className="top-leaf-icon" filled />
            {C.topbar.map((item, idx) => (
              <span key={item} className="top-item">
                {idx > 0 && (
                  <span className="bar-sep" aria-hidden="true">
                    |
                  </span>
                )}
                <span>{item}</span>
              </span>
            ))}
          </div>
          <div className="top-bar-right">
            <a href={`tel:${C.phone.replace(/\s+/g, '')}`} className="top-contact-link">
              <PhoneIcon />
              <span>Need Help? {C.phone}</span>
            </a>
            <span className="bar-sep" aria-hidden="true">
              |
            </span>
            <a href={`mailto:${C.email}`} className="top-contact-link">
              <MailIcon />
              <span>{C.email}</span>
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#home"
            className="brand-link"
            aria-label="Avaso Wellbeing"
            onClick={() => setActiveNav('Home')}
          >
            <img src={img('logo')} alt="Avaso Wellbeing" className="brand-logo" />
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-list">
              {C.nav.map((label, i) => {
                const isProducts = label === 'Products'
                const isActive = activeNav === label
                if (isProducts) {
                  return (
                    <li key={label} className="nav-item-dropdown" ref={navMenuRef}>
                      <button
                        type="button"
                        className={`nav-link nav-dropdown-trigger${isActive ? ' is-active' : ''}`}
                        aria-expanded={productsMenuOpen}
                        aria-haspopup="menu"
                        onClick={() => setProductsMenuOpen((o) => !o)}
                      >
                        <span>{label}</span>
                        <ChevronDownIcon className="nav-chevron" />
                      </button>
                      {productsMenuOpen && (
                        <ul className="nav-dropdown-menu" role="menu">
                          {CATEGORIES.map((category) => (
                            <li key={category} role="none">
                              <button
                                type="button"
                                role="menuitem"
                                className={`dropdown-item${cat === category ? ' is-selected' : ''}`}
                                onClick={() => selectCategory(category)}
                              >
                                {category}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  )
                }

                return (
                  <li key={label}>
                    <a
                      href={NAV_HREFS[i]}
                      className={`nav-link${isActive ? ' is-active' : ''}`}
                      onClick={() => setActiveNav(label)}
                    >
                      {label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className={`icon-action${searchOpen ? ' is-open' : ''}`}
              aria-label="Search products"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((o) => !o)}
            >
              <SearchIcon />
            </button>
            <a href="#contact" className="icon-action" aria-label="Account">
              <UserIcon />
            </a>
            <a
              href="#products"
              className="icon-action cart-action"
              aria-label={`Shopping cart, ${cart} items`}
            >
              <CartIcon />
              <span className="cart-badge" aria-live="polite">
                {cart}
              </span>
            </a>
          </div>
        </div>

        {searchOpen && (
          <div className="search-drawer">
            <form className="container search-form" onSubmit={handleSearchSubmit}>
              <SearchIcon className="search-drawer-icon" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                aria-label="Search products"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
              <button type="submit" className="btn btn-forest search-submit">
                Products
              </button>
            </form>
          </div>
        )}
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className={`hero-media hero-shift-${heroFocus}`} aria-hidden="true">
            <img src={img('hero')} alt="" className="hero-img" />
          </div>

          <button
            type="button"
            className="hero-arrow hero-arrow-left"
            aria-label="Previous hero slide"
            onClick={() => setHeroFocus((s) => (s + 3) % 4)}
          >
            <ChevronLeftIcon />
          </button>

          <div className="container hero-inner">
            <div className="hero-copy">
              <span className="hero-pill">
                <LeafIcon className="hero-pill-leaf" filled />
                <span>Natural | Safe | Effective</span>
              </span>
              <h1>
                {C.hero.title} <em>{C.hero.accent}</em>
              </h1>
              <p className="hero-text">{C.hero.text}</p>
              <div className="hero-ctas">
                <a className="btn btn-sun" href="#products">
                  <span>Shop Now</span>
                  <ArrowRightIcon />
                </a>
                <a className="btn btn-ghost" href="#about">
                  <PlayCircleIcon />
                  <span>Our Story</span>
                </a>
              </div>
              <ul className="hero-points">
                {C.hero.points.map((point, idx) => {
                  const Icon = HERO_POINT_ICONS[idx]
                  return (
                    <li key={point}>
                      <span className="hero-point-icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <span>{point}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>

          <button
            type="button"
            className="hero-arrow hero-arrow-right"
            aria-label="Next hero slide"
            onClick={() => setHeroFocus((s) => (s + 1) % 4)}
          >
            <ChevronRightIcon />
          </button>

          <HeroWave />
        </section>

        <section className="page-section trending-section" id="trending">
          <div className="container">
            <SectionHead
              eyebrow="Most Loved Products"
              a="Trending"
              b="Products"
              sub="Our best-selling wellness supplements, trusted by thousands."
            />

            <div className="carousel-wrap">
              <button
                type="button"
                className="carousel-arrow"
                aria-label="Previous products"
                onClick={() => moveCarousel(-1)}
              >
                <ChevronLeftIcon />
              </button>

              <div className="product-grid three-up">
                {[0, 1, 2].map((offset) => {
                  const product = C.products[TREND_ORDER[(start + offset) % TREND_ORDER.length]]
                  const name = product[0]
                  return (
                    <ProductCard
                      key={name}
                      product={product}
                      onAdd={addToCart}
                      liked={!!likedMap[name]}
                      onToggleLike={() => toggleLike(name)}
                    />
                  )
                })}
              </div>

              <button
                type="button"
                className="carousel-arrow"
                aria-label="Next products"
                onClick={() => moveCarousel(1)}
              >
                <ChevronRightIcon />
              </button>
            </div>

            <div className="carousel-dots" role="tablist" aria-label="Trending product pages">
              {[0, 1, 2].map((dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  role="tab"
                  aria-selected={activeDot === dotIdx}
                  aria-label={`Slide ${dotIdx + 1}`}
                  className={`carousel-dot${activeDot === dotIdx ? ' is-active' : ''}`}
                  onClick={() => setStart(dotIdx * 2)}
                />
              ))}
            </div>
          </div>
        </section>

        <div className="why-band-wrap">
          <BandTopWave />
          <div className="why-band">
            <div className="container why-band-inner">
              <span className="band-leaf" aria-hidden="true">
                <LeafIcon filled />
              </span>
              <div className="head-row band-head-row">
                <span className="head-rule band-rule" aria-hidden="true" />
                <h2>Why Avaso</h2>
                <span className="head-rule band-rule" aria-hidden="true" />
              </div>
              <p className="band-intro">{C.whyIntro}</p>
              <ul className="band-points">
                {C.band.map((label, idx) => {
                  const Icon = BAND_ICONS[idx]
                  return (
                    <li key={label}>
                      <span className="band-icon-ring" aria-hidden="true">
                        <Icon />
                      </span>
                      <span>{label}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
          <BandBottomWave />
        </div>

        <section className="page-section why-section" id="about">
          <div className="container">
            <SectionHead topLeaf a="Why" b="Avaso" sub={C.whyIntro} />

            <div className="why-radial">
              <WhyConnectors />

              <ul className="why-col why-col-left">
                {C.why.slice(0, 4).map(([title, desc], idx) => (
                  <li key={title} className="why-pill">
                    <span className="why-icon-tile" aria-hidden="true">
                      {renderWhyIcon(idx)}
                    </span>
                    <div className="why-pill-text">
                      <strong>{title}</strong>
                      <p>{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="why-center">
                <img src={img('why')} alt="Mortar with turmeric and amla" />
              </div>

              <ul className="why-col why-col-right">
                {C.why.slice(4).map(([title, desc], idx) => (
                  <li key={title} className="why-pill">
                    <span className="why-icon-tile" aria-hidden="true">
                      {renderWhyIcon(idx + 4)}
                    </span>
                    <div className="why-pill-text">
                      <strong>{title}</strong>
                      <p>{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="page-section latest-section" id="products">
          <div className="container">
            <SectionHead
              eyebrow="Latest Products"
              a="Latest"
              b="Products"
              sub="Explore our newest additions to the Avaso Wellbeing range."
            />

            <div className="filter-bar" role="group" aria-label="Product categories">
              {CATEGORIES.map((category) => {
                const Icon = CATEGORY_ICONS[category]
                const isSelected = cat === category
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    className={`filter-pill${isSelected ? ' is-active' : ''}`}
                    onClick={() => setCat(category)}
                  >
                    {Icon && <Icon className="filter-icon" />}
                    <span>{category}</span>
                  </button>
                )
              })}
            </div>

            {shownProducts.length > 0 ? (
              <div className="product-grid">
                {shownProducts.map((product) => {
                  const name = product[0]
                  return (
                    <ProductCard
                      key={name}
                      product={product}
                      onAdd={addToCart}
                      liked={!!likedMap[name]}
                      onToggleLike={() => toggleLike(name)}
                    />
                  )
                })}
              </div>
            ) : (
              <p className="empty-state">
                No supplements listed yet. Choose{' '}
                <button
                  type="button"
                  className="empty-reset"
                  onClick={() => {
                    setCat('All Products')
                    setSearchQuery('')
                  }}
                >
                  All Products
                </button>{' '}
                to see the range.
              </p>
            )}
          </div>
        </section>

        <section className="page-section values-section">
          <div className="container">
            <SectionHead
              eyebrow="Our Core Values"
              a="Our Core"
              b="Values"
              sub="The principles that guide everything we do at Avaso Wellbeing."
            />

            <div className="values-grid">
              {C.values.map(([title, desc], idx) => (
                <article className={`card value-card value-card-${idx}`} key={title}>
                  <span className="value-icon-box" aria-hidden="true">
                    {renderValueIcon(idx)}
                  </span>
                  <div className="value-copy">
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                  <div className={`value-art value-art-${idx}`} aria-hidden="true">
                    <img src={img(`v${idx}`)} alt="" />
                  </div>
                  <CardSwoosh />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="page-section stats-section">
          <div className="container">
            <SectionHead
              eyebrow="The Avaso Advantage"
              a="Benefits From Choosing"
              b="The Best"
              sub="A trusted wellness partner for a healthier, happier life."
            />

            <div className="stats-grid">
              {C.stats.map(([value, label], idx) => {
                const Icon = STAT_ICONS[idx]
                return (
                  <div className="card stat-card" key={label}>
                    <span className="stat-icon-circle" aria-hidden="true">
                      <Icon />
                    </span>
                    <b>{value}</b>
                    <span className="stat-label">{label}</span>
                    <CornerLeafCluster className="stat-leaf stat-leaf-bl" />
                    {idx === 3 && <CornerLeafCluster className="stat-leaf stat-leaf-br" />}
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <FooterGoldWave />
        <div className="footer-surface">
          <div className="container footer-grid">
            <div className="footer-brand">
              <img src={img('logo-footer')} alt="Avaso Wellbeing" className="footer-logo" />
              <p className="footer-about">{C.about}</p>
              <div className="social-row">
                {SOCIALS.map((name) => (
                  <a key={name} href="#contact" className="social-btn" aria-label={name}>
                    <SocialIcon name={name} />
                  </a>
                ))}
              </div>
            </div>

            <div className="footer-col">
              <h3>Company</h3>
              <ul>
                {C.company.map((item) => (
                  <li key={item}>
                    <a
                      href={
                        item === 'About Us'
                          ? '#about'
                          : item === 'Products'
                            ? '#products'
                            : item === 'Shopping'
                              ? '#trending'
                              : item === 'Contact Us'
                                ? '#contact'
                                : '#home'
                      }
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h3>Other Information</h3>
              <ul>
                {C.info.map((item) => (
                  <li key={item}>
                    <a href="#home">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-newsletter">
              <div className="newsletter-heading">
                <MailIcon className="newsletter-mail-icon" />
                <h3>Subscribe to our Newsletter</h3>
              </div>
              <p className="newsletter-desc">
                Be the first to receive wellness tips, new product updates and exclusive offers from
                Avaso Wellbeing.
              </p>
              <form className="newsletter-form" onSubmit={handleNewsletter}>
                <MailIcon className="input-mail-icon" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (subscribed) setSubscribed(false)
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                />
                <button type="submit" className="btn btn-orange newsletter-submit">
                  <span>{subscribed ? 'Subscribed' : 'Subscribe Now'}</span>
                  <ArrowRightIcon />
                </button>
              </form>
              <div className="customer-care">
                <span className="care-label">
                  <HeadsetIcon />
                  <span>Customer Care</span>
                </span>
                <span className="care-sep" aria-hidden="true">
                  |
                </span>
                <a href={`tel:${C.care.replace(/\s+/g, '')}`} className="care-phone">
                  <span className="care-wa-circle" aria-hidden="true">
                    <SocialIcon name="WhatsApp" />
                  </span>
                  <span>{C.care}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="copyright-strip">
          <div className="container copyright-inner">
            <span className="copy-rule" aria-hidden="true" />
            <LeafIcon className="copy-leaf" filled />
            <p>© 2024 Avaso Wellbeing. All Rights Reserved.</p>
            <LeafIcon className="copy-leaf copy-leaf-flip" filled />
            <span className="copy-rule" aria-hidden="true" />
          </div>
        </div>
      </footer>
    </div>
  )
}
