import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import logo from '../assets/te-llevo-peru-opcion-2.svg';
import './styles.css';

const STORE_URL = 'https://kafkatech.online/accesorios-kafka/stores?id=16';
const PHONE_NUMBER = '51942432853';
const PHONE_LABEL = '+51 942 432 853';
const WHATSAPP_MESSAGE = 'Hola, llegué desde la página web de Te Llevo Perú. Me gustaría conocer más sobre sus dulces tradicionales y realizar un pedido.';
const WHATSAPP_URL = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const navigation = [
  ['Inicio', '#inicio'],
  ['Nosotros', '#nosotros'],
  ['Nuestros dulces', '#dulces'],
  ['Cómo comprar', '#como-comprar'],
  ['Contacto', '#contacto'],
];

const categories = [
  {
    name: 'King Kong',
    description: 'El emblemático dulce lambayecano que combina capas de galleta con deliciosos rellenos tradicionales.',
    photo: 'king-kong-tradicional',
    alt: 'Porciones de King Kong con capas de galleta y manjar blanco',
  },
  {
    name: 'Turrones',
    description: 'Una dulce tradición peruana para compartir en familia y disfrutar en cualquier ocasión.',
    photo: 'turron',
    alt: 'Turrón peruano con grageas de colores',
  },
  {
    name: 'Alfajores y otros dulces',
    description: 'Pequeños momentos de felicidad con sabores que forman parte de nuestra tradición gastronómica.',
    photo: 'alfajores',
    alt: 'Alfajores con manjar blanco y azúcar en polvo',
  },
];

const featured = [
  ['King Kong tradicional', 'king-kong-tradicional'],
  ['King Kong de tres sabores', 'king-kong-tres-sabores'],
  ['Turrón San José', 'turron'],
  ['Alfajores tradicionales', 'alfajores'],
];

const steps = [
  ['Explora nuestro catálogo', 'Descubre los dulces tradicionales disponibles en nuestra tienda virtual.'],
  ['Realiza tu pedido', 'Selecciona tus productos favoritos y coordina los detalles de tu compra.'],
  ['Disfruta de tus dulces', 'Coordina la entrega y disfruta de los sabores tradicionales del Perú.'],
];

const attributes = [
  ['sparkle', 'Tradición peruana'],
  ['layers', 'Sabores del norte'],
  ['whatsapp', 'Pedidos por WhatsApp'],
  ['package', 'Entregas coordinadas'],
];

const iconPaths = {
  bag: 'M5 8h14l1 13H4L5 8Zm4 1V6a3 3 0 0 1 6 0v3',
  sparkle: 'M12 2c.9 6 4 9.1 10 10-6 .9-9.1 4-10 10-.9-6-4-9.1-10-10 6-.9 9.1-4 10-10Z',
  layers: 'm12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5',
  package: 'm12 3 8 4.5v9L12 21l-8-4.5v-9L12 3ZM4 7.5l8 4.5 8-4.5M12 12v9M8 5.25l8 4.5',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm6 6 12 12M18 6 6 18',
  plus: 'M5 12h14M12 5v14',
};

function Icon({ name, className }) {
  if (name === 'whatsapp') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2a9.94 9.94 0 0 0-8.59 14.97L2 22l5.17-1.36A9.96 9.96 0 1 0 12.04 2Zm0 18.2c-1.43 0-2.83-.37-4.06-1.07l-.34-.2-3.06.8.82-2.98-.22-.35a8.28 8.28 0 1 1 6.86 3.8Zm4.54-6.2c-.25-.13-1.48-.73-1.71-.81-.23-.08-.4-.13-.57.13-.16.24-.64.8-.79.97-.14.17-.29.19-.54.06-.25-.12-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.01-.39.11-.51.11-.11.25-.29.38-.44.12-.14.16-.24.24-.41.09-.17.05-.31-.02-.44-.06-.13-.56-1.35-.76-1.85-.2-.49-.41-.42-.56-.42h-.47c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.08 0 1.22.89 2.4 1.02 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.6.2 1.14.17 1.57.1.48-.07 1.48-.6 1.69-1.17.2-.58.2-1.08.14-1.18-.06-.11-.23-.17-.48-.3Z" />
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  );
}

function Button({ href, children, variant = 'primary', icon }) {
  return (
    <a className={`button button--${variant}`} href={href}>
      {icon && <Icon name={icon} />}
      {children}
    </a>
  );
}

function StoreButton({ children, variant, icon }) {
  return <Button href={STORE_URL} variant={variant} icon={icon}>{children}</Button>;
}

