import { type FormEvent, useEffect, useRef, useState } from "react";

type Category = {
  name: string;
  caption: string;
  items: string[];
};

type ProductTemplate = {
  brand: string;
  price: number;
  capacity: string;
  image: string;
  available?: boolean;
};

type CatalogProduct = ProductTemplate & {
  id: number;
  name: string;
  subcategory: string;
};

type CartItem = {
  id: number;
  brand: string;
  name: string;
  capacity: string;
  price: number;
  image: string;
  quantity: number;
};

const categories: Category[] = [
  {
    name: "Twarz",
    caption: "Codzienna pielęgnacja dopasowana do potrzeb skóry",
    items: ["Oczyszczanie twarzy", "Toniki i hydrolaty", "Maseczki", "Peelingi", "Pielęgnacja ust"],
  },
  {
    name: "Kremy",
    caption: "Nawilżenie, ochrona i regeneracja",
    items: [
      "Kremy na dzień",
      "Kremy na noc",
      "Kremy pod oczy",
      "Kremy z SPF",
      "Kremy przeciwzmarszczkowe",
    ],
  },
  {
    name: "Serum",
    caption: "Skoncentrowane składniki aktywne",
    items: [
      "Serum nawilżające",
      "Serum z witaminą C",
      "Serum z retinolem",
      "Serum przeciw niedoskonałościom",
      "Olejki do twarzy",
    ],
  },
  {
    name: "Włosy",
    caption: "Kompleksowa pielęgnacja od nasady aż po końce",
    items: ["Maski do włosów", "Olejki i sera", "Wcierki", "Stylizacja", "Akcesoria do włosów"],
  },
  {
    name: "Szampony",
    caption: "Delikatne oczyszczanie każdego rodzaju włosów",
    items: [
      "Do włosów suchych",
      "Do włosów farbowanych",
      "Do skóry wrażliwej",
      "Przeciwłupieżowe",
      "Szampony w kostce",
    ],
  },
  {
    name: "Odżywki",
    caption: "Miękkość, blask i łatwe rozczesywanie",
    items: [
      "Odżywki nawilżające",
      "Odżywki proteinowe",
      "Odżywki bez spłukiwania",
      "Do włosów kręconych",
      "Do włosów zniszczonych",
    ],
  },
  {
    name: "Świece",
    caption: "Zapachy, które budują atmosferę wnętrza",
    items: [
      "Świece kwiatowe",
      "Świece drzewne",
      "Świece świeże",
      "Świece słodkie",
      "Zestawy prezentowe",
    ],
  },
];

const promotions = [
  {
    label: "Promocja 1",
    image:
      "https://images.unsplash.com/photo-1770981773328-63c2ad10013d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb3NtZXRpY3MlMjBza2luY2FyZSUyMGJlYXV0eSUyMHByb2R1Y3RzJTIwYnVyZ3VuZHl8ZW58MXx8fHwxNzk0ODQyOTU3fDA&ixlib=rb-4.1.0&q=85&w=1920",
    alt: "Elegancka ciemna pomadka ze złotymi detalami",
  },
  {
    label: "Promocja 2",
    image:
      "https://images.unsplash.com/photo-1613803745799-ba6c10aace85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxtaW5pbWFsJTIwbHV4dXJ5JTIwc2tpbmNhcmUlMjBjcmVhbSUyMHNlcnVtJTIwcHJvZHVjdHxlbnwxfHx8fDE3OTQ4NDI5NjJ8MA&ixlib=rb-4.1.0&q=85&w=1920",
    alt: "Minimalistyczny zestaw kosmetyków do pielęgnacji",
  },
  {
    label: "Promocja 3",
    image:
      "https://images.unsplash.com/photo-1603561128891-a78e0f61a52b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBzY2VudGVkJTIwY2FuZGxlJTIwZGFyayUyMG1vb2R5JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzk0ODQyOTYyfDA&ixlib=rb-4.1.0&q=85&w=1920",
    alt: "Zapalone świece w eleganckim wnętrzu",
  },
];

const featuredBrands = ["Marka 1", "Marka 2", "Marka 3", "Marka 4", "Marka 5", "Marka 6"];

const thresholdOffers = [
  {
    id: 101,
    thresholdValue: 100,
    threshold: "Przy zakupach od 100 zł",
    product: "Produkt 1",
    price: "5 PLN",
    bonusPrice: 5,
    capacity: "30 ml",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYWNlJTIwc2VydW0lMjBib3R0bGUlMjBjb3NtZXRpYyUyMHByb2R1Y3QlMjBuZXV0cmFsJTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3OTQ4NDMyMzN8MA&ixlib=rb-4.1.0&q=85&w=1200",
    alt: "Buteleczka serum ustawiona na drewnianym postumencie",
  },
  {
    id: 102,
    thresholdValue: 200,
    threshold: "Przy zakupach od 200 zł",
    product: "Produkt 2",
    price: "10 PLN",
    bonusPrice: 10,
    capacity: "200 ml",
    image:
      "https://images.unsplash.com/photo-1747858989102-cca0f4dc4a11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBoYWlyJTIwY2FyZSUyMGNvc21ldGljJTIwYm90dGxlJTIwcHJvZHVjdCUyMG5ldXRyYWwlMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc5NDg0MzIzM3ww&ixlib=rb-4.1.0&q=85&w=1200",
    alt: "Kosmetyk do włosów na neutralnym tle",
  },
];

