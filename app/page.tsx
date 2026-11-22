
"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpLeft,
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  Plus,
  Minus,
  Trash2,
  ChevronLeft,
  Sparkles,
  Clock3,
  Truck,
  ShieldCheck,
  CakeSlice,
  Cookie,
  Coffee,
  Croissant,
  Check,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  tag?: string;
};

type CartItem = Product & { quantity: number };


const products: Product[] = [
  // کیک
  {
    id: 1,
    name: "کیک شکلاتی فندق",
    category: "کیک",
    description: "لایه‌های لطیف شکلات، کرم فندق و روکش مخملی",
    price: 485000,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=85",
    tag: "محبوب",
  },
  {
    id: 2,
    name: "چیزکیک نیویورکی",
    category: "کیک",
    description: "بافت خامه‌ای با پایه بیسکویتی کره‌ای",
    price: 395000,
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900&q=85",
    tag: "پیشنهاد ویژه",
  },
  {
    id: 3,
    name: "کیک ردولوت",
    category: "کیک",
    description: "کیک مخملی قرمز با کرم پنیر لطیف",
    price: 440000,
    image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=900&q=85",
  },
  {
    id: 4,
    name: "کیک وانیل توت‌فرنگی",
    category: "کیک",
    description: "کیک اسفنجی وانیلی با کرم و توت‌فرنگی تازه",
    price: 420000,
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=900&q=85",
  },

  // تارت
  {
    id: 5,
    name: "تارت میوه‌های فصل",
    category: "تارت",
    description: "خمیر ترد، کرم وانیل و میوه‌های تازه",
    price: 320000,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&q=85",
  },
  {
    id: 6,
    name: "تارت لیمو",
    category: "تارت",
    description: "کرم لیموی تازه با طعمی متعادل و لطیف",
    price: 285000,
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=900&q=85",
  },
  {
    id: 7,
    name: "تارت شکلات",
    category: "تارت",
    description: "گاناش شکلات تلخ روی خمیر ترد کره‌ای",
    price: 350000,
    image: "https://images.unsplash.com/photo-1542826438-bd32f43d626f?w=900&q=85",
  },

  // شیرینی
  {
    id: 8,
    name: "ماکارون فرانسوی",
    category: "شیرینی",
    description: "پوسته لطیف با مغز کرمی و طعم‌های متنوع",
    price: 265000,
    image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=900&q=85",
    tag: "محبوب",
  },
  {
    id: 9,
    name: "کوکی کره‌ای",
    category: "شیرینی",
    description: "کوکی تازه با عطر کره و بافت ترد",
    price: 175000,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=900&q=85",
  },
  {
    id: 10,
    name: "شیرینی دانمارکی",
    category: "شیرینی",
    description: "خمیر لایه‌ای با کرم لطیف و عطر وانیل",
    price: 195000,
    image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=900&q=85",
  },
  {
    id: 11,
    name: "اکلر وانیلی",
    category: "شیرینی",
    description: "خمیر شو با کرم وانیلی و روکش شکلاتی",
    price: 185000,
    image: "https://images.unsplash.com/photo-1612203985729-70726954388c?w=900&q=85",
  },

  // شکلاتی
  {
    id: 12,
    name: "براونی دارک",
    category: "شکلاتی",
    description: "شکلات تلخ، بافت مرطوب و مغز گردو",
    price: 210000,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&q=85",
  },
  {
    id: 13,
    name: "ترافل شکلاتی",
    category: "شکلاتی",
    description: "توپک‌های شکلاتی با روکش کاکائو",
    price: 240000,
    image: "https://yourimageshare.com/ib/9fM1eQmZu9.jpg",
  },
  {
    id: 14,
    name: "فوندام شکلات",
    category: "شکلاتی",
    description: "کیک شکلاتی با مرکز گرم و روان",
    price: 275000,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&q=85",
    tag: "ویژه",
  },

  // نان و کروسان
  {
    id: 15,
    name: "کروسان کره‌ای",
    category: "نان و کروسان",
    description: "لایه‌های ترد و طلایی با کره واقعی",
    price: 145000,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&q=85",
  },
  {
    id: 16,
    name: "کروسان شکلاتی",
    category: "نان و کروسان",
    description: "کروسان تازه با مغز شکلاتی",
    price: 175000,
    image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=900&q=85",
    tag: "محبوب",
  },
  {
    id: 17,
    name: "نان بریوش",
    category: "نان و کروسان",
    description: "نان نرم و کره‌ای با بافت لطیف",
    price: 155000,
    image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=900&q=85",
  },
  {
    id: 18,
    name: "پین‌او‌شکلات",
    category: "نان و کروسان",
    description: "خمیر لایه‌ای با شکلات تلخ در مرکز",
    price: 185000,
    image: "https://images.unsplash.com/photo-1623334044303-241021148842?w=900&q=85",
  },
];