function WhatsAppButton({ children, variant = 'outline' }) {
  return <Button href={WHATSAPP_URL} variant={variant} icon="whatsapp">{children}</Button>;
}

function SectionHeading({ label, children, id }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2 id={id}>{children}</h2>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return (
    <>
      <div id="inicio" className="masthead"><Icon name="sparkle" /> De Lambayeque a tu mesa</div>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#inicio" onClick={() => setMenuOpen(false)}>
            <img src={logo} alt="Te Llevo Perú, inicio" width="318" height="124" />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            ref={menuButton}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
          <nav id="main-navigation" className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Navegación principal">
            {navigation.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <div className="mobile-store">
              <StoreButton icon="bag">Tienda virtual</StoreButton>
            </div>
          </nav>
          <div className="desktop-store"><StoreButton icon="bag">Tienda virtual</StoreButton></div>
        </div>
      </header>
    </>
  );
}

function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow eyebrow--ruled">Dulces tradicionales del norte peruano</p>
            <h1 id="hero-title"><span>Los sabores de tu tierra,</span>{' '}<em>más cerca de ti.</em></h1>
            <p className="hero-description">Disfruta de los auténticos sabores del norte peruano. King Kong, turrones, alfajores y dulces tradicionales que nos recuerdan de dónde venimos y los momentos que más queremos.</p>
            <div className="actions">
              <Button href="#dulces">Explorar nuestros dulces</Button>
              <WhatsAppButton>Pedir por WhatsApp</WhatsAppButton>
            </div>
          </div>
          <figure className="hero-photo">
            <img src="/fotos/king-kong-hero.webp" alt="King Kong lambayecano cortado en porciones sobre una mesa de madera" width="1440" height="960" fetchPriority="high" />
            <figcaption><span>King Kong</span> · Lambayeque</figcaption>
          </figure>
        </div>
      </section>
      <ul className="identity-strip">
        {attributes.map(([icon, name]) => <li key={name}><Icon name={icon} />{name}</li>)}
      </ul>
    </>
  );
}

function Story() {
  return (
    <section id="nosotros" className="section container story" aria-labelledby="story-title">
      <div className="story-photo">
        <img src="/fotos/sobremesa.webp" alt="Mesa compartida con King Kong, turrón y alfajores peruanos" width="1320" height="880" loading="lazy" />
      </div>
      <div>
        <SectionHeading id="story-title" label="Nuestra historia">Hay sabores que siempre nos llevan a casa.</SectionHeading>
        <p>Quienes hemos disfrutado de los dulces tradicionales del norte sabemos que cada bocado guarda un recuerdo: las visitas a la familia, los viajes a nuestra tierra y esos pequeños momentos que se convierten en grandes memorias.</p>
        <p>Te Llevo Perú busca acercarte a esos sabores que tanto quieres, reuniendo dulces tradicionales para que puedas disfrutarlos, compartirlos y volver a sentir un pedacito de nuestra tierra, estés donde estés.</p>
        <p className="story-note">Porque nuestras tradiciones merecen seguir presentes en cada hogar.</p>
      </div>
    </section>
  );
}