const productTemplates: ProductTemplate[] = [
  {
    brand: "Le Mont",
    price: 69,
    capacity: "50 ml",
    image:
      "https://images.unsplash.com/photo-1616750819456-5cdee9b85d22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwc2tpbmNhcmUlMjBjb3NtZXRpY3MlMjBwcm9kdWN0JTIwYm90dGxlJTIwY3JlYW0lMjBiZWF1dHklMjBmbGF0JTIwbGF5fGVufDF8fHx8MTc5NDg0MzcyN3ww&ixlib=rb-4.1.0&q=85&w=900",
  },
  {
    brand: "Dermaline",
    price: 119,
    capacity: "30 ml",
    image:
      "https://images.unsplash.com/photo-1613803745799-ba6c10aace85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtaW5pbWFsJTIwc2tpbmNhcmUlMjBjb3NtZXRpY3MlMjBwcm9kdWN0JTIwYm90dGxlJTIwY3JlYW0lMjBiZWF1dHklMjBmbGF0JTIwbGF5fGVufDF8fHx8MTc5NDg0MzcyN3ww&ixlib=rb-4.1.0&q=85&w=900",
  },
  {
    brand: "Botanica",
    price: 89,
    capacity: "75 ml",
    image:
      "https://images.unsplash.com/photo-1638609927040-8a7e97cd9d6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxtaW5pbWFsJTIwc2tpbmNhcmUlMjBjb3NtZXRpY3MlMjBwcm9kdWN0JTIwYm90dGxlJTIwY3JlYW0lMjBiZWF1dHklMjBmbGF0JTIwbGF5fGVufDF8fHx8MTc5NDg0MzcyN3ww&ixlib=rb-4.1.0&q=85&w=900",
  },
  {
    brand: "Le Mont",
    price: 149,
    capacity: "100 ml",
    image:
      "https://images.unsplash.com/photo-1638609927252-9982beed7af8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxtaW5pbWFsJTIwc2tpbmNhcmUlMjBjb3NtZXRpY3MlMjBwcm9kdWN0JTIwYm90dGxlJTIwY3JlYW0lMjBiZWF1dHklMjBmbGF0JTIwbGF5fGVufDF8fHx8MTc5NDg0MzcyN3ww&ixlib=rb-4.1.0&q=85&w=900",
  },
  {
    brand: "Dermaline",
    price: 199,
    capacity: "50 ml",
    image:
      "https://images.unsplash.com/photo-1716043306223-530596612983?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxtaW5pbWFsJTIwc2tpbmNhcmUlMjBjb3NtZXRpY3MlMjBwcm9kdWN0JTIwYm90dGxlJTIwY3JlYW0lMjBiZWF1dHklMjBmbGF0JTIwbGF5fGVufDF8fHx8MTc5NDg0MzcyN3ww&ixlib=rb-4.1.0&q=85&w=900",
  },
  {
    brand: "Botanica",
    price: 249,
    capacity: "200 ml",
    available: false,
    image:
      "https://images.unsplash.com/photo-1609097164721-d8b247a6bd6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMXx8bWluaW1hbCUyMHNraW5jYXJlJTIwY29zbWV0aWNzJTIwcHJvZHVjdCUyMGJvdHRsZSUyMGNyZWFtJTIwYmVhdXR5JTIwZmxhdCUyMGxheXxlbnwxfHx8fDE3OTQ4NDM3Mjd8MA&ixlib=rb-4.1.0&q=85&w=900",
  },
];