const categories = [
  "همه محصولات",
  "کیک",
  "تارت",
  "شیرینی",
  "شکلاتی",
  "نان و کروسان",
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("fa-IR").format(price);

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [category, setCategory] = useState("همه محصولات");
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("hamix-cart");
      const savedFavorites = localStorage.getItem("hamix-favorites");
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
    } catch {
      setCart([]);
      setFavorites([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("hamix-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("hamix-favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "همه محصولات" || product.category === category;
      const matchesSearch =
        product.name.includes(search.trim()) ||
        product.description.includes(search.trim());
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const addToCart = (product: Product) => {
    setCart((current) => {
      const exists = current.find((item) => item.id === product.id);
      if (exists) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
    setToast(`${product.name} به سبد خرید اضافه شد`);
  };

  const changeQuantity = (id: number, amount: number) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen overflow-hidden bg-[#F7F6F3] text-[#191919]"
    >
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800;900&display=swap");
        * {
          font-family: "Vazirmatn", sans-serif;
          box-sizing: border-box;
        }
        html {
          scroll-behavior: smooth;
        }
        body {
          margin: 0;
          background: #f7f6f3;
        }
        ::selection {
          background: #b7a17d;
          color: #171717;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          scrollbar-width: none;
        }
      `}</style>

      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 md:px-7 md:pt-4">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between rounded-[22px] border border-black/[0.055] bg-white/95 px-5 shadow-[0_8px_35px_rgba(0,0,0,0.045)] backdrop-blur-xl md:px-9">
          <button
            onClick={() => scrollTo("home")}
            className="group flex items-center gap-2"
            aria-label="HAMIX home"
          >
            <span className="text-[29px] font-black tracking-[-2px] text-[#171717] transition group-hover:tracking-[-1px]">
              HAMIX<span className="text-[#B7A17D]">.</span>
            </span>
            <span className="hidden border-r border-[#D9D2C7] pr-3 text-[9px] font-semibold tracking-[2px] text-[#8B8378] sm:block">
              PATISSERIE
              <br />
              <span className="tracking-[3px]">ATELIER</span>
            </span>
          </button>

          <nav className="hidden items-center gap-9 lg:flex">
            {[
              ["خانه", "home"],
              ["محصولات", "products"],
              ["داستان ما", "story"],
              ["ارتباط با ما", "contact"],
            ].map(([label, id]) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="relative text-[13px] font-medium text-[#55514B] transition hover:text-[#B39A70]"
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-full text-[#292929] transition hover:bg-[#F3F0EB]"
              aria-label="جستجو"
            >
              <Search size={19} strokeWidth={1.7} />
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="relative flex h-11 items-center gap-2 rounded-full bg-[#171717] px-4 text-white transition hover:bg-[#38332D]"
            >
              <ShoppingBag size={17} strokeWidth={1.7} />
              <span className="hidden text-xs sm:block">سبد خرید</span>
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-[#B7A17D] px-1 text-[10px] font-bold text-black">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 lg:hidden"
              aria-label="منو"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mx-auto mt-2 flex max-w-[1440px] items-center gap-3 rounded-[18px] border border-black/5 bg-white p-3 shadow-xl"
            >
              <Search size={19} className="text-[#9C8A70]" />
              <input
                autoFocus
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  scrollTo("products");
                }}
                placeholder="دنبال چه طعمی می‌گردی؟"
                className="w-full bg-transparent text-sm outline-none placeholder:text-[#A7A29B]"
              />
              <button
                onClick={() => {
                  setSearch("");
                  setSearchOpen(false);
                }}
                className="rounded-full p-2 hover:bg-[#F4F1EC]"
              >
                <X size={17} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <div className="h-[108px]" />

      {/* Hero */}
      <section id="home" className="px-3 md:px-7">
        <div className="relative mx-auto min-h-[590px] max-w-[1440px] overflow-hidden rounded-[30px] bg-[#171717] md:min-h-[650px] md:rounded-[38px]">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1800&q=90"
              alt="کیک شکلاتی"
              className="h-full w-full object-cover object-center opacity-[0.63]"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#111111] via-[#111111]/85 to-[#111111]/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
          </div>

          <div className="absolute -left-24 -top-28 h-[420px] w-[420px] rounded-full border border-white/[0.09]" />
          <div className="absolute -left-12 -top-16 h-[300px] w-[300px] rounded-full border border-[#B7A17D]/20" />

          <div className="relative z-10 flex min-h-[590px] flex-col justify-center px-7 py-16 md:min-h-[650px] md:px-16 lg:px-24">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-[690px]"
            >
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-10 bg-[#B7A17D]" />
                <span className="text-[10px] font-semibold tracking-[4px] text-[#D0B994] md:text-xs">
                  THE ART OF TASTE
                </span>
              </div>

              <h1 className="text-[43px] font-black leading-[1.35] tracking-tight text-white sm:text-6xl md:text-[76px] md:leading-[1.25]">
                طعمی که
                <br />
                <span className="text-[#C6AE8B]">به یاد می‌ماند.</span>
              </h1>

              <p className="mt-7 max-w-[440px] text-sm font-light leading-8 text-white/65 md:text-base md:leading-9">
                در HAMIX، هر جزئیات با دقت انتخاب می‌شود؛ از اولین لایه تا
                آخرین طعم. تجربه‌ای متفاوت از شیرینی و ظرافت.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => scrollTo("products")}
                  className="group flex h-[54px] items-center gap-5 rounded-xl bg-[#C2AA86] px-6 text-sm font-bold text-[#171717] transition hover:bg-[#D6C3A5]"
                >
                  کشف محصولات
                  <ArrowLeft
                    size={17}
                    className="transition group-hover:-translate-x-1"
                  />
                </button>
                <button
                  onClick={() => scrollTo("story")}
                  className="flex h-[54px] items-center gap-2 rounded-xl border border-white/25 px-6 text-sm text-white transition hover:border-white/60 hover:bg-white/5"
                >
                  داستان HAMIX
                  <ArrowUpLeft size={16} />
                </button>
              </div>
            </motion.div>

            <div className="absolute bottom-8 left-8 hidden items-center gap-3 text-white/60 md:flex">
              <span className="text-[10px] tracking-[3px]">EST. HAMIX</span>
              <span className="h-px w-12 bg-[#B7A17D]/70" />
              <span className="text-[10px] tracking-[2px]">CRAFTED WITH CARE</span>
            </div>

            <div className="absolute bottom-8 right-8 hidden items-center gap-2 text-[#D3C0A1] md:flex">
              <Sparkles size={16} />
              <span className="text-xs">ظرافت در هر جزئیات</span>
            </div>
          </div>
        </div>
      </section>

      {/* Intro strip */}
      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-7 px-6 py-16 md:grid-cols-[1fr_auto] md:items-end md:px-12 md:py-24">
        <div>
          <span className="text-[10px] font-bold tracking-[4px] text-[#A48D6D]">
            A LITTLE INTRODUCTION
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-relaxed md:text-[43px]">
            شیرینیِ لحظه‌های
            <span className="text-[#AE9878]"> خاص.</span>
          </h2>
        </div>
        <p className="max-w-[440px] text-sm leading-8 text-[#77716A]">
          بعضی لحظه‌ها ارزش متفاوت بودن دارند. ما برای همین لحظه‌ها، ترکیبی از
          کیفیت، خلاقیت و هنر را در هر محصول کنار هم قرار می‌دهیم.
        </p>
      </section>

      {/* Products */}
      <section id="products" className="scroll-mt-28 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-12">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-[10px] font-bold tracking-[4px] text-[#A48D6D]">
                OUR COLLECTION
              </span>
              <h2 className="mt-3 text-3xl font-extrabold md:text-[42px]">
                انتخابی از دنیای HAMIX
              </h2>
              <p className="mt-3 text-sm text-[#89837C]">
                ساخته‌شده برای لحظه‌هایی که معمولی نیستند.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#9A8A73]">
              <span className="h-px w-8 bg-[#B7A17D]" />
              دست‌چین‌شده با وسواس
            </div>
          </div>

          <div className="hide-scrollbar mb-8 flex gap-2 overflow-x-auto pb-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`shrink-0 rounded-full px-5 py-3 text-xs font-medium transition ${
                  category === item
                    ? "bg-[#191919] text-white"
                    : "border border-[#E9E5DF] bg-white text-[#77716A] hover:border-[#B7A17D] hover:text-[#171717]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredProducts.map((product, index) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.045 }}
                className="group flex min-w-0 items-center gap-4 rounded-[22px] border border-[#EEEAE4] bg-[#FDFCFB] p-3 transition hover:border-[#D5C5AB] hover:bg-white hover:shadow-[0_12px_35px_rgba(0,0,0,0.045)] sm:gap-6 sm:p-4 md:gap-8"
              >
                <div className="relative h-[112px] w-[112px] shrink-0 overflow-hidden rounded-[17px] bg-[#EAE5DE] sm:h-[145px] sm:w-[170px] md:h-[160px] md:w-[205px]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  {product.tag && (
                    <span className="absolute right-2 top-2 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-bold text-[#6D5B42] backdrop-blur">
                      {product.tag}
                    </span>
                  )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-center py-1">
                  <span className="text-[10px] font-semibold text-[#AA9270]">
                    {product.category}
                  </span>
                  <h3 className="mt-2 truncate text-sm font-extrabold sm:text-lg">
                    {product.name}
                  </h3>
                  <p className="mt-2 hidden max-w-[430px] text-xs leading-7 text-[#8B857D] sm:block">
                    {product.description}
                  </p>
                  <div className="mt-3 text-xs font-bold text-[#252525] sm:mt-4 sm:text-sm">
                    {formatPrice(product.price)}
                    <span className="mr-1 text-[10px] font-normal text-[#969087]">
                      تومان
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 flex-col items-center gap-2 sm:flex-row">
                  <button
                    onClick={() => toggleFavorite(product.id)}
                    className={`flex h-9 w-9 items-center justify-center rounded-full transition sm:h-10 sm:w-10 ${
                      favorites.includes(product.id)
                        ? "bg-[#F5E9E5] text-[#B45E50]"
                        : "bg-[#F1EFEB] text-[#77716A] hover:bg-[#E9E3D9]"
                    }`}
                    aria-label="افزودن به علاقه‌مندی‌ها"
                  >
                    <Heart
                      size={17}
                      fill={
                        favorites.includes(product.id) ? "currentColor" : "none"
                      }
                    />
                  </button>
                  <button
                    onClick={() => addToCart(product)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#191919] text-white transition hover:bg-[#B7A17D] hover:text-[#171717] sm:h-11 sm:w-auto sm:gap-2 sm:px-5"
                    aria-label="افزودن به سبد خرید"
                  >
                    <Plus size={18} />
                    <span className="hidden text-xs font-semibold sm:block">
                      افزودن به سبد
                    </span>
                  </button>
                </div>
              </motion.article>
            ))}

            {filteredProducts.length === 0 && (
              <div className="rounded-[22px] border border-dashed border-[#D9D2C7] py-16 text-center text-sm text-[#89837C]">
                محصولی با این مشخصات پیدا نشد.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Editorial feature */}
      <section className="px-3 py-16 md:px-7 md:py-24">
        <div className="mx-auto grid max-w-[1440px] overflow-hidden rounded-[30px] bg-[#EAE6DF] md:grid-cols-2 md:rounded-[36px]">
          <div className="relative min-h-[340px] overflow-hidden md:min-h-[510px]">
            <img
              src="https://images.unsplash.com/photo-1551024506-0bccd828d307?w=1200&q=85"
              alt="شیرینی دست‌ساز"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            <span className="absolute bottom-7 right-7 rounded-full border border-white/50 bg-black/20 px-4 py-2 text-[10px] tracking-[2px] text-white backdrop-blur">
              MADE WITH PASSION
            </span>
          </div>
          <div className="flex flex-col justify-center px-7 py-12 md:px-14 lg:px-20">
            <span className="text-[10px] font-bold tracking-[4px] text-[#9B805B]">
              BEHIND EVERY BITE
            </span>
            <h2 className="mt-5 text-3xl font-extrabold leading-[1.7] md:text-[42px]">
              زیبایی در جزئیات
              <br />
              <span className="text-[#A58D6D]">پنهان شده است.</span>
            </h2>
            <p className="mt-5 text-sm leading-9 text-[#716B63]">
              از انتخاب مواد اولیه تا ظرافت نهایی، هر مرحله بخشی از یک تجربه
              است. ما به کیفیتی باور داریم که نیازی به اغراق ندارد؛ کیفیتی که
              خودش را در طعم نشان می‌دهد.
            </p>
            <button
              onClick={() => scrollTo("story")}
              className="group mt-8 flex w-fit items-center gap-3 rounded-xl bg-[#191919] px-6 py-4 text-xs font-semibold text-white transition hover:bg-[#3A342D]"
            >
              بیشتر درباره ما
              <ArrowLeft
                size={16}
                className="transition group-hover:-translate-x-1"
              />
            </button>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-12 md:py-20">
        <div className="mb-12 text-center">
          <span className="text-[10px] font-bold tracking-[4px] text-[#A48D6D]">
            THE HAMIX STANDARD
          </span>
          <h2 className="mt-4 text-3xl font-extrabold md:text-[40px]">
            چیزی فراتر از یک شیرینی
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Sparkles,
              title: "توجه به جزئیات",
              text: "هر محصول با دقت و ظرافت آماده می‌شود.",
            },
            {
              icon: ShieldCheck,
              title: "کیفیت انتخاب‌شده",
              text: "اهمیت کیفیت در تمام مراحل برای ما جدی است.",
            },
            {
              icon: Clock3,
              title: "تازگی و طراوت",
              text: "تجربه‌ای تازه با توجه به زمان آماده‌سازی.",
            },
            {
              icon: Heart,
              title: "ساخته‌شده با عشق",
              text: "با عشق به طعم، زیبایی و تجربه متفاوت.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-[22px] border border-[#EAE6DF] bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F1ECE4] text-[#9D8665]">
                <Icon size={21} strokeWidth={1.6} />
              </div>
              <h3 className="mt-6 text-sm font-extrabold">{title}</h3>
              <p className="mt-3 text-xs leading-7 text-[#89837C]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section id="story" className="scroll-mt-24 px-3 py-14 md:px-7 md:py-20">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[30px] bg-[#191919] px-7 py-16 text-center md:rounded-[36px] md:px-16 md:py-24">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-[#B7A17D]/20" />
          <div className="absolute -bottom-48 -left-24 h-96 w-96 rounded-full border border-[#B7A17D]/15" />
          <div className="relative z-10 mx-auto max-w-[700px]">
            <span className="text-[10px] font-bold tracking-[4px] text-[#C3AA86]">
              OUR PHILOSOPHY
            </span>
            <h2 className="mt-6 text-3xl font-extrabold leading-[1.7] text-white md:text-[48px]">
              ما به طعم‌های
              <span className="text-[#C3AA86]"> ماندگار </span>
              فکر می‌کنیم.
            </h2>
            <p className="mt-6 text-sm leading-9 text-white/55">
              HAMIX جایی برای کنار هم قرار گرفتن سلیقه، کیفیت و خلاقیت است.
              هدف ما ساختن تجربه‌ای دلنشین است؛ تجربه‌ای که از ظاهر زیبا شروع
              می‌شود و با طعمی به‌یادماندنی ادامه پیدا می‌کند.
            </p>
            <div className="mx-auto mt-9 h-px w-16 bg-[#B7A17D]" />
            <div className="mt-5 text-2xl font-black tracking-[-1px] text-white">
              HAMIX<span className="text-[#C3AA86]">.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 bg-white px-5 py-16 md:px-12 md:py-20">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <span className="text-[10px] font-bold tracking-[4px] text-[#A48D6D]">
              LET'S CONNECT
            </span>
            <h2 className="mt-4 text-3xl font-extrabold md:text-[40px]">
              یک تجربه شیرین، از همین‌جا
            </h2>
            <p className="mt-4 text-sm leading-8 text-[#89837C]">
              برای اطلاع از محصولات و سفارش‌ها، از راه‌های ارتباطی مجموعه
              استفاده کنید.
            </p>
          </div>
          <a
            href="#products"
            className="group flex h-[54px] w-fit items-center gap-5 rounded-xl bg-[#191919] px-7 text-sm font-semibold text-white transition hover:bg-[#B7A17D] hover:text-[#171717]"
          >
            مشاهده محصولات
            <ArrowLeft
              size={17}
              className="transition group-hover:-translate-x-1"
            />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#171717] px-5 pb-8 pt-14 text-white md:px-12">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 border-b border-white/10 pb-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="text-[36px] font-black tracking-[-2px]">
              HAMIX<span className="text-[#B7A17D]">.</span>
            </div>
            <div className="mt-1 text-[9px] font-semibold tracking-[4px] text-[#B7A17D]">
              PATISSERIE ATELIER
            </div>
            <p className="mt-6 max-w-[340px] text-xs leading-8 text-white/45">
              هنر خلق طعم‌هایی که در خاطر می‌مانند. کیفیت، ظرافت و تجربه‌ای
              متفاوت در دنیای شیرینی.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold">دسترسی سریع</h3>
            <div className="mt-6 flex flex-col items-start gap-4 text-xs text-white/50">
              <button onClick={() => scrollTo("home")} className="hover:text-white">خانه</button>
              <button onClick={() => scrollTo("products")} className="hover:text-white">محصولات</button>
              <button onClick={() => scrollTo("story")} className="hover:text-white">درباره HAMIX</button>
              <button onClick={() => scrollTo("contact")} className="hover:text-white">ارتباط با ما</button>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold">HAMIX در شبکه‌های اجتماعی</h3>
            <p className="mt-6 text-xs leading-7 text-white/45">
              برای دنبال کردن تازه‌ترین محصولات و خبرهای HAMIX همراه ما باشید.
            </p>
            
          </div>
        </div>

        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 pt-7 text-[10px] text-white/35 sm:flex-row">
          <span>©HAMIX. All rights reserved.</span>
          <span className="tracking-[2px]">MADE WITH TASTE & PASSION</span>
        </div>
      </footer>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm"
              aria-label="بستن منو"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed bottom-0 right-0 top-0 z-[51] w-[ min(86%,380px)] rounded-l-[28px] bg-white p-7 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl font-black tracking-[-2px]">
                  HAMIX<span className="text-[#B7A17D]">.</span>
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full bg-[#F2F0EC] p-3"
                >
                  <X size={19} />
                </button>
              </div>
              <div className="mt-14 flex flex-col gap-2">
                {[
                  ["خانه", "home"],
                  ["محصولات", "products"],
                  ["داستان ما", "story"],
                  ["ارتباط با ما", "contact"],
                ].map(([label, id]) => (
                  <button
                    key={id}
                    onClick={() => scrollTo(id)}
                    className="flex items-center justify-between rounded-xl px-4 py-5 text-right text-sm font-semibold transition hover:bg-[#F5F2ED]"
                  >
                    {label}
                    <ChevronLeft size={17} className="text-[#B7A17D]" />
                  </button>
                ))}
              </div>
              <div className="absolute bottom-8 right-7 text-[10px] tracking-[3px] text-[#B7A17D]">
                PATISSERIE ATELIER
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Cart drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 z-[60] bg-black/45 backdrop-blur-sm"
              aria-label="بستن سبد خرید"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed bottom-0 right-0 top-0 z-[61] flex w-full max-w-[460px] flex-col rounded-l-[28px] bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#EEEAE4] px-6 py-6">
                <div>
                  <h3 className="text-lg font-extrabold">سبد خرید</h3>
                  <p className="mt-1 text-[11px] text-[#928B82]">
                    {formatPrice(cartCount)} عدد محصول
                  </p>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="rounded-full bg-[#F2F0EC] p-3"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-5">
                {cart.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F3F0EA] text-[#A48D6D]">
                      <ShoppingBag size={30} strokeWidth={1.4} />
                    </div>
                    <h4 className="mt-6 text-base font-bold">
                      سبد خریدت هنوز خالیه
                    </h4>
                    <p className="mt-2 text-xs text-[#928B82]">
                      وقتشه یک طعم دوست‌داشتنی انتخاب کنی.
                    </p>
                    <button
                      onClick={() => {
                        setCartOpen(false);
                        scrollTo("products");
                      }}
                      className="mt-6 rounded-xl bg-[#191919] px-6 py-3 text-xs font-semibold text-white"
                    >
                      دیدن محصولات
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-4 rounded-[18px] border border-[#EEEAE4] p-3"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-24 w-24 shrink-0 rounded-xl object-cover"
                        />
                        <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
                          <div>
                            <h4 className="truncate text-sm font-bold">
                              {item.name}
                            </h4>
                            <p className="mt-2 text-xs text-[#9A8A73]">
                              {formatPrice(item.price)} تومان
                            </p>
                          </div>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center gap-3 rounded-full bg-[#F3F1ED] px-2 py-1">
                              <button
                                onClick={() => changeQuantity(item.id, 1)}
                                aria-label="افزایش تعداد"
                              >
                                <Plus size={14} />
                              </button>
                              <span className="min-w-4 text-center text-xs font-bold">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => changeQuantity(item.id, -1)}
                                aria-label="کاهش تعداد"
                              >
                                <Minus size={14} />
                              </button>
                            </div>
                            <button
                              onClick={() =>
                                setCart((current) =>
                                  current.filter((p) => p.id !== item.id)
                                )
                              }
                              className="rounded-full p-2 text-[#B77B70] hover:bg-[#F8EEEC]"
                              aria-label="حذف محصول"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t border-[#EEEAE4] px-6 py-6">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-sm text-[#77716A]">مبلغ کل</span>
                    <span className="text-lg font-extrabold">
                      {formatPrice(cartTotal)}
                      <span className="mr-1 text-xs font-normal text-[#89837C]">
                        تومان
                      </span>
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      setToast("برای ثبت سفارش، اتصال درگاه و بک‌اند لازم است.")
                    }
                    className="flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#191919] text-sm font-bold text-white transition hover:bg-[#3A342D]"
                  >
                    ادامه فرایند سفارش
                    <ArrowLeft size={17} />
                  </button>
                  <p className="mt-3 text-center text-[10px] leading-6 text-[#A19A90]">
                    ثبت نهایی سفارش پس از اتصال سیستم پرداخت فعال می‌شود.
                  </p>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            className="fixed bottom-6 left-1/2 z-[80] flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-2xl bg-[#191919] px-5 py-4 text-xs font-medium text-white shadow-2xl"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#B7A17D] text-black">
              <Check size={14} />
            </span>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