function Sweets() {
  return (
    <section id="dulces" className="section sweets" aria-labelledby="sweets-title">
      <div className="container">
        <SectionHeading id="sweets-title" label="Nuestros dulces">Un pedacito del Perú en cada bocado.</SectionHeading>
        <div className="category-grid">
          {categories.map(({ name, description, photo, alt }) => (
            <article className="category" key={name}>
              <img src={`/fotos/${photo}.webp`} alt={alt} width="620" height="620" loading="lazy" />
              <div className="category-copy">
                <h3>{name}</h3>
                <p>{description}</p>
                <a className="text-link" href={STORE_URL} aria-label={`Ver productos de ${name}`}>Ver productos</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Spotlight() {
  return (
    <section className="spotlight" aria-labelledby="spotlight-title">
      <img className="spotlight-image" src="/fotos/king-kong-detalle.webp" alt="Detalle de las capas de galleta y rellenos de un King Kong" width="1350" height="900" loading="lazy" />
      <div className="spotlight-copy">
        <SectionHeading id="spotlight-title" label="Dulce de Lambayeque">King Kong: el orgullo dulce de Lambayeque.</SectionHeading>
        <p>Capas de galleta y deliciosos rellenos que hacen del King Kong uno de los dulces más representativos del norte peruano. Una tradición perfecta para compartir, regalar o simplemente volver a disfrutar de tus sabores favoritos.</p>
        <StoreButton variant="light">Descubre nuestros King Kong</StoreButton>
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section className="section container featured" aria-labelledby="featured-title">
      <SectionHeading id="featured-title" label="Del catálogo">Productos destacados</SectionHeading>
      <div className="featured-grid">
        {featured.map(([name, photo]) => (
          <a className="product" href={STORE_URL} key={name}>
            <img src={`/fotos/${photo}.webp`} alt="" width="620" height="620" loading="lazy" />
            <h3>{name}</h3>
          </a>
        ))}
      </div>
      <p className="image-note">Imágenes referenciales.</p>
      <StoreButton variant="outline">Ver catálogo completo</StoreButton>
    </section>
  );
}

function Ordering() {
  return (
    <section id="como-comprar" className="section ordering" aria-labelledby="ordering-title">
      <div className="container">
        <SectionHeading id="ordering-title" label="Cómo comprar">Tus dulces favoritos en tres simples pasos.</SectionHeading>
        <ol className="step-grid">
          {steps.map(([title, description], index) => (
            <li key={title}>
              <span className="step-number" aria-hidden="true">{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ClosingBanner() {
  return (
    <section className="emotion" aria-labelledby="emotion-title">
      <img src="/fotos/mesa-del-norte.webp" alt="" width="1440" height="960" loading="lazy" />
      <div className="container emotion-copy">
        <h2 id="emotion-title">La distancia nunca debería separarnos de los sabores que amamos.</h2>
        <p>Comparte un pedacito de nuestra tierra con las personas que más quieres.</p>
        <StoreButton variant="light">Encuentra tu dulce favorito</StoreButton>
      </div>
    </section>
  );
}

function FAQ() {
  const whatsapp = <a href={WHATSAPP_URL}>WhatsApp</a>;
  const questions = [
    ['¿Qué productos puedo encontrar?', 'En nuestro catálogo encontrarás King Kong, turrones, alfajores y otros dulces tradicionales del Perú.'],
    ['¿Cómo puedo realizar un pedido?', <>Explora nuestra <a href={STORE_URL}>tienda virtual</a> y elige tus dulces favoritos. También puedes escribirnos por {whatsapp} para coordinar tu pedido.</>],
    ['¿Realizan entregas en Lima?', <>Escríbenos por {whatsapp} para consultar las opciones y coordinar los detalles de entrega en Lima.</>],
    ['¿Cómo puedo consultar la disponibilidad de un producto?', <>Escríbenos por {whatsapp} con el nombre del producto que te interesa para consultar su disponibilidad.</>],
    ['¿Cómo puedo conocer los métodos de pago?', <>Consulta los métodos de pago y coordina los detalles de tu compra directamente por {whatsapp}.</>],
  ];

  return (
    <section className="section container faq" aria-labelledby="faq-title">
      <SectionHeading id="faq-title" label="Antes de pedir">Preguntas frecuentes</SectionHeading>
      <div className="accordion">
        {questions.map(([question, answer]) => (
          <details name="preguntas" key={question}>
            <summary>{question}<Icon name="plus" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contacto" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading id="contact-title" label="Contacto">¿Listo para disfrutar de los sabores del norte?</SectionHeading>
        <p>Descubre nuestros dulces tradicionales o escríbenos para coordinar tu próximo pedido.</p>
        <div className="actions">
          <StoreButton icon="bag">Visitar tienda virtual</StoreButton>
          <WhatsAppButton>Escríbenos por WhatsApp</WhatsAppButton>
        </div>
        <a className="phone" href={WHATSAPP_URL}>{PHONE_LABEL}</a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#inicio"><img src={logo} alt="Te Llevo Perú, inicio" width="318" height="124" /></a>
            <p>Acercamos los dulces tradicionales del norte peruano a tu mesa.</p>
          </div>
          <nav className="footer-links" aria-label="Navegación del pie de página">
            <h2>Explora</h2>
            {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="footer-links">
            <h2>Pedidos</h2>
            <a href={STORE_URL}>Tienda virtual</a>
            <a href={WHATSAPP_URL}>WhatsApp · {PHONE_LABEL}</a>
          </div>
        </div>
        <div className="footer-bottom"><span>Te Llevo Perú · Lambayeque, Perú</span><span>Desarrollado por Kafka Tech</span></div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Story />
        <Sweets />
        <Spotlight />
        <Featured />
        <Ordering />
        <ClosingBanner />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <a className="floating-whatsapp" href={WHATSAPP_URL} aria-label="Pedir por WhatsApp"><Icon name="whatsapp" /></a>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