const initialCartItems: CartItem[] = [
  {
    id: 1,
    brand: "Le Mont",
    name: "Krem nawilżający do twarzy",
    capacity: "50 ml",
    price: 69,
    image: productTemplates[0].image,
    quantity: 1,
  },
  {
    id: 2,
    brand: "Dermaline",
    name: "Serum regenerujące",
    capacity: "30 ml",
    price: 119,
    image: productTemplates[1].image,
    quantity: 1,
  },
];

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5.5 20c.5-4 2.8-6 6.5-6s6 2 6.5 6" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.5 8.5h13l-1 11h-11l-1-11Z" />
      <path d="M9 9V6.5a3 3 0 0 1 6 0V9" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 5.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState(categories[0].name);
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [listingCategory, setListingCategory] = useState<string | null>(null);
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maximumPrice, setMaximumPrice] = useState(300);
  const [cartVisible, setCartVisible] = useState(false);
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [checkoutMessage, setCheckoutMessage] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<CatalogProduct | null>(null);
  const [productQuantity, setProductQuantity] = useState(1);
  const [productImageIndex, setProductImageIndex] = useState(0);
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const [favoriteProductIds, setFavoriteProductIds] = useState<Set<number>>(() => new Set());
  const [availabilityNotifications, setAvailabilityNotifications] = useState<Set<number>>(
    () => new Set(),
  );
  const navRef = useRef<HTMLDivElement>(null);

  const active = categories.find((category) => category.name === activeCategory);
  const listingCategoryData = categories.find((category) => category.name === listingCategory);
  const catalogProducts = productTemplates
    .map((product, index) => ({
      ...product,
      id: 1000 + index,
      name: `${listingCategory ?? "Produkt"} ${index + 1}`,
      subcategory:
        listingCategoryData?.items[index % (listingCategoryData?.items.length || 1)] ?? "",
    }))
    .filter(
      (product) =>
        product.price <= maximumPrice &&
        (selectedSubcategories.length === 0 ||
          selectedSubcategories.includes(product.subcategory)) &&
        (selectedBrands.length === 0 || selectedBrands.includes(product.brand)),
    ) as CatalogProduct[];
  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const shippingCost = cartSubtotal >= 199 || cartItems.length === 0 ? 0 : 14.99;
  const cartTotal = cartSubtotal + shippingCost;
  const productGalleryImages = selectedProduct
    ? [
        selectedProduct.image,
        ...productTemplates
          .filter((product) => product.image !== selectedProduct.image)
          .slice(0, 2)
          .map((product) => product.image),
      ]
    : [];

  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentSlide((current) => (current + 1) % promotions.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  const showPreviousSlide = () => {
    setCurrentSlide((current) => (current - 1 + promotions.length) % promotions.length);
  };

  const showNextSlide = () => {
    setCurrentSlide((current) => (current + 1) % promotions.length);
  };

  const submitNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubmitted(true);
  };

  const openListing = (category: string, subcategory?: string) => {
    setCartVisible(false);
    setSelectedProduct(null);
    setListingCategory(category);
    setSelectedSubcategories(subcategory ? [subcategory] : []);
    setSelectedBrands([]);
    setMaximumPrice(300);
    setMenuOpen(false);
    window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
  };

  const showHomePage = () => {
    setCartVisible(false);
    setSelectedProduct(null);
    setListingCategory(null);
    setMenuOpen(false);
    window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
  };

  const showCartPage = () => {
    setCartVisible(true);
    setMenuOpen(false);
    setCheckoutMessage(false);
    window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
  };

  const showProductPage = (product: CatalogProduct) => {
    setSelectedProduct(product);
    setProductQuantity(1);
    setProductImageIndex(0);
    setDescriptionExpanded(false);
    setCartVisible(false);
    setMenuOpen(false);
    window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
  };

  const updateCartQuantity = (id: number, change: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.min(10, Math.max(1, item.quantity + change)) }
          : item,
      ),
    );
  };

  const removeCartItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const addThresholdOffer = (offer: (typeof thresholdOffers)[number]) => {
    if (cartSubtotal < offer.thresholdValue) return;

    setCartItems((items) => {
      if (items.some((item) => item.id === offer.id)) return items;

      return [
        ...items,
        {
          id: offer.id,
          brand: "Oferta progowa",
          name: offer.product,
          capacity: offer.capacity,
          price: offer.bonusPrice,
          image: offer.image,
          quantity: 1,
        },
      ];
    });
  };

  const addCatalogProductToCart = (product: CatalogProduct, quantity = 1) => {
    if (product.available === false) return;

    setCartItems((items) => {
      const existingItem = items.find((item) => item.id === product.id);

      if (existingItem) {
        return items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
            : item,
        );
      }

      return [
        ...items,
        {
          id: product.id,
          brand: product.brand,
          name: product.name,
          capacity: product.capacity,
          price: product.price,
          image: product.image,
          quantity,
        },
      ];
    });
  };

  const toggleFavorite = (id: number) => {
    setFavoriteProductIds((favoriteIds) => {
      const nextFavoriteIds = new Set(favoriteIds);

      if (nextFavoriteIds.has(id)) {
        nextFavoriteIds.delete(id);
      } else {
        nextFavoriteIds.add(id);
      }

      return nextFavoriteIds;
    });
  };

  const requestAvailabilityNotification = (id: number) => {
    setAvailabilityNotifications((notificationIds) => new Set(notificationIds).add(id));
  };

  const toggleFilter = (
    value: string,
    selectedValues: string[],
    setSelectedValues: (values: string[]) => void,
  ) => {
    setSelectedValues(
      selectedValues.includes(value)
        ? selectedValues.filter((selectedValue) => selectedValue !== value)
        : [...selectedValues, value],
    );
  };

  return (
    <div className="min-h-screen bg-[#fcf8f9] text-[#241b1e]">
      <header className="relative z-20 bg-[#fcf8f9]" ref={navRef}>
        <div className="bg-[#741c36] px-3 py-2 text-center text-[9px] font-medium tracking-[0.1em] text-white uppercase sm:px-5 sm:text-[11px] sm:tracking-[0.14em]">
          Darmowa dostawa od 199 zł <span className="mx-1.5 text-white/50 sm:mx-3">|</span> Bonusy
          od progów cenowych
        </div>

        <div className="mx-auto flex h-[86px] max-w-[1440px] items-center gap-8 px-5 sm:px-8 lg:px-12">
          <a
            href="#"
            className="shrink-0"
            aria-label="Moje Kosmetyki — strona główna"
            onClick={(event) => {
              event.preventDefault();
              showHomePage();
            }}
          >
            <span className="logo">MOJE KOSMETYKI</span>
            <span className="block text-center text-[8px] tracking-[0.36em] text-[#756d66] uppercase">
              Le Mont
            </span>
          </a>

          <form className="relative mx-auto hidden w-full max-w-[500px] md:block" role="search">
            <label htmlFor="search" className="sr-only">
              Szukaj produktów
            </label>
            <input
              id="search"
              type="search"
              placeholder="Czego dziś szukasz?"
              className="h-11 w-full rounded-full border border-[#e4d9dc] bg-white px-5 pr-12 text-sm outline-none transition placeholder:text-[#9b938c] focus:border-[#8a2945] focus:ring-2 focus:ring-[#8a2945]/10"
            />
            <button
              type="submit"
              className="icon-button absolute top-1/2 right-2 -translate-y-1/2"
              aria-label="Szukaj"
            >
              <SearchIcon />
            </button>
          </form>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <button type="button" className="icon-button md:hidden" aria-label="Szukaj">
              <SearchIcon />
            </button>
            <button type="button" className="icon-button hidden sm:grid" aria-label="Moje konto">
              <UserIcon />
            </button>
            <button
              type="button"
              className={`icon-button header-favorite-button relative ${
                favoriteProductIds.size > 0 ? "has-favorites" : ""
              }`}
              aria-label={`Ulubione, ${favoriteProductIds.size} produktów`}
              title="Ulubione"
            >
              <HeartIcon />
              <span className="header-count-badge">{favoriteProductIds.size}</span>
            </button>
            <button
              type="button"
              className="icon-button relative"
              aria-label={`Koszyk, ${cartItemCount} produktów`}
              onClick={showCartPage}
            >
              <BagIcon />
              <span className="header-count-badge">{cartItemCount}</span>
            </button>
          </div>
        </div>

        <div className="category-drawer">
          <div className="category-bar-inner">
            <button
              type="button"
              className={`drawer-trigger ${menuOpen ? "is-open" : ""}`}
              aria-expanded={menuOpen}
              aria-controls="category-menu"
              onClick={() => setMenuOpen((current) => !current)}
            >
              <span className="drawer-arrow" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <path d="m7 4 6 6-6 6" />
                </svg>
              </span>
              <span>Kategorie</span>
              <span className="hidden text-[10px] font-normal tracking-normal text-[#8c847c] sm:inline">
                kliknij, aby rozwinąć
              </span>
            </button>

            <button type="button" className="points-counter" aria-label="Punkty w sklepie: 0">
              <span className="points-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M13 12C9.7 10.6 5.8 7.4 7 4.8c1.1-2.4 4.7.1 5.8 3.2.5 1.4.4 2.7.2 4Z" />
                  <path d="M13 12c-3.1.8-5.3 3.1-4.2 5.2 1 1.9 3.8.1 4.3-2.1.2-1 .1-2.1-.1-3.1Z" />
                  <path d="M13 9.3c1 2.6 1.1 5.3.2 8" />
                  <circle cx="13" cy="8.5" r="1" />
                  <path d="M13.7 7.8c.6-1.8 1.8-2.8 3.3-3.1M14 8.4c1.8-.5 3.3-.2 4.4.9" />
                </svg>
              </span>
              <span className="text-left">
                <span className="block text-[9px] leading-none tracking-[0.13em] text-[#8c847c] uppercase">
                  Punkty
                </span>
                <span className="mt-1 block text-xs leading-none font-semibold">
                  0 <span className="font-normal text-[#756d66]">pkt</span>
                </span>
              </span>
            </button>

            <nav className="quick-links" aria-label="Szybkie odnośniki">
              <a href="#" onClick={() => setMenuOpen(false)}>
                Marki
              </a>
              <a href="#" onClick={() => setMenuOpen(false)}>
                Nowości
              </a>
              <a href="#" className="is-sale" onClick={() => setMenuOpen(false)}>
                Promocje
              </a>
            </nav>
          </div>

          {menuOpen && active && (
            <nav id="category-menu" aria-label="Kategorie produktów" className="drawer-panel">
              <div className="mx-auto grid max-w-[1440px] md:grid-cols-[280px_1fr]">
                <div className="drawer-list">
                  <p className="drawer-eyebrow">Wszystkie kategorie</p>
                  {categories.map((category) => (
                    <button
                      key={category.name}
                      type="button"
                      className={`drawer-category ${activeCategory === category.name ? "is-active" : ""}`}
                      onClick={() => setActiveCategory(category.name)}
                    >
                      <span>{category.name}</span>
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="m6 3 5 5-5 5" />
                      </svg>
                    </button>
                  ))}
                </div>

                <div className="drawer-content">
                  <p className="drawer-eyebrow">Wybrana kategoria</p>
                  <div className="mb-7 max-w-xl">
                    <h2 className="font-display text-3xl sm:text-4xl">{active.name}</h2>
                    <p className="mt-2 text-sm leading-6 text-[#756d66]">{active.caption}</p>
                  </div>
                  <div className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
                    {active.items.map((item) => (
                      <a
                        href="#"
                        key={item}
                        className="subcategory-link"
                        onClick={(event) => {
                          event.preventDefault();
                          openListing(active.name, item);
                        }}
                      >
                        {item}
                        <span aria-hidden="true">→</span>
                      </a>
                    ))}
                  </div>
                  <a
                    href="#"
                    className="mt-7 inline-flex text-xs font-semibold tracking-[0.12em] text-[#741c36] uppercase"
                    onClick={(event) => {
                      event.preventDefault();
                      openListing(active.name);
                    }}
                  >
                    Zobacz całą kategorię
                    <span className="ml-2" aria-hidden="true">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </nav>
          )}
        </div>
      </header>

      <main>
        {cartVisible ? (
          <section className="cart-page" aria-labelledby="cart-title">
            <div className="cart-breadcrumbs">
              <button type="button" onClick={showHomePage}>
                Strona główna
              </button>
              <span>/</span>
              <span>Koszyk</span>
            </div>

            <header className="cart-header">
              <div>
                <p>Twoje zakupy</p>
                <h1 id="cart-title">Koszyk</h1>
              </div>
              <span>
                {cartItemCount} {cartItemCount === 1 ? "produkt" : "produkty"}
              </span>
            </header>

            {cartItems.length > 0 ? (
              <div className="cart-layout">
                <div className="cart-products">
                  <div className="shipping-progress">
                    <div>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3 6h11v11H3zM14 10h4l3 3v4h-7zM6.5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17.5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
                      </svg>
                      <p>
                        {cartSubtotal >= 199
                          ? "Masz darmową dostawę!"
                          : `Dodaj produkty za ${(199 - cartSubtotal).toFixed(2).replace(".", ",")} PLN, aby otrzymać darmową dostawę.`}
                      </p>
                    </div>
                    <div className="shipping-progress-track">
                      <span style={{ width: `${Math.min(100, (cartSubtotal / 199) * 100)}%` }} />
                    </div>
                  </div>

                  <div className="cart-items-list">
                    {cartItems.map((item) => (
                      <article className="cart-item" key={item.id}>
                        <div className="cart-item-image">
                          <img src={item.image} alt={item.name} />
                        </div>
                        <div className="cart-item-details">
                          <p>{item.brand}</p>
                          <h2>{item.name}</h2>
                          <span>{item.capacity}</span>
                          <div className="cart-item-actions">
                            <button
                              type="button"
                              className={`cart-favorite-button ${
                                favoriteProductIds.has(item.id) ? "is-favorite" : ""
                              }`}
                              onClick={() => toggleFavorite(item.id)}
                              aria-pressed={favoriteProductIds.has(item.id)}
                              aria-label={
                                favoriteProductIds.has(item.id)
                                  ? `Usuń ${item.name} z ulubionych`
                                  : `Dodaj ${item.name} do ulubionych`
                              }
                            >
                              <HeartIcon />
                              <span>
                                {favoriteProductIds.has(item.id)
                                  ? "W ulubionych"
                                  : "Dodaj do ulubionych"}
                              </span>
                            </button>
                            <button type="button" onClick={() => removeCartItem(item.id)}>
                              Usuń
                            </button>
                          </div>
                        </div>
                        <div className="quantity-picker" aria-label={`Ilość produktu ${item.name}`}>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, -1)}
                            aria-label="Zmniejsz ilość"
                            disabled={item.quantity === 1}
                          >
                            −
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, 1)}
                            aria-label="Zwiększ ilość"
                            disabled={item.quantity === 10}
                          >
                            +
                          </button>
                        </div>
                        <strong>
                          {(item.price * item.quantity).toFixed(2).replace(".", ",")} PLN
                        </strong>
                      </article>
                    ))}
                  </div>

                  <button type="button" className="continue-shopping" onClick={showHomePage}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m10 5-7 7 7 7M3 12h18" />
                    </svg>
                    Kontynuuj zakupy
                  </button>
                </div>

                <div className="cart-sidebar">
                  <aside className="cart-summary" aria-label="Podsumowanie koszyka">
                    <h2>Podsumowanie</h2>
                    <div className="summary-row">
                      <span>Wartość produktów</span>
                      <strong>{cartSubtotal.toFixed(2).replace(".", ",")} PLN</strong>
                    </div>
                    <div className="summary-row">
                      <span>Dostawa</span>
                      <strong>{shippingCost === 0 ? "Za darmo" : "14,99 PLN"}</strong>
                    </div>
                    <div className="summary-total">
                      <span>Razem</span>
                      <strong>{cartTotal.toFixed(2).replace(".", ",")} PLN</strong>
                    </div>
                    <button
                      type="button"
                      className="checkout-button"
                      onClick={() => setCheckoutMessage(true)}
                    >
                      Przejdź do kasy
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h14M14 7l5 5-5 5" />
                      </svg>
                    </button>
                    <p className="summary-note">
                      Cena zawiera podatek VAT. Dostawę wybierzesz w kolejnym kroku.
                    </p>
                    {checkoutMessage && (
                      <p className="checkout-message" role="status">
                        Etap płatności dodamy w kolejnym kroku.
                      </p>
                    )}
                  </aside>

                  <section className="cart-thresholds" aria-labelledby="cart-thresholds-title">
                    <div className="cart-thresholds-heading">
                      <div>
                        <p>Bonusy do zamówienia</p>
                        <h2 id="cart-thresholds-title">Produkty progowe</h2>
                      </div>
                    </div>

                    <div className="cart-thresholds-grid">
                      {thresholdOffers.map((offer) => {
                        const isUnlocked = cartSubtotal >= offer.thresholdValue;
                        const isAdded = cartItems.some((item) => item.id === offer.id);
                        const amountLeft = Math.max(0, offer.thresholdValue - cartSubtotal);

                        return (
                          <article
                            className={`cart-threshold-card ${isUnlocked ? "is-unlocked" : ""}`}
                            key={offer.id}
                          >
                            <div className="cart-threshold-image">
                              <img src={offer.image} alt={offer.alt} />
                            </div>
                            <div className="cart-threshold-content">
                              <p>{offer.threshold}</p>
                              <h3>{offer.product}</h3>
                              <strong>{offer.price}</strong>
                              <div className="shipping-progress-track" aria-hidden="true">
                                <span
                                  style={{
                                    width: `${Math.min(100, (cartSubtotal / offer.thresholdValue) * 100)}%`,
                                  }}
                                />
                              </div>
                              <small>
                                {isUnlocked
                                  ? "Próg został osiągnięty"
                                  : `Brakuje ${amountLeft.toFixed(2).replace(".", ",")} PLN`}
                              </small>
                              <button
                                type="button"
                                disabled={!isUnlocked || isAdded}
                                onClick={() => addThresholdOffer(offer)}
                              >
                                {isAdded
                                  ? "Dodano do koszyka"
                                  : isUnlocked
                                    ? `Dodaj za ${offer.price}`
                                    : "Próg nieosiągnięty"}
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </section>
                </div>
              </div>
            ) : (
              <div className="empty-cart">
                <span aria-hidden="true">
                  <BagIcon />
                </span>
                <h2>Twój koszyk jest pusty</h2>
                <p>Odkryj nasze kosmetyki i wybierz coś dla siebie.</p>
                <button type="button" onClick={showHomePage}>
                  Wróć do zakupów
                </button>
              </div>
            )}
          </section>
        ) : selectedProduct ? (
          <section className="product-page" aria-labelledby="product-title">
            <div className="product-breadcrumbs">
              <button type="button" onClick={showHomePage}>
                Strona główna
              </button>
              <span>/</span>
              <button
                type="button"
                onClick={() => openListing(listingCategory ?? categories[0].name)}
              >
                {listingCategory ?? "Kosmetyki"}
              </button>
              <span>/</span>
              <span>{selectedProduct.name}</span>
            </div>

            <div className="product-detail">
              <div className="product-gallery">
                <div className="product-thumbnails" aria-label="Zdjęcia produktu">
                  {productGalleryImages.map((image, index) => (
                    <button
                      type="button"
                      key={image}
                      className={productImageIndex === index ? "is-active" : ""}
                      onClick={() => setProductImageIndex(index)}
                      aria-label={`Pokaż zdjęcie ${index + 1}`}
                      aria-current={productImageIndex === index ? "true" : undefined}
                    >
                      <img src={image} alt="" />
                    </button>
                  ))}
                </div>
                <div className="product-main-image">
                  <img src={productGalleryImages[productImageIndex]} alt={selectedProduct.name} />
                  {selectedProduct.price >= 199 && <span>Darmowa dostawa</span>}
                </div>
              </div>

              <div className="product-info">
                <p className="product-brand">{selectedProduct.brand}</p>
                <h1 id="product-title">{selectedProduct.name}</h1>
                <div className="product-rating" aria-label="Ocena 4,9 na 5">
                  <span>★★★★★</span>
                  <small>4,9 · 24 opinie</small>
                </div>

                <ul className="product-benefits" aria-label="Zastosowanie produktu">
                  <li>Głębokie nawilżenie</li>
                  <li>Codzienna pielęgnacja</li>
                  <li>Ochrona skóry</li>
                  <li>Zdrowy blask</li>
                </ul>

                <div className="product-facts">
                  <div className="is-current-price">
                    <span>Cena aktualna</span>
                    <div className="product-price-line">
                      <strong>{selectedProduct.price.toFixed(2).replace(".", ",")} PLN</strong>
                      <del>{(selectedProduct.price * 1.2).toFixed(2).replace(".", ",")} PLN</del>
                      <em>−17%</em>
                    </div>
                    <small className="product-saving">
                      Oszczędzasz {(selectedProduct.price * 0.2).toFixed(2).replace(".", ",")} PLN
                    </small>
                  </div>
                  <div className="is-capacity">
                    <span>Pojemność</span>
                    <strong>{selectedProduct.capacity}</strong>
                    <small>
                      {((selectedProduct.price / Number.parseFloat(selectedProduct.capacity)) * 100)
                        .toFixed(2)
                        .replace(".", ",")}{" "}
                      PLN / 100 ml
                    </small>
                  </div>
                  <div className="is-secondary-price">
                    <span>Najniższa cena z 30 dni</span>
                    <strong>{selectedProduct.price.toFixed(2).replace(".", ",")} PLN</strong>
                  </div>
                  <div className="is-points">
                    <span>Punkty za zakup</span>
                    <strong>{Math.round(selectedProduct.price * 3)} pkt</strong>
                    <small>300 pkt za każde 100 PLN</small>
                  </div>
                </div>

                <div
                  className={`product-stock ${
                    selectedProduct.available === false ? "is-unavailable" : ""
                  }`}
                >
                  <span className="product-stock-dot" />
                  <span className="product-stock-status">
                    {selectedProduct.available === false
                      ? "Produkt niedostępny"
                      : "Produkt dostępny"}
                  </span>
                  {selectedProduct.available !== false && (
                    <>
                      <span className="product-shipping-time">
                        Wysyłka: <strong>24h</strong>
                      </span>
                      <span className="product-free-shipping">
                        {selectedProduct.price >= 199
                          ? "Darmowa dostawa"
                          : "Darmowa dostawa od 199 zł"}
                      </span>
                    </>
                  )}
                </div>

                <div className="product-buy-row">
                  <div className="product-quantity" aria-label="Ilość produktu">
                    <button
                      type="button"
                      onClick={() => setProductQuantity((quantity) => Math.max(1, quantity - 1))}
                      disabled={productQuantity === 1 || selectedProduct.available === false}
                      aria-label="Zmniejsz ilość"
                    >
                      −
                    </button>
                    <span>{productQuantity}</span>
                    <button
                      type="button"
                      onClick={() => setProductQuantity((quantity) => Math.min(10, quantity + 1))}
                      disabled={productQuantity === 10 || selectedProduct.available === false}
                      aria-label="Zwiększ ilość"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className={`product-add-button ${
                      selectedProduct.available === false ? "is-notify" : ""
                    }`}
                    onClick={() =>
                      selectedProduct.available === false
                        ? requestAvailabilityNotification(selectedProduct.id)
                        : addCatalogProductToCart(selectedProduct, productQuantity)
                    }
                  >
                    {selectedProduct.available === false
                      ? availabilityNotifications.has(selectedProduct.id)
                        ? "Powiadomienie ustawione"
                        : "Powiadom o dostępności"
                      : "Dodaj do koszyka"}
                    {selectedProduct.available !== false && <BagIcon />}
                  </button>
                  <button
                    type="button"
                    className={`product-favorite-button ${
                      favoriteProductIds.has(selectedProduct.id) ? "is-favorite" : ""
                    }`}
                    onClick={() => toggleFavorite(selectedProduct.id)}
                    aria-pressed={favoriteProductIds.has(selectedProduct.id)}
                    aria-label={
                      favoriteProductIds.has(selectedProduct.id)
                        ? `Usuń ${selectedProduct.name} z ulubionych`
                        : `Dodaj ${selectedProduct.name} do ulubionych`
                    }
                  >
                    <HeartIcon />
                  </button>
                </div>

                {selectedProduct.available === false && (
                  <p className="product-availability-note">
                    Powiadomimy Cię, gdy produkt wróci do sprzedaży.
                  </p>
                )}

                <div className="product-accordions">
                  <div className="product-description-section">
                    <button
                      type="button"
                      className="product-description-toggle"
                      aria-expanded={descriptionExpanded}
                      onClick={() => setDescriptionExpanded((expanded) => !expanded)}
                    >
                      Opis produktu
                      <span className={descriptionExpanded ? "is-expanded" : ""}>+</span>
                    </button>
                    <p>
                      Profesjonalny kosmetyk do codziennej pielęgnacji. Starannie opracowana formuła
                      pomaga poprawić wygląd i kondycję skóry, zapewniając jej komfort oraz zdrowy
                      blask.
                    </p>
                    {descriptionExpanded && (
                      <div className="product-description-expanded">
                        <p>
                          Regularne stosowanie wspiera naturalną barierę ochronną skóry oraz pomaga
                          utrzymać odpowiedni poziom nawilżenia. Lekka konsystencja łatwo się
                          rozprowadza i szybko wchłania, nie pozostawiając nieprzyjemnego uczucia
                          lepkości.
                        </p>
                        <p>
                          Formuła została opracowana z myślą o codziennej pielęgnacji i może być
                          stosowana zarówno rano, jak i wieczorem. Produkt sprawdzi się jako element
                          prostego rytuału pielęgnacyjnego oraz jako uzupełnienie bardziej
                          rozbudowanej pielęgnacji.
                        </p>
                      </div>
                    )}
                    <button
                      type="button"
                      className="product-description-more"
                      aria-expanded={descriptionExpanded}
                      onClick={() => setDescriptionExpanded((expanded) => !expanded)}
                    >
                      {descriptionExpanded ? "Zwiń opis" : "Czytaj więcej"}
                    </button>
                  </div>
                  <details>
                    <summary>
                      Dodatkowe informacje
                      <span>+</span>
                    </summary>
                    <p>
                      Szczegółowy skład INCI oraz informacje dotyczące bezpieczeństwa znajdują się
                      na opakowaniu produktu.
                    </p>
                  </details>
                </div>
              </div>
            </div>
          </section>
        ) : listingCategory && listingCategoryData ? (
          <section className="catalog-page" aria-labelledby="catalog-title">
            <div className="catalog-breadcrumbs">
              <button type="button" onClick={showHomePage}>
                Strona główna
              </button>
              <span>/</span>
              <span>{listingCategory}</span>
            </div>

            <header className="catalog-header">
              <div>
                <p>Kategoria</p>
                <h1 id="catalog-title">{listingCategory}</h1>
              </div>
              <span>{catalogProducts.length} produktów</span>
            </header>

            <div className="catalog-layout">
              <aside className="catalog-filters" aria-label="Filtry produktów">
                <div className="filters-heading">
                  <h2>Filtry</h2>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSubcategories([]);
                      setSelectedBrands([]);
                      setMaximumPrice(300);
                    }}
                  >
                    Wyczyść
                  </button>
                </div>

                <fieldset className="filter-group">
                  <legend>Rodzaj produktu</legend>
                  {listingCategoryData.items.map((item) => (
                    <label key={item}>
                      <input
                        type="checkbox"
                        checked={selectedSubcategories.includes(item)}
                        onChange={() =>
                          toggleFilter(item, selectedSubcategories, setSelectedSubcategories)
                        }
                      />
                      <span aria-hidden="true">
                        <svg viewBox="0 0 16 16">
                          <path d="m3 8 3 3 7-7" />
                        </svg>
                      </span>
                      {item}
                    </label>
                  ))}
                </fieldset>

                <fieldset className="filter-group">
                  <legend>Marka</legend>
                  {["Le Mont", "Dermaline", "Botanica"].map((brand) => (
                    <label key={brand}>
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => toggleFilter(brand, selectedBrands, setSelectedBrands)}
                      />
                      <span aria-hidden="true">
                        <svg viewBox="0 0 16 16">
                          <path d="m3 8 3 3 7-7" />
                        </svg>
                      </span>
                      {brand}
                    </label>
                  ))}
                </fieldset>

                <fieldset className="filter-group price-filter">
                  <legend>Cena do</legend>
                  <output>{maximumPrice} PLN</output>
                  <input
                    type="range"
                    min="50"
                    max="300"
                    step="10"
                    value={maximumPrice}
                    onChange={(event) => setMaximumPrice(Number(event.target.value))}
                    aria-label="Maksymalna cena"
                  />
                  <div>
                    <span>50 PLN</span>
                    <span>300 PLN</span>
                  </div>
                </fieldset>
              </aside>

              <div className="product-grid">
                {catalogProducts.map((product, index) => (
                  <article className="product-card" key={product.name}>
                    <div className="product-image">
                      <a
                        href="#"
                        aria-label={`Zobacz ${product.name}`}
                        onClick={(event) => {
                          event.preventDefault();
                          showProductPage(product);
                        }}
                      >
                        <img src={product.image} alt={product.name} />
                      </a>
                      {index < 2 && <span>Nowość</span>}
                      {product.price >= 199 && (
                        <div className="product-shipping-bar">
                          <span>Darmowa dostawa</span>
                          <div className="product-shipping-actions">
                            <button
                              type="button"
                              className={favoriteProductIds.has(product.id) ? "is-favorite" : ""}
                              onClick={() => toggleFavorite(product.id)}
                              aria-pressed={favoriteProductIds.has(product.id)}
                              aria-label={
                                favoriteProductIds.has(product.id)
                                  ? `Usuń ${product.name} z ulubionych`
                                  : `Dodaj ${product.name} do ulubionych`
                              }
                            >
                              <HeartIcon />
                            </button>
                            <button
                              type="button"
                              onClick={() => addCatalogProductToCart(product)}
                              aria-label={`Dodaj ${product.name} do koszyka`}
                            >
                              <BagIcon />
                            </button>
                          </div>
                        </div>
                      )}
                      {product.price < 199 && (
                        <div className="product-quick-actions">
                          <button
                            type="button"
                            className={`product-quick-favorite ${
                              favoriteProductIds.has(product.id) ? "is-favorite" : ""
                            }`}
                            onClick={() => toggleFavorite(product.id)}
                            aria-pressed={favoriteProductIds.has(product.id)}
                            aria-label={
                              favoriteProductIds.has(product.id)
                                ? `Usuń ${product.name} z ulubionych`
                                : `Dodaj ${product.name} do ulubionych`
                            }
                          >
                            <HeartIcon />
                          </button>
                          <button
                            type="button"
                            className="product-quick-cart"
                            onClick={() => addCatalogProductToCart(product)}
                            aria-label={`Dodaj ${product.name} do koszyka`}
                          >
                            <BagIcon />
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="product-card-copy">
                      <p>{product.brand}</p>
                      <h2>
                        <a
                          href="#"
                          onClick={(event) => {
                            event.preventDefault();
                            showProductPage(product);
                          }}
                        >
                          {product.name}
                        </a>
                      </h2>
                      <div>
                        <span>{product.capacity}</span>
                        <strong>{product.price.toFixed(2).replace(".", ",")} PLN</strong>
                      </div>
                    </div>
                  </article>
                ))}

                {catalogProducts.length === 0 && (
                  <div className="empty-products">
                    <h2>Brak produktów dla wybranych filtrów</h2>
                    <p>Zmień ustawienia filtrów lub wyczyść je, aby zobaczyć produkty.</p>
                  </div>
                )}
              </div>
            </div>

            <section className="catalog-description" aria-labelledby="catalog-description-title">
              <div className="catalog-description-heading">
                <p>Poradnik zakupowy</p>
                <h2 id="catalog-description-title">
                  Wszystko, czego potrzebujesz w kategorii {listingCategory}
                </h2>
              </div>
              <div className="catalog-description-copy">
                <p>
                  {listingCategoryData.caption}. W Moje Kosmetyki wybieramy produkty, które łączą
                  skuteczne formuły, przyjemność stosowania i wysoką jakość składników. Dzięki temu
                  możesz łatwo stworzyć codzienny rytuał dopasowany do swoich potrzeb, niezależnie
                  od tego, czy szukasz podstawowej pielęgnacji, czy bardziej specjalistycznego
                  rozwiązania.
                </p>
                <p>
                  W tej kategorii znajdziesz między innymi:{" "}
                  {listingCategoryData.items.join(", ").toLowerCase()}. Korzystając z filtrów,
                  możesz szybko zawęzić wyniki według rodzaju produktu, ulubionej marki oraz ceny.
                  Przy każdym kosmetyku podajemy najważniejsze informacje, pojemność i cenę za 100
                  ml, aby porównanie dostępnych propozycji było proste i przejrzyste.
                </p>
                <p>
                  Dobierając produkt, zwróć uwagę na potrzeby swojej skóry lub włosów, częstotliwość
                  stosowania oraz składniki aktywne. Najlepsze rezultaty daje regularność i
                  stopniowe wprowadzanie nowych formuł. Jeśli budujesz pielęgnację od podstaw,
                  rozpocznij od jednego produktu i obserwuj, jak odpowiada na niego Twoja skóra.
                </p>
                <p>
                  Nasza drogeria działa od 2004 roku, dlatego selekcję asortymentu opieramy na
                  doświadczeniu i potrzebach naszych klientów. Zamówienia przygotowujemy sprawnie, a
                  przy zakupach od 199 zł zapewniamy darmową dostawę. Za każdy produkt otrzymujesz
                  również punkty lojalnościowe, które możesz wykorzystać podczas kolejnych zakupów.
                </p>
              </div>
            </section>
          </section>
        ) : (
          <>
            <section
              className="promotion-carousel"
              aria-roledescription="karuzela"
              aria-label="Promocje w sklepie"
            >
              {promotions.map((promotion, index) => (
                <article
                  key={promotion.label}
                  className={`promotion-slide ${currentSlide === index ? "is-active" : ""}`}
                  aria-hidden={currentSlide !== index}
                >
                  <img src={promotion.image} alt={promotion.alt} />
                  <div className="promotion-shade" />
                  <h1>{promotion.label}</h1>
                </article>
              ))}

              <button
                type="button"
                className="carousel-arrow is-previous"
                onClick={showPreviousSlide}
                aria-label="Poprzednia promocja"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m15 5-7 7 7 7" />
                </svg>
              </button>
              <button
                type="button"
                className="carousel-arrow is-next"
                onClick={showNextSlide}
                aria-label="Następna promocja"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m9 5 7 7-7 7" />
                </svg>
              </button>

              <div className="carousel-dots" aria-label="Wybierz promocję">
                {promotions.map((promotion, index) => (
                  <button
                    key={promotion.label}
                    type="button"
                    className={currentSlide === index ? "is-active" : ""}
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`Pokaż: ${promotion.label}`}
                    aria-current={currentSlide === index ? "true" : undefined}
                  />
                ))}
              </div>
            </section>

            <section className="featured-brands" aria-labelledby="featured-brands-title">
              <div className="featured-brands-heading">
                <p>Poznaj naszych ulubieńców</p>
                <h2 id="featured-brands-title">Polecane marki</h2>
              </div>
              <div className="featured-brands-grid">
                {featuredBrands.map((brand, index) => (
                  <a href="#" className="brand-card" key={brand}>
                    <span className="brand-number">{String(index + 1).padStart(2, "0")}</span>
                    <span>{brand}</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14M14 7l5 5-5 5" />
                    </svg>
                  </a>
                ))}
              </div>
            </section>

            <section className="threshold-promotions" aria-labelledby="threshold-promotions-title">
              <div className="threshold-promotions-heading">
                <p>Więcej zakupów, więcej korzyści</p>
                <h2 id="threshold-promotions-title">Bonusy od progów cenowych</h2>
              </div>

              <div className="threshold-promotions-grid">
                {thresholdOffers.map((offer) => (
                  <article className="threshold-card" key={offer.product}>
                    <div className="threshold-card-image">
                      <img src={offer.image} alt={offer.alt} />
                      <span>Oferta progowa</span>
                    </div>
                    <div className="threshold-card-content">
                      <p>{offer.threshold}</p>
                      <h3>{offer.product}</h3>
                      <div className="threshold-price">
                        <span>za</span>
                        <strong>{offer.price}</strong>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="about-company" aria-labelledby="about-company-title">
              <div className="about-company-intro">
                <p>Moje Kosmetyki · Le Mont</p>
                <h2 id="about-company-title">
                  Drogeria internetowa — kosmetyki renomowanych marek
                </h2>
              </div>

              <div className="about-company-copy">
                <p>
                  Naszą ofertę kierujemy do klientów, dla których ważna jest pielęgnacja skóry i
                  dbanie o zdrowy wygląd cery. Prowadzona przez nas drogeria internetowa działa od
                  2004 roku i zajmuje się sprzedażą kosmetyków profesjonalnych renomowanych marek,
                  takich jak Dr Irena Eris, Lumene, Gosh, Farouk, Helen Seward, L'Oreal
                  Professionele, Matrix, Charmine Rose, Jean d'Arcel czy Natinuel.
                </p>
                <p>
                  W naszym sklepie online mamy akcesoria do makijażu, takie jak tusze do rzęs,
                  cienie do powiek, pomadki, róże, pudry, podkłady oraz eyelinery. Jednak to nie
                  wszystko! Znajdziecie u nas również kremy do pielęgnacji ciała i twarzy oraz
                  szeroką gamę zapachów i produktów służących do dbania o dłonie oraz paznokcie.
                </p>
                <p>
                  W naszym sklepie online regularnie pojawiają się atrakcyjne promocje oraz przeceny
                  różnych produktów. Jeśli chcesz kupić swoje ulubione akcesoria do makijażu w
                  niższej cenie lub otrzymać darmowy prezent za zrobienie zakupów, zachęcamy do
                  regularnego odwiedzania naszej drogerii internetowej. Na pewno znajdziesz
                  atrakcyjną dla siebie ofertę.
                </p>
                <p>
                  Nasza firma prowadzi również sklep kosmetyczny w Poznaniu, w którym znajduje się
                  punkt odbioru zamówionych przez internet produktów. Dzięki temu możesz w wygodny
                  sposób odebrać swoje kosmetyki profesjonalne renomowanych marek, nie marnując
                  czasu w oczekiwaniu na kuriera.
                </p>
              </div>
            </section>

            <section className="newsletter" aria-labelledby="newsletter-title">
              <div className="newsletter-copy">
                <p>Bądź bliżej piękna</p>
                <h2 id="newsletter-title">Newsletter</h2>
                <span>
                  Prześlij nam swój adres e-mail, a my powiadomimy Cię o nowych produktach,
                  najlepszych cenach, promocjach i wyprzedażach.
                </span>
              </div>

              {newsletterSubmitted ? (
                <div className="newsletter-success" role="status">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m5 12 4.2 4L19 6.5" />
                  </svg>
                  <div>
                    <strong>Dziękujemy za zapis!</strong>
                    <span>Wiadomości będziemy wysyłać na adres {newsletterEmail}.</span>
                  </div>
                </div>
              ) : (
                <form className="newsletter-form" onSubmit={submitNewsletter}>
                  <label htmlFor="newsletter-email" className="sr-only">
                    Twój adres email
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(event) => setNewsletterEmail(event.target.value)}
                    placeholder="Twój adres email"
                  />
                  <button type="submit">
                    Zapisz się
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14M14 7l5 5-5 5" />
                    </svg>
                  </button>
                  <div className="newsletter-consents">
                    <label>
                      <input type="checkbox" required />
                      <span aria-hidden="true">
                        <svg viewBox="0 0 16 16">
                          <path d="m3 8 3 3 7-7" />
                        </svg>
                      </span>
                      Wyrażam zgodę na przetwarzanie danych osobowych do celów marketingowych
                    </label>
                    <label>
                      <input type="checkbox" required />
                      <span aria-hidden="true">
                        <svg viewBox="0 0 16 16">
                          <path d="m3 8 3 3 7-7" />
                        </svg>
                      </span>
                      Wyrażam zgodę na otrzymywanie informacji handlowych na wskazany przeze mnie
                      adres e-mail
                    </label>
                  </div>
                </form>
              )}
            </section>
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-column">
            <h2>Informacje</h2>
            <a href="#">Regulamin</a>
            <a href="#">Polityka prywatności</a>
            <a href="#">BLOG</a>
            <a href="#">FAQ</a>
            <a href="#">Kosmetyki gabinetowe</a>
            <a href="#">Informacja o cookie</a>
          </div>

          <div className="footer-column">
            <h2>O firmie</h2>
            <a href="#">O nas</a>
            <a href="#">Dane kontaktowe</a>
            <a href="#">Punkty rabatowe</a>
            <a href="#">Formularz kontaktowy</a>
            <a href="#">Mapa</a>
          </div>

          <div className="footer-column">
            <h2>Dostawa</h2>
            <a href="#">Czas realizacji</a>
            <a href="#">Koszty dostawy</a>
            <a href="#">Nr konta</a>
            <a href="#">Zgłoś zwrot</a>
          </div>

          <div className="footer-column footer-contact">
            <h2>Kontakt</h2>
            <strong>MojeKosmetyki.pl</strong>
            <address>
              ul. Grunwaldzka 634
              <br />
              62-064 Plewiska k. Poznania
            </address>
            <a href="tel:+48500702085">tel.: 500 702 085</a>
            <a href="mailto:sklep@mojekosmetyki.pl">e-mail: sklep@mojekosmetyki.pl</a>
            <a href="#">Dane kontaktowe</a>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            <span className="footer-logo">MOJE KOSMETYKI</span>
            <small>Le Mont</small>
          </div>
          <p>© {new Date().getFullYear()} MojeKosmetyki.pl. Wszelkie prawa zastrzeżone.</p>
        </div>
      </footer>
    </div>
  );
}
