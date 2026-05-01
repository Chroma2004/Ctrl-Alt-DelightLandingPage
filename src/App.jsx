import { useEffect, useMemo, useState } from 'react';

import Bg from './assets/Bg.PNG';
import Logo from './assets/Logo.png';

import C1 from './assets/C1.PNG';
import C2 from './assets/C2.PNG';
import C3 from './assets/C3.PNG';
import C4 from './assets/C4.PNG';
import C5 from './assets/C5.PNG';
import C6 from './assets/C6.PNG';
import C7 from './assets/C7.PNG';
import C8 from './assets/C8.PNG';
import C9 from './assets/C9.PNG';
import C10 from './assets/C10.PNG';
import C11 from './assets/C11.PNG';
import C12 from './assets/C12.PNG';
import C13 from './assets/C13.PNG';
import C14 from './assets/C14.PNG';
import C15 from './assets/C15.PNG';
import C16 from './assets/C16.PNG';
import C17 from './assets/C17.png';
import C18 from './assets/C18.png';
import C19 from './assets/C19.png';
import C20 from './assets/C20.png';
import C21 from './assets/C21.png';
import C22 from './assets/C22.png';

import Ctrl1 from './assets/Ctrl1.png';
import Ctrl2 from './assets/Ctrl2.png';
import Ctrl3 from './assets/Ctrl3.png';
import Ctrl4 from './assets/Ctrl4.png';

function App() {
  const [activeCategory, setActiveCategory] = useState('Cookies');
  const [activePreview, setActivePreview] = useState(0);
  const [selectedDemoItem, setSelectedDemoItem] = useState(null);

  const tagline = 'CTRL your day, ALT to cookies, DELIGHT in every Bite';
  const productCategories = ['Cookies', 'Drinks', 'Desserts'];

  const productImages = useMemo(
    () => [
      {
        image: C1,
        name: "Ah! Love! Chocolate Chip",
        price: '₱70.00',
        category: 'Cookies',
      },
      {
        image: C4,
        name: 'Super Red Velvet Cheesecake',
        price: '₱85.00',
        category: 'Cookies',
      },
      {
        image: C3,
        name: 'My My Matcha',
        price: '₱95.00',
        category: 'Cookies',
      },
      {
        image: C8,
        name: 'Starburst',
        price: '₱60.00',
        category: 'Cookies',
      },
      {
        image: C6,
        name: 'Crinkles',
        price: '₱40.00',
        category: 'Cookies',
      },
      {
        image: C5,
        name: 'Boom Boom Biscoff',
        price: '₱100.00',
        category: 'Cookies',
      },
      {
        image: C7,
        name: 'Strawberry Blossom',
        price: '₱85.00',
        category: 'Cookies',
      },
      {
        image: C2,
        name: 'Mini Crunch',
        price: '₱30.00',
        category: 'Cookies',
      },
      {
        image: C9,
        name: 'Classic Boba',
        price: '₱100.00',
        category: 'Drinks',
      },
      {
        image: C10,
        name: 'Iced Coffee',
        price: '₱80.00',
        category: 'Drinks',
      },
      {
        image: C11,
        name: 'Milk Cloud Latte',
        price: '₱95.00',
        category: 'Drinks',
      },
      {
        image: C15,
        name: 'Water Cup',
        price: '₱35.00',
        category: 'Drinks',
      },
      {
        image: C12,
        name: 'Strawberry Cream Drink',
        price: '₱120.00',
        category: 'Drinks',
      },
      {
        image: C13,
        name: 'Butter Cookie Latte',
        price: '₱95.00',
        category: 'Drinks',
      },
      {
        image: C14,
        name: 'Banana Split Shake',
        price: '₱110.00',
        category: 'Drinks',
      },
      {
        image: C16,
        name: 'Matcha Dango Milk',
        price: '₱105.00',
        category: 'Drinks',
      },
      {
        image: C17,
        name: 'Cheesecake',
        price: '₱90.00',
        category: 'Desserts',
      },
      {
        image: C18,
        name: 'Pancake',
        price: '₱95.00',
        category: 'Desserts',
      },
      {
        image: C19,
        name: 'Cupcake',
        price: '₱100.00',
        category: 'Desserts',
      },
      {
        image: C20,
        name: 'Banana Split',
        price: '₱105.00',
        category: 'Desserts',
      },
      {
        image: C21,
        name: 'Croissant',
        price: '₱110.00',
        category: 'Desserts',
      },
      {
        image: C22,
        name: 'Strawberry Shortcake',
        price: '₱115.00',
        category: 'Desserts',
      },
    ],
    [],
  );

  const previewScreens = useMemo(
    () => [
      {
        image: Ctrl1,
        eyebrow: 'Admin Product View',
        title: 'Manage products faster',
        description:
          'Add, update, and organize product listings for cookies, drinks, and desserts in a simple admin view.',
      },
      {
        image: Ctrl2,
        eyebrow: 'Order Summary',
        title: 'Review every order clearly',
        description:
          'Let users check selected items, quantities, prices, and subtotal before going to checkout.',
      },
      {
        image: Ctrl3,
        eyebrow: 'Payment Method',
        title: 'Simple checkout screen',
        description:
          'Support a clean payment selection flow with clear cash and card choices.',
      },
      {
        image: Ctrl4,
        eyebrow: 'Service Type',
        title: 'Dine-in or take-out',
        description:
          'Start every transaction by selecting whether the order is for dine-in or take-out.',
      },
    ],
    [],
  );

  const featureCards = [
    {
      title: 'Kiosk Ordering',
      description:
        'A customer-friendly ordering flow for selecting cookies, drinks, desserts, and service type.',
    },
    {
      title: 'Order Review',
      description:
        'Customers or staff can review item quantities, subtotal, and order details before payment.',
    },
    {
      title: 'Admin Tools',
      description:
        'Support product management, reports, and analytics for better daily store decisions.',
    },
    {
      title: 'POS Checkout',
      description:
        'Guide users from menu browsing to order confirmation and payment selection.',
    },
  ];

  const filteredProducts = productImages.filter(
    (product) => product.category === activeCategory,
  );

  useEffect(() => {
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.overflowX = 'hidden';
    document.body.style.backgroundColor = '#3D3630';

    const previewInterval = setInterval(() => {
      setActivePreview((currentPreview) =>
        currentPreview === previewScreens.length - 1 ? 0 : currentPreview + 1,
      );
    }, 3500);

    return () => clearInterval(previewInterval);
  }, [previewScreens.length]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#3D3630] font-jomhuria text-[#C7B3A1]">
      <section
        className="relative min-h-screen bg-repeat px-4 py-5 sm:px-8 lg:px-10"
        style={{
          backgroundImage: `url(${Bg})`,
          backgroundSize: '360px',
          backgroundPosition: 'center',
        }}
      >
        <nav className="relative z-10 mx-auto flex max-w-7xl items-start justify-between gap-4 sm:items-center">
          <a href="#" className="flex min-w-0 items-start gap-3 sm:items-center">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#231206] bg-[#553F32] shadow-[3px_3px_0_#231206] sm:h-12 sm:w-12">
              <img
                src={Logo}
                alt="Ctrl+Alt+Delight Logo"
                className="h-7 w-7 object-contain sm:h-8 sm:w-8"
              />
            </div>

            <div className="min-w-0">
              <p className="text-3xl leading-none text-[#BF9860] drop-shadow-[2px_2px_0_#231206] sm:text-4xl">
                Ctrl+Alt+Delight
              </p>
              <p className="-mt-1 max-w-[230px] font-sans text-[9px] font-black uppercase leading-4 tracking-[0.1em] text-[#C7B3A1] sm:max-w-none sm:text-[11px] sm:tracking-[0.18em]">
                Kiosk/POS System
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-3 lg:flex">
            <a href="#features" className="nav-link">
              Features
            </a>
            <a href="#menu" className="nav-link">
              Menu
            </a>
            <a href="#demo" className="nav-link">
              Preview
            </a>
          </div>
        </nav>

        <div className="relative z-10 mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl items-center gap-10 py-10 lg:grid-cols-[0.82fr_1.18fr]">
          <section>
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border-2 border-[#231206] bg-[#5A534D]/95 px-4 pb-1 pt-2 text-xl leading-none text-[#BF9860] shadow-[3px_3px_0_#231206] sm:text-2xl">
              <span className="h-2.5 w-2.5 rounded-full bg-[#7C9A62]" />
              Kiosk-ready. POS-friendly.
            </div>

            <h1 className="max-w-3xl text-[4.1rem] leading-[0.78] text-[#BF9860] drop-shadow-[3px_3px_0_#231206] sm:text-[6rem] lg:text-[7.2rem]">
              Ctrl+Alt+Delight
            </h1>

            <p className="mt-5 inline-block rounded-2xl border-2 border-[#231206] bg-[#5A534D]/95 px-4 pb-2 pt-3 text-2xl leading-none text-[#BF9860] shadow-[4px_4px_0_#231206] sm:px-5 sm:text-3xl">
              {tagline}
            </p>

            <p className="mt-6 max-w-2xl rounded-2xl border-2 border-[#231206] bg-[#3D3630]/95 p-4 font-sans text-sm font-bold leading-7 text-[#C7B3A1] shadow-[4px_4px_0_#231206] sm:p-5 sm:text-base">
              Ctrl+Alt+Delight is a playful Kiosk/POS system concept for cookie shops,
              dessert counters, and small cafes. It helps customers and staff browse products,
              review orders, choose payment methods, and support dine-in or take-out transactions.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#demo" className="hero-button hero-button-red">
                View Preview
                <span className="ml-2 inline-block transition group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a href="#menu" className="hero-button hero-button-green">
                See Menu
              </a>
            </div>

            <div className="mt-8 grid max-w-xl grid-cols-3 gap-2 sm:gap-3">
              <div className="stat-card">
                <span>3</span>
                <p>Categories</p>
              </div>
              <div className="stat-card">
                <span>4</span>
                <p>Main Screens</p>
              </div>
              <div className="stat-card">
                <span>22</span>
                <p>Menu Items</p>
              </div>
            </div>
          </section>

          <section className="relative">
            <div className="mb-4 grid grid-cols-3 gap-2 sm:hidden">
              <a href="#features" className="mobile-nav-pill">
                Features
              </a>
              <a href="#menu" className="mobile-nav-pill">
                Menu
              </a>
              <a href="#demo" className="mobile-nav-pill">
                Preview
              </a>
            </div>

            <img
              src={previewScreens[activePreview].image}
              alt={previewScreens[activePreview].title}
              className="h-auto max-h-[680px] w-full rounded-[1.2rem] border-2 border-[#231206] object-contain shadow-[6px_6px_0_#231206] sm:rounded-[1.6rem] sm:shadow-[8px_8px_0_#231206]"
            />

            <div className="mt-4 rounded-2xl border-2 border-[#231206] bg-[#553F32]/95 p-4 shadow-[4px_4px_0_#231206]">
              <p className="font-sans text-[10px] font-black uppercase tracking-[0.18em] text-[#7C9A62]">
                {previewScreens[activePreview].eyebrow}
              </p>
              <h2 className="mt-1 text-4xl leading-none text-[#BF9860]">
                {previewScreens[activePreview].title}
              </h2>
              <p className="mt-2 font-sans text-sm font-bold leading-6 text-[#C7B3A1]">
                {previewScreens[activePreview].description}
              </p>
            </div>
          </section>
        </div>
      </section>

      <section
        id="features"
        className="relative bg-repeat px-4 py-16 sm:px-8 sm:py-20 lg:px-10"
        style={{
          backgroundImage: `url(${Bg})`,
          backgroundSize: '360px',
          backgroundPosition: 'center',
        }}
      >
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div>
              <p className="section-eyebrow">Kiosk/POS Features</p>
              <h2 className="section-title">
                Built for faster ordering and smoother counter flow.
              </h2>
            </div>

            <p className="section-description rounded-2xl border-2 border-[#231206] bg-[#3D3630]/95 p-4 shadow-[4px_4px_0_#231206] sm:p-5">
              The system keeps the ordering experience simple from service type selection to product
              browsing, cart review, and payment selection.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 xl:grid-cols-4">
            {featureCards.map((feature, index) => (
              <article key={feature.title} className="feature-card">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#231206] bg-[#553F32] text-3xl leading-none text-[#BF9860] shadow-[3px_3px_0_#231206]">
                  {index + 1}
                </div>

                <h3 className="text-4xl leading-none text-[#BF9860]">
                  {feature.title}
                </h3>
                <p className="mt-2 font-sans text-sm font-bold leading-6 text-[#C7B3A1]">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="menu"
        className="relative bg-repeat px-4 py-16 sm:px-8 sm:py-20 lg:px-10"
        style={{
          backgroundImage: `url(${Bg})`,
          backgroundSize: '360px',
          backgroundPosition: 'center',
        }}
      >
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="rounded-[1.5rem] border-2 border-[#231206] bg-[#3D3630]/95 p-4 shadow-[5px_5px_0_#231206] sm:rounded-[2rem] sm:p-6">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="section-eyebrow">Menu Showcase</p>
                <h2 className="section-title">
                  Cookies, drinks, and desserts in one clean menu.
                </h2>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-3">
                {productCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`category-button ${
                      activeCategory === category ? 'category-button-active' : ''
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <button
                  key={product.name}
                  type="button"
                  onClick={() => setSelectedDemoItem(product)}
                  className="product-card group text-left"
                >
                  <div className="flex aspect-square items-center justify-center rounded-t-[1rem] bg-[#C7B3A1] p-3 sm:rounded-t-[1.2rem] sm:p-5">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="border-t-2 border-[#231206] bg-[#553F32] px-2 pb-2 pt-3 text-center sm:px-4 sm:pb-3">
                    <h3 className="truncate text-2xl leading-none text-[#BF9860] sm:text-3xl">
                      {product.name}
                    </h3>
                    <p className="mt-1 font-sans text-xs font-black text-[#C7B3A1] sm:text-sm">
                      {product.price}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="demo"
        className="relative bg-repeat px-4 py-16 sm:px-8 sm:py-20 lg:px-10"
        style={{
          backgroundImage: `url(${Bg})`,
          backgroundSize: '360px',
          backgroundPosition: 'center',
        }}
      >
        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
          <div>
            <p className="section-eyebrow">System Preview</p>
            <h2 className="section-title">
              A clearer look at the Kiosk/POS screens.
            </h2>
            <p className="section-description rounded-2xl border-2 border-[#231206] bg-[#3D3630]/95 p-4 shadow-[4px_4px_0_#231206] sm:p-5">
              These screens show the core flow of the system: managing products, reviewing orders,
              choosing payment method, and selecting dine-in or take-out.
            </p>

            <div className="mt-8 space-y-3">
              {previewScreens.map((screen, index) => (
                <button
                  key={screen.title}
                  type="button"
                  onClick={() => setActivePreview(index)}
                  className={`preview-list-button ${
                    activePreview === index ? 'preview-list-button-active' : ''
                  }`}
                >
                  <span>{`0${index + 1}`}</span>
                  <div>
                    <p>{screen.eyebrow}</p>
                    <h3>{screen.title}</h3>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="large-preview-card">
            <div className="large-preview-header">
              <div>
                <p>{previewScreens[activePreview].eyebrow}</p>
                <h3>{previewScreens[activePreview].title}</h3>
              </div>

              <span>Kiosk/POS</span>
            </div>

            <div className="large-preview-screen">
              <img
                src={previewScreens[activePreview].image}
                alt={previewScreens[activePreview].title}
              />
            </div>

            <p className="large-preview-description">
              {previewScreens[activePreview].description}
            </p>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative bg-repeat px-4 py-16 text-center sm:px-8 sm:py-20 lg:px-10"
        style={{
          backgroundImage: `url(${Bg})`,
          backgroundSize: '360px',
          backgroundPosition: 'center',
        }}
      >
        <div className="relative z-10 mx-auto max-w-3xl">
          <img
            src={Logo}
            alt="Ctrl+Alt+Delight Logo"
            className="mx-auto h-16 w-16 object-contain sm:h-20 sm:w-20"
          />

          <h2 className="mt-5 text-[3.4rem] leading-[0.82] text-[#BF9860] drop-shadow-[3px_3px_0_#231206] sm:text-[5.6rem]">
            {tagline}
          </h2>

          <p className="mx-auto mt-5 max-w-xl rounded-2xl border-2 border-[#231206] bg-[#3D3630]/95 p-4 font-sans text-sm font-bold leading-7 text-[#C7B3A1] shadow-[4px_4px_0_#231206] sm:p-5 sm:text-base">
            A sweet landing page concept for showcasing the Ctrl+Alt+Delight Kiosk/POS system,
            product visuals, admin tools, order review, and checkout experience.
          </p>

          <a href="#demo" className="mt-8 inline-block primary-cta">
            View System Preview
          </a>
        </div>
      </section>

      <footer
        className="relative bg-repeat px-4 py-10 text-center sm:px-8 lg:px-10"
        style={{
          backgroundImage: `url(${Bg})`,
          backgroundSize: '360px',
          backgroundPosition: 'center',
        }}
      >
        <div className="mx-auto max-w-5xl rounded-2xl border-2 border-[#231206] bg-[#3D3630]/95 p-5 shadow-[4px_4px_0_#231206] sm:p-6">
          <p className="text-4xl leading-none text-[#BF9860]">
            Ctrl+Alt+Delight
          </p>

          <p className="mt-1 font-sans text-xs font-black uppercase tracking-[0.18em] text-[#C7B3A1]">
            Kiosk/POS System • Developed by
          </p>

          <div className="mt-5 grid gap-3 font-sans text-sm font-bold text-[#C7B3A1] sm:grid-cols-3">
            <p className="rounded-xl border-2 border-[#231206] bg-[#553F32] px-4 py-3 shadow-[3px_3px_0_#231206]">
              Michael Rhoi L. Gonzales
            </p>
            <p className="rounded-xl border-2 border-[#231206] bg-[#553F32] px-4 py-3 shadow-[3px_3px_0_#231206]">
              Brielle Edrian A. Balatayo
            </p>
            <p className="rounded-xl border-2 border-[#231206] bg-[#553F32] px-4 py-3 shadow-[3px_3px_0_#231206]">
              Xyrill John F. Abreu
            </p>
          </div>

          <p className="mt-6 font-sans text-xs font-bold text-[#BF9860]">
            {tagline}
          </p>
        </div>
      </footer>

      {selectedDemoItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-5">
          <div className="relative w-full max-w-sm rounded-[1.5rem] border-2 border-[#231206] bg-[#3D3630] p-4 shadow-[8px_8px_0_#231206]">
            <button
              type="button"
              onClick={() => setSelectedDemoItem(null)}
              className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#231206] bg-[#B95550] pb-1 text-3xl leading-none text-[#C7B3A1] shadow-[3px_3px_0_#231206]"
            >
              ×
            </button>

            <div className="rounded-2xl bg-[#C7B3A1] p-5">
              <img
                src={selectedDemoItem.image}
                alt={selectedDemoItem.name}
                className="mx-auto h-56 w-full object-contain"
              />
            </div>

            <div className="pt-4 text-center">
              <p className="text-4xl leading-none text-[#BF9860]">
                {selectedDemoItem.name}
              </p>
              <p className="mt-2 font-sans text-xl font-black text-[#C7B3A1]">
                {selectedDemoItem.price}
              </p>
              <button
                type="button"
                onClick={() => setSelectedDemoItem(null)}
                className="mt-4 rounded-xl border-2 border-[#231206] bg-[#7C9A62] px-7 pb-2 pt-3 text-3xl leading-none text-[#231206] shadow-[3px_3px_0_#231206]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;