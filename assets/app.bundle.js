/**
 * Mishra Mobile Care - Flagship Modern E-Commerce Application
 * Built with React 18 & Tailwind CSS. Zero-delay execution.
 * Official Contact: 9812380840 (+977 9812380840)
 */

(function () {
  const { useState, useEffect, useMemo, useRef, createElement: h } = React;

  // --- CRISP VECTOR SVG ICONS (Zero Amateur Emojis) ---
  const svgProps = {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 2,
    stroke: "currentColor",
    className: "w-5 h-5 inline-block"
  };

  const IconSearch = (p) =>
    h("svg", { ...svgProps, ...p },
      h("circle", { cx: 11, cy: 11, r: 8 }),
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "m21 21-4.35-4.35" })
    );

  const IconShoppingBag = (p) =>
    h("svg", { ...svgProps, ...p },
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M16 11V7a4 4 0 0 0-8 0v4M5 9h14l1 12H4L5 9z" })
    );

  const IconHeart = (p) =>
    h("svg", { ...svgProps, ...p },
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" })
    );

  const IconWhatsApp = (p) =>
    h("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      className: "w-5 h-5 inline-block",
      ...p
    },
      h("path", { d: "M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.41a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.84-.86 2.06 0 1.21.88 2.39 1.01 2.55.12.17 1.74 2.66 4.21 3.73.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.18-.47-.3" })
    );

  const IconPhone = (p) =>
    h("svg", { ...svgProps, ...p },
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" })
    );

  const IconStar = (p) =>
    h("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      className: "w-4 h-4 text-amber-400 inline-block",
      ...p
    },
      h("path", { fillRule: "evenodd", d: "M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z", clipRule: "evenodd" })
    );

  const IconShield = (p) =>
    h("svg", { ...svgProps, ...p },
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }),
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "m9 12 2 2 4-4" })
    );

  const IconTruck = (p) =>
    h("svg", { ...svgProps, ...p },
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" }),
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M15 18H9" }),
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M19 18h2a1 1 0 0 0 1-1v-5l-3-4h-5v10z" }),
      h("circle", { cx: 7, cy: 18, r: 2 }),
      h("circle", { cx: 17, cy: 18, r: 2 })
    );

  const IconRefresh = (p) =>
    h("svg", { ...svgProps, ...p },
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M3 3v5h5" })
    );

  const IconWrench = (p) =>
    h("svg", { ...svgProps, ...p },
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "m14.7 6.3 3 3a1 1 0 0 1 0 1.4l-7.9 7.9a2 2 0 0 1-1.4.6H5v-3.4a2 2 0 0 1 .6-1.4l7.9-7.9a1 1 0 0 1 1.2-.2Z" })
    );

  const IconSparkles = (p) =>
    h("svg", { ...svgProps, ...p },
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" })
    );

  const IconVolume = (p) =>
    h("svg", { ...svgProps, ...p },
      h("polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }),
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M15.54 8.46a5 5 0 0 1 0 7.07" }),
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M19.07 4.93a10 10 0 0 1 0 14.14" })
    );

  const IconVolumeMute = (p) =>
    h("svg", { ...svgProps, ...p },
      h("polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }),
      h("line", { x1: 22, y1: 9, x2: 16, y2: 15, strokeLinecap: "round" }),
      h("line", { x1: 16, y1: 9, x2: 22, y2: 15, strokeLinecap: "round" })
    );

  const IconPlay = (p) =>
    h("svg", { ...svgProps, ...p },
      h("polygon", { points: "6 3 20 12 6 21 6 3", fill: "currentColor" })
    );

  const IconCheck = (p) =>
    h("svg", { ...svgProps, ...p },
      h("polyline", { points: "20 6 9 17 4 12", strokeLinecap: "round", strokeLinejoin: "round" })
    );

  const IconClose = (p) =>
    h("svg", { ...svgProps, ...p },
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M18 6 6 18M6 6l12 12" })
    );

  const IconArrowRight = (p) =>
    h("svg", { ...svgProps, ...p },
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M5 12h14M12 5l7 7-7 7" })
    );

  const IconChevronLeft = (p) =>
    h("svg", { ...svgProps, ...p },
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "m15 19-7-7 7-7" })
    );

  const IconChevronRight = (p) =>
    h("svg", { ...svgProps, ...p },
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "m9 5 7 7-7 7" })
    );

  const IconUser = (p) =>
    h("svg", { ...svgProps, ...p },
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" })
    );

  const IconLogOut = (p) =>
    h("svg", { ...svgProps, ...p },
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l3 3m0 0-3 3m3-3H3" })
    );

  const IconGoogle = (p) =>
    h("svg", { viewBox: "0 0 24 24", className: "w-5 h-5 flex-shrink-0 inline-block", ...p },
      h("path", { fill: "#4285F4", d: "M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.65v3.03h3.88c2.27-2.09 3.665-5.17 3.665-9.12z" }),
      h("path", { fill: "#34A853", d: "M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.03c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.28v3.12C3.3 21.36 7.37 24 12 24z" }),
      h("path", { fill: "#FBBC05", d: "M5.28 14.29c-.25-.72-.38-1.49-.38-2.29s.13-1.57.38-2.29V6.59H1.28C.46 8.2 0 10.04 0 12s.46 3.8 1.28 5.41l4-3.12z" }),
      h("path", { fill: "#EA4335", d: "M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.37 0 3.3 2.64 1.28 6.59l4 3.12c.95-2.83 3.6-4.96 6.72-4.96z" })
    );

  const IconGoldCoin = (p) =>
    h("svg", { viewBox: "0 0 24 24", fill: "currentColor", className: "w-4 h-4 inline-block flex-shrink-0", ...p },
      h("circle", { cx: 12, cy: 12, r: 10, fill: "#F59E0B", stroke: "#78350F", strokeWidth: 1.5 }),
      h("circle", { cx: 12, cy: 12, r: 7.5, fill: "#FDE047" }),
      h("text", { x: 12, y: 15, textAnchor: "middle", fill: "#78350F", fontSize: 9, fontWeight: 900 }, "C")
    );

  const IconSun = (p) =>
    h("svg", { ...svgProps, ...p },
      h("circle", { cx: 12, cy: 12, r: 4 }),
      h("path", { strokeLinecap: "round", d: "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" })
    );

  const IconMoon = (p) =>
    h("svg", { ...svgProps, ...p },
      h("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" })
    );

  const RECHARGE_PACKS = [
    { rupees: 50, coinsRequired: 500, label: "Rs. 50 Recharge" },
    { rupees: 100, coinsRequired: 1000, label: "Rs. 100 Recharge", popular: true },
    { rupees: 200, coinsRequired: 2000, label: "Rs. 200 Recharge" },
    { rupees: 500, coinsRequired: 5000, label: "Rs. 500 Recharge", jackpot: true }
  ];

  const CONVERT_RS_PACKS = [
    { coins: 100, rupees: 1, label: "Rs. 1 Cash" },
    { coins: 500, rupees: 5, label: "Rs. 5 Cash" },
    { coins: 1000, rupees: 10, label: "Rs. 10 Cash", popular: true },
    { coins: 2000, rupees: 20, label: "Rs. 20 Cash" },
    { coins: 5000, rupees: 50, label: "Rs. 50 Cash", jackpot: true },
    { coins: 10000, rupees: 100, label: "Rs. 100 Cash" }
  ];

  // --- 12-SEGMENT BONUS GAME WHEEL CONFIGURATION ---
  const WHEEL_SEGMENTS = [
    { label: "10", value: 10, isCream: true, weight: 26 },
    { label: "20", value: 20, isCream: false, weight: 20 },
    { label: "40", value: 40, isCream: true, weight: 15 },
    { label: "60", value: 60, isCream: false, weight: 12 },
    { label: "80", value: 80, isCream: true, weight: 10 },
    { label: "5000", value: 5000, isJackpot: true, weight: 0.1 },
    { label: "100", value: 100, isCream: true, weight: 7 },
    { label: "200", value: 200, isCream: false, weight: 4 },
    { label: "400", value: 400, isCream: true, weight: 2 },
    { label: "800", value: 800, isCream: false, weight: 1 },
    { label: "1500", value: 1500, isCream: true, weight: 0.4 },
    { label: "5000", value: 5000, isJackpot: true, weight: 0.1 }
  ];

  // --- BRAND & PRODUCTS DATA ---
  const STORE = {
    name: "Mishra Mobile Care",
    tagline: "Mobile Accessories, Repairing and More",
    phone: "9812380840",
    whatsapp: "9779812380840",
    location: "Main Market, Nepal",
    hours: "Sun - Fri: 9:00 AM - 8:00 PM | Sat: 10:00 AM - 6:00 PM",
    logo: "assets/logo/logo.png",
    logoDesign: "assets/logo/logo-design.png",
    qr: "assets/logo/qr-payment.png",
    jingle: "assets/audio/mishra-ad.mp3"
  };

  // Real Google Sign-In (Google Identity Services OAuth 2.0 Web Client ID)
  // Paste your public Web Client ID from Google Cloud Console -> APIs & Services -> Credentials
  // Example: "1234567890-abc123def456.apps.googleusercontent.com"
  // Note: Real Google OAuth requires serving the site over http://localhost or https:// (not file://).
  const GOOGLE_CLIENT_ID = "";

  const HERO_SLIDES = [
    {
      id: "armor-bass-450",
      type: "banner",
      brand: "ARMOR",
      model: "Bass 450",
      alt: "Armor Bass 450 Portable Bluetooth Speaker - 20W Stereo Sound, 6 Hours Playtime",
      image: "https://drive.google.com/thumbnail?id=1jNSaphsRSl83aaXZvGDCERLt3xSCI8KU&sz=w1600",
      bgGradient: "from-[#021E26] via-[#01151E] to-[#0C171D]",
      link: "#products"
    },
    {
      id: "vgr-v071",
      type: "banner",
      fit: "cover",
      brand: "VGR",
      model: "V-071 Mini Shaver",
      alt: "VGR V-071 Mini Shaver - Precision Grooming, USB Corded / Cordless",
      image: "https://drive.google.com/thumbnail?id=1HdRHNcr7dHtAFf1XBU58KkYC0PFflKGo&sz=w1600",
      bgGradient: "from-[#0A1215] via-[#0C1417] to-[#2F3E45]",
      link: "#products"
    },
    {
      id: "lifestick-w8l",
      type: "banner",
      fit: "cover",
      brand: "Q185",
      model: "Lifestick W8-L",
      alt: "Q185 Lifestick W8-L Smart Selfie Stick with Auto-Tracking Gimbal",
      image: "https://drive.google.com/thumbnail?id=1oXtPJpYedM5WfF8xD_Zg3zrZx4MhrYIi&sz=w1600",
      bgGradient: "from-[#201B43] via-[#1C163B] to-[#322E60]",
      link: "#products"
    },
    {
      id: "mypod-s2",
      type: "banner",
      fit: "cover",
      theme: "light",
      brand: "MY POWER",
      model: "SmartPods MYPOD S2",
      alt: "MY POWER SmartPods MYPOD S2 True Wireless Headset - Bluetooth 5.0, Smart Touch Control",
      image: "https://drive.google.com/thumbnail?id=1ZrIhoHaawULuuFot5lRWsRcPML9qDlSH&sz=w1600",
      bgGradient: "from-[#F8FAFC] via-[#FFFBEB] to-[#FACC15]",
      link: "#products"
    }
  ];

  // Navbar categories (gbnstore style) — single source of truth for catalog filtering
  const NAV_CATS = [
    { id: "all", name: "All Categories" },
    { id: "nav-audio", name: "Audio", cats: ["audio"], kw: ["earbud", "earphone", "headphone", "neckband", "tws", "airdopes"], subs: [
      { id: "sub-earbuds", name: "Earbuds", kw: ["earbud", "tws", "airdopes", "buds"] },
      { id: "sub-earphone", name: "Earphone", kw: ["earphone", "neckband"] },
      { id: "sub-headphone", name: "Headphone", kw: ["headphone"] }
    ] },
    { id: "nav-speakers", name: "Speakers", cats: ["speakers"], kw: ["speaker", "soundbar"] },
    { id: "nav-charger", name: "Charger", cats: ["chargers"], kw: ["charger", "adapter", "adaptor", "cable"], not: ["power bank", "powerbank"], subs: [
      { id: "sub-charger", name: "Charger", kw: ["charger"] },
      { id: "sub-adapter", name: "Adapter", kw: ["adapter", "adaptor"] },
      { id: "sub-cable", name: "Data Cable", kw: ["cable"] }
    ] },
    { id: "nav-backup", name: "BackUp", cats: ["backup"], kw: ["power bank", "powerbank", " ups"], subs: [
      { id: "sub-powerbank", name: "Power Bank", kw: ["power bank", "powerbank"] },
      { id: "sub-ups", name: "UPS", kw: [" ups"] }
    ] },
    { id: "nav-creator", name: "Creator Gear", cats: ["creator-gear", "microphones"], kw: ["microphone", "tripod", "ring light"] },
    { id: "nav-care", name: "Personal Care", cats: ["grooming"], kw: ["trimmer", "shaver", "grooming"] },
    { id: "nav-watch", name: "Smart Watch", cats: ["smartwatches"], kw: ["smart watch", "smartwatch"] },
    { id: "nav-others", name: "Others", cats: ["gadgets", "accessories", "repair"] }
  ];

  const navMatch = (p, id) => {
    const text = " " + (p.name + " " + p.brand).toLowerCase();
    for (const c of NAV_CATS) {
      const sub = c.subs && c.subs.find((s) => s.id === id);
      if (sub) return sub.kw.some((k) => text.includes(k));
    }
    const nav = NAV_CATS.find((c) => c.id === id);
    if (!nav) return false;
    if (nav.id === "nav-backup") return (nav.cats && nav.cats.includes(p.category)) || nav.kw.some((k) => text.includes(k));
    if (nav.not && nav.not.some((k) => text.includes(k))) return false;
    if (nav.id === "nav-others") {
      return nav.cats.includes(p.category) && !NAV_CATS.some((c) => c.kw && c.id !== "nav-others" && c.id !== "nav-charger" && c.kw.some((k) => text.includes(k)));
    }
    return (nav.cats && nav.cats.includes(p.category)) || (nav.kw && nav.kw.some((k) => text.includes(k)));
  };

  const getNavCatInfo = (id) => {
    if (!id || id === "all") return { label: "All Categories", parent: null, sub: null };
    for (const c of NAV_CATS) {
      if (c.id === id) return { label: c.name, parent: c, sub: null };
      const sub = c.subs && c.subs.find((s) => s.id === id);
      if (sub) return { label: `${c.name} › ${sub.name}`, parent: c, sub };
    }
    return { label: "All Categories", parent: null, sub: null };
  };

  const PRODUCTS = [
    {
      id: "armor-ar401",
      name: "Armor AR-401 HD Bluetooth Calling Smart Watch",
      category: "smartwatches",
      brand: "Armor",
      price: 2999,
      originalPrice: 4499,
      discount: "33% OFF",
      rating: 4.9,
      reviews: 128,
      badge: "BEST SELLER",
      badgeClass: "bg-brand-primary text-white",
      image: "assets/products/featured/armor-ar401.png",
      gallery: ["assets/products/featured/armor-ar401.png", "assets/posters/square/Armor AR-401.png"],
      desc: "High-grade 1.83\" HD display smartwatch with direct Bluetooth call answering, 24/7 heart rate, blood oxygen (SpO2), 100+ fitness tracking modes, and IP68 water resistance.",
      specs: [
        "1.83\" Vibrant HD Touch Screen with Anti-scratch glass",
        "Direct Bluetooth Calling with built-in HD speaker & mic",
        "100+ Sports & Fitness workout modes",
        "Continuous Heart Rate, SpO2 & Sleep Monitor",
        "IP68 Sweat & Rain Resistant",
        "7 Days Active Battery Life (Type-C Magnetic Charger)"
      ]
    },
    {
      id: "armor-b75",
      name: "Armor B-75 Heavy Bass Wireless Neckband",
      category: "audio",
      brand: "Armor",
      price: 1499,
      originalPrice: 2299,
      discount: "35% OFF",
      rating: 4.8,
      reviews: 104,
      badge: "TOP DEAL",
      badgeClass: "bg-red-600 text-white",
      image: "assets/products/featured/armor-b75.png",
      video: "assets/videos/armor-b75.mp4",
      desc: "Feel the thumping deep bass with Armor B-75. Massive 60 hours playback, Environmental Noise Cancellation (ENC) for crystal clear voice calls, and 10-minute ASAP charge.",
      specs: [
        "60 Hours Non-Stop Music Playback",
        "Environmental Noise Cancellation (ENC) for Calls",
        "ASAP Fast Charge: 10 mins charge = 8 hours play",
        "Magnetic Instant Auto Connect Earbuds",
        "Dual Device Bluetooth v5.3 Pairing",
        "IPX5 Splash & Sweat Resistant"
      ]
    },
    {
      id: "boat-airdopes",
      name: "boAt Airdopes Joy True Wireless TWS Earbuds",
      category: "audio",
      brand: "boAt",
      price: 2199,
      originalPrice: 3499,
      discount: "37% OFF",
      rating: 4.9,
      reviews: 165,
      badge: "POPULAR",
      badgeClass: "bg-emerald-600 text-white",
      image: "assets/products/featured/airdopes-joy.png",
      desc: "Immersive boAt Signature Sound with 13mm dynamic drivers, BEAST Mode 50ms low latency for mobile gaming, and up to 50 hours of total playback with charging case.",
      specs: [
        "50 Hours Total Playtime with Charging Case",
        "BEAST Mode: 50ms Ultra-Low Latency for Gaming",
        "13mm boAt Signature Drivers with Deep Bass",
        "ENx Tech Quad Microphones for Clear Calls",
        "Insta Wake N' Pair (IWP) Instant Connectivity",
        "IPX4 Water & Sweat Resistance"
      ]
    },
    {
      id: "jmary-mw16",
      name: "Jmary MW-16 Dual Wireless Lavalier Microphone",
      category: "microphones",
      brand: "Jmary",
      price: 2850,
      originalPrice: 4200,
      discount: "32% OFF",
      rating: 4.9,
      reviews: 92,
      badge: "CREATOR PICK",
      badgeClass: "bg-purple-600 text-white",
      image: "assets/products/featured/jmary-mw16.png",
      desc: "Dual-channel 2.4GHz wireless lapel microphone system for TikTok creators, YouTubers, interviewers, and vloggers. DSP intelligent noise reduction with Type-C and Lightning adapters.",
      specs: [
        "2 Transmitters + 1 Universal Receiver (Record 2 people)",
        "20 Meters Clear Wireless Transmission Distance",
        "Intelligent DSP Noise Cancellation Chip",
        "Compatible with iPhone, Samsung, iPad & Laptops",
        "Plug and Play (No Bluetooth or software needed)",
        "Charging Case provides 18 hours total battery"
      ]
    },
    {
      id: "vgr-071",
      name: "VGR V-071 Professional Vintage Barber Trimmer",
      category: "grooming",
      brand: "VGR",
      price: 1799,
      originalPrice: 2699,
      discount: "33% OFF",
      rating: 4.8,
      reviews: 118,
      badge: "SALON GRADE",
      badgeClass: "bg-amber-600 text-white",
      image: "assets/products/featured/vgr-v071.png",
      desc: "Heavy antique engraved metal clipper engineered with zero-gapped titanium T-blades. Designed for sharp beard lines, crisp fades, and ultra-smooth detailing.",
      specs: [
        "Zero-Gapped T-Blade for Close Shaving & Lining",
        "Heavy All-Metal Vintage Engraved Ergonomic Body",
        "High-Torque 6500 RPM Whisper Motor",
        "120 Minutes Cordless Runtime via USB Fast Charge",
        "Includes 3 Limit Guide Combs (1mm, 2mm, 3mm)",
        "Lubricating Oil and Blade Cleaning Brush Included"
      ]
    },
    {
      id: "vgr-091",
      name: "VGR V-091 Precision Cordless Trimmer with LCD",
      category: "grooming",
      brand: "VGR",
      price: 1999,
      originalPrice: 2999,
      discount: "33% OFF",
      rating: 4.9,
      reviews: 74,
      badge: "NEW ARRIVAL",
      badgeClass: "bg-indigo-600 text-white",
      image: "assets/products/featured/vgr-v091.png",
      desc: "High-end cordless grooming trimmer with digital LCD percentage display, self-sharpening blades, and dual turbo speed options for thick hair.",
      specs: [
        "Digital LCD Screen displaying battery % and oil alert",
        "Self-Sharpening Stainless Steel Skin-Friendly Blades",
        "180 Minutes Cordless Endurance on Single Charge",
        "Dual Power Settings: Normal & Turbo High-Speed",
        "USB Type-C Quick Charging",
        "Full Comb Set & Travel Protective Cap"
      ]
    },
    {
      id: "armor-sc03",
      name: "Armor SC-03 33W Super Fast PD/QC Charger",
      category: "chargers",
      brand: "Armor",
      price: 899,
      originalPrice: 1499,
      discount: "40% OFF",
      rating: 4.9,
      reviews: 152,
      badge: "ESSENTIAL",
      badgeClass: "bg-blue-600 text-white",
      image: "assets/products/featured/armor-sc03.png",
      desc: "Ultra-compact 33W GaN charger with Dual Ports (Type-C Power Delivery 3.0 + USB-A Quick Charge 3.0). Rapidly charges iPhones, Samsung, Redmi, and Vivo safely.",
      specs: [
        "33W High-Speed Output with PD 3.0 & QC 3.0",
        "Dual Ports: Charge 2 smartphones simultaneously",
        "Smart IC Chip protects against over-voltage & heat",
        "Charges iPhone 13-16 to 50% in only 28 minutes",
        "Fire-retardant PC body with international safety certifications"
      ]
    },
    {
      id: "mosquito-ltd009",
      name: "Electronic UV LED Mosquito Trap Lamp LTD-009",
      category: "gadgets",
      brand: "LTD",
      price: 1350,
      originalPrice: 1999,
      discount: "32% OFF",
      rating: 4.7,
      reviews: 86,
      badge: "HOT SELLER",
      badgeClass: "bg-rose-600 text-white",
      image: "assets/products/featured/mosquito-killer.png",
      video: "assets/videos/mosquito-killer.mp4",
      desc: "Non-toxic, chemical-free flying insect trap. Emits 365nm bionic purple light to attract mosquitoes and traps them with a silent 360-degree suction vortex fan.",
      specs: [
        "365nm Bionic Ultraviolet Light Mosquito Magnet",
        "Silent High-Torque Suction Fan",
        "100% Odorless & Safe for Babies and Pets",
        "USB Powered (Works with power bank, laptop, adapter)",
        "Easy-twist detachable bottom collection basket"
      ]
    },
    {
      id: "armor-b70",
      name: "Armor B-70 Wireless Stereo Magnetic Neckband",
      category: "audio",
      brand: "Armor",
      price: 1199,
      originalPrice: 1899,
      discount: "37% OFF",
      rating: 4.7,
      reviews: 80,
      badge: "VALUE PICK",
      badgeClass: "bg-slate-700 text-white",
      image: "assets/products/featured/armor-b70.png",
      desc: "Lightweight, flexible memory silicone neckband for daily workouts and phone calls. Delivers rich acoustics with 40-hour battery life.",
      specs: [
        "40 Hours Playback Time with Fast Charging",
        "Flexible Skin-Friendly Memory Metal Neckband",
        "Magnetic Buds for Anti-Tangle Storage",
        "HD Microphone with Noise Reduction for Calls"
      ]
    },
    {
      id: "pro-bundle",
      name: "All-in-One Smartphone Protection & Fast Charge Bundle",
      category: "accessories",
      brand: "Mishra Care",
      price: 1299,
      originalPrice: 2199,
      discount: "41% OFF",
      rating: 4.8,
      reviews: 98,
      badge: "COMBO PACK",
      badgeClass: "bg-teal-600 text-white",
      image: "assets/products/featured/accessories-group.png",
      desc: "Customized for your phone model: includes heavy shockproof armor back case, edge-to-edge 9D tempered glass, 65W braided fast charge cable, and ring kickstand.",
      specs: [
        "Heavy Armor Drop-Proof Protection Case",
        "9D Oleophobic Tempered Glass Screen Protector",
        "65W Braided Fast Charging Cable (Type-C / Lightning)",
        "Magnetic Car Mount Ring Holder"
      ]
    },
    {
      id: "powerbank-20k",
      name: "Ultra-Slim 20,000mAh 22.5W Fast Charging Power Bank",
      category: "chargers",
      brand: "Mishra Care",
      price: 2499,
      originalPrice: 3800,
      discount: "34% OFF",
      rating: 4.8,
      reviews: 67,
      badge: "HIGH CAPACITY",
      badgeClass: "bg-cyan-600 text-white",
      image: "assets/products/catalog/item-1.jpeg",
      desc: "High-density polymer 20,000mAh portable charger with 22.5W two-way fast charging. Dual USB-A and Type-C outputs with digital battery display.",
      specs: [
        "20,000mAh High Capacity Lithium Polymer Battery",
        "22.5W Two-Way Fast Output & Input",
        "Charge up to 3 devices simultaneously",
        "Digital LED Screen shows exact battery %"
      ]
    },
    {
      id: "fast-cable-100w",
      name: "100W Braided Nylon Fast Charging Type-C Cable (2M)",
      category: "chargers",
      brand: "Armor",
      price: 450,
      originalPrice: 750,
      discount: "40% OFF",
      rating: 4.9,
      reviews: 172,
      badge: "100W PD",
      badgeClass: "bg-indigo-700 text-white",
      image: "assets/products/catalog/item-7.jpeg",
      desc: "Reinforced braided nylon cable with smart E-Marker chip supporting up to 100W fast charge for smartphones, iPads, and MacBooks.",
      specs: [
        "100W (20V/5A) Power Delivery High-Speed Charge",
        "Smart E-Marker Chip for safe thermal regulation",
        "Tangle-Free Double Braided Armor (20,000+ Bends)",
        "2-Meter Generous Length"
      ]
    }
  ];

  const VIDEO_REELS = [
    {
      id: "reel-1",
      title: "Armor B-75 Heavy Bass Showcase",
      subtitle: "60 Hours Playback & Punchy Bass in Real Action",
      price: 1499,
      video: "assets/videos/armor-b75.mp4",
      poster: "assets/products/featured/armor-b75.png"
    },
    {
      id: "reel-2",
      title: "New Year Mega Offer 2083",
      subtitle: "Festive Discounts & Free Gifts on Every Order",
      price: 2999,
      video: "assets/videos/new-year-offer.mp4",
      poster: "assets/posters/banners/banner-newyear.png"
    },
    {
      id: "reel-3",
      title: "Mosquito Killer LTD-009 Demonstration",
      subtitle: "365nm UV Light & Silent Vortex Fan Trap",
      price: 1350,
      video: "assets/videos/mosquito-killer.mp4",
      poster: "assets/products/featured/mosquito-killer.png"
    }
  ];

  const REPAIRS = [
    { id: "screen", title: "Original Display & Touch Screen Replacement", time: "30-60 Mins", price: 1800, desc: "Original Grade OLED / LCD screens for iPhone, Samsung, Xiaomi, Realme, Vivo, and Oppo." },
    { id: "battery", title: "Original Battery Replacement (100% Health)", time: "20-30 Mins", price: 1200, desc: "Fresh high-density battery cells restoring 100% device battery endurance." },
    { id: "water", title: "Water & Liquid Damage Chemical Wash", time: "2-4 Hours", price: 1500, desc: "Deep ultrasonic chemical wash and micro-circuit diagnostic drying." },
    { id: "charging", title: "Charging Port & Mic IC Repair", time: "30 Mins", price: 700, desc: "Fix loose cables, slow charging, broken pins, and low microphone volume." },
    { id: "board", title: "Motherboard IC Micro-Soldering", time: "Same Day", price: 2200, desc: "Precision microscope diagnostics for short circuits, dead phones, and boot loops." },
    { id: "camera", title: "Camera Lens Glass & Sensor Fix", time: "45 Mins", price: 1000, desc: "Cracked lens glass replacement and blurry camera focus calibration." }
  ];

  const REVIEWS = [
    { name: "Bikash Adhikari", city: "Kathmandu", stars: 5, item: "Armor B-75 Neckband", text: "Ordered the Armor B-75 neckband via WhatsApp. Delivery was prompt and the bass is phenomenal! 100% genuine product. Highly recommend Mishra Mobile Care." },
    { name: "Suman Shrestha", city: "Biratnagar", stars: 5, item: "Screen Replacement", text: "Got my broken Samsung display repaired. Finished in 45 minutes, touch sensitivity is completely identical to original. Honest pricing." },
    { name: "Pooja Thapa", city: "Pokhara", stars: 5, item: "Jmary MW-16 Wireless Mic", text: "Bought the Jmary MW-16 wireless mic for TikTok content creation. Audio clarity is exceptionally crisp. Very polite customer service on WhatsApp 9812380840." },
    { name: "Ramesh Sharma", city: "Janakpur", stars: 5, item: "VGR V-071 Trimmer", text: "The VGR vintage trimmer is salon grade! Heavy metal grip, whisper-quiet motor, and battery lasts for weeks." }
  ];

  const CARE_VIDEOS = [
    {
      id: "care-1",
      title: "Know Battery Health: How to Check Cycle Count",
      thumb: "./assets/videos/i_want_you_202604151943.png",
      video: "./assets/videos/1.mp4"
    },
    {
      id: "care-2",
      title: "Prevent Water Damage: Crucial First Steps",
      thumb: "./assets/posters/banners/banner-newyear.png",
      video: "./assets/videos/2.mp4"
    },
    {
      id: "care-3",
      title: "Cleaning Speaker Mesh: Fix Muffled Audio",
      thumb: "./assets/posters/Create_a_high-end,_202603251529.png",
      video: "./assets/videos/3.mp4"
    },
    {
      id: "care-4",
      title: "Safe Charging Habits for Longer Battery Life",
      thumb: "./assets/posters/Create_a_high-end,_202603251530.png",
      video: "./assets/videos/4.mp4"
    },
    {
      id: "care-5",
      title: "Protecting Your Screen & Back Glass",
      thumb: "./assets/posters/Create_a_high-end,_202603251621.png",
      video: "./assets/videos/5.mp4"
    },
    {
      id: "care-6",
      title: "Optimizing Storage & Speed on Your Phone",
      thumb: "./assets/posters/Company_name_is_202603251605.png",
      video: "./assets/videos/6.mp4"
    }
  ];

  const REPAIRING_VIDEOS = [
    {
      id: "rep-1",
      title: "Know Battery Health: OEM Battery Swapping",
      thumb: "./assets/posters/Create_a_high-end,_202603251530.png",
      video: "./assets/videos/7.mp4"
    },
    {
      id: "rep-2",
      title: "IPhone 14 Pro Screen Replacement Timelapse",
      thumb: "./assets/videos/i_want_you_202604151943.png",
      video: "./assets/videos/8.mp4"
    },
    {
      id: "rep-3",
      title: "Samsung S23 Ultra Curved Glass Assembly",
      thumb: "./assets/posters/Create_a_high-end,_202603251621.png",
      video: "./assets/videos/9.mp4"
    },
    {
      id: "rep-4",
      title: "Charging Port & Flex Cable Repair Guide",
      thumb: "./assets/posters/Create_a_high-end,_202603251529.png",
      video: "./assets/videos/10.mp4"
    },
    {
      id: "rep-5",
      title: "Camera Lens & Module Precision Replacement",
      thumb: "./assets/posters/Company_name_is_202603251605.png",
      video: "./assets/videos/11.mp4"
    },
    {
      id: "rep-6",
      title: "Motherboard IC & Diagnostics Overview",
      thumb: "./assets/posters/banners/banner-newyear.png",
      video: "./assets/videos/Dolly_right_202604151948.mp4"
    }
  ];

  const BLOG_POSTS = [
    {
      id: "blog-neckband-vs-tws",
      category: "Buying Guide",
      title: "Neckband vs TWS Earbuds: Which Audio Gear Fits You Best?",
      excerpt: "Compare battery life, ENC call clarity, gaming latency, and daily comfort to pick the right wireless audio in Nepal.",
      author: "Mishra Tech Team",
      date: "Dec 20, 2026",
      readTime: "4 min read",
      image: "assets/products/featured/armor-b75.png",
      body: [
        "Choosing between a wireless neckband and true wireless (TWS) earbuds comes down to how you use audio every day. Both deliver strong sound quality now, but each format shines in different situations.",
        "Wireless neckbands such as the Armor B-75 are built for long commutes, phone calls, and heavy battery backup. With up to 60 hours of playback, quick charging, and magnetic buds that snap together when not in use, they are hard to misplace and ideal for all-day wear.",
        "TWS earbuds like the boAt Airdopes Joy win on pocketability and workout freedom. Their compact charging case fits anywhere, and low-latency gaming modes keep audio in sync during mobile games and reels.",
        "If you prioritize maximum battery backup and clear calls during travel, pick a neckband. If you want a compact, cable-free fit for gyms and casual streaming, TWS earbuds are the better choice."
      ],
      tips: [
        "Check for ENC / multi-mic noise reduction if you take calls outdoors.",
        "Look for IPX4 or IPX5 splash resistance for workouts and monsoon rides.",
        "Verify fast charging support (Type-C) so a quick top-up covers hours of play."
      ]
    },
    {
      id: "blog-fast-charging-guide",
      category: "Charging Tips",
      title: "Why Your Phone Charges Slowly (And How 33W PD Chargers Help)",
      excerpt: "Worn cables, mismatched adapters, and dusty charging ports are the top reasons behind slow charging and battery wear.",
      author: "Mishra Repair Lab",
      date: "Dec 14, 2026",
      readTime: "3 min read",
      image: "assets/products/featured/armor-sc03.png",
      body: [
        "Slow charging rarely means your phone battery is dead right away. In most cases, it starts with an uncertified adapter, a frayed cable, or pocket lint packed inside the charging port.",
        "Modern smartphones negotiate power safely using PD (Power Delivery) or QC (Quick Charge) protocols. A certified 33W dual-port charger like the Armor SC-03 delivers regulated current without overheating the battery IC.",
        "Avoid using ultra-cheap cables with thin copper cores that drop voltage over time. Pairing a proper adapter with a braided high-wattage Type-C cable keeps charging speeds steady and prevents heat buildup.",
        "If your cable feels loose or only charges at a certain angle, stop forcing it—cleaning or replacing the charging port early prevents damage to the motherboard connector."
      ],
      tips: [
        "Use a certified PD/QC adapter matched to your phone's supported wattage.",
        "Replace bent or exposed charging cables immediately to protect the port.",
        "Avoid heavy gaming while fast charging to reduce long-term battery heat."
      ]
    },
    {
      id: "blog-screen-battery-signs",
      category: "Repair Lab",
      title: "5 Signs It's Time to Replace Your Phone Screen or Battery",
      excerpt: "Catch ghost touch, rapid battery drops, flicker, and swelling early before minor faults turn into costly board repairs.",
      author: "Mishra Repair Lab",
      date: "Dec 05, 2026",
      readTime: "5 min read",
      image: "assets/products/featured/repair-service.png",
      body: [
        "Most major smartphone breakdowns give warning signs weeks before the phone stops turning on. Acting early saves data and keeps repair costs low.",
        "For displays, watch out for dead touch zones, random ghost touches, vertical colored lines, or heavy screen flickering at low brightness. Even small cracks allow moisture and dust inside the digitizer layer.",
        "For batteries, sudden shutdowns at 20–30%, rapid overheating on standby, and noticeable back-panel lifting (swelling) are clear signals to swap the battery immediately for safety.",
        "Before handing in any device for repair, back up your important photos and contacts. At Mishra Mobile Care, most screen and battery replacements are completed the same day with tested parts."
      ],
      tips: [
        "Never press down on a lifted screen caused by a swollen battery.",
        "Ask for tested display brightness, color accuracy, and touch response after repair.",
        "Add a 9D tempered glass and shockproof case right after a screen swap."
      ]
    },
    {
      id: "blog-vlogging-audio-setup",
      category: "Creator Gear",
      title: "Clean Vlogging Audio on a Budget: Dual Wireless Mics Guide",
      excerpt: "Record crisp outdoor interviews, TikToks, and YouTube Shorts with plug-and-play DSP noise-reducing lapel mics.",
      author: "Mishra Tech Team",
      date: "Nov 26, 2026",
      readTime: "4 min read",
      image: "assets/products/featured/jmary-mw16.png",
      body: [
        "Viewers forgive average phone video far faster than muffled or windy audio. Upgrading your microphone is the single biggest boost you can give to TikTok clips, reels, and YouTube videos.",
        "A dual wireless lavalier system like the Jmary MW-16 includes two transmitters and a universal receiver, letting you record two speakers clearly from up to 20 meters away—with zero apps or Bluetooth pairing.",
        "Clip the microphone around collar height, centered below the chin, and enable DSP noise reduction when shooting near traffic or crowded markets.",
        "Keep the charging case topped up before outdoor shoots so you always have backup runtime for multiple interviews and retakes."
      ],
      tips: [
        "Do a 5-second test recording before filming to verify receiver connection.",
        "Clip the mic slightly away from scarf or jacket friction to avoid rustling.",
        "Confirm whether your phone needs a Type-C or Lightning receiver adapter."
      ]
    }
  ];

  const FAQS = [
    { q: "How do I order products from Mishra Mobile Care?", a: "You can add items to your shopping cart and click 'Checkout via WhatsApp', or tap the 'WhatsApp Buy' button on any product card. This immediately sends the product name, price, and your details to our official number 9812380840 for instant confirmation." },
    { q: "What payment options are available?", a: "We accept eSewa, Khalti, Mobile Banking QR scan (Fonepay / ConnectIPS), Direct Bank Transfer, and Cash on Delivery (COD) across Nepal." },
    { q: "How fast is delivery across Nepal?", a: "Express same-day or 24-hour delivery is available in major cities. For all other districts across Nepal, courier shipping takes 2 to 3 business days." },
    { q: "Are all products 100% authentic with warranty?", a: "Yes. All products at Mishra Mobile Care are 100% authentic and sourced directly from official distributors, backed by brand warranties and our 7-day replacement guarantee." },
    { q: "What if I need a mobile part or model not listed on the website?", a: "We stock thousands of parts in our warehouse! Simply message us on WhatsApp 9812380840 with your phone model and requested part, and we will source and ship it immediately." }
  ];

  // --- MAIN APP COMPONENT ---
  function App() {
    const [search, setSearch] = useState("");
    const [searchOpen, setSearchOpen] = useState(false);
    const desktopSearchRef = useRef(null);
    const mobileSearchRef = useRef(null);
    const [activeCategory, setActiveCategory] = useState("all");
    const [sortBy, setSortBy] = useState("featured");
    const [isStoreView, setIsStoreView] = useState(() => {
      try {
        return window.location.hash === "#store" || new URLSearchParams(window.location.search).get("view") === "store";
      } catch (e) {
        return false;
      }
    });
    useEffect(() => {
      const onHash = () => {
        setIsStoreView(window.location.hash === "#store" || new URLSearchParams(window.location.search).get("view") === "store");
      };
      window.addEventListener("hashchange", onHash);
      return () => window.removeEventListener("hashchange", onHash);
    }, []);
    const [liveProducts, setLiveProducts] = useState(PRODUCTS);
    const [liveCareVideos, setLiveCareVideos] = useState(CARE_VIDEOS);
    const [liveRepairingVideos, setLiveRepairingVideos] = useState(REPAIRING_VIDEOS);
    const [liveBlogPosts, setLiveBlogPosts] = useState(BLOG_POSTS);
    const [liveFaqs, setLiveFaqs] = useState(FAQS);
    const [serverGoogleClientId, setServerGoogleClientId] = useState("");
    const [earningPointsEnabled, setEarningPointsEnabled] = useState(true);
    const [apiAvailable, setApiAvailable] = useState(false);

    const isHttpOrigin = typeof window !== "undefined" &&
      (window.location.protocol === "http:" || window.location.protocol === "https:");

    const [cart, setCart] = useState(() => {
      try {
        const c = localStorage.getItem("mishra_cart");
        return c ? JSON.parse(c) : [];
      } catch (e) { return []; }
    });

    const [wishlist, setWishlist] = useState(() => {
      try {
        const w = localStorage.getItem("mishra_wish");
        return w ? JSON.parse(w) : [];
      } catch (e) { return []; }
    });

    const [heroIdx, setHeroIdx] = useState(0);
    const [showWhatsApp, setShowWhatsApp] = useState(false);
    const waHasEnteredRef = useRef(false);
    const [quickProd, setQuickProd] = useState(null);
    const [cartOpen, setCartOpen] = useState(false);
    const [boxFlights, setBoxFlights] = useState([]);
    const [bagBurst, setBagBurst] = useState(null);
    const [bagSwingKey, setBagSwingKey] = useState(0);
    const [badgeFlipKey, setBadgeFlipKey] = useState(0);
    const [pendingBadgeCount, setPendingBadgeCount] = useState(0);
    const [bagBtnStates, setBagBtnStates] = useState({});
    const [removingCartMap, setRemovingCartMap] = useState({});
    const [qtyPopMap, setQtyPopMap] = useState({});
    const [headerBagAnim, setHeaderBagAnim] = useState({ key: 0, kind: "" });
    const removeWordRef = useRef(0);
    const removeSoundRef = useRef(null);
    const minusSoundRef = useRef(null);
    const minusSecondSoundRef = useRef(null);
    const minusThirdSoundRef = useRef(null);
    const minusClickCountRef = useRef(0);
    const closeCartFirstSoundRef = useRef(null);
    const closeCartDontSoundRef = useRef(null);
    const closeCartSoundRef = useRef(null);
    const closeCartSecondSoundRef = useRef(null);
    const closeCartClickCountRef = useRef(0);
    const addBagSoundRef = useRef(null);
    const addBagSecondSoundRef = useRef(null);
    const addBagClickCountRef = useRef(0);
    const useCoinsSoundRef = useRef(null);
    const cartBtnRef = useRef(null);
    const flightIdRef = useRef(0);
    const flightTimersRef = useRef([]);
    const flightRafsRef = useRef([]);
    const flightElsRef = useRef({});
    const [scratchOpen, setScratchOpen] = useState(false);
    const [authOpen, setAuthOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [profileTab, setProfileTab] = useState("games"); // 'games' or 'profile'
    const [gameType, setGameType] = useState("spin"); // 'spin' or 'timer'
    const [wheelRot, setWheelRot] = useState(0);
    const [wheelSpinning, setWheelSpinning] = useState(false);
    const [wheelWon, setWheelWon] = useState(null);
    const wheelRotRef = useRef(0);

    const [timerRunning, setTimerRunning] = useState(false);
    const [timerElapsed, setTimerElapsed] = useState(0);
    const [timerResult, setTimerResult] = useState(null);
    const [timerBestDiff, setTimerBestDiff] = useState(null);
    const timerStartRef = useRef(0);
    const timerAnimRef = useRef(null);

    const [watchVideoOpen, setWatchVideoOpen] = useState(false);
    const [watchCountdown, setWatchCountdown] = useState(6);
    const [watchCanClaim, setWatchCanClaim] = useState(false);
    const [coinBtnPhase, setCoinBtnPhase] = useState(0); // 0: Gold Coins, 1: Play, and Earn Coins
    const [topUpOpen, setTopUpOpen] = useState(false);
    const [topUpTab, setTopUpTab] = useState("recharge"); // 'recharge' or 'convert_rs'
    const [topUpPhone, setTopUpPhone] = useState("");
    const [topUpOperator, setTopUpOperator] = useState("NTC");
    const [convertWallet, setConvertWallet] = useState("eSewa"); // 'eSewa' | 'Khalti' | 'Mobile Balance'
    const [selectedRecharge, setSelectedRecharge] = useState(RECHARGE_PACKS[0]);
    const [selectedConvertPack, setSelectedConvertPack] = useState(CONVERT_RS_PACKS[2]);
    const [topUpProcessing, setTopUpProcessing] = useState(false);
    const [topUpSuccessMsg, setTopUpSuccessMsg] = useState(null);

    const [wishlistOpen, setWishlistOpen] = useState(false);
    const [authTab, setAuthTab] = useState("choose");
    const [authMode, setAuthMode] = useState("signup"); // 'signup' | 'login'
    const [authName, setAuthName] = useState("");
    const [authEmail, setAuthEmail] = useState("");
    const [authPassword, setAuthPassword] = useState("");
    const [authShowPw, setAuthShowPw] = useState(false);
    const [authAgree, setAuthAgree] = useState(false);
    const [authError, setAuthError] = useState("");
    const [showGooglePicker, setShowGooglePicker] = useState(false);
    const [googleHint, setGoogleHint] = useState("");
    const googleTokenClientRef = useRef(null);
    const [legalModal, setLegalModal] = useState(null); // 'terms' | 'privacy' | null
    const [customGoogleName, setCustomGoogleName] = useState("");
    const [customGoogleEmail, setCustomGoogleEmail] = useState("");
    const [authLoading, setAuthLoading] = useState(false);

    const [user, setUser] = useState(() => {
      try {
        const u = localStorage.getItem("mishra_user");
        return u ? JSON.parse(u) : null;
      } catch (e) { return null; }
    });

    const [discountPct, setDiscountPct] = useState(0);
    const [toast, setToast] = useState("");
    const [darkMode, setDarkMode] = useState(() => {
      try { return localStorage.getItem("mishra_theme") === "dark"; } catch (e) { return false; }
    });
    const [coins, setCoins] = useState(() => {
      try {
        const s = localStorage.getItem("mishra_coins");
        return s !== null ? parseFloat(s) : 0.0;
      } catch (e) { return 0.0; }
    });
    const COIN_COOLDOWN_MS = 23 * 60 * 60 * 1000;
    const [canCollectCoin, setCanCollectCoin] = useState(() => {
      try {
        const last = localStorage.getItem("mishra_coins_collected_at");
        if (!last) return true;
        return (Date.now() - parseInt(last, 10)) >= COIN_COOLDOWN_MS;
      } catch (e) { return true; }
    });
    const [showCoinPop, setShowCoinPop] = useState(false);

    const [activeReel, setActiveReel] = useState(0);
    const [reelPlaying, setReelPlaying] = useState(false);
    const [reelMuted, setReelMuted] = useState(true);

    const [selectedRepair, setSelectedRepair] = useState(REPAIRS[0]);
    const [repairBrand, setRepairBrand] = useState("Samsung");
    const [repairModel, setRepairModel] = useState("");
    const [careSlide, setCareSlide] = useState(0);
    const [carePrev, setCarePrev] = useState(null);
    const [repairingSlide, setRepairingSlide] = useState(0);
    const [repairPrev, setRepairPrev] = useState(null);
    const [careDir, setCareDir] = useState("next");
    const [repairDir, setRepairDir] = useState("next");
    const [carePaused, setCarePaused] = useState(false);
    const [repairPaused, setRepairPaused] = useState(false);
    const [activeCareVideo, setActiveCareVideo] = useState(null);

    const [cartName, setCartName] = useState("");
    const [cartPhone, setCartPhone] = useState("");
    const [cartCity, setCartCity] = useState("");
    const [cartShipping, setCartShipping] = useState("express");
    const [cartCoupon, setCartCoupon] = useState("");
    const [couponMsg, setCouponMsg] = useState("");
    const [showCartQr, setShowCartQr] = useState(false);
    const [useCoinsPayment, setUseCoinsPayment] = useState(false);

    const [openFaq, setOpenFaq] = useState(0);
    const [activeBlog, setActiveBlog] = useState(null);

    const videoRef = useRef(null);

    // Save cart & wishlist
    useEffect(() => {
      try { localStorage.setItem("mishra_cart", JSON.stringify(cart)); } catch (e) {}
    }, [cart]);

    useEffect(() => {
      try { localStorage.setItem("mishra_wish", JSON.stringify(wishlist)); } catch (e) {}
    }, [wishlist]);

    // Save user
    useEffect(() => {
      try {
        if (user) {
          localStorage.setItem("mishra_user", JSON.stringify(user));
        } else {
          localStorage.removeItem("mishra_user");
        }
      } catch (e) {}
    }, [user]);

    // Pre-fill customer name in cart from user
    useEffect(() => {
      if (user && !cartName) {
        setCartName(user.name);
      }
    }, [user]);

    const handleLoginGoogle = (account) => {
      setAuthLoading(true);
      setTimeout(() => {
        setAuthLoading(false);
        const loggedUser = {
          id: account.id || "google_" + Date.now(),
          name: account.name,
          email: account.email,
          avatar: account.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(account.name)}&background=003376&color=fff&bold=true`,
          provider: "google",
          joined: "Oct 2026"
        };
        setUser(loggedUser);
        setAuthOpen(false);
        setShowGooglePicker(false);
        setAuthError("");
        notify(`🎉 Welcome, ${loggedUser.name}! Signed in with Google.`);
      }, 400);
    };

    const hashDemoPassword = async (email, password) => {
      const input = `mishra_local_v1:${email.toLowerCase()}:${password}`;
      try {
        if (window.crypto && window.crypto.subtle) {
          const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
          return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
        }
      } catch (e) {}
      // Non-cryptographic fallback solely for local file:// demo storage where crypto.subtle is unavailable
      let h1 = 0x811c9dc5;
      for (let i = 0; i < input.length; i++) {
        h1 ^= input.charCodeAt(i);
        h1 = Math.imul(h1, 0x01000193);
      }
      return "fnv_" + (h1 >>> 0).toString(16);
    };

    const getLocalAccounts = () => {
      try {
        const raw = localStorage.getItem("mishra_accounts");
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
    };

    const closeAuthModal = () => {
      setAuthOpen(false);
      setAuthError("");
      setGoogleHint("");
      setAuthPassword("");
      setShowGooglePicker(false);
      setAuthTab("choose");
    };

    // Reveal floating WhatsApp CTA from #products until reaching the footer (#contact)
    useEffect(() => {
      const updateWhatsAppVisibility = () => {
        const el = document.getElementById("products");
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const footer = document.getElementById("contact");
        const inFooter = footer ? footer.getBoundingClientRect().top <= window.innerHeight - 24 : false;
        const shouldShow = window.scrollY > 40 && rect.top <= window.innerHeight * 0.72 && !inFooter;
        if (shouldShow) waHasEnteredRef.current = true;
        setShowWhatsApp((prev) => (prev === shouldShow ? prev : shouldShow));
      };
      updateWhatsAppVisibility();
      window.addEventListener("scroll", updateWhatsAppVisibility, { passive: true });
      window.addEventListener("resize", updateWhatsAppVisibility, { passive: true });
      return () => {
        window.removeEventListener("scroll", updateWhatsAppVisibility);
        window.removeEventListener("resize", updateWhatsAppVisibility);
      };
    }, []);

    // Close search suggestions dropdown when clicking outside
    useEffect(() => {
      const handleOutsideSearch = (e) => {
        const inDesktop = desktopSearchRef.current && desktopSearchRef.current.contains(e.target);
        const inMobile = mobileSearchRef.current && mobileSearchRef.current.contains(e.target);
        if (!inDesktop && !inMobile) setSearchOpen(false);
      };
      document.addEventListener("mousedown", handleOutsideSearch);
      return () => document.removeEventListener("mousedown", handleOutsideSearch);
    }, []);

    const extractYouTubeId = (rawUrl) => {
      if (!rawUrl || typeof rawUrl !== "string") return "";
      const trimmed = rawUrl.trim();
      if (/^[A-Za-z0-9_-]{11}$/.test(trimmed)) return trimmed;
      let parsed;
      try {
        parsed = new URL(trimmed);
      } catch (e) {
        return "";
      }
      const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
      let id = "";
      if (host === "youtu.be") {
        id = parsed.pathname.split("/").filter(Boolean)[0] || "";
      } else if (
        host === "youtube.com" ||
        host === "m.youtube.com" ||
        host === "music.youtube.com" ||
        host === "youtube-nocookie.com"
      ) {
        const parts = parsed.pathname.split("/").filter(Boolean);
        if (parsed.pathname === "/watch") {
          id = parsed.searchParams.get("v") || "";
        } else if (parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live" || parts[0] === "v") {
          id = parts[1] || "";
        }
      }
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : "";
    };

    // Hydrate storefront catalog, care & repair videos, blog, FAQs, config & session from backend API when served over http(s)://
    useEffect(() => {
      if (!isHttpOrigin) return;
      let active = true;
      (async () => {
        try {
          const healthRes = await fetch("/api/health", { credentials: "same-origin" });
          if (!healthRes.ok) return;
          if (active) setApiAvailable(true);
          const [prodRes, careRes, blogRes, faqRes, cfgRes, meRes] = await Promise.all([
            fetch("/api/products", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
            fetch("/api/care-videos").then((r) => (r.ok ? r.json() : null)).catch(() => null),
            fetch("/api/blog").then((r) => (r.ok ? r.json() : null)).catch(() => null),
            fetch("/api/faqs").then((r) => (r.ok ? r.json() : null)).catch(() => null),
            fetch("/api/config").then((r) => (r.ok ? r.json() : null)).catch(() => null),
            fetch("/api/auth/me", { credentials: "same-origin" }).then((r) => (r.ok ? r.json() : null)).catch(() => null)
          ]);
          if (!active) return;
          if (prodRes && Array.isArray(prodRes.products)) setLiveProducts(prodRes.products);
          if (careRes && Array.isArray(careRes.care)) {
            setLiveCareVideos(careRes.care);
            setCareSlide(0);
            setCarePrev(null);
          }
          if (careRes && Array.isArray(careRes.repair)) {
            setLiveRepairingVideos(careRes.repair);
            setRepairingSlide(0);
            setRepairPrev(null);
          }
          if (blogRes && Array.isArray(blogRes.posts) && blogRes.posts.length > 0) setLiveBlogPosts(blogRes.posts);
          if (faqRes && Array.isArray(faqRes.faqs) && faqRes.faqs.length > 0) setLiveFaqs(faqRes.faqs);
          if (cfgRes && cfgRes.googleClientId) setServerGoogleClientId(cfgRes.googleClientId);
          if (cfgRes && typeof cfgRes.earningPointsEnabled === "boolean") setEarningPointsEnabled(cfgRes.earningPointsEnabled);
          if (meRes && meRes.user) setUser(meRes.user);
        } catch (e) {}
      })();
      return () => { active = false; };
    }, []);

    const handleRealGoogleSignIn = () => {
      setAuthError("");
      setGoogleHint("");
      const clientId = (serverGoogleClientId || GOOGLE_CLIENT_ID).trim();

      if (!clientId || !isHttpOrigin) {
        const reasons = [];
        if (!clientId) reasons.push("add GOOGLE_CLIENT_ID in backend/.env (or assets/app.bundle.js)");
        if (!isHttpOrigin) reasons.push("open the site via http://localhost:4000 instead of file://");
        setGoogleHint(`Real Google account picker requires setup: ${reasons.join(" and ")}. Showing demo picker below for now.`);
        setShowGooglePicker((v) => !v);
        return;
      }

      if (!(window.google && window.google.accounts && window.google.accounts.oauth2)) {
        setAuthError("Google Sign-In script did not load yet. Check your internet connection and try again.");
        return;
      }

      setAuthLoading(true);
      try {
        if (!googleTokenClientRef.current) {
          googleTokenClientRef.current = window.google.accounts.oauth2.initTokenClient({
            client_id: clientId,
            scope: "openid email profile",
            callback: async (resp) => {
              if (!resp || resp.error || !resp.access_token) {
                setAuthLoading(false);
                if (resp && resp.error && resp.error !== "popup_closed_by_user" && resp.error !== "access_denied") {
                  setAuthError(`Google Sign-In failed: ${resp.error}`);
                }
                return;
              }
              try {
                let loggedUser = null;
                if (apiAvailable) {
                  const res = await fetch("/api/auth/google", {
                    method: "POST",
                    credentials: "same-origin",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ accessToken: resp.access_token })
                  });
                  const data = await res.json().catch(() => ({}));
                  if (!res.ok || !data.user) throw new Error(data.error || "Google verification failed");
                  loggedUser = data.user;
                } else {
                  const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
                    headers: { Authorization: `Bearer ${resp.access_token}` }
                  });
                  if (!res.ok) throw new Error("Failed to read Google profile");
                  const info = await res.json();
                  loggedUser = {
                    id: "google_" + (info.sub || Date.now()),
                    name: info.name || info.email || "Google User",
                    email: info.email,
                    avatar: info.picture || `https://ui-avatars.com/api/?name=${encodeURIComponent(info.name || "G")}&background=003376&color=fff&bold=true`,
                    provider: "google",
                    joined: new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" })
                  };
                }
                setUser(loggedUser);
                setAuthPassword("");
                setAuthOpen(false);
                setShowGooglePicker(false);
                notify(`🎉 Welcome, ${loggedUser.name}! Signed in as ${loggedUser.email}.`);
              } catch (err) {
                setAuthError(err.message || "Could not verify your Google profile. Please try again.");
              } finally {
                setAuthLoading(false);
              }
            },
            error_callback: () => {
              setAuthLoading(false);
            }
          });
        }
        googleTokenClientRef.current.requestAccessToken({ prompt: "select_account" });
      } catch (err) {
        setAuthLoading(false);
        setAuthError("Could not launch Google Sign-In popup. Check your OAuth Client ID and authorized origin.");
      }
    };

    const switchAuthMode = (mode) => {
      setAuthMode(mode);
      setAuthError("");
      setGoogleHint("");
      setShowGooglePicker(false);
      setAuthTab("choose");
    };

    const handleEmailAuth = async (e) => {
      e.preventDefault();
      setAuthError("");
      const cleanEmail = authEmail.trim().toLowerCase();
      if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        setAuthError("Please enter a valid email address.");
        return;
      }
      if (!authPassword || authPassword.length < 6) {
        setAuthError("Password must be at least 6 characters.");
        return;
      }

      if (authMode === "signup") {
        if (!authName.trim()) {
          setAuthError("Please enter your full name.");
          return;
        }
        if (!authAgree) {
          setAuthError("Please agree to the Terms and Privacy Policy.");
          return;
        }
      }

      setAuthLoading(true);
      try {
        if (apiAvailable) {
          const endpoint = authMode === "signup" ? "/api/auth/register" : "/api/auth/login";
          const payload = authMode === "signup"
            ? { name: authName.trim(), email: cleanEmail, password: authPassword }
            : { email: cleanEmail, password: authPassword };
          const res = await fetch(endpoint, {
            method: "POST",
            credentials: "same-origin",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.user) {
            setAuthError(data.error || "Authentication failed.");
            return;
          }
          setUser(data.user);
          setAuthPassword("");
          setAuthOpen(false);
          notify(authMode === "signup"
            ? `🎉 Account created! Welcome, ${data.user.name}.`
            : `🎉 Welcome back, ${data.user.name}!`);
          return;
        }

        // Offline file:// demo fallback
        const accounts = getLocalAccounts();
        const pwHash = await hashDemoPassword(cleanEmail, authPassword);
        if (authMode === "signup") {
          const cleanName = authName.trim();
          if (accounts.some((a) => a.email === cleanEmail)) {
            setAuthError("An account with this email already exists. Please log in.");
            return;
          }
          const newAcc = {
            id: "local_" + Date.now(),
            name: cleanName,
            email: cleanEmail,
            pwHash,
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(cleanName)}&background=003376&color=fff&bold=true`,
            provider: "email",
            joined: new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" })
          };
          try {
            localStorage.setItem("mishra_accounts", JSON.stringify([...accounts, newAcc]));
          } catch (err) {}
          const { pwHash: _omit, ...safeUser } = newAcc;
          setUser(safeUser);
          setAuthPassword("");
          setAuthOpen(false);
          notify(`🎉 Account created! Welcome, ${safeUser.name}.`);
        } else {
          const found = accounts.find((a) => a.email === cleanEmail);
          if (!found || found.pwHash !== pwHash) {
            setAuthError("Invalid email or password.");
            return;
          }
          const { pwHash: _omit, ...safeUser } = found;
          setUser(safeUser);
          setAuthPassword("");
          setAuthOpen(false);
          notify(`🎉 Welcome back, ${safeUser.name}!`);
        }
      } catch (err) {
        setAuthError("Network error. Please try again.");
      } finally {
        setAuthLoading(false);
      }
    };

    const handleLogout = async () => {
      if (apiAvailable) {
        try {
          await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
        } catch (e) {}
      }
      setUser(null);
      setProfileOpen(false);
      notify("👋 You have signed out.");
    };

    const handleTopUpPhoneChange = (val) => {
      setTopUpPhone(val);
      const clean = val.replace(/\D/g, "");
      if (clean.length >= 3) {
        const pfx = clean.substring(0, 3);
        if (["984", "985", "986", "974", "975", "976"].includes(pfx)) {
          setTopUpOperator("NTC");
        } else if (["980", "981", "982"].includes(pfx)) {
          setTopUpOperator("Ncell");
        } else if (["988", "961", "962"].includes(pfx)) {
          setTopUpOperator("Smart Cell");
        }
      }
    };

    const handlePhoneRecharge = (e) => {
      if (e && e.preventDefault) e.preventDefault();
      const cleanNum = topUpPhone.replace(/\D/g, "");
      if (cleanNum.length !== 10) {
        notify("⚠️ Please enter a valid 10-digit mobile number (e.g. 9812380840)");
        return;
      }
      if (coins < selectedRecharge.coinsRequired) {
        notify(`🪙 Not enough coins! You need ${selectedRecharge.coinsRequired} Coins for Rs. ${selectedRecharge.rupees} recharge.`);
        return;
      }
      setTopUpProcessing(true);
      setTimeout(() => {
        setCoins((c) => {
          const next = Math.max(0, c - selectedRecharge.coinsRequired);
          try { localStorage.setItem("mishra_coins", next.toString()); } catch (err) {}
          return next;
        });
        setTopUpProcessing(false);
        const msg = `🎉 Rs. ${selectedRecharge.rupees} Phone Recharge sent for ${cleanNum} (${topUpOperator})!`;
        setTopUpSuccessMsg(msg);
        notify(msg);

        const whatsappText = encodeURIComponent(
          `Namaste Mishra Mobile Care! 🙏\n\nI redeemed ${selectedRecharge.coinsRequired} Mishra Gold Coins for a Mobile Balance Recharge:\n\n📱 Phone Number: ${cleanNum}\n📡 Operator: ${topUpOperator}\n💰 Recharge Amount: Rs. ${selectedRecharge.rupees}\n\nPlease confirm and recharge my number. Thank you!`
        );
        window.open(`https://wa.me/9779812380840?text=${whatsappText}`, "_blank");
      }, 1200);
    };

    const handleConvertToRs = (e) => {
      if (e && e.preventDefault) e.preventDefault();
      const cleanNum = topUpPhone.replace(/\D/g, "");
      if (cleanNum.length !== 10) {
        notify("⚠️ Please enter your 10-digit mobile / wallet number (e.g. 9812380840)");
        return;
      }
      if (coins < selectedConvertPack.coins) {
        notify(`🪙 Not enough coins! You need ${selectedConvertPack.coins} Coins to convert to Rs. ${selectedConvertPack.rupees}. You have ${Math.round(coins)} Coins.`);
        return;
      }
      setTopUpProcessing(true);
      setTimeout(() => {
        setCoins((c) => {
          const next = Math.max(0, c - selectedConvertPack.coins);
          try { localStorage.setItem("mishra_coins", next.toString()); } catch (err) {}
          return next;
        });
        setTopUpProcessing(false);
        const msg = `🎉 Converted ${selectedConvertPack.coins} Coins to Rs. ${selectedConvertPack.rupees} for ${cleanNum} via ${convertWallet}!`;
        setTopUpSuccessMsg(msg);
        notify(msg);

        const whatsappText = encodeURIComponent(
          `Namaste Mishra Mobile Care! 🙏\n\nI want to convert my Mishra Gold Coins into Nepali Rupees (Rs.):\n\n📱 Mobile / Wallet ID: ${cleanNum}\n💳 Payout Method: ${convertWallet}\n🪙 Coins Redeemed: ${selectedConvertPack.coins} Coins\n💵 Cashout Amount: Rs. ${selectedConvertPack.rupees}\n\nPlease transfer Rs. ${selectedConvertPack.rupees} to my ${convertWallet} account. Thank you!`
        );
        window.open(`https://wa.me/9779812380840?text=${whatsappText}`, "_blank");
      }, 1200);
    };

    const spinWheel = () => {
      if (wheelSpinning) return;
      if (coins < 10) {
        notify("🪙 Not enough coins! Watch a quick video to earn +10 Coins.");
        startWatchVideo();
        return;
      }
      setCoins((c) => {
        const next = Math.max(0, c - 10);
        try { localStorage.setItem("mishra_coins", next.toString()); } catch (e) {}
        return next;
      });
      setWheelSpinning(true);
      setWheelWon(null);

      const totalWeight = WHEEL_SEGMENTS.reduce((sum, s) => sum + s.weight, 0);
      let rand = Math.random() * totalWeight;
      let targetIndex = 0;
      for (let i = 0; i < WHEEL_SEGMENTS.length; i++) {
        if (rand < WHEEL_SEGMENTS[i].weight) {
          targetIndex = i;
          break;
        }
        rand -= WHEEL_SEGMENTS[i].weight;
      }
      const selectedPrize = WHEEL_SEGMENTS[targetIndex];
      const targetCenter = targetIndex * 30 + 15;
      const baseLanding = (270 - targetCenter + 360) % 360;
      const fullSpins = (6 + Math.floor(Math.random() * 3)) * 360;
      const jitter = (Math.random() - 0.5) * 16;
      const currentBase = wheelRotRef.current % 360;
      const forwardDiff = (baseLanding - currentBase + 360) % 360;
      const newTotal = wheelRotRef.current + fullSpins + forwardDiff + jitter;
      wheelRotRef.current = newTotal;
      setWheelRot(newTotal);

      setTimeout(() => {
        setWheelSpinning(false);
        setWheelWon(selectedPrize);
        setCoins((c) => {
          const next = c + selectedPrize.value;
          try { localStorage.setItem("mishra_coins", next.toString()); } catch (e) {}
          return next;
        });
        if (selectedPrize.isJackpot) {
          notify("🔥 MEGA JACKPOT! You won 5,000 Mishra Gold Coins! 🎉");
        } else {
          notify(`🎉 Wheel stopped on ${selectedPrize.label} Coins! Won +${selectedPrize.value} Coins!`);
        }
      }, 4500);
    };

    const startTimer = () => {
      if (timerRunning) return;
      if (coins < 10) {
        notify("🪙 Not enough coins! Watch a quick video to earn +10 Coins.");
        startWatchVideo();
        return;
      }
      setCoins((c) => {
        const next = Math.max(0, c - 10);
        try { localStorage.setItem("mishra_coins", next.toString()); } catch (e) {}
        return next;
      });
      setTimerResult(null);
      setTimerElapsed(0);
      setTimerRunning(true);
      timerStartRef.current = performance.now();

      const tick = () => {
        const cur = (performance.now() - timerStartRef.current) / 1000;
        setTimerElapsed(cur);
        if (cur >= 15.0) {
          stopTimer(15.0);
          return;
        }
        timerAnimRef.current = requestAnimationFrame(tick);
      };
      timerAnimRef.current = requestAnimationFrame(tick);
    };

    const formatTimerTime = (timeInSecs) => {
      const clamped = Math.max(0, timeInSecs);
      const totalCentis = Math.floor(clamped * 100 + 0.00001);
      const s = Math.floor(totalCentis / 100);
      const cs = totalCentis % 100;
      return (s < 10 ? "0" + s : s.toString()) + ":" + (cs < 10 ? "0" + cs : cs.toString());
    };

    const stopTimer = (override) => {
      if (timerAnimRef.current) cancelAnimationFrame(timerAnimRef.current);
      setTimerRunning(false);
      const finalTime = override !== undefined ? override : (performance.now() - timerStartRef.current) / 1000;
      setTimerElapsed(finalTime);
      const diff = Math.abs(finalTime - 10.10);
      setTimerBestDiff((prev) => (prev === null || diff < prev ? diff : prev));

      let won = 0;
      let badge = "";
      if (diff <= 0.05) { won = 1000; badge = "🎯 PERFECT BULLSEYE! (Jackpot)"; }
      else if (diff <= 0.15) { won = 100; badge = "⚡ SHARP REFLEXES!"; }
      else if (diff <= 0.3) { won = 50; badge = "⭐ GREAT TIMING!"; }
      else if (diff <= 0.5) { won = 20; badge = "👍 GOOD EFFORT!"; }
      else { won = 0; badge = "❌ MISSED TARGET!"; }

      const formattedFinal = formatTimerTime(finalTime);
      setTimerResult({ finalTime: formattedFinal, diff: diff.toFixed(2), wonCoins: won, badge });
      if (won > 0) {
        setCoins((c) => {
          const next = c + won;
          try { localStorage.setItem("mishra_coins", next.toString()); } catch (e) {}
          return next;
        });
        notify(`🎉 Stopped at ${formattedFinal} (Target: 10:10 | Diff: ±${diff.toFixed(2)}s)! Won +${won} Coins!`);
      } else {
        notify(`Stopped at ${formattedFinal}. Off by ±${diff.toFixed(2)}s. Target is 10:10! Try again!`);
      }
    };

    const startWatchVideo = () => {
      setWatchVideoOpen(true);
      setWatchCountdown(6);
      setWatchCanClaim(false);
      const t = setInterval(() => {
        setWatchCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(t);
            setWatchCanClaim(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    };

    const claimVideoReward = () => {
      setCoins((c) => {
        const next = c + 10;
        try { localStorage.setItem("mishra_coins", next.toString()); } catch (e) {}
        return next;
      });
      setWatchVideoOpen(false);
      notify("🎉 +10 Gold Coins Claimed! You are ready to play.");
    };

    // Hero slider auto-timer
    useEffect(() => {
      const t = setInterval(() => {
        setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
      }, 5500);
      return () => clearInterval(t);
    }, []);

    // Care Your Mobile 3D carousel auto-timer (adapts dynamically to live video count)
    useEffect(() => {
      const totalPages = liveCareVideos.length <= 3 ? 1 : Math.max(1, Math.ceil(liveCareVideos.length / 2));
      if (carePaused || activeCareVideo || totalPages <= 1) return;
      const t = setInterval(() => {
        setCarePrev(careSlide % totalPages);
        setCareDir("next");
        setCareSlide((careSlide + 1) % totalPages);
      }, 5000);
      return () => clearInterval(t);
    }, [carePaused, activeCareVideo, careSlide, liveCareVideos.length]);

    // Repairing Your Mobile 3D carousel auto-timer (adapts dynamically to live video count)
    useEffect(() => {
      const totalPages = liveRepairingVideos.length <= 3 ? 1 : Math.max(1, Math.ceil(liveRepairingVideos.length / 2));
      if (repairPaused || activeCareVideo || totalPages <= 1) return;
      const t = setInterval(() => {
        setRepairPrev(repairingSlide % totalPages);
        setRepairDir("next");
        setRepairingSlide((repairingSlide + 1) % totalPages);
      }, 5000);
      return () => clearInterval(t);
    }, [repairPaused, activeCareVideo, repairingSlide, liveRepairingVideos.length]);

    // Category bar coin button alternating animation (Gold Coins <-> Play, and Earn Coins)
    useEffect(() => {
      const t = setInterval(() => {
        setCoinBtnPhase((prev) => (prev === 0 ? 1 : 0));
      }, 2800);
      return () => clearInterval(t);
    }, []);

    const notify = (msg) => {
      setToast(msg);
      setTimeout(() => setToast(""), 3000);
    };

    // Sync coins
    useEffect(() => {
      try { localStorage.setItem("mishra_coins", coins.toString()); } catch (e) {}
    }, [coins]);

    const handleCollectCoins = () => {
      if (!canCollectCoin) return;
      const nextCoins = coins + 10;
      setCoins(nextCoins);
      setShowCoinPop(true);
      setCanCollectCoin(false);
      try { localStorage.setItem("mishra_coins_collected_at", Date.now().toString()); } catch (e) {}
      setTimeout(() => setShowCoinPop(false), 2000);
      notify(`🎉 +10 Mishra Coins Collected! Next collection available in 23 hours.`);
    };

    useEffect(() => {
      try {
        document.documentElement.classList.toggle("dark", darkMode);
        localStorage.setItem("mishra_theme", darkMode ? "dark" : "light");
      } catch (e) {}
    }, [darkMode]);

    const toggleDarkMode = () => {
      setDarkMode((prev) => !prev);
    };

    const getBoxTheme = (product) => {
      const cat = product && product.category;
      const themes = {
        smartwatches: { color: "#0f172a", dark: "#020617" },
        audio:        { color: "#9f1239", dark: "#6b0d28" },
        chargers:     { color: "#003376", dark: "#001d47" },
        microphones:  { color: "#5b21b6", dark: "#3b0f82" },
        grooming:     { color: "#92400e", dark: "#5c2606" },
        gadgets:      { color: "#be123c", dark: "#881337" },
        accessories:  { color: "#0f766e", dark: "#0d4f49" }
      };
      return themes[cat] || { color: "#9f1239", dark: "#6b0d28" };
    };

    const getBoxFrontLabel = (product) => {
      if (!product) return "MISHRA";
      const custom = {
        "mosquito-ltd009": "LTD-009",
        "pro-bundle": "COMBO PACK",
        "powerbank-20k": "POWER BANK",
        "fast-cable-100w": "ARMOR 100W"
      };
      if (custom[product.id]) return custom[product.id];
      const brand = (product.brand || "MISHRA").trim();
      const words = (product.name || "").trim().split(/\s+/);
      const model = words.find((w) => /\d/.test(w) && !/[%,]/.test(w)) || "";
      if (model) {
        return model.toUpperCase().includes(brand.toUpperCase())
          ? model.toUpperCase()
          : `${brand} ${model}`.slice(0, 14).toUpperCase();
      }
      return words.slice(0, 2).join(" ").slice(0, 14).toUpperCase();
    };

    useEffect(() => {
      return () => {
        flightTimersRef.current.forEach((id) => clearTimeout(id));
        flightRafsRef.current.forEach((id) => cancelAnimationFrame(id));
      };
    }, []);

    const scheduleFlightTimer = (fn, ms) => {
      const id = setTimeout(fn, ms);
      flightTimersRef.current.push(id);
      return id;
    };

    const playUseCoinsSound = () => {
      try {
        [minusSoundRef.current, minusSecondSoundRef.current, minusThirdSoundRef.current, removeSoundRef.current, closeCartFirstSoundRef.current, closeCartDontSoundRef.current, closeCartSecondSoundRef.current, closeCartSoundRef.current, addBagSoundRef.current, addBagSecondSoundRef.current].forEach((a) => {
          if (a) { a.pause(); a.currentTime = 0; }
        });
        if (!useCoinsSoundRef.current) {
          useCoinsSoundRef.current = new Audio("./assets/audio/use-coins.mp3?v=080");
          useCoinsSoundRef.current.preload = "auto";
        }
        const sfx = useCoinsSoundRef.current;
        sfx.pause();
        sfx.currentTime = 0;
        sfx.play().catch(() => {});
      } catch (e) {}
    };

    const playAddBagSound = () => {
      try {
        addBagClickCountRef.current += 1;
        const isSecond = addBagClickCountRef.current % 2 === 0;
        [minusSoundRef.current, minusSecondSoundRef.current, minusThirdSoundRef.current, removeSoundRef.current, closeCartFirstSoundRef.current, closeCartDontSoundRef.current, closeCartSecondSoundRef.current, closeCartSoundRef.current, addBagSoundRef.current, addBagSecondSoundRef.current].forEach((a) => {
          if (a) { a.pause(); a.currentTime = 0; }
        });
        if (!addBagSoundRef.current) {
          addBagSoundRef.current = new Audio("./assets/audio/add-bag.mp3");
          addBagSoundRef.current.preload = "auto";
        }
        if (!addBagSecondSoundRef.current) {
          addBagSecondSoundRef.current = new Audio("./assets/audio/add-bag-second.mp3");
          addBagSecondSoundRef.current.preload = "auto";
        }
        const sfx = isSecond ? addBagSecondSoundRef.current : addBagSoundRef.current;
        sfx.play().catch(() => {});
      } catch (e) {}
    };

    const launchBoxToBag = (product, sourceEl, qty = 1) => {
      const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const cartBtn = cartBtnRef.current;
      if (reduced || !cartBtn) {
        setCart((prev) => {
          const exist = prev.find((x) => x.id === product.id);
          if (exist) {
            return prev.map((x) => x.id === product.id ? { ...x, qty: x.qty + qty } : x);
          }
          return [...prev, { ...product, qty }];
        });
        setBagSwingKey((k) => k + 1);
        setBadgeFlipKey((k) => k + 1);
        return;
      }

      // Immediately persist cart item so state is never lost, while holding navbar badge visually until impact
      setCart((prev) => {
        const exist = prev.find((x) => x.id === product.id);
        if (exist) {
          return prev.map((x) => x.id === product.id ? { ...x, qty: x.qty + qty } : x);
        }
        return [...prev, { ...product, qty }];
      });
      setPendingBadgeCount((c) => c + qty);

      // Flip clicked button to "BOXING IT UP"
      setBagBtnStates((prev) => ({ ...prev, [product.id]: "boxing" }));

      // Determine starting center from product image inside the clicked card/modal (fallback to button)
      let startRect = null;
      if (sourceEl) {
        const card = sourceEl.closest(".group") || sourceEl.closest(".max-w-2xl") || sourceEl.closest(".flex");
        const img = card && card.querySelector("img");
        startRect = (img || sourceEl).getBoundingClientRect();
      }
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rawX = startRect ? startRect.left + startRect.width / 2 : vw / 2;
      const rawY = startRect ? startRect.top + startRect.height / 2 : vh / 2;
      const startX = Math.max(115, Math.min(vw - 115, rawX));
      const startY = Math.max(145, Math.min(vh - 115, rawY));

      const theme = getBoxTheme(product);
      const id = ++flightIdRef.current;
      const flight = {
        id,
        product,
        startX,
        startY,
        theme,
        label: getBoxFrontLabel(product),
        trailPath: "",
        trailLen: 0,
        launched: false
      };

      setBoxFlights((prev) => [...prev, flight]);

      // Launch rocket Bezier flight at 1050ms right after box folds, tissue tucks, lid slams, and cocks back
      scheduleFlightTimer(() => {
        const targetBtn = cartBtnRef.current;
        if (!targetBtn) {
          setPendingBadgeCount((c) => Math.max(0, c - qty));
          setBoxFlights((prev) => prev.filter((f) => f.id !== id));
          return;
        }
        const tr = targetBtn.getBoundingClientRect();
        const endX = tr.left + tr.width / 2;
        const endY = tr.top + tr.height / 2;

        // Smooth sweeping parabolic Bezier arc up toward the navbar Shopping Bag
        const c1x = startX + (endX - startX) * 0.22;
        const c1y = Math.min(startY, endY) - Math.max(90, Math.min(180, Math.abs(startY - endY) * 0.35 + 80));
        const c2x = endX - (endX - startX) * 0.14;
        const c2y = endY + 26;
        const trailPath = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;
        const estLen = Math.hypot(c1x - startX, c1y - startY) + Math.hypot(c2x - c1x, c2y - c1y) + Math.hypot(endX - c2x, endY - c2y);

        setBoxFlights((prev) => prev.map((f) => f.id === id ? { ...f, trailPath, trailLen: estLen, launched: true } : f));

        const dur = 440;
        const t0 = performance.now();
        const step = (now) => {
          const el = flightElsRef.current[id];
          const p = Math.min(1, (now - t0) / dur);
          // Smooth accelerating rocket ease
          const e = p < 0.2 ? 2.1 * p * p : 1 - Math.pow(1 - p, 2.35);
          const u = 1 - e;
          const x = u * u * u * startX + 3 * u * u * e * c1x + 3 * u * e * e * c2x + e * e * e * endX;
          const y = u * u * u * startY + 3 * u * u * e * c1y + 3 * u * e * e * c2y + e * e * e * endY;
          const sc = 1 - 0.78 * e;
          const rotZ = -12 + 46 * e;
          const rotY = -22 + 210 * e;
          const rotX = -20 + 28 * e;

          if (el) {
            el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${sc.toFixed(3)}) rotateZ(${rotZ.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg) rotateX(${rotX.toFixed(1)}deg)`;
            el.style.opacity = p > 0.9 ? String(Math.max(0, 1 - (p - 0.9) / 0.1)) : "1";
          }

          if (p < 1) {
            const rafId = requestAnimationFrame(step);
            flightRafsRef.current.push(rafId);
          } else {
            // IMPACT: box lands right inside the navbar Shopping Bag!
            setBoxFlights((prev) => prev.filter((f) => f.id !== id));
            delete flightElsRef.current[id];

            // Release held badge count + trigger pendulum swing + flip badge + burst shards!
            setPendingBadgeCount((c) => Math.max(0, c - qty));
            setBagSwingKey((k) => k + 1);
            setBadgeFlipKey((k) => k + 1);

            const impactRect = (cartBtnRef.current || targetBtn).getBoundingClientRect();
            const bx = impactRect.left + impactRect.width / 2;
            const by = impactRect.top + impactRect.height / 2;
            const particles = Array.from({ length: 14 }, (_, idx) => {
              const angle = (Math.PI * 2 * idx) / 14 + (Math.random() - 0.5) * 0.35;
              const dist = 34 + Math.random() * 52;
              return {
                k: idx,
                tx: Math.cos(angle) * dist,
                ty: Math.sin(angle) * dist - 6 + Math.random() * 20,
                w: 5 + Math.random() * 8,
                h: 3 + Math.random() * 4,
                r0: Math.round(Math.random() * 180),
                r1: Math.round(160 + Math.random() * 280),
                dur: Math.round(520 + Math.random() * 240),
                color: idx % 3 === 0 ? "#fbbf24" : (idx % 2 === 0 ? theme.color : "#ef4444")
              };
            });
            setBagBurst({ id, x: bx, y: by, particles });
            scheduleFlightTimer(() => {
              setBagBurst((cur) => (cur && cur.id === id ? null : cur));
            }, 820);

            // Button text morphs to "IN THE BAG"
            setBagBtnStates((prev) => ({ ...prev, [product.id]: "added" }));

            // Return button smoothly to normal after hold
            scheduleFlightTimer(() => {
              setBagBtnStates((prev) => {
                if (prev[product.id] !== "added") return prev;
                const next = { ...prev };
                delete next[product.id];
                return next;
              });
            }, 1700);
          }
        };
        const rafId = requestAnimationFrame(step);
        flightRafsRef.current.push(rafId);
      }, 1050);
    };

    const addToCart = (product, qty = 1, sourceEl = null) => {
      playAddBagSound();
      if (sourceEl) {
        launchBoxToBag(product, sourceEl, qty);
        return;
      }
      setCart((prev) => {
        const exist = prev.find((x) => x.id === product.id);
        if (exist) {
          return prev.map((x) => x.id === product.id ? { ...x, qty: x.qty + qty } : x);
        }
        return [...prev, { ...product, qty }];
      });
    };

    const playMinusSound = () => {
      try {
        minusClickCountRef.current += 1;
        const step = minusClickCountRef.current % 3;
        if (!minusSoundRef.current) {
          minusSoundRef.current = new Audio("./assets/audio/minus-item.mp3");
          minusSoundRef.current.preload = "auto";
        }
        if (!minusSecondSoundRef.current) {
          minusSecondSoundRef.current = new Audio("./assets/audio/minus-second.mp3");
          minusSecondSoundRef.current.preload = "auto";
        }
        if (!minusThirdSoundRef.current) {
          minusThirdSoundRef.current = new Audio("./assets/audio/minus-third.mp3");
          minusThirdSoundRef.current.preload = "auto";
        }
        // Stop all minus sounds so clips never overlap
        [minusSoundRef.current, minusSecondSoundRef.current, minusThirdSoundRef.current].forEach((a) => {
          a.pause();
          a.currentTime = 0;
        });

        const sfx = step === 1
          ? minusSoundRef.current
          : step === 2
            ? minusSecondSoundRef.current
            : minusThirdSoundRef.current;
        sfx.play().catch(() => {});
      } catch (e) {}
    };

    const updateCartQty = (id, delta) => {
      const target = cart.find((x) => x.id === id);
      if (!target) return;
      const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (delta < 0) playMinusSound();

      if (delta < 0 && target.qty <= 1) {
        // Playful "NOPE" shake when already at qty 1
        setQtyPopMap((prev) => ({
          ...prev,
          [id]: { key: ((prev[id] && prev[id].key) || 0) + 1, kind: "min" }
        }));
        setHeaderBagAnim((prev) => ({ key: prev.key + 1, kind: "minus" }));
        return;
      }

      setCart((prev) => prev.map((x) => {
        if (x.id === id) {
          const nq = x.qty + delta;
          return nq > 0 ? { ...x, qty: nq } : x;
        }
        return x;
      }));

      if (!reduced) {
        const kind = delta < 0 ? "minus" : "plus";
        setQtyPopMap((prev) => ({
          ...prev,
          [id]: { key: ((prev[id] && prev[id].key) || 0) + 1, kind }
        }));
        setHeaderBagAnim((prev) => ({ key: prev.key + 1, kind }));
        setBagSwingKey((k) => k + 1);
      }
    };

    const playRemoveSound = () => {
      try {
        if (!removeSoundRef.current) {
          removeSoundRef.current = new Audio("./assets/audio/remove-item.mp3");
          removeSoundRef.current.preload = "auto";
        }
        const sfx = removeSoundRef.current;
        sfx.pause();
        sfx.currentTime = 0;
        sfx.play().catch(() => {});
      } catch (e) {}
    };

    const playCloseCartSound = () => {
      try {
        closeCartClickCountRef.current += 1;
        const step = closeCartClickCountRef.current % 4;
        [minusSoundRef.current, minusSecondSoundRef.current, minusThirdSoundRef.current, removeSoundRef.current, closeCartFirstSoundRef.current, closeCartDontSoundRef.current, closeCartSecondSoundRef.current, closeCartSoundRef.current].forEach((a) => {
          if (a) { a.pause(); a.currentTime = 0; }
        });
        if (!closeCartFirstSoundRef.current) {
          closeCartFirstSoundRef.current = new Audio("./assets/audio/close-cart-first.mp3?v=ctm");
          closeCartFirstSoundRef.current.preload = "auto";
        }
        if (!closeCartDontSoundRef.current) {
          closeCartDontSoundRef.current = new Audio("./assets/audio/close-cart-dont.mp3");
          closeCartDontSoundRef.current.preload = "auto";
        }
        if (!closeCartSecondSoundRef.current) {
          closeCartSecondSoundRef.current = new Audio("./assets/audio/close-cart-second.mp3");
          closeCartSecondSoundRef.current.preload = "auto";
        }
        if (!closeCartSoundRef.current) {
          closeCartSoundRef.current = new Audio("./assets/audio/close-cart.mp3");
          closeCartSoundRef.current.preload = "auto";
        }
        const sfx = step === 1
          ? closeCartFirstSoundRef.current
          : step === 2
            ? closeCartDontSoundRef.current
            : step === 3
              ? closeCartSecondSoundRef.current
              : closeCartSoundRef.current;
        sfx.play().catch(() => {});
      } catch (e) {}
    };

    const removeCartItem = (id) => {
      if (removingCartMap[id]) return;
      playRemoveSound();
      const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        setCart((prev) => prev.filter((x) => x.id !== id));
        return;
      }
      const words = ["BYE!", "POOF!", "WHOOSH!"];
      const word = words[removeWordRef.current++ % words.length];
      setRemovingCartMap((prev) => ({ ...prev, [id]: word }));
      setHeaderBagAnim((prev) => ({ key: prev.key + 1, kind: "remove" }));
      setBagSwingKey((k) => k + 1);

      scheduleFlightTimer(() => {
        setCart((prev) => prev.filter((x) => x.id !== id));
        setRemovingCartMap((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        });
        setQtyPopMap((prev) => {
          if (!prev[id]) return prev;
          const next = { ...prev };
          delete next[id];
          return next;
        });
      }, 560);
    };

    const toggleWish = (id) => {
      setWishlist((prev) => {
        if (prev.includes(id)) {
          notify("Removed from Wishlist");
          return prev.filter((x) => x !== id);
        }
        notify("Saved to Wishlist");
        return [...prev, id];
      });
    };

    const applyCouponCode = (e) => {
      if (e) e.preventDefault();
      if (cartCoupon.trim().toUpperCase() === "MISHRA2083") {
        setDiscountPct(10);
        setCouponMsg("10% Festive Discount Applied!");
        notify("Coupon MISHRA2083 applied!");
      } else {
        setCouponMsg("Invalid code. Use: MISHRA2083");
      }
    };

    const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const getTermVariants = (term) => {
      const variants = [term];
      if (term.length >= 5 && /(ch|sh|x|s|z)es$/.test(term)) {
        variants.push(term.slice(0, -2));
      } else if (term.length >= 4 && term.endsWith("s") && !term.endsWith("ss")) {
        variants.push(term.slice(0, -1));
      }
      return variants;
    };

    const fieldMatchesTerm = (text, term) => {
      const lower = (text || "").toLowerCase();
      if (!lower) return false;
      const variants = getTermVariants(term);
      for (const v of variants) {
        if (new RegExp("(^|[^a-z0-9])" + escapeRegExp(v)).test(lower)) return true;
        const compactTerm = v.replace(/[^a-z0-9]/g, "");
        if (compactTerm && (compactTerm.length >= 4 || (compactTerm.length >= 3 && /\d/.test(compactTerm)))) {
          const compactField = lower.replace(/[^a-z0-9]/g, "");
          if (compactField.includes(compactTerm)) return true;
        }
      }
      return false;
    };

    const filterAndRankProducts = (products, rawQuery) => {
      const q = (rawQuery || "").trim().toLowerCase();
      if (!q) return products;
      const terms = q.split(/\s+/).filter(Boolean);
      const scored = [];
      for (const p of products) {
        const name = p.name || "";
        const brand = p.brand || "";
        const category = p.category || "";
        const desc = p.desc || p.description || "";
        const specs = Array.isArray(p.specs) ? p.specs.join(" ") : "";

        const inName = terms.every((t) => fieldMatchesTerm(name, t));
        const inPrimary = terms.every(
          (t) => fieldMatchesTerm(name, t) || fieldMatchesTerm(brand, t) || fieldMatchesTerm(category, t)
        );
        const inPrimaryOrDesc = terms.every(
          (t) => fieldMatchesTerm(name, t) || fieldMatchesTerm(brand, t) || fieldMatchesTerm(category, t) || fieldMatchesTerm(desc, t)
        );
        const inAny = terms.every(
          (t) =>
            fieldMatchesTerm(name, t) ||
            fieldMatchesTerm(brand, t) ||
            fieldMatchesTerm(category, t) ||
            fieldMatchesTerm(desc, t) ||
            fieldMatchesTerm(specs, t)
        );
        if (!inAny) continue;

        let tier = 3;
        let score = 10;
        if (inPrimary) {
          tier = 1;
          score = 100 + (inName ? 50 : 0) + (name.toLowerCase().includes(q) ? 30 : 0);
        } else if (inPrimaryOrDesc) {
          tier = 2;
          score = 50;
        }
        for (const t of terms) {
          if (fieldMatchesTerm(name, t)) score += 20;
          if (fieldMatchesTerm(brand, t)) score += 10;
          if (fieldMatchesTerm(category, t)) score += 8;
        }
        scored.push({ p, tier, score });
      }
      if (scored.length === 0) return [];
      const bestTier = Math.min(...scored.map((x) => x.tier));
      return scored
        .filter((x) => x.tier === bestTier)
        .sort((a, b) => b.score - a.score)
        .map((x) => x.p);
    };

    const searchSuggestions = useMemo(() => {
      if (!search.trim()) return [];
      return filterAndRankProducts(liveProducts, search);
    }, [liveProducts, search]);

    const submitSearch = (e) => {
      if (e && e.preventDefault) e.preventDefault();
      setSearchOpen(false);
      if (search.trim()) setActiveCategory("all");
      if (typeof document !== "undefined" && document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }
      const el = document.getElementById("products");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const renderSearchDropdown = () => {
      const q = search.trim();
      if (!searchOpen || !q) return null;
      const topMatches = searchSuggestions.slice(0, 6);
      return h("div", {
        className: "absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-50",
        role: "listbox",
        "aria-label": "Search suggestions"
      },
        h("div", { className: "px-4 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-[11px] font-bold text-slate-600" },
          h("span", { className: "truncate pr-2" }, `Results for "${q}"`),
          h("span", { className: "text-brand-primary flex-shrink-0" }, `${searchSuggestions.length} found`)
        ),
        topMatches.length === 0
          ? h("div", { className: "px-4 py-5 text-center" },
              h("p", { className: "text-xs font-bold text-slate-800" }, `No products found for "${q}"`),
              h("p", { className: "text-[11px] text-slate-500 mt-0.5" }, "Try searching brand, product type, or model (e.g. Armor, Charger, VGR)."),
              h("button", {
                type: "button",
                onClick: () => { setSearch(""); setSearchOpen(false); },
                className: "mt-3 text-[11px] font-bold text-brand-primary hover:underline"
              }, "Clear search")
            )
          : h(React.Fragment, null,
              h("div", { className: "max-h-80 overflow-y-auto divide-y divide-slate-100" },
                topMatches.map((p) =>
                  h("button", {
                    key: p.id,
                    type: "button",
                    role: "option",
                    onClick: () => {
                      setQuickProd(p);
                      setSearchOpen(false);
                    },
                    className: "w-full flex items-center gap-3 px-3.5 py-2.5 text-left hover:bg-slate-50 transition"
                  },
                    h("img", {
                      src: p.image,
                      alt: p.name,
                      className: "w-11 h-11 rounded-xl object-contain bg-slate-50 border border-slate-200 p-1 flex-shrink-0",
                      onError: (e) => { e.target.onerror = null; e.target.src = "assets/logo/Poster.png"; }
                    }),
                    h("div", { className: "min-w-0 flex-1" },
                      h("p", { className: "text-[10px] font-bold text-brand-primary uppercase tracking-wider truncate" }, p.brand || p.category),
                      h("p", { className: "text-xs font-bold text-slate-900 truncate" }, p.name),
                      h("div", { className: "flex items-center gap-2 mt-0.5" },
                        h("span", { className: "text-xs font-black text-slate-900" }, "Rs. " + Number(p.price || 0).toLocaleString()),
                        p.originalPrice && h("span", { className: "text-[10px] text-slate-400 line-through" }, "Rs. " + Number(p.originalPrice).toLocaleString())
                      )
                    ),
                    h(IconChevronRight, { className: "w-4 h-4 text-slate-400 flex-shrink-0" })
                  )
                )
              ),
              h("button", {
                type: "button",
                onClick: submitSearch,
                className: "w-full px-4 py-2.5 bg-blue-50/80 hover:bg-blue-100 text-brand-primary font-bold text-xs border-t border-slate-200 transition flex items-center justify-center gap-1.5"
              },
                h("span", null, `View all ${searchSuggestions.length} result${searchSuggestions.length === 1 ? "" : "s"} in catalog`),
                h(IconArrowRight, { className: "w-3.5 h-3.5" })
              )
            )
      );
    };

    // Filter & Sort (uses live backend products when API is running)
    const filteredProducts = useMemo(() => {
      let list = search.trim()
        ? filterAndRankProducts(liveProducts, search)
        : activeCategory !== "all"
          ? liveProducts.filter((p) => navMatch(p, activeCategory))
          : [...liveProducts];
      if (sortBy === "price-low") list.sort((a, b) => a.price - b.price);
      else if (sortBy === "price-high") list.sort((a, b) => b.price - a.price);
      else if (sortBy === "rating") list.sort((a, b) => b.rating - a.rating);
      else if (sortBy === "discount") list.sort((a, b) => (parseInt(b.discount) || 0) - (parseInt(a.discount) || 0));
      return list;
    }, [liveProducts, activeCategory, search, sortBy]);

    const activeNavInfo = getNavCatInfo(activeCategory);

    const getEarningPoints = (p) => {
      if (!earningPointsEnabled || !p || p.earningPointsEnabled === false) return null;
      if (p.earningPoints !== null && p.earningPoints !== undefined && p.earningPoints !== "") {
        const custom = Number(p.earningPoints);
        return Number.isFinite(custom) && custom > 0 ? Math.round(custom * 100) / 100 : null;
      }
      const raw = Number(p.price || 0) * 0.01;
      if (raw <= 0) return null;
      const rounded = Math.round(raw);
      return rounded > 0 ? rounded : Math.round(raw * 100) / 100;
    };

    const renderEarningPointsBadge = (p, variant = "card") => {
      const pts = getEarningPoints(p);
      if (pts === null) return null;
      const ptsLabel = pts.toLocaleString();
      if (variant === "card") {
        return h("div", {
          className: "mm-earn-pill flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-50 border border-amber-200/90 text-amber-900 leading-tight",
          title: `Earn +${ptsLabel} Earning Points on this purchase (1% of price)`
        },
          h(IconGoldCoin, { className: "w-3.5 h-3.5 flex-shrink-0" }),
          h("div", { className: "text-center text-[11px] font-black leading-tight whitespace-nowrap" },
            h("div", null, "Earn"),
            h("div", null, `+${ptsLabel} pts`)
          )
        );
      }
      return h("div", {
        className: "mm-earn-pill inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-extrabold whitespace-nowrap",
        title: `Earn +${ptsLabel} Earning Points on this purchase`
      },
        h(IconGoldCoin, { className: "w-3.5 h-3.5 flex-shrink-0" }),
        h("span", null, `Earn +${ptsLabel} pts`)
      );
    };

    // Financial totals (100 Gold Coins = Rs. 1)
    const cartCount = cart.reduce((acc, x) => acc + x.qty, 0);
    const shownCartCount = Math.max(0, cartCount - pendingBadgeCount);
    const subtotal = cart.reduce((acc, x) => acc + x.price * x.qty, 0);
    const discountAmount = discountPct ? Math.round((subtotal * discountPct) / 100) : 0;
    const shippingAmount = cartShipping === "pickup" ? 0 : (subtotal >= 999 ? 0 : 100);
    const payableBeforeCoins = Math.max(0, subtotal - discountAmount + shippingAmount);
    
    // Coins deduction: 100 coins = Rs. 1
    const coinsToRedeem = useCoinsPayment ? Math.min(coins, payableBeforeCoins * 100) : 0;
    const coinsDiscountRs = Math.round((coinsToRedeem / 100) * 100) / 100;
    const remainingCoins = useCoinsPayment ? (coins > coinsToRedeem && payableBeforeCoins > 0 ? Math.max(0, coins - coinsToRedeem) : 0) : coins;
    const grandTotal = Math.max(0, payableBeforeCoins - coinsDiscountRs);

    const triggerCheckout = () => {
      if (cart.length === 0) return;
      if (apiAvailable) {
        fetch("/api/orders", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            customerName: cartName || (user && user.name) || "Customer",
            customerPhone: cartPhone || "Not specified",
            deliveryAddress: cartCity || "Please confirm via WhatsApp",
            shipping: cartShipping,
            couponCode: discountPct > 0 ? "MISHRA2083" : "",
            coinsRedeemed: coinsToRedeem,
            items: cart.map((it) => ({ id: it.id, name: it.name, price: it.price, qty: it.qty }))
          })
        }).catch(() => {});
      }
      if (useCoinsPayment && coinsToRedeem > 0) {
        setCoins((prev) => {
          const next = Math.max(0, prev - coinsToRedeem);
          try { localStorage.setItem("mishra_coins", next.toString()); } catch (e) {}
          return next;
        });
      }
      const lines = cart.map((it, i) => `${i + 1}. *${it.name}*\n   Qty: ${it.qty} x Rs. ${it.price.toLocaleString()} = Rs. ${(it.price * it.qty).toLocaleString()}`).join("\n\n");
      const msg = `🛒 *NEW ORDER - MISHRA MOBILE CARE*\n` +
        `----------------------------------------\n` +
        `*Customer Name:* ${cartName || "Customer"}\n` +
        `*Phone Number:* ${cartPhone || "Not specified"}\n` +
        `*Delivery Address:* ${cartCity || "Please confirm via WhatsApp"}\n` +
        `*Delivery Option:* ${cartShipping === "pickup" ? "Store Pickup (Free)" : "Courier Shipping"}\n` +
        `----------------------------------------\n` +
        `*Order Items:*\n${lines}\n` +
        `----------------------------------------\n` +
        `Subtotal: Rs. ${subtotal.toLocaleString()}\n` +
        (discountAmount > 0 ? `Festive Discount (${discountPct}%): -Rs. ${discountAmount.toLocaleString()}\n` : "") +
        (useCoinsPayment && coinsDiscountRs > 0 ? `• Gold Coins Redeemed (${coinsToRedeem.toFixed(2)} coins): -Rs. ${coinsDiscountRs.toFixed(2)}\n` : "") +
        `Delivery Fee: ${shippingAmount === 0 ? "FREE" : "Rs. " + shippingAmount}\n` +
        `*Grand Total: Rs. ${grandTotal.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}*\n` +
        `----------------------------------------\n` +
        `Please confirm my order and share eSewa/COD payment instructions.`;
      window.open(`https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
    };

    const triggerRepair = (e) => {
      e.preventDefault();
      const msg = `Hello Mishra Mobile Care,\n\nI would like to book a phone repair service:\n*Service:* ${selectedRepair.title}\n*Device:* ${repairBrand} ${repairModel}\n*Estimated Starting Price:* Rs. ${selectedRepair.price}\n\nPlease let me know when I can visit your shop or send the device!`;
      window.open(`https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
    };

    const slide = HERO_SLIDES[heroIdx];

    return (
      h("div", { className: "min-h-screen flex flex-col justify-between selection:bg-brand-primary selection:text-white" },
        // 3D BOX-UP → TISSUE FOLD → LID SLAM → FLIGHT → BAG BURST OVERLAY
        (boxFlights.length > 0 || bagBurst) && h("div", { className: "mm-box-stage", "aria-hidden": "true" },
          boxFlights.map((f) =>
            h(React.Fragment, { key: f.id },
              f.trailPath && h("svg", {
                className: "fixed inset-0 w-full h-full pointer-events-none",
                style: { zIndex: 118 }
              },
                h("path", {
                  d: f.trailPath,
                  fill: "none",
                  stroke: f.theme.color,
                  strokeWidth: 2.5,
                  strokeLinecap: "round",
                  strokeDasharray: f.trailLen,
                  className: "mm-flight-trail",
                  style: { "--len": f.trailLen }
                })
              ),
              h("div", {
                ref: (el) => { if (el) flightElsRef.current[f.id] = el; },
                className: "mm-box-mover",
                style: {
                  transform: `translate3d(${f.startX}px, ${f.startY}px, 0)`,
                  "--mm-box-color": f.theme.color,
                  "--mm-box-dark": f.theme.dark
                }
              },
                h("div", { className: "mm-box-squash" },
                  // Product image levitating and tucking into the unfolding box
                  h("div", { className: "mm-box-product" },
                    h("img", {
                      src: f.product.image,
                      alt: "",
                      className: "w-full h-full object-contain",
                      onError: (e) => { e.target.onerror = null; e.target.src = STORE.logo; }
                    })
                  ),
                  // 3D Shoebox/Product-Box Cross Net
                  h("div", { className: "mm-box-base" },
                    // Tissue paper flaps tucking over the product
                    h("div", { className: "mm-tissue-left" }),
                    h("div", { className: "mm-tissue-right" }),
                    // Front Wall (bold product label like CARDINAL / JACKDAW)
                    h("div", { className: "mm-box-wall mm-box-front" },
                      h("div", { className: "mm-wall-face mm-wall-inner" }),
                      h("div", { className: "mm-wall-face mm-front-outer" }, f.label)
                    ),
                    // Back Wall + Hinged Lid (Mishra logo inside & outside)
                    h("div", { className: "mm-box-wall mm-box-back" },
                      h("div", { className: "mm-wall-face mm-wall-inner" }),
                      h("div", { className: "mm-wall-face mm-back-outer" }),
                      h("div", { className: "mm-box-lid" },
                        h("div", { className: "mm-lid-inside" },
                          h("img", { src: STORE.logo, alt: "", className: "w-10 h-10 object-contain mb-0.5" }),
                          h("span", { className: "text-[9px] font-black uppercase tracking-widest text-slate-900" }, "MISHRA MOBILE")
                        ),
                        h("div", { className: "mm-lid-outside" },
                          h("img", { src: STORE.logo, alt: "", className: "w-9 h-9 object-contain bg-white rounded-lg p-1 shadow mb-1" }),
                          h("span", { className: "text-[8px] font-black uppercase tracking-widest text-white/95" }, "MISHRA MOBILE")
                        ),
                        h("div", { className: "mm-lid-lip-front" }),
                        h("div", { className: "mm-lid-lip-left" }),
                        h("div", { className: "mm-lid-lip-right" })
                      )
                    ),
                    // Left Side Wall
                    h("div", { className: "mm-box-wall mm-box-left" },
                      h("div", { className: "mm-wall-face mm-wall-inner" }),
                      h("div", { className: "mm-wall-face mm-side-outer" },
                        h("span", { className: "mm-side-sticker-left" }, "ORIGINAL")
                      )
                    ),
                    // Right Side Wall (price/SKU sticker like size sticker on shoebox)
                    h("div", { className: "mm-box-wall mm-box-right" },
                      h("div", { className: "mm-wall-face mm-wall-inner" }),
                      h("div", { className: "mm-wall-face mm-side-outer" },
                        h("span", { className: "mm-side-sticker" }, `Rs. ${f.product.price.toLocaleString()}`)
                      )
                    )
                  )
                )
              )
            )
          ),
          // Celebratory burst shards radiating out from the Shopping Bag mouth on impact
          bagBurst && bagBurst.particles.map((pt) =>
            h("span", {
              key: `${bagBurst.id}-${pt.k}`,
              className: "mm-burst-particle",
              style: {
                left: `${bagBurst.x}px`,
                top: `${bagBurst.y}px`,
                width: `${pt.w}px`,
                height: `${pt.h}px`,
                backgroundColor: pt.color,
                "--tx": `${pt.tx.toFixed(1)}px`,
                "--ty": `${pt.ty.toFixed(1)}px`,
                "--r0": `${pt.r0}deg`,
                "--r1": `${pt.r1}deg`,
                "--dur": `${pt.dur}ms`
              }
            })
          )
        ),

        // Floating Toast Notification
        toast && h("div", {
          className: "fixed bottom-20 right-6 z-50 bg-slate-900/95 backdrop-blur-md text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-semibold border border-slate-700/80 flex items-center space-x-2.5 transform transition-all duration-300"
        },
          h(IconCheck, { className: "w-4 h-4 text-emerald-400" }),
          h("span", null, toast)
        ),

        // TOP HEADER ANNOUNCEMENT BAR
        h("div", { className: "bg-gradient-to-r from-brand-primaryDark via-brand-primary to-blue-900 text-white text-xs py-2 px-4 border-b border-blue-950" },
          h("div", { className: "max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2" },
            h("div", { className: "flex items-center space-x-2" },
              h("span", { className: "bg-amber-400 text-brand-primaryDark text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse" },
                "New Year 2083 Offer"
              ),
              h("span", { className: "font-medium text-slate-100 hidden sm:inline" },
                "Free Nepal Delivery & Assured Free Gifts on orders above Rs. 999"
              )
            ),
            h("div", { className: "flex items-center space-x-4 text-xs font-medium" },
              h("button", {
                onClick: () => setScratchOpen(true),
                className: "text-amber-300 hover:text-amber-200 flex items-center space-x-1 font-bold transition"
              },
                h(IconSparkles, { className: "w-3.5 h-3.5" }),
                h("span", null, "Scratch & Win 10% Off")
              ),
              h("span", { className: "text-blue-400" }, "|"),
              h("button", {
                onClick: toggleDarkMode,
                className: "flex items-center space-x-1.5 bg-white/10 hover:bg-white/20 text-slate-100 hover:text-white px-2.5 py-1 rounded-full transition border border-white/15",
                "aria-label": darkMode ? "Switch to light mode" : "Switch to dark mode",
                title: darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"
              },
                darkMode
                  ? h(IconSun, { className: "w-3.5 h-3.5 text-amber-300" })
                  : h(IconMoon, { className: "w-3.5 h-3.5 text-amber-200" }),
                h("span", { className: "font-semibold" }, darkMode ? "Light Mode" : "Dark Mode")
              ),
              h("span", { className: "text-blue-400 hidden sm:inline" }, "|"),
              h("a", {
                href: `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent("Hello Mishra Mobile Care!")}`,
                target: "_blank",
                className: "text-emerald-300 hover:text-emerald-200 flex items-center space-x-1 font-bold"
              },
                h(IconWhatsApp, { className: "w-3.5 h-3.5" }),
                h("span", null, "9812380840")
              )
            )
          )
        ),

        // MAIN STICKY NAVIGATION
        h("header", { className: "sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-sm transition-all duration-300" },
          h("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
            h("div", { className: "flex items-center justify-between h-20 gap-4" },
              // Brand Logo & Title
              h("a", {
                href: "#",
                onClick: (e) => {
                  e.preventDefault();
                  setIsStoreView(false);
                  if (window.location.hash === "#store") {
                    try { history.pushState(null, "", window.location.pathname + window.location.search); } catch (err) { window.location.hash = ""; }
                  }
                  window.scrollTo({ top: 0, behavior: "smooth" });
                },
                className: "flex items-center space-x-3.5 flex-shrink-0 group"
              },
                h("div", { className: "w-12 h-12 rounded-2xl bg-white border border-slate-200/90 p-1 flex items-center justify-center shadow-md group-hover:shadow-glow-blue transition duration-300" },
                  h("img", {
                    src: STORE.logo,
                    alt: "Mishra Mobile Care",
                    className: "w-full h-full object-contain transform group-hover:scale-105 transition",
                    onError: (e) => { e.target.onerror = null; e.target.src = STORE.logoDesign; }
                  })
                ),
                h("div", null,
                  h("div", { className: "flex items-center space-x-1" },
                    h("span", { className: "text-2xl font-black text-brand-primary tracking-tight font-sans" }, "MISHRA"),
                    h("span", { className: "text-2xl font-black text-amber-500 tracking-tight font-sans" }, "MOBILE")
                  ),
                  h("p", { className: "text-[10px] text-brand-secondary font-bold uppercase tracking-widest -mt-1" },
                    "Accessories • Gadgets • Care"
                  )
                )
              ),

              // Search Bar (Desktop)
              h("div", { ref: desktopSearchRef, className: "hidden lg:flex flex-1 max-w-lg mx-6 relative z-50" },
                h("form", { onSubmit: submitSearch, className: "relative w-full" },
                  h("input", {
                    type: "text",
                    enterKeyHint: "search",
                    value: search,
                    onFocus: () => { if (search.trim()) setSearchOpen(true); },
                    onChange: (e) => {
                      const v = e.target.value;
                      setSearch(v);
                      setSearchOpen(Boolean(v.trim()));
                    },
                    onKeyDown: (e) => {
                      if (e.key === "Escape") setSearchOpen(false);
                    },
                    placeholder: "Search smart watches, neckbands, fast chargers, trimmers...",
                    "aria-label": "Search products",
                    className: "w-full bg-slate-100/80 hover:bg-slate-100 border border-slate-200 text-slate-800 text-sm rounded-full pl-11 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary focus:bg-white transition"
                  }),
                  h("button", {
                    type: "submit",
                    "aria-label": "Submit search",
                    className: "absolute left-3.5 top-2.5 p-0.5 text-slate-400 hover:text-brand-primary transition"
                  },
                    h(IconSearch, { className: "w-4 h-4" })
                  ),
                  search && h("button", {
                    type: "button",
                    "aria-label": "Clear search",
                    onClick: () => { setSearch(""); setSearchOpen(false); },
                    className: "absolute right-3.5 top-2.5 text-slate-400 hover:text-slate-600 font-bold w-5 h-5 flex items-center justify-center rounded-full bg-slate-200 text-xs"
                  }, "✕"),
                  renderSearchDropdown()
                )
              ),

              // Action CTAs: Favorite, Cart, Login / Profile
              h("div", { className: "flex items-center space-x-2 sm:space-x-3" },
                h("a", {
                  href: "./repair-form.html",
                  className: "hidden md:inline-flex items-center space-x-1.5 text-xs font-bold text-brand-primary hover:text-blue-900 bg-blue-50/80 hover:bg-blue-100/90 border border-blue-200/80 px-3.5 py-2 rounded-full transition shadow-sm"
                },
                  h(IconWrench, { className: "w-3.5 h-3.5 text-brand-primary" }),
                  h("span", null, "Book Phone Repair")
                ),
                // Favorite (Wishlist) Button
                h("button", {
                  onClick: () => setWishlistOpen(true),
                  className: `relative p-2.5 rounded-full border transition shadow-sm flex items-center justify-center ${
                    wishlist.length > 0
                      ? "bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100"
                      : "bg-slate-100 border-slate-200/80 text-slate-600 hover:text-rose-600 hover:bg-rose-50"
                  }`,
                  "aria-label": "Favorites",
                  title: `Favorites (${wishlist.length} saved)`
                },
                  h(IconHeart, { className: `w-5 h-5 ${wishlist.length > 0 ? "fill-rose-500 text-rose-500" : ""}` }),
                  wishlist.length > 0 && h("span", {
                    className: "absolute -top-1 -right-1 bg-rose-500 text-white font-black text-[10px] min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center shadow"
                  }, wishlist.length)
                ),
                // Cart Drawer Trigger (with pendulum swing & flip badge on box impact)
                h("button", {
                  ref: cartBtnRef,
                  onClick: () => setCartOpen(true),
                  className: "relative p-2.5 rounded-full bg-brand-primary text-white hover:bg-brand-primaryDark transition shadow-md flex items-center justify-center",
                  "aria-label": "Shopping Bag",
                  title: `Shopping Cart (${cartCount} items)`
                },
                  h("span", {
                    key: "bag-" + bagSwingKey,
                    className: `inline-flex items-center justify-center ${bagSwingKey > 0 ? "mm-bag-swing" : ""}`
                  },
                    h(IconShoppingBag, { className: "w-5 h-5 text-white" })
                  ),
                  shownCartCount > 0 && h("span", {
                    key: "bdg-" + badgeFlipKey + "-" + shownCartCount,
                    className: `absolute -top-1.5 -right-1.5 bg-amber-400 text-slate-950 font-black text-[10px] min-w-[20px] h-[20px] px-1 rounded-full flex items-center justify-center shadow-lg ${badgeFlipKey > 0 ? "mm-badge-flip" : ""}`
                  }, shownCartCount)
                ),
                // Login Button / User Profile
                user ? h("button", {
                  onClick: () => {
                    setProfileTab("profile");
                    setProfileOpen(true);
                  },
                  className: "flex items-center space-x-2 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 border border-blue-200/90 pl-1.5 pr-3 py-1 rounded-full transition shadow-sm group",
                  title: `Logged in as ${user.name} - View Profile`
                },
                  h("img", {
                    src: user.avatar,
                    alt: user.name,
                    className: "w-7 h-7 rounded-full object-cover border-2 border-white shadow-sm ring-1 ring-brand-primary/30",
                    onError: (e) => {
                      e.target.onerror = null;
                      e.target.src = "https://ui-avatars.com/api/?name=" + encodeURIComponent(user.name) + "&background=003376&color=fff&bold=true";
                    }
                  }),
                  h("span", { className: "max-w-[85px] sm:max-w-[110px] truncate text-brand-primary font-bold text-xs" }, user.name.split(" ")[0]),
                  h("span", { className: "w-2 h-2 rounded-full bg-emerald-500 shadow-xs animate-pulse" })
                ) : h("button", {
                  onClick: () => setAuthOpen(true),
                  className: "flex items-center space-x-1.5 text-xs font-bold text-slate-800 hover:text-white bg-slate-100 hover:bg-brand-primary border border-slate-200/90 hover:border-brand-primary px-3.5 py-2 rounded-full transition shadow-sm group",
                  title: "Sign in with Google"
                },
                  h(IconUser, { className: "w-4 h-4 text-brand-primary group-hover:text-white transition" }),
                  h("span", null, "Login")
                )
              )
            ),

            // Mobile Search
            h("div", { ref: mobileSearchRef, className: "lg:hidden pb-3 pt-1 relative z-50" },
              h("form", { onSubmit: submitSearch, className: "relative w-full" },
                h("input", {
                  type: "text",
                  enterKeyHint: "search",
                  value: search,
                  onFocus: () => { if (search.trim()) setSearchOpen(true); },
                  onChange: (e) => {
                    const v = e.target.value;
                    setSearch(v);
                    setSearchOpen(Boolean(v.trim()));
                  },
                  onKeyDown: (e) => {
                    if (e.key === "Escape") setSearchOpen(false);
                  },
                  placeholder: "Search watches, neckbands, chargers...",
                  "aria-label": "Search products",
                  className: "w-full bg-slate-100 border border-slate-200 text-slate-800 text-sm rounded-full pl-10 pr-10 py-2 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:bg-white"
                }),
                h("button", {
                  type: "submit",
                  "aria-label": "Submit search",
                  className: "absolute left-3 top-2 p-0.5 text-slate-400 hover:text-brand-primary transition"
                },
                  h(IconSearch, { className: "w-4 h-4" })
                ),
                search && h("button", {
                  type: "button",
                  "aria-label": "Clear search",
                  onClick: () => { setSearch(""); setSearchOpen(false); },
                  className: "absolute right-3 top-2 text-slate-400 hover:text-slate-600 font-bold w-5 h-5 flex items-center justify-center rounded-full bg-slate-200 text-xs"
                }, "✕"),
                renderSearchDropdown()
              )
            )
          ),

          // ALL CATEGORIES BAR (gbnstore style)
          h("nav", { className: "border-t border-slate-200 bg-white relative z-40", "aria-label": "Product categories" },
            h("div", { className: "mx-auto w-[95%] max-w-[1283px] flex items-center gap-1 sm:gap-2 overflow-x-auto md:overflow-visible py-2 scrollbar-none" },
              NAV_CATS.map((c) => {
                const goTo = (id) => {
                  setActiveCategory(id);
                  setSearch("");
                  setSearchOpen(false);
                  const el = document.getElementById("products");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                };
                const isActive = activeCategory === c.id || (c.subs && c.subs.some((s) => s.id === activeCategory));
                return h("div", { key: c.id, className: "relative group flex-shrink-0" },
                  h("button", {
                    onClick: () => goTo(c.id),
                    className: `flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-bold whitespace-nowrap transition ${
                      isActive
                        ? "bg-brand-primary text-white shadow"
                        : "text-slate-700 hover:bg-slate-100 hover:text-brand-primary"
                    }`
                  },
                    h("span", null, c.name),
                    c.subs && h("svg", { className: "w-3 h-3 transition-transform duration-200 group-hover:rotate-180", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" },
                      h("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 3, d: "M19 9l-7 7-7-7" })
                    )
                  ),
                  c.subs && h("div", { className: "absolute left-0 top-full pt-1 hidden md:group-hover:block z-50" },
                    h("div", { className: "min-w-[180px] bg-white rounded-xl border border-slate-200 shadow-xl py-2" },
                      h("button", {
                        onClick: () => goTo(c.id),
                        className: "block w-full text-left px-4 py-2 text-xs font-bold text-brand-primary hover:bg-slate-50"
                      }, "All " + c.name),
                      c.subs.map((s) =>
                        h("button", {
                          key: s.id,
                          onClick: () => goTo(s.id),
                          className: `block w-full text-left px-4 py-2 text-xs font-semibold hover:bg-slate-50 hover:text-brand-primary ${activeCategory === s.id ? "text-brand-primary" : "text-slate-700"}`
                        }, s.name)
                      )
                    )
                  )
                );
              }),
              // GOLD COINS & PLAY/EARN BUTTONS (Near Others category in categories bar)
              h("div", { className: "flex-shrink-0 ml-2 flex items-center gap-1.5 sm:gap-2" },
                // Item 1: Gold Coins Display Pill (Non-clickable Balance Badge)
                h("div", {
                  className: "flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#FEF9C3] via-[#FEF08A] to-[#FDE68A] border border-amber-300 shadow-xs cursor-default select-none",
                  title: `🪙 Mishra Gold Coins Balance: ${Math.round(coins)} Coins`
                },
                  h("div", { className: "w-5 h-5 rounded-full bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-300 border border-amber-600/40 flex items-center justify-center shadow-sm flex-shrink-0" },
                    h(IconGoldCoin, { className: "w-3.5 h-3.5" })
                  ),
                  h("span", { className: "font-black text-amber-950 text-xs sm:text-[13px] tracking-tight leading-none" }, Math.round(coins)),
                  h("span", { className: "text-[10px] sm:text-[11px] font-bold text-amber-800 leading-none" }, "Coins")
                ),

                // Button 2: New Button next to it (Constant Width, Alternates between Play and Earn Coins)
                h("button", {
                  className: "flex-shrink-0 w-[116px] sm:w-[124px] justify-center flex items-center px-2 py-1.5 rounded-full bg-gradient-to-r from-brand-primaryDark via-brand-primary to-brand-primaryLight hover:from-brand-primary hover:to-blue-800 text-white border border-blue-400/40 shadow-sm hover:shadow-md transition transform hover:scale-105 active:scale-95 cursor-pointer select-none overflow-hidden",
                  onClick: () => {
                    setProfileTab("games");
                    setProfileOpen(true);
                  },
                  title: "Click to play Spin the Wheel & 10:10 Timer Game!"
                },
                  coinBtnPhase === 0 ? (
                    h("div", { className: "flex items-center justify-center gap-1.5 w-full text-center transition-all duration-300 whitespace-nowrap" },
                      h("span", { className: "text-xs" }, "🎮"),
                      h("span", { className: "font-black text-white text-xs sm:text-[13px] tracking-tight leading-none" }, "Play"),
                      h("span", { className: "text-[10px] text-amber-300 font-black leading-none" }, "▶")
                    )
                  ) : (
                    h("div", { className: "flex items-center justify-center gap-1.5 w-full text-center transition-all duration-300 whitespace-nowrap" },
                      h(IconGoldCoin, { className: "w-3.5 h-3.5" }),
                      h("span", { className: "font-black text-white text-xs sm:text-[13px] tracking-tight leading-none" }, "Earn Coins"),
                      h("span", { className: "text-[10px] text-amber-300 font-black leading-none" }, "✨")
                    )
                  )
                )
              )
            )
          )
        ),

        // GBN STORE INSPIRED 3-BOX HERO SECTION (Part 1: Large Carousel: 847x400, Part 2: Top Poster: 416x239, Part 3: Bottom Poster: 416x141)
        !isStoreView && h("section", { className: "w-full py-3 sm:py-4 lg:py-5 bg-[#f8fafc] select-none" },
          h("div", { className: "mx-auto w-[95%] max-w-[1283px]" },
            h("div", { className: "flex flex-col lg:flex-row gap-4 lg:gap-5 items-stretch justify-center" },
              
              // PART 1 (BOX 1): LEFT LARGE HERO CAROUSEL (847px x 400px)
              h("div", {
                className: `w-full lg:w-[847px] lg:flex-shrink-0 relative rounded-2xl lg:rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-lg overflow-hidden min-h-[400px] lg:h-[400px] flex flex-col justify-between group bg-gradient-to-br ${slide.bgGradient} transition-all duration-300 hover:scale-[1.015] hover:z-10`
              },
                // Ambient tech glow (skip on full-bleed dark banners)
                slide.type !== "banner" && h("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,255,255,0.85),transparent_65%)] pointer-events-none" }),
                slide.type !== "banner" && h("div", { className: "absolute -top-32 -left-32 w-80 h-80 bg-white/70 rounded-full blur-3xl pointer-events-none" }),

                // Slide Body
                slide.type === "banner" ? (
                  h("a", {
                    href: slide.link || "#products",
                    "aria-label": slide.alt || `${slide.brand} ${slide.model}`,
                    className: "relative z-10 block w-full h-full flex-1 bg-[#02151C] overflow-hidden"
                  },
                    // Soft blurred edge fill so the 1.65:1 poster blends seamlessly into 847x400 with zero cropped text
                    h("img", {
                      src: slide.image,
                      alt: "",
                      "aria-hidden": "true",
                      className: "absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-50 pointer-events-none select-none"
                    }),
                    h("img", {
                      src: slide.image,
                      alt: slide.alt || `${slide.brand} ${slide.model}`,
                      className: `relative z-10 w-full h-full ${slide.fit === "cover" ? "object-cover" : "object-contain"} transition-transform duration-500 group-hover:scale-[1.01]`,
                      onError: (e) => { e.target.onerror = null; e.target.src = "assets/logo/Poster.png"; }
                    })
                  )
                ) : h("div", { className: "relative z-10 px-6 sm:px-8 lg:px-10 pt-5 pb-16 flex-1 flex flex-col justify-center h-full" },
                  (
                    // Default Product Slide (Smartwatch / Audio)
                    h("div", { className: "grid grid-cols-1 md:grid-cols-12 gap-6 items-center flex-1 my-auto animate-in fade-in duration-500" },
                      h("div", { className: "md:col-span-6 flex justify-center items-center order-2 md:order-1" },
                        h("div", { className: "relative w-60 sm:w-72 aspect-square rounded-3xl p-4 bg-white/80 backdrop-blur-md border border-white/60 shadow-xl flex items-center justify-center group/img" },
                          h("img", {
                            src: slide.image,
                            alt: slide.model,
                            className: "w-full h-full object-contain transform group-hover/img:scale-105 transition-transform duration-500",
                            onError: (e) => { e.target.onerror = null; e.target.src = "assets/logo/Poster.png"; }
                          }),
                          h("span", { className: "absolute top-3 left-3 bg-amber-500 text-slate-950 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow" }, "Trending")
                        )
                      ),
                      h("div", { className: "md:col-span-6 space-y-3.5 text-left order-1 md:order-2" },
                        h("div", null,
                          h("div", { className: "inline-flex items-center gap-1.5 bg-blue-600 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full" },
                            h("span", null, "★"),
                            h("span", null, slide.badge)
                          ),
                          h("h2", { className: "text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight mt-1.5" },
                            `${slide.brand} ${slide.model}`
                          ),
                          h("p", { className: "text-xs sm:text-sm text-slate-600 mt-1 font-medium" }, slide.tagline)
                        ),
                        h("div", { className: "bg-white/95 rounded-2xl p-3.5 sm:p-4 border border-slate-200 shadow-sm space-y-2.5 max-w-md" },
                          h("div", { className: "flex items-baseline justify-between border-b border-slate-100 pb-2" },
                            h("span", { className: "text-xs text-slate-500 font-medium" }, "Official Deal Price"),
                            h("div", { className: "flex items-baseline gap-2" },
                              slide.originalPrice && h("span", { className: "text-xs text-slate-400 line-through" }, slide.originalPrice),
                              h("span", { className: "text-2xl sm:text-3xl font-black text-blue-700" }, slide.price)
                            )
                          ),
                          h("div", { className: "flex items-center justify-between gap-3 bg-blue-50 rounded-xl p-2.5 border border-blue-100" },
                            h("div", { className: "flex items-center gap-2" },
                              h("span", { className: "text-blue-700 font-black text-xs bg-blue-200/80 px-2 py-1 rounded" }, "FREE"),
                              h("div", null,
                                h("p", { className: "text-xs font-bold text-slate-900 leading-tight" }, slide.freeItemTitle),
                                h("p", { className: "text-[11px] font-semibold text-blue-700" }, slide.freeItemWorth)
                              )
                            ),
                            h("span", { className: "text-xl" }, "🎁")
                          )
                        ),
                        h("div", { className: "flex items-center gap-3 pt-0.5" },
                          h("a", {
                            href: "#products",
                            className: "bg-brand-primary hover:bg-brand-primaryLight text-white font-bold px-5 py-2.5 rounded-xl shadow transition text-xs sm:text-sm"
                          }, slide.cta || "Order Now"),
                          h("a", {
                            href: `https://wa.me/${STORE.whatsapp}?text=Hi%20Mishra%20Mobile,%20I%20want%20to%20order%20${slide.brand}%20${slide.model}`,
                            target: "_blank",
                            className: "bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-2.5 rounded-xl shadow transition text-xs sm:text-sm flex items-center gap-1.5"
                          }, h("span", null, "WhatsApp"), h(IconWhatsApp, { className: "w-4 h-4" }))
                        )
                      )
                    )
                  )
                ),

                // Carousel Controls: Pill Indicator Dots & Arrow Buttons (FIXED AT EXACT SAME POSITION ACROSS ALL SLIDES)
                h("div", { className: "absolute bottom-4 left-0 right-0 px-6 sm:px-8 lg:px-10 flex items-center justify-between z-20 pointer-events-none" },
                  h("div", { className: "flex items-center gap-2 pointer-events-auto" },
                    HERO_SLIDES.map((_, idx) => {
                      const useLightDots = slide.type === "banner" && slide.theme !== "light";
                      return h("button", {
                        key: idx,
                        onClick: () => setHeroIdx(idx),
                        className: `h-2 rounded-full transition-all duration-300 ${
                          heroIdx === idx
                            ? (useLightDots ? "w-7 bg-white shadow-sm" : "w-7 bg-slate-900 shadow-sm")
                            : (useLightDots ? "w-2 bg-white/45 hover:bg-white/75" : "w-2 bg-slate-400/70 hover:bg-slate-600")
                        }`,
                        "aria-label": `Slide ${idx + 1}`
                      });
                    })
                  ),
                  h("div", { className: "flex items-center gap-2 pointer-events-auto" },
                    h("button", {
                      onClick: () => setHeroIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length),
                      className: "w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-700 shadow-md border border-slate-200/80 flex items-center justify-center text-xs font-bold transition hover:scale-105 active:scale-95",
                      "aria-label": "Previous Slide"
                    }, h(IconChevronLeft, { className: "w-4 h-4" })),
                    h("button", {
                      onClick: () => setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length),
                      className: "w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-700 shadow-md border border-slate-200/80 flex items-center justify-center text-xs font-bold transition hover:scale-105 active:scale-95",
                      "aria-label": "Next Slide"
                    }, h(IconChevronRight, { className: "w-4 h-4" }))
                  )
                )
              ),

              // RIGHT COLUMN (PARTS 2 & 3: TWO STACKED PROMO POSTER BOXES)
              // Dimensions: 416px Width x 400px Height (239px + 141px + 20px gap = 400px)
              h("div", { className: "w-full lg:w-[416px] lg:flex-shrink-0 flex flex-col gap-4 lg:gap-5 justify-between lg:h-[400px]" },
                
                // PART 2 (BOX 2): TOP PROMO POSTER (416px x 239px)
                h("a", {
                  href: "#products",
                  "aria-label": "Buy, Play, Win, Get It Free - Shop & Win Grand Gifts",
                  className: "w-full lg:w-[416px] relative rounded-2xl lg:rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden aspect-[416/239] lg:aspect-auto lg:h-[239px] block group bg-[#680002] transition-all duration-300 hover:shadow-lg hover:scale-[1.02] hover:z-10"
                },
                  h("img", {
                    src: "https://drive.google.com/thumbnail?id=1naRCswIzrF3Cn07d2g7zZau5ITkG-nBs&sz=w1000",
                    alt: "Buy, Play, Win, Get It Free",
                    className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]",
                    onError: (e) => { e.target.onerror = null; e.target.src = "assets/logo/Poster.png"; }
                  })
                ),

                // PART 3 (BOX 3): BOTTOM PROMO POSTER (416px x 141px)
                h("button", {
                  type: "button",
                  onClick: () => {
                    setProfileTab("games");
                    setProfileOpen(true);
                  },
                  "aria-label": "Play Games To Earn Free Coins",
                  title: "Click to play Spin the Wheel & 10:10 Timer Game!",
                  className: "w-full lg:w-[416px] relative rounded-2xl lg:rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden aspect-[416/141] lg:aspect-auto lg:h-[141px] block p-0 bg-[#120438] cursor-pointer group transition-all duration-300 hover:shadow-lg hover:scale-[1.02] hover:z-10"
                },
                  h("img", {
                    src: "https://drive.google.com/thumbnail?id=1mxGkr4LY2jsN7vRUp3bQ10YDfivJEcO3&sz=w1000",
                    alt: "Play Games To Earn Free Coins",
                    className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]",
                    onError: (e) => { e.target.onerror = null; e.target.src = "assets/logo/Poster.png"; }
                  })
                )

              )

            )
          )
        ),

        // VALUE PROPOSITIONS & GUARANTEES
        !isStoreView && h("div", { className: "bg-white border-b border-slate-200/80 py-6" },
          h("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
            h("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" },
              [
                { icon: IconShield, title: "100% Genuine Tech", desc: "Authentic warranty on all electronics" },
                { icon: IconTruck, title: "Nepal-Wide Delivery", desc: "Express delivery & Cash on Delivery" },
                { icon: IconRefresh, title: "7-Day Replacement", desc: "Guaranteed exchange if any defect" },
                { icon: IconWrench, title: "Expert Phone Repair", desc: "Free diagnostic & certified lab fix" }
              ].map((b, i) =>
                h("div", { key: i, className: "flex items-center space-x-3.5 p-3.5 rounded-2xl bg-slate-50/70 border border-slate-200/70 hover:shadow-card transition duration-300" },
                  h("div", { className: "p-2.5 rounded-xl bg-blue-50 text-brand-primary flex-shrink-0" },
                    h(b.icon, { className: "w-5 h-5 text-brand-primary" })
                  ),
                  h("div", null,
                    h("h4", { className: "font-bold text-slate-800 text-sm" }, b.title),
                    h("p", { className: "text-xs text-slate-500 mt-0.5" }, b.desc)
                  )
                )
              )
            )
          )
        ),

        // MISHRA MOBILE STORE BANNER (shown when View All / #store is active)
        isStoreView && h("section", { className: "w-full bg-gradient-to-r from-brand-primaryDark via-brand-primary to-indigo-900 text-white" },
          h("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5" },
            h("div", null,
              h("button", {
                type: "button",
                onClick: () => {
                  setIsStoreView(false);
                  try { history.pushState(null, "", window.location.pathname + window.location.search); } catch (err) { window.location.hash = ""; }
                  window.scrollTo({ top: 0, behavior: "smooth" });
                },
                className: "inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200 mb-3 transition"
              }, "\u2190 Back to Home"),
              h("h1", { className: "text-2xl sm:text-4xl font-black tracking-tight" }, "Mishra Mobile Store"),
              h("p", { className: "text-xs sm:text-sm text-blue-100 mt-1.5 max-w-xl" },
                "Browse all genuine mobile accessories, smartwatches, audio, chargers, and gadgets with direct cart & WhatsApp ordering."
              )
            ),
            h("div", { className: "grid grid-cols-2 gap-3 text-center" },
              h("div", { className: "bg-white/10 backdrop-blur border border-white/15 rounded-2xl px-5 py-3" },
                h("div", { className: "text-xl sm:text-2xl font-black text-amber-300" }, filteredProducts.length),
                h("div", { className: "text-[10px] sm:text-xs text-blue-100 font-semibold" }, "Products")
              ),
              h("div", { className: "bg-white/10 backdrop-blur border border-white/15 rounded-2xl px-5 py-3" },
                h("div", { className: "text-xl sm:text-2xl font-black text-emerald-300" }, "100%"),
                h("div", { className: "text-[10px] sm:text-xs text-blue-100 font-semibold" }, "Genuine")
              )
            )
          )
        ),

        // MAIN E-COMMERCE PRODUCTS CATALOG
        h("main", { id: "products", className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full scroll-mt-36" },
          // Section Heading and Sorting Header (categories controlled by navbar)
          h("div", { className: "mb-8" },
            h("div", { className: "flex flex-col md:flex-row md:items-center md:justify-between gap-4" },
              h("div", null,
                h("h2", { className: "text-2xl sm:text-3xl font-black text-slate-900 tracking-tight" },
                  isStoreView ? (activeCategory !== "all" ? activeNavInfo.label : "All Products") : "Explore Premium Mobile Tech"
                ),
                h("p", { className: "text-xs sm:text-sm text-slate-500 mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-1" },
                  h("span", null, "Showing"),
                  h("strong", { className: "text-brand-primary font-black" }, filteredProducts.length),
                  search.trim()
                    ? h(React.Fragment, null,
                        h("span", null, `result${filteredProducts.length === 1 ? "" : "s"} for`),
                        h("strong", { className: "text-brand-primary font-bold" }, `"${search.trim()}"`),
                        h("span", { className: "text-slate-300" }, "•"),
                        h("button", {
                          type: "button",
                          onClick: () => { setSearch(""); setSearchOpen(false); },
                          className: "text-brand-primary hover:underline font-bold"
                        }, "Clear Search")
                      )
                    : activeCategory === "all"
                      ? h("span", null, "verified items with official brand warranty")
                      : h(React.Fragment, null,
                          h("span", null, "verified items in"),
                          h("strong", { className: "text-brand-primary font-bold" }, activeNavInfo.label),
                          h("span", { className: "text-slate-300" }, "•"),
                          h("button", {
                            type: "button",
                            onClick: () => setActiveCategory("all"),
                            className: "text-brand-primary hover:underline font-bold"
                          }, "Show All")
                        )
                )
              ),

              h("div", { className: "flex flex-wrap items-center gap-2 text-xs" },
                h("div", { className: "flex items-center space-x-2" },
                  h("span", { className: "font-bold text-slate-600" }, "Sort:"),
                  h("select", {
                    value: sortBy,
                    onChange: (e) => setSortBy(e.target.value),
                    className: "bg-white border border-slate-300 rounded-xl px-3 py-2 font-semibold text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
                  },
                    h("option", { value: "featured" }, "Featured / Best Deals"),
                    h("option", { value: "price-low" }, "Price: Low to High"),
                    h("option", { value: "price-high" }, "Price: High to Low"),
                    h("option", { value: "rating" }, "Highest Rated"),
                    h("option", { value: "discount" }, "Biggest Discount %")
                  )
                ),
                h("button", {
                  type: "button",
                  onClick: () => {
                    if (isStoreView) {
                      setIsStoreView(false);
                      try { history.pushState(null, "", window.location.pathname + window.location.search); } catch (err) { window.location.hash = ""; }
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    } else {
                      setIsStoreView(true);
                      window.location.hash = "#store";
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  },
                  className: "inline-flex items-center gap-1 bg-brand-primary hover:bg-brand-primaryDark text-white rounded-xl px-3.5 py-2 font-bold shadow-sm transition whitespace-nowrap"
                }, isStoreView ? "\u2190 Back to Home" : "View All \u203A")
              )
            )
          ),

          // Product Cards Grid
          filteredProducts.length === 0 ?
            h("div", { className: "text-center py-16 bg-slate-50 rounded-3xl border border-slate-200" },
              h(IconSearch, { className: "w-10 h-10 text-slate-400 mx-auto mb-2" }),
              h("h3", { className: "text-base font-bold text-slate-800" },
                activeCategory !== "all" && !search.trim()
                  ? `No products found in ${activeNavInfo.label}`
                  : "No products found matching your search"
              ),
              h("p", { className: "text-xs text-slate-500 mt-1 max-w-sm mx-auto" }, "Message us on WhatsApp 9812380840 to check availability or order any unlisted item directly!"),
              h("button", {
                onClick: () => { setSearch(""); setActiveCategory("all"); },
                className: "mt-4 bg-brand-primary text-white font-bold text-xs px-5 py-2 rounded-xl"
              }, activeCategory !== "all" && !search.trim() ? "Show All Categories" : "Reset Filters")
            ) :
            h("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" },
              filteredProducts.map((p) =>
                h("div", {
                  key: p.id,
                  className: "group bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-card hover:border-brand-primary/40 hover:scale-[1.03] hover:z-10 transition-all duration-300 flex flex-col overflow-hidden relative"
                },
                  // Badges
                  h("div", { className: "absolute top-3.5 left-3.5 z-10 flex flex-col space-y-1" },
                    p.badge && h("span", { className: `text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-sm ${p.badgeClass}` }, p.badge),
                    p.discount && h("span", { className: "text-[10px] font-black text-amber-950 bg-amber-300 px-2 py-0.5 rounded-md shadow-sm" }, p.discount)
                  ),

                  // Wishlist Button
                  h("button", {
                    onClick: () => toggleWish(p.id),
                    className: "absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md shadow hover:bg-white text-slate-400 hover:text-red-500 flex items-center justify-center transition",
                    "aria-label": "Wishlist"
                  },
                    h(IconHeart, { className: `w-4 h-4 ${wishlist.includes(p.id) ? "fill-red-500 text-red-500" : ""}` })
                  ),

                  // Image Container
                  h("div", {
                    onClick: () => setQuickProd(p),
                    className: "relative w-full aspect-square bg-slate-50/70 p-5 flex items-center justify-center cursor-pointer overflow-hidden border-b border-slate-100"
                  },
                    h("img", {
                      src: p.image,
                      alt: p.name,
                      className: "w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500",
                      onError: (e) => { e.target.onerror = null; e.target.src = "assets/logo/Poster.png"; }
                    }),
                    h("div", { className: "absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center" },
                      h("span", { className: "bg-white/95 text-slate-800 font-bold text-xs px-3.5 py-1.5 rounded-full shadow-md backdrop-blur-sm transform translate-y-2 group-hover:translate-y-0 transition duration-300" },
                        "Quick Preview"
                      )
                    )
                  ),

                  // Product Details
                  h("div", { className: "p-4 sm:p-5 flex flex-col flex-1 justify-between space-y-3" },
                    h("div", null,
                      h("div", { className: "flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1" },
                        h("span", { className: "text-brand-primary" }, p.brand),
                        h("div", { className: "flex items-center space-x-1" },
                          h(IconStar, { className: "w-3.5 h-3.5" }),
                          h("span", { className: "text-slate-700 font-bold" }, p.rating),
                          h("span", { className: "text-slate-400 font-normal" }, `(${p.reviews})`)
                        )
                      ),

                      h("h3", {
                        onClick: () => setQuickProd(p),
                        className: "text-sm font-bold text-slate-900 group-hover:text-brand-primary transition line-clamp-2 cursor-pointer leading-snug"
                      }, p.name),

                      h("p", { className: "text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed" }, p.desc)
                    ),

                    // Price & Dual Action Buttons
                    h("div", { className: "pt-2 border-t border-slate-100" },
                      h("div", { className: "flex items-center justify-between gap-2 mb-2.5 min-h-[34px]" },
                        h("div", { className: "flex flex-wrap items-baseline gap-x-1.5 gap-y-0 min-w-0" },
                          h("span", { className: "text-lg font-black text-slate-900 whitespace-nowrap" }, "Rs. " + p.price.toLocaleString()),
                          p.originalPrice && h("span", { className: "text-[11px] text-slate-400 line-through font-medium whitespace-nowrap" }, "Rs. " + p.originalPrice.toLocaleString())
                        ),
                        renderEarningPointsBadge(p, "card")
                      ),

                      h("div", { className: "grid grid-cols-2 gap-2" },
                        (() => {
                          const bState = bagBtnStates[p.id] || "idle";
                          return h("button", {
                            type: "button",
                            onClick: (e) => addToCart(p, 1, e.currentTarget),
                            className: `mm-bag-btn ${bState === "boxing" ? "is-boxing" : (bState === "added" ? "is-added" : "")} w-full bg-blue-50/80 hover:bg-blue-100 text-brand-primary border border-blue-200/80 font-bold text-xs py-2 rounded-xl flex items-center justify-center`
                          },
                            h("span", { key: bState, className: "mm-bag-label-flip" },
                              bState === "boxing"
                                ? h("span", { className: "uppercase tracking-wider text-[10px] font-black" }, "Boxing It Up")
                                : bState === "added"
                                  ? h(React.Fragment, null,
                                      h(IconCheck, { className: "w-3.5 h-3.5" }),
                                      h("span", { className: "uppercase tracking-wider text-[10px] font-black" }, "In The Bag")
                                    )
                                  : h(React.Fragment, null,
                                      h(IconShoppingBag, { className: "w-3.5 h-3.5" }),
                                      h("span", null, "Add Bag")
                                    )
                            )
                          );
                        })(),

                        h("a", {
                          href: `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(`Hi Mishra Mobile, I want to order:\n*Product:* ${p.name}\n*Price:* Rs. ${p.price}\n\nPlease confirm availability!`)}`,
                          target: "_blank",
                          className: "w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 rounded-xl transition flex items-center justify-center space-x-1 shadow-sm text-center"
                        },
                          h(IconWhatsApp, { className: "w-3.5 h-3.5" }),
                          h("span", null, "WhatsApp")
                        )
                      )
                    )
                  )
                )
              )
            )
        ),

        // CARE & REPAIR VIDEO SECTION (live-synced with Admin Portal + YouTube embeds)
        (() => {
          const renderCarouselRow = (title, subtitle, items, pageIdx, setPageIdx, prevPage, setPrevPage, dir, setDir, isPaused, setIsPaused) => {
            if (!items || items.length === 0) return null;
            const step = 2;
            const useCarousel = items.length > 3;
            const totalPages = useCarousel ? Math.max(1, Math.ceil(items.length / step)) : 1;
            const safePage = pageIdx % totalPages;
            const pausedNow = isPaused || Boolean(activeCareVideo);
            const goToPage = (target, nextDir) => {
              const next = (target + totalPages) % totalPages;
              if (next === safePage) return;
              setPrevPage(safePage);
              setDir(nextDir);
              setPageIdx(next);
            };
            const goPrev = () => goToPage(safePage - 1, "prev");
            const goNext = () => goToPage(safePage + 1, "next");
            const pages = Array.from({ length: totalPages }, (_, p) => p);
            const slots = useCarousel ? [0, 1, 2] : items.map((_, i) => i);

            const renderVideoCard = (vid, key, stateClass, isActive) => {
              const ytId = vid.youtubeId || extractYouTubeId(vid.video);
              const thumbSrc = vid.thumb || (ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : "./assets/logo/logo-design.png");
              return h("button", {
                key,
                type: "button",
                tabIndex: isActive ? 0 : -1,
                "aria-hidden": !isActive,
                onClick: () => setActiveCareVideo(vid),
                className: `${stateClass} group text-left rounded-2xl overflow-hidden bg-slate-800 border border-slate-200/80 shadow-md hover:shadow-2xl hover:border-brand-primary/50 focus:outline-none w-full`
              },
                h("div", { className: "relative aspect-[16/10] bg-slate-900 overflow-hidden" },
                  h("img", {
                    src: thumbSrc,
                    alt: vid.title,
                    className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out",
                    onError: (e) => {
                      if (ytId && !e.target.dataset.ytFallback) {
                        e.target.dataset.ytFallback = "1";
                        e.target.src = `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`;
                        return;
                      }
                      e.target.onerror = null;
                      e.target.src = "./assets/logo/logo-design.png";
                    }
                  }),
                  ytId && h("span", { className: "absolute top-2.5 right-2.5 bg-red-600/95 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow" }, "YouTube"),
                  h("div", { className: "mm-card-sheen absolute inset-0" }),
                  h("div", { className: "absolute inset-0 bg-black/20 group-hover:bg-black/30 transition duration-500 flex items-center justify-center" },
                    h("div", { className: "w-14 h-10 rounded-xl bg-red-600 group-hover:bg-red-500 text-white flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110" },
                      h("svg", { className: "w-6 h-6 fill-white ml-0.5", viewBox: "0 0 24 24" },
                        h("path", { d: "M8 5v14l11-7z" })
                      )
                    )
                  )
                ),
                h("div", { className: "bg-slate-600/95 px-4 py-3 text-white font-bold text-xs sm:text-sm truncate" }, vid.title)
              );
            };

            return h("div", {
              className: `mb-12 ${dir === "prev" ? "mm-dir-prev" : ""}`,
              onMouseEnter: () => setIsPaused(true),
              onMouseLeave: () => setIsPaused(false)
            },
              h("div", { className: "flex items-center justify-between gap-4 mb-5" },
                h("div", { className: "flex items-start gap-3" },
                  h("div", { className: "w-1.5 rounded-full bg-brand-primary self-stretch min-h-[44px]" }),
                  h("div", null,
                    h("h2", { className: "text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight" }, title),
                    h("p", { className: "text-xs sm:text-sm text-slate-500 mt-0.5" }, subtitle)
                  )
                ),
                useCarousel && h("div", { className: "flex items-center gap-2 flex-shrink-0" },
                  h("button", {
                    type: "button",
                    "aria-label": `Previous ${title} set`,
                    onClick: goPrev,
                    className: "w-9 h-9 rounded-full bg-slate-100 hover:bg-brand-primary hover:text-white text-slate-700 border border-slate-200 flex items-center justify-center shadow-sm transition duration-300"
                  }, h(IconChevronLeft, { className: "w-4 h-4" })),
                  h("button", {
                    type: "button",
                    "aria-label": `Next ${title} set`,
                    onClick: goNext,
                    className: "w-9 h-9 rounded-full bg-slate-100 hover:bg-brand-primary hover:text-white text-slate-700 border border-slate-200 flex items-center justify-center shadow-sm transition duration-300"
                  }, h(IconChevronRight, { className: "w-4 h-4" }))
                )
              ),
              h("div", { className: "mm-carousel-stage py-3 sm:py-4 px-1 sm:px-2" },
                h("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch" },
                  slots.map((slot) =>
                    useCarousel
                      ? h("div", { key: slot, className: "mm-3d-zoom" },
                          h("div", { className: `mm-3d-slot mm-slot-${slot}` },
                            pages.map((p) => {
                              const vid = items[(p * step + slot) % items.length];
                              const isActive = p === safePage;
                              const isExiting = prevPage !== null && p === prevPage && p !== safePage;
                              const stateClass = isActive
                                ? (prevPage === null ? "mm-face-rest" : "mm-face-enter")
                                : (isExiting ? "mm-face-exit" : "mm-face-idle");
                              return renderVideoCard(vid, `${vid.id}-p${p}`, `mm-3d-face ${stateClass}`, isActive);
                            })
                          )
                        )
                      : h("div", { key: items[slot].id, className: "mm-3d-zoom" },
                          renderVideoCard(items[slot], items[slot].id, "block", true)
                        )
                  )
                )
              ),
              useCarousel && h("div", { className: "flex items-center justify-center gap-2 mt-5" },
                pages.map((p) =>
                  safePage === p
                    ? h("button", {
                        key: p,
                        type: "button",
                        "aria-label": `Showing set ${p + 1} of ${totalPages}`,
                        onClick: () => goToPage(p, p >= safePage ? "next" : "prev"),
                        className: "mm-dot-pill relative w-12 h-2.5 rounded-full bg-slate-200 overflow-hidden"
                      },
                        h("span", {
                          key: "fill-" + safePage,
                          className: `block h-full bg-brand-primary dark:bg-blue-400 rounded-full mm-progress-fill ${pausedNow ? "mm-progress-paused" : ""}`
                        })
                      )
                    : h("button", {
                        key: p,
                        type: "button",
                        "aria-label": `Show set ${p + 1} of ${totalPages}`,
                        onClick: () => goToPage(p, p >= safePage ? "next" : "prev"),
                        className: "mm-dot-pill w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-600 hover:bg-slate-400"
                      })
                )
              )
            );
          };

          const activeYtId = activeCareVideo ? (activeCareVideo.youtubeId || extractYouTubeId(activeCareVideo.video)) : "";

          return (liveCareVideos.length > 0 || liveRepairingVideos.length > 0) && h("section", { id: "repair-section", className: "py-14 bg-white border-t border-slate-200/80 overflow-x-clip" },
            h("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
              renderCarouselRow(
                "Care Your Mobile",
                "Videos that helps you to take care of your Mobile Phone.",
                liveCareVideos,
                careSlide,
                setCareSlide,
                carePrev,
                setCarePrev,
                careDir,
                setCareDir,
                carePaused,
                setCarePaused
              ),
              renderCarouselRow(
                "Repairing Your Mobile",
                "Watch How Your Mobile Phone is repaired.",
                liveRepairingVideos,
                repairingSlide,
                setRepairingSlide,
                repairPrev,
                setRepairPrev,
                repairDir,
                setRepairDir,
                repairPaused,
                setRepairPaused
              )
            ),
            activeCareVideo && h("div", {
              className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4",
              onClick: () => setActiveCareVideo(null)
            },
              h("div", {
                className: "bg-slate-900 rounded-2xl overflow-hidden max-w-3xl w-full shadow-2xl border border-slate-700",
                onClick: (e) => e.stopPropagation()
              },
                h("div", { className: "flex items-center justify-between px-4 py-3 border-b border-slate-800" },
                  h("h4", { className: "text-white font-bold text-sm truncate pr-4" }, activeCareVideo.title),
                  h("button", {
                    type: "button",
                    onClick: () => setActiveCareVideo(null),
                    className: "text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 w-8 h-8 rounded-full font-bold text-sm flex items-center justify-center"
                  }, "✕")
                ),
                h("div", { className: "aspect-video bg-black" },
                  activeYtId
                    ? h("iframe", {
                        src: `https://www.youtube-nocookie.com/embed/${activeYtId}?autoplay=1&rel=0`,
                        title: activeCareVideo.title,
                        allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
                        allowFullScreen: true,
                        className: "w-full h-full border-0"
                      })
                    : h("video", {
                        src: activeCareVideo.video,
                        poster: activeCareVideo.thumb,
                        controls: true,
                        autoPlay: true,
                        playsInline: true,
                        className: "w-full h-full object-contain"
                      })
                )
              )
            )
          );
        })(),

        // VERIFIED CUSTOMER REVIEWS
        !isStoreView && h("section", { id: "reviews", className: "py-14 bg-slate-100/60 border-t border-slate-200/80" },
          h("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
            h("div", { className: "text-center max-w-2xl mx-auto mb-10" },
              h("span", { className: "text-xs font-extrabold text-brand-primary uppercase tracking-wider" }, "Verified Buyers"),
              h("h3", { className: "text-2xl sm:text-3xl font-black text-slate-900 mt-1" },
                "Trusted by Customers Across Nepal"
              ),
              h("div", { className: "flex items-center justify-center space-x-1.5 text-amber-400 mt-2" },
                [...Array(5)].map((_, i) => h(IconStar, { key: i, className: "w-4 h-4 text-amber-400" })),
                h("span", { className: "font-black text-slate-800 text-xs ml-1" }, "4.9 / 5.0 (380+ Verified Reviews)")
              )
            ),

            h("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" },
              REVIEWS.map((r, i) =>
                h("div", { key: i, className: "bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-card hover:scale-[1.03] hover:z-10 relative transition-all duration-300 flex flex-col justify-between space-y-4" },
                  h("div", null,
                    h("div", { className: "flex space-x-1 mb-2" },
                      [...Array(r.stars)].map((_, s) => h(IconStar, { key: s, className: "w-3.5 h-3.5 text-amber-400" }))
                    ),
                    h("p", { className: "text-xs text-slate-600 leading-relaxed italic" }, `"${r.text}"`)
                  ),
                  h("div", { className: "pt-3 border-t border-slate-100" },
                    h("h5", { className: "font-black text-xs text-slate-900" }, r.name),
                    h("p", { className: "text-[11px] text-slate-400" }, r.city),
                    h("span", { className: "inline-block mt-1 text-[10px] font-bold text-brand-primary bg-blue-50 px-2 py-0.5 rounded-md" }, r.item)
                  )
                )
              )
            )
          )
        ),

        // BLOG SECTION
        !isStoreView && h("section", { id: "blog", className: "py-14 bg-slate-50 border-t border-slate-200/80 scroll-mt-36" },
          h("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
            h("div", { className: "text-center max-w-2xl mx-auto mb-10" },
              h("span", { className: "text-xs font-extrabold text-brand-primary uppercase tracking-wider" }, "Tech Guides & Tips"),
              h("h3", { className: "text-2xl sm:text-3xl font-black text-slate-900 mt-1 tracking-tight" },
                "Latest From Our Blog"
              ),
              h("p", { className: "text-xs sm:text-sm text-slate-500 mt-1.5" },
                "Practical buying guides, charging tips, and smartphone repair advice from our team."
              )
            ),

            h("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" },
              liveBlogPosts.map((post) =>
                h("article", {
                  key: post.id,
                  onClick: () => setActiveBlog(post),
                  className: "group bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-card hover:border-brand-primary/40 hover:scale-[1.03] hover:z-10 relative transition-all duration-300 flex flex-col overflow-hidden cursor-pointer"
                },
                  h("div", { className: "relative aspect-[4/3] bg-slate-100/80 p-4 flex items-center justify-center overflow-hidden border-b border-slate-100" },
                    h("img", {
                      src: post.image,
                      alt: post.title,
                      className: "w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500",
                      onError: (e) => { e.target.onerror = null; e.target.src = "assets/logo/Poster.png"; }
                    }),
                    h("span", { className: "absolute top-3 left-3 text-[10px] font-black uppercase tracking-wider bg-brand-primary text-white px-2.5 py-1 rounded-full shadow-sm" },
                      post.category
                    )
                  ),

                  h("div", { className: "p-5 flex flex-col flex-1 justify-between space-y-4" },
                    h("div", { className: "space-y-2" },
                      h("div", { className: "flex items-center gap-2 text-[11px] font-semibold text-slate-500" },
                        h("span", null, post.date),
                        h("span", { className: "text-slate-300" }, "•"),
                        h("span", null, post.readTime)
                      ),
                      h("h4", { className: "text-sm font-black text-slate-900 group-hover:text-brand-primary transition leading-snug line-clamp-2" },
                        post.title
                      ),
                      h("p", { className: "text-xs text-slate-600 leading-relaxed line-clamp-3" },
                        post.excerpt
                      )
                    ),

                    h("div", { className: "pt-3 border-t border-slate-100 flex items-center justify-between" },
                      h("span", { className: "text-[11px] font-bold text-slate-500" }, post.author),
                      h("button", {
                        type: "button",
                        onClick: (e) => { e.stopPropagation(); setActiveBlog(post); },
                        className: "inline-flex items-center space-x-1 text-xs font-black text-brand-primary group-hover:translate-x-0.5 transition"
                      },
                        h("span", null, "Read More"),
                        h(IconArrowRight, { className: "w-3.5 h-3.5" })
                      )
                    )
                  )
                )
              )
            )
          )
        ),

        // FAQ ACCORDION
        !isStoreView && h("section", { className: "py-14 bg-white border-t border-slate-200/80" },
          h("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8" },
            h("h3", { className: "text-2xl sm:text-3xl font-black text-center text-slate-900 mb-8 tracking-tight" },
              "Frequently Asked Questions"
            ),
            h("div", { className: "space-y-3 text-xs sm:text-sm" },
              liveFaqs.map((faq, idx) =>
                h("div", { key: idx, className: "border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/50" },
                  h("button", {
                    onClick: () => setOpenFaq(openFaq === idx ? -1 : idx),
                    className: "w-full p-4 sm:p-5 text-left font-bold text-slate-800 flex justify-between items-center hover:bg-slate-100 transition"
                  },
                    h("span", null, faq.q),
                    h("span", { className: "text-base text-brand-primary ml-2 font-black" }, openFaq === idx ? "−" : "+")
                  ),
                  openFaq === idx && h("div", { className: "px-4 pb-4 sm:px-5 sm:pb-5 text-slate-600 leading-relaxed border-t border-slate-100 bg-white" },
                    h("p", { className: "pt-3" }, faq.a)
                  )
                )
              )
            )
          )
        ),

        // FOOTER
        h("footer", { id: "contact", className: "bg-slate-950 text-slate-400 text-xs border-t border-slate-800" },
          // Pre-footer banner
          h("div", { className: "bg-brand-primary text-white py-6" },
            h("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left" },
              h("div", null,
                h("h4", { className: "text-lg font-black" }, "Have Questions or Need an Unlisted Phone Part?"),
                h("p", { className: "text-xs text-blue-100 mt-0.5" }, "Direct consultation with our technician & instant WhatsApp support.")
              ),
              h("div", { className: "flex space-x-3" },
                h("a", {
                  href: `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent("Hello Mishra Mobile Care!")}`,
                  target: "_blank",
                  className: "bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-5 py-2.5 rounded-xl shadow-lg text-xs flex items-center space-x-1.5 transition"
                },
                  h(IconWhatsApp, { className: "w-4 h-4" }),
                  h("span", null, `WhatsApp: ${STORE.phone}`)
                ),
                h("a", {
                  href: `tel:${STORE.phone}`,
                  className: "bg-white hover:bg-slate-100 text-brand-primary font-bold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-1.5 transition"
                },
                  h(IconPhone, { className: "w-3.5 h-3.5" }),
                  h("span", null, "Call Now")
                )
              )
            )
          ),

          // Main footer
          h("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" },
            h("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-8" },
              h("div", { className: "space-y-3 md:col-span-1" },
                h("div", { className: "flex items-center space-x-2" },
                  h("img", { src: STORE.logo, alt: "", className: "w-8 h-8 rounded-lg bg-white p-0.5 object-contain" }),
                  h("span", { className: "font-black text-white text-base" }, "MISHRA MOBILE CARE")
                ),
                h("p", { className: "text-slate-400 text-xs leading-relaxed" },
                  "Nepal's trusted tech hub for premium smart wearables, heavy bass wireless audio, fast wall chargers, vlogging gear, and certified phone repair."
                ),
                h("p", null, `📍 ${STORE.location}`),
                h("p", null, `📞 Phone / WhatsApp: ${STORE.phone}`),
                h("div", { className: "pt-2" },
                  h("p", { className: "text-xs font-bold text-slate-200 mb-2.5" }, "Follow us for updates and tech tips"),
                  h("div", { className: "flex items-center gap-2.5 flex-wrap" },
                    [
                      {
                        label: "YouTube",
                        href: `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent("Hello Mishra Mobile Care, please share your YouTube tech tips channel link!")}`,
                        bg: "bg-red-600 hover:bg-red-500",
                        icon: h("svg", { className: "w-4 h-4 fill-white", viewBox: "0 0 24 24" },
                          h("path", { d: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" })
                        )
                      },
                      {
                        label: "TikTok",
                        href: `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent("Hello Mishra Mobile Care, please share your TikTok page!")}`,
                        bg: "bg-neutral-900 hover:bg-slate-800 border border-white/25",
                        icon: h("svg", { className: "w-4 h-4 fill-white", viewBox: "0 0 24 24" },
                          h("path", { d: "M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.6a2.9 2.9 0 1 1-2-2.7V9.4a6.3 6.3 0 1 0 5.4 6.2V8.8a8.2 8.2 0 0 0 4.8 1.5V6.9c-.3 0-.7-.1-1-.2z" })
                        )
                      },
                      {
                        label: "Facebook",
                        href: `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent("Hello Mishra Mobile Care, please share your Facebook page!")}`,
                        bg: "bg-blue-600 hover:bg-blue-500",
                        icon: h("svg", { className: "w-4 h-4 fill-white", viewBox: "0 0 24 24" },
                          h("path", { d: "M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.56-.14-2.86-.14-2.71 0-4.64 1.66-4.64 4.7v2.8H7v4h3V22h4v-8.5z" })
                        )
                      },
                      {
                        label: "Messenger",
                        href: `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent("Hello Mishra Mobile Care!")}`,
                        bg: "bg-sky-500 hover:bg-sky-400",
                        icon: h("svg", { className: "w-4 h-4 fill-white", viewBox: "0 0 24 24" },
                          h("path", { d: "M12 2C6.48 2 2 6.15 2 11.27c0 2.91 1.45 5.5 3.72 7.21V22l3.4-1.87c.91.25 1.88.39 2.88.39 5.52 0 10-4.15 10-9.27S17.52 2 12 2zm1.06 12.48-2.55-2.72-4.97 2.72 5.47-5.8 2.61 2.72 4.91-2.72-5.47 5.8z" })
                        )
                      },
                      {
                        label: "WhatsApp",
                        href: `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent("Hello Mishra Mobile Care, I watched your Care & Repair videos and need help with my phone!")}`,
                        bg: "bg-emerald-500 hover:bg-emerald-400",
                        icon: h(IconWhatsApp, { className: "w-4 h-4 text-white" })
                      }
                    ].map((s) =>
                      h("a", {
                        key: s.label,
                        href: s.href,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        "aria-label": s.label,
                        title: s.label,
                        className: `w-9 h-9 rounded-full ${s.bg} text-white flex items-center justify-center shadow-sm transition transform hover:scale-110`
                      }, s.icon)
                    )
                  )
                )
              ),

              h("div", { className: "space-y-2" },
                h("h5", { className: "font-bold text-white uppercase text-xs tracking-wider" }, "Top Categories"),
                h("p", null, h("a", { href: "#products", className: "hover:text-white" }, "Smart Watches (Armor AR-401)")),
                h("p", null, h("a", { href: "#products", className: "hover:text-white" }, "Wireless Neckbands (Armor B-75)")),
                h("p", null, h("a", { href: "#products", className: "hover:text-white" }, "TWS Earbuds (boAt Airdopes)")),
                h("p", null, h("a", { href: "#products", className: "hover:text-white" }, "Vlogging Mics (Jmary MW-16)")),
                h("p", null, h("a", { href: "#products", className: "hover:text-white" }, "VGR Barber Trimmers"))
              ),

              h("div", { className: "space-y-2" },
                h("h5", { className: "font-bold text-white uppercase text-xs tracking-wider" }, "Repair Services"),
                h("p", null, h("a", { href: "#repair-section", className: "hover:text-white" }, "Display & Touch Replacement")),
                h("p", null, h("a", { href: "#repair-section", className: "hover:text-white" }, "Battery Health Restoration")),
                h("p", null, h("a", { href: "#repair-section", className: "hover:text-white" }, "Water Damage Recovery")),
                h("p", null, h("a", { href: "#repair-section", className: "hover:text-white" }, "Motherboard IC Micro-soldering"))
              ),

              h("div", { className: "space-y-2" },
                h("h5", { className: "font-bold text-white uppercase text-xs tracking-wider" }, "Digital Payments"),
                h("p", { className: "text-slate-400 text-xs" }, "Scan Fonepay QR with any Nepal banking app:"),
                h("div", { className: "bg-white p-2 rounded-xl inline-block" },
                  h("img", { src: STORE.qr, alt: "Mishra QR", className: "w-20 h-20 object-contain" })
                ),
                h("p", { className: "text-[10px] text-emerald-400 font-bold" }, "✔ Verified Merchant Account")
              )
            ),

            // Compact payment methods strip inside footer
            h("div", { className: "mt-10 pt-2 flex flex-col sm:flex-row items-center justify-between gap-3", "aria-label": "Accepted payment methods" },
              h("div", { className: "flex items-center space-x-2 text-[11px] font-bold text-slate-200 uppercase tracking-wider flex-shrink-0" },
                h(IconShield, { className: "w-4 h-4 text-emerald-400 flex-shrink-0" }),
                h("span", null, "Safe Payments:")
              ),
              h("div", { className: "flex flex-wrap items-center justify-center sm:justify-end gap-2 text-[11px]" },
                h("span", { className: "inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-700/50 font-bold text-emerald-200" },
                  h("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400" }),
                  h("span", null, "eSewa")
                ),
                h("span", { className: "inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-700/50 font-bold text-purple-200" },
                  h("span", { className: "w-1.5 h-1.5 rounded-full bg-purple-400" }),
                  h("span", null, "Khalti")
                ),
                h("span", { className: "inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-700/50 font-bold text-blue-200" },
                  h("span", { className: "w-1.5 h-1.5 rounded-full bg-blue-400" }),
                  h("span", null, "Fonepay / Mobile Banking QR")
                ),
                h("span", { className: "inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-700/50 font-bold text-amber-200" },
                  h("span", { className: "w-1.5 h-1.5 rounded-full bg-amber-400" }),
                  h("span", null, "Cash on Delivery")
                )
              )
            ),

            h("div", { className: "mt-6 pt-4 border-t border-slate-900 flex flex-col sm:flex-row justify-between text-[11px] text-slate-500 gap-2" },
              h("p", null, "© 2026 Mishra Mobile Care. All Rights Reserved."),
              h("p", null,
                "Designed for Ultra-Fast Nepal E-Commerce & WhatsApp Ordering",
                isHttpOrigin && h(React.Fragment, null,
                  " • ",
                  h("a", { href: "/admin", className: "text-slate-400 hover:text-white underline" }, "Admin Portal")
                )
              )
            )
          )
        ),

        // BLOG ARTICLE READER MODAL
        activeBlog && h("div", {
          className: "fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4",
          onClick: () => setActiveBlog(null)
        },
          h("div", {
            className: "relative bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto",
            onClick: (e) => e.stopPropagation()
          },
            h("button", {
              type: "button",
              onClick: () => setActiveBlog(null),
              className: "absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center transition",
              "aria-label": "Close article"
            }, h(IconClose, { className: "w-4 h-4" })),

            h("div", { className: "space-y-5" },
              h("div", { className: "flex flex-wrap items-center gap-2 text-xs pr-8" },
                h("span", { className: "text-[10px] font-black uppercase tracking-wider bg-brand-primary text-white px-2.5 py-1 rounded-full" }, activeBlog.category),
                h("span", { className: "text-slate-500 font-semibold" }, `${activeBlog.date} • ${activeBlog.readTime} • ${activeBlog.author}`)
              ),

              h("h3", { className: "text-xl sm:text-2xl font-black text-slate-900 leading-tight" },
                activeBlog.title
              ),

              h("div", { className: "w-full h-56 sm:h-64 bg-slate-50 rounded-2xl p-4 flex items-center justify-center border border-slate-200" },
                h("img", {
                  src: activeBlog.image,
                  alt: activeBlog.title,
                  className: "w-full h-full object-contain",
                  onError: (e) => { e.target.onerror = null; e.target.src = "assets/logo/Poster.png"; }
                })
              ),

              h("div", { className: "space-y-3 text-sm text-slate-700 leading-relaxed" },
                activeBlog.body.map((para, i) =>
                  h("p", { key: i }, para)
                )
              ),

              activeBlog.tips && h("div", { className: "bg-blue-50/70 border border-blue-200/80 rounded-2xl p-4 space-y-2" },
                h("h4", { className: "text-xs font-black uppercase tracking-wider text-brand-primary" }, "Quick Takeaways"),
                h("ul", { className: "space-y-1.5 text-xs text-slate-700" },
                  activeBlog.tips.map((tip, i) =>
                    h("li", { key: i, className: "flex items-start space-x-2" },
                      h(IconCheck, { className: "w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" }),
                      h("span", null, tip)
                    )
                  )
                )
              ),

              h("div", { className: "flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-100" },
                h("a", {
                  href: `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(`Hi Mishra Mobile Care, I read your blog post "${activeBlog.title}" and have a question.`)}`,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl text-xs text-center flex items-center justify-center space-x-1.5 transition"
                },
                  h(IconWhatsApp, { className: "w-4 h-4" }),
                  h("span", null, "Ask Our Team on WhatsApp")
                ),
                h("button", {
                  type: "button",
                  onClick: () => setActiveBlog(null),
                  className: "bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3 px-5 rounded-xl text-xs transition"
                }, "Close")
              )
            )
          )
        ),

        // PRODUCT QUICK VIEW MODAL
        quickProd && h("div", {
          className: "fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4",
          onClick: () => setQuickProd(null)
        },
          h("div", {
            className: "relative bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto",
            onClick: (e) => e.stopPropagation()
          },
            h("button", {
              onClick: () => setQuickProd(null),
              className: "absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center transition"
            }, h(IconClose, { className: "w-4 h-4" })),

            h("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-6" },
              h("div", { className: "aspect-square bg-slate-50 rounded-2xl p-4 flex items-center justify-center border border-slate-200" },
                h("img", { src: quickProd.image, alt: "", className: "w-full h-full object-contain" })
              ),
              h("div", { className: "space-y-3 flex flex-col justify-between" },
                h("div", null,
                  h("span", { className: "text-[11px] font-bold text-brand-primary uppercase tracking-wider" }, quickProd.brand),
                  h("h3", { className: "font-black text-lg text-slate-900 leading-tight" }, quickProd.name),
                  h("div", { className: "flex flex-wrap items-center justify-between gap-2 mt-2" },
                    h("div", { className: "flex items-baseline space-x-2" },
                      h("span", { className: "text-2xl font-black text-slate-900" }, "Rs. " + quickProd.price.toLocaleString()),
                      quickProd.originalPrice && h("span", { className: "text-xs text-slate-400 line-through" }, "Rs. " + quickProd.originalPrice.toLocaleString())
                    ),
                    renderEarningPointsBadge(quickProd, "inline")
                  ),
                  h("p", { className: "text-xs text-slate-600 mt-2 leading-relaxed" }, quickProd.desc),
                  quickProd.specs && h("ul", { className: "mt-3 space-y-1 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200" },
                    quickProd.specs.map((s, i) =>
                      h("li", { key: i, className: "flex items-center space-x-1.5" },
                        h(IconCheck, { className: "w-3.5 h-3.5 text-emerald-600 flex-shrink-0" }),
                        h("span", null, s)
                      )
                    )
                  )
                ),

                h("div", { className: "grid grid-cols-2 gap-2 pt-2" },
                  (() => {
                    const bState = bagBtnStates[quickProd.id] || "idle";
                    return h("button", {
                      type: "button",
                      onClick: (e) => {
                        const target = e.currentTarget;
                        addToCart(quickProd, 1, target);
                        scheduleFlightTimer(() => setQuickProd(null), 160);
                      },
                      className: `mm-bag-btn ${bState === "boxing" ? "is-boxing" : (bState === "added" ? "is-added" : "")} bg-brand-primary hover:bg-brand-primaryDark text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center`
                    },
                      h("span", { key: bState, className: "mm-bag-label-flip" },
                        bState === "boxing"
                          ? "BOXING IT UP"
                          : bState === "added"
                            ? "IN THE BAG ✓"
                            : "Add to Bag"
                      )
                    );
                  })(),
                  h("a", {
                    href: `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(`Hi Mishra Mobile, I want to order:\n*Product:* ${quickProd.name}\n*Price:* Rs. ${quickProd.price}`)}`,
                    target: "_blank",
                    className: "bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl text-xs text-center flex items-center justify-center space-x-1 transition"
                  },
                    h(IconWhatsApp, { className: "w-3.5 h-3.5" }),
                    h("span", null, "WhatsApp Buy")
                  )
                )
              )
            )
          )
        ),

        // LUCKY SCRATCH / WIN GET FREE MODAL
        scratchOpen && h("div", {
          className: "fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4",
          onClick: () => setScratchOpen(false)
        },
          h("div", {
            className: "relative bg-white rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl border border-amber-200",
            onClick: (e) => e.stopPropagation()
          },
            h("button", {
              onClick: () => setScratchOpen(false),
              className: "absolute top-4 right-4 w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 font-bold flex items-center justify-center"
            }, h(IconClose, { className: "w-3.5 h-3.5" })),

            h(IconSparkles, { className: "w-10 h-10 text-amber-500 mx-auto mb-2 animate-bounce" }),
            h("h4", { className: "text-xl font-black text-slate-900" }, "Win Get Free Lucky Coupon"),
            h("p", { className: "text-xs text-slate-500 mt-1 mb-4" },
              "Exclusive festive voucher for Mishra Mobile Care customers."
            ),
            h("div", { className: "p-4 rounded-2xl bg-gradient-to-r from-brand-primaryDark to-blue-900 text-white border-2 border-dashed border-amber-400 mb-4" },
              h("p", { className: "text-[11px] text-amber-300 font-bold uppercase tracking-wider" }, "10% OFF Discount Code"),
              h("div", { className: "text-2xl font-black tracking-widest text-amber-400 mt-1" }, "MISHRA2083")
            ),
            h("button", {
              onClick: () => {
                setDiscountPct(10);
                notify("10% Discount Applied to Bag!");
                setScratchOpen(false);
              },
              className: "w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-3 rounded-xl text-xs transition shadow-md"
            }, "Apply 10% Discount to Bag")
          )
        ),

        // SHOPPING CART DRAWER (smooth slide-in matching reference video)
        cartOpen && h("div", {
          className: "mm-drawer-backdrop fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex justify-end",
          onClick: () => setCartOpen(false)
        },
          h("div", {
            className: "mm-drawer-panel w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between",
            onClick: (e) => e.stopPropagation()
          },
            h("div", { className: "p-4 bg-brand-primary text-white flex items-center justify-between" },
              h("div", { className: "flex items-center space-x-2" },
                h("span", {
                  key: "hbag-" + headerBagAnim.key,
                  className: `inline-flex items-center justify-center ${
                    headerBagAnim.kind === "remove"
                      ? "mm-header-bag-remove"
                      : headerBagAnim.kind === "minus"
                        ? "mm-header-bag-minus"
                        : headerBagAnim.kind === "plus"
                          ? "mm-header-bag-plus"
                          : ""
                  }`
                },
                  h(IconShoppingBag, { className: "w-5 h-5 text-white" })
                ),
                h("span", { className: "font-black text-sm" }, `Shopping Bag (${cartCount})`)
              ),
              h("button", {
                type: "button",
                onClick: () => { playCloseCartSound(); setCartOpen(false); },
                className: "w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold flex items-center justify-center",
                "aria-label": "Close shopping bag"
              },
                h(IconClose, { className: "w-4 h-4" })
              )
            ),

            // Cart Items List
            h("div", { className: "flex-1 overflow-y-auto overflow-x-hidden p-4 space-y-3" },
              cart.length === 0 ?
                h("div", { className: "py-20 text-center space-y-3" },
                  h(IconShoppingBag, { className: "mm-empty-bag-sway w-12 h-12 text-slate-300 mx-auto" }),
                  h("p", { className: "font-bold text-slate-700 text-sm" }, "Your shopping bag is empty"),
                  h("button", { onClick: () => setCartOpen(false), className: "text-xs font-bold text-brand-primary underline" },
                    "Explore products"
                  )
                ) :
                cart.map((item) => {
                  const poofWord = removingCartMap[item.id];
                  const qtyPop = qtyPopMap[item.id];
                  const isNope = qtyPop && qtyPop.kind === "min";
                  const isMinus = qtyPop && qtyPop.kind === "minus";
                  const isPlus = qtyPop && qtyPop.kind === "plus";
                  return h("div", { key: item.id, className: "relative" },
                    poofWord && h("span", {
                      className: "mm-comic-poof px-2.5 py-1 rounded-full bg-amber-300 text-slate-950 font-black text-[11px] uppercase tracking-wider shadow-lg border-2 border-slate-900"
                    }, poofWord),
                    h("div", {
                      className: `flex items-center space-x-3 p-2.5 rounded-2xl bg-slate-50 border border-slate-200 ${poofWord ? "mm-cart-item-yeet" : ""}`
                    },
                      h("img", { src: item.image, alt: "", className: "w-14 h-14 object-contain rounded-xl bg-white p-1 border border-slate-200 flex-shrink-0" }),
                      h("div", { className: "flex-1 min-w-0" },
                        h("h5", { className: "font-bold text-xs text-slate-800 truncate" }, item.name),
                        h("p", { className: "text-xs font-black text-brand-primary mt-0.5" }, "Rs. " + item.price.toLocaleString()),
                        h("div", { className: "flex items-center space-x-2 mt-1" },
                          h("div", {
                            key: isNope ? "nope-" + qtyPop.key : "step-" + item.id,
                            className: `relative flex items-center border border-slate-300 rounded-lg bg-white text-xs ${isNope ? "mm-stepper-nope" : ""}`
                          },
                            qtyPop && h("span", {
                              key: "pop-" + qtyPop.key,
                              className: `mm-float-chip ${
                                isMinus
                                  ? "is-minus text-rose-500"
                                  : isPlus
                                    ? "text-emerald-600"
                                    : "is-minus text-amber-600"
                              }`
                            }, isMinus ? "−1" : isPlus ? "+1" : "NOPE!"),
                            h("button", {
                              type: "button",
                              onClick: () => updateCartQty(item.id, -1),
                              className: "px-2 py-0.5 hover:bg-rose-50 hover:text-rose-600 active:scale-90 transition font-bold rounded-l-lg",
                              "aria-label": "Decrease quantity"
                            }, "-"),
                            h("span", {
                              key: qtyPop ? "q-" + qtyPop.key : "q-0",
                              className: `px-2 font-bold ${isMinus ? "mm-qty-squish" : isPlus ? "mm-qty-bounce" : ""}`
                            }, item.qty),
                            h("button", {
                              type: "button",
                              onClick: () => updateCartQty(item.id, 1),
                              className: "px-2 py-0.5 hover:bg-emerald-50 hover:text-emerald-600 active:scale-90 transition font-bold rounded-r-lg",
                              "aria-label": "Increase quantity"
                            }, "+")
                          ),
                          h("button", {
                            type: "button",
                            disabled: Boolean(poofWord),
                            onClick: () => removeCartItem(item.id),
                            className: "text-[11px] text-red-500 hover:text-red-600 hover:scale-105 active:scale-90 transition font-semibold"
                          }, "Remove")
                        )
                      )
                    )
                  );
                }),

              cart.length > 0 && h("div", { className: "space-y-3 pt-3 border-t border-slate-200" },
                // Coupon input
                h("form", { onSubmit: applyCouponCode, className: "flex space-x-2" },
                  h("input", {
                    type: "text",
                    value: cartCoupon,
                    onChange: (e) => setCartCoupon(e.target.value),
                    placeholder: "Coupon (MISHRA2083)",
                    className: "flex-1 uppercase bg-slate-50 border border-slate-300 rounded-xl px-3 py-1.5 text-xs text-slate-800 font-semibold"
                  }),
                  h("button", { type: "submit", className: "bg-slate-900 text-white font-bold text-xs px-3.5 py-1.5 rounded-xl" }, "Apply")
                ),
                couponMsg && h("p", { className: `text-[11px] font-bold ${discountPct > 0 ? "text-emerald-600" : "text-red-500"}` }, couponMsg),

                // Delivery information
                h("div", { className: "space-y-2 pt-2 border-t border-slate-200 text-xs" },
                  h("label", { className: "block font-bold text-slate-700" }, "Delivery Details:"),
                  h("input", {
                    type: "text",
                    placeholder: "Your Full Name",
                    value: cartName,
                    onChange: (e) => setCartName(e.target.value),
                    className: "w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-1.5 text-xs text-slate-800"
                  }),
                  h("input", {
                    type: "text",
                    placeholder: "Mobile Contact Number",
                    value: cartPhone,
                    onChange: (e) => setCartPhone(e.target.value),
                    className: "w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-1.5 text-xs text-slate-800"
                  }),
                  h("input", {
                    type: "text",
                    placeholder: "Delivery Address / Landmark in Nepal",
                    value: cartCity,
                    onChange: (e) => setCartCity(e.target.value),
                    className: "w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-1.5 text-xs text-slate-800"
                  })
                ),

                // QR scan toggle
                h("div", { className: "pt-2" },
                  h("button", {
                    type: "button",
                    onClick: () => setShowCartQr(!showCartQr),
                    className: "w-full text-xs font-bold text-brand-primary bg-blue-50 p-2.5 rounded-xl border border-blue-200 flex justify-between items-center"
                  },
                    h("span", null, "Scan eSewa / Bank QR Code"),
                    h("span", null, showCartQr ? "▲" : "▼")
                  ),
                  showCartQr && h("div", { className: "mt-2 p-3 bg-white rounded-2xl border text-center" },
                    h("img", { src: STORE.qr, alt: "", className: "w-28 h-28 mx-auto object-contain" }),
                    h("p", { className: "text-[10px] text-slate-500 mt-1" }, "Scan with eSewa, Khalti, or Mobile Banking")
                  )
                )
              )
            ),

            // Cart Summary Footer
            cart.length > 0 && h("div", { className: "p-4 bg-slate-50 border-t border-slate-200 space-y-2 text-xs" },
              h("div", { className: "flex justify-between" },
                h("span", { className: "text-slate-500" }, "Subtotal:"),
                h("span", { className: "font-bold text-slate-800" }, "Rs. " + subtotal.toLocaleString())
              ),
              discountAmount > 0 && h("div", { className: "flex justify-between text-emerald-600 font-bold" },
                h("span", null, `Discount (${discountPct}%):`),
                h("span", null, "-Rs. " + discountAmount.toLocaleString())
              ),
              h("div", { className: "flex justify-between" },
                h("span", { className: "text-slate-500" }, "Delivery:"),
                h("span", { className: "font-bold" }, shippingAmount === 0 ? "FREE" : "Rs. " + shippingAmount)
              ),

              // UNDER DELIVERY: Pay with Gold Coins Section
              h("div", { className: "pt-2 pb-1 border-t border-slate-200/90 space-y-1" },
                h("div", { className: "text-xs font-bold text-slate-700 flex items-center gap-1" },
                  h("span", null, "Pay with Gold Coins:")
                ),
                h("div", { className: "flex items-center justify-between gap-2 py-1.5 px-2.5 rounded-xl bg-amber-50/90 border border-amber-200/90" },
                  h("div", { className: "text-xs" },
                    h("span", { className: "text-slate-500 font-medium" }, "Balance: "),
                    h("span", { className: "font-black text-amber-950" }, remainingCoins.toFixed(2))
                  ),
                  h("div", { className: "flex items-center gap-2 sm:gap-3" },
                    coins > 0 ? h("button", {
                      type: "button",
                      onClick: () => {
                        if (!useCoinsPayment) playUseCoinsSound();
                        setUseCoinsPayment(!useCoinsPayment);
                        notify(!useCoinsPayment ? `🪙 Applied Gold Coins (-Rs. ${(coinsToRedeem / 100).toFixed(2)})!` : "Undid Gold Coins payment");
                      },
                      className: `text-[11px] font-bold px-3 py-1 rounded-lg transition shadow-sm ${
                        useCoinsPayment
                          ? "bg-slate-200 hover:bg-slate-300 text-slate-800 border border-slate-300"
                          : "bg-amber-400 hover:bg-amber-500 text-amber-950 border border-amber-400 shadow"
                      }`
                    }, useCoinsPayment ? "Don't Use Coins" : "Use Coins") :
                    h("span", { className: "text-[10px] text-slate-400 font-semibold italic" }, "0.00 Coins"),
                    h("div", { className: "text-right text-xs font-black min-w-[50px]" },
                      useCoinsPayment && coinsDiscountRs > 0
                        ? h("span", { className: "text-emerald-600 font-black" }, `-Rs. ${coinsDiscountRs.toFixed(2)}`)
                        : h("span", { className: "text-slate-400 font-bold" }, "0.00")
                    )
                  )
                )
              ),
              h("div", { className: "flex justify-between text-base font-black pt-2 border-t border-slate-200" },
                h("span", null, "Grand Total:"),
                h("span", { className: "text-brand-primary" }, "Rs. " + grandTotal.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 }))
              ),
              h("button", {
                onClick: triggerCheckout,
                className: "w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-3 rounded-xl text-xs flex items-center justify-center space-x-2 shadow-lg transition"
              },
                h(IconWhatsApp, { className: "w-4 h-4" }),
                h("span", null, "Checkout via WhatsApp")
              )
            )
          )
        ),

        // CREATE ACCOUNT / LOG IN MODAL (with existing Google Sign-In + in-app Terms & Privacy)
        authOpen && h("div", {
          className: "fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4",
          onClick: closeAuthModal
        },
          h("div", {
            className: "relative bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[92vh] overflow-y-auto",
            onClick: (e) => e.stopPropagation()
          },
            // Close Button
            h("button", {
              type: "button",
              onClick: closeAuthModal,
              className: "absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 font-bold flex items-center justify-center transition",
              "aria-label": "Close"
            }, h(IconClose, { className: "w-4 h-4" })),

            // Brand Header
            h("div", { className: "text-center mb-5" },
              h("div", { className: "w-14 h-14 mx-auto rounded-2xl bg-white border border-slate-200 p-1 flex items-center justify-center shadow-md mb-3" },
                h("img", {
                  src: STORE.logo,
                  alt: "Mishra Mobile Care",
                  className: "w-full h-full object-contain",
                  onError: (e) => { e.target.onerror = null; e.target.src = STORE.logoDesign; }
                })
              ),
              h("h2", { className: "text-xl sm:text-2xl font-black text-slate-900 tracking-tight" },
                authMode === "signup" ? "Create account" : "Log in"
              ),
              h("p", { className: "text-xs text-slate-500 mt-1 max-w-xs mx-auto" },
                authMode === "signup"
                  ? "Join Mishra Mobile Care for member offers, saved favorites & gold coins."
                  : "Sign in to access your favorites, offers & gold coins."
              )
            ),

            // Email / Password Form + Google Sign-In
            h("form", { onSubmit: handleEmailAuth, className: "space-y-3" },
              authMode === "signup" && h("div", null,
                h("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Full Name"),
                h("input", {
                  type: "text",
                  autoComplete: "name",
                  placeholder: "Your full name",
                  value: authName,
                  onChange: (e) => { setAuthName(e.target.value); setAuthError(""); },
                  className: "w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                })
              ),

              h("div", null,
                h("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Email"),
                h("input", {
                  type: "email",
                  autoComplete: "email",
                  placeholder: "you@example.com",
                  value: authEmail,
                  onChange: (e) => { setAuthEmail(e.target.value); setAuthError(""); },
                  className: "w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                })
              ),

              h("div", null,
                h("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Password"),
                h("div", { className: "relative" },
                  h("input", {
                    type: authShowPw ? "text" : "password",
                    autoComplete: authMode === "signup" ? "new-password" : "current-password",
                    placeholder: authMode === "signup" ? "Minimum 6 characters" : "Enter your password",
                    value: authPassword,
                    onChange: (e) => { setAuthPassword(e.target.value); setAuthError(""); },
                    className: "w-full bg-slate-50 border border-slate-200 rounded-xl pl-3.5 pr-14 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                  }),
                  h("button", {
                    type: "button",
                    onClick: () => setAuthShowPw((v) => !v),
                    className: "absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-bold text-slate-500 hover:text-slate-800"
                  }, authShowPw ? "Hide" : "Show")
                )
              ),

              // "or" Divider
              h("div", { className: "relative flex items-center justify-center py-1" },
                h("div", { className: "border-t border-slate-200 w-full" }),
                h("span", { className: "bg-white px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider" }, "or"),
                h("div", { className: "border-t border-slate-200 w-full" })
              ),

              // Google Sign-In Button (opens real Chrome/Google account chooser when configured over http(s)://)
              h("button", {
                type: "button",
                onClick: handleRealGoogleSignIn,
                disabled: authLoading,
                className: "w-full flex items-center justify-center space-x-3 py-2.5 px-4 border-2 border-slate-200 hover:border-blue-500 bg-white hover:bg-blue-50/50 rounded-2xl transition duration-200 shadow-sm hover:shadow group cursor-pointer"
              },
                h(IconGoogle, { className: "w-5 h-5 flex-shrink-0" }),
                h("span", { className: "font-bold text-slate-800 text-sm group-hover:text-blue-700" },
                  authLoading ? "Connecting to Google..." : "Sign in with Google account"
                )
              ),

              googleHint && h("p", { className: "text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 leading-snug" }, googleHint),

              // Expandable existing Google Account Chooser
              showGooglePicker && h("div", { className: "space-y-2 p-3 rounded-2xl bg-slate-50 border border-slate-200" },
                h("p", { className: "text-[11px] font-bold text-slate-500 uppercase tracking-wider text-center" }, "Choose Google Account"),
                h("button", {
                  type: "button",
                  onClick: () => handleLoginGoogle({
                    id: "google_pradeep_nepal",
                    name: "Pradeep Mishra",
                    email: "pradeep.mishra.care@gmail.com",
                    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"
                  }),
                  disabled: authLoading,
                  className: "w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200 hover:border-brand-primary bg-white hover:bg-blue-50/60 transition text-left group"
                },
                  h("div", { className: "flex items-center space-x-2.5 min-w-0" },
                    h("img", {
                      src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
                      alt: "Pradeep Mishra",
                      className: "w-8 h-8 rounded-full object-cover border border-slate-200 flex-shrink-0"
                    }),
                    h("div", { className: "min-w-0" },
                      h("p", { className: "text-xs font-bold text-slate-900 group-hover:text-brand-primary truncate" }, "Pradeep Mishra"),
                      h("p", { className: "text-[11px] text-slate-500 truncate" }, "pradeep.mishra.care@gmail.com")
                    )
                  ),
                  h("span", { className: "text-[11px] font-bold text-brand-primary flex-shrink-0 ml-2" }, "Sign in →")
                ),

                h("button", {
                  type: "button",
                  onClick: () => handleLoginGoogle({
                    id: "google_customer_nepal",
                    name: "Mishra Customer",
                    email: "customer.nepal2083@gmail.com",
                    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
                  }),
                  disabled: authLoading,
                  className: "w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200 hover:border-brand-primary bg-white hover:bg-blue-50/60 transition text-left group"
                },
                  h("div", { className: "flex items-center space-x-2.5 min-w-0" },
                    h("img", {
                      src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
                      alt: "Customer Nepal",
                      className: "w-8 h-8 rounded-full object-cover border border-slate-200 flex-shrink-0"
                    }),
                    h("div", { className: "min-w-0" },
                      h("p", { className: "text-xs font-bold text-slate-900 group-hover:text-brand-primary truncate" }, "Mishra Customer"),
                      h("p", { className: "text-[11px] text-slate-500 truncate" }, "customer.nepal2083@gmail.com")
                    )
                  ),
                  h("span", { className: "text-[11px] font-bold text-brand-primary flex-shrink-0 ml-2" }, "Sign in →")
                ),

                authTab !== "custom" ? h("button", {
                  type: "button",
                  onClick: () => setAuthTab("custom"),
                  className: "w-full py-2 text-center text-xs font-bold text-brand-primary hover:text-blue-800 bg-blue-50/60 hover:bg-blue-100/60 rounded-xl transition border border-blue-200/60"
                }, "+ Use another Google account") :
                h("div", { className: "pt-2 space-y-2 border-t border-slate-200" },
                  h("input", {
                    type: "text",
                    placeholder: "Your Full Name",
                    value: customGoogleName,
                    onChange: (e) => setCustomGoogleName(e.target.value),
                    className: "w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                  }),
                  h("input", {
                    type: "email",
                    placeholder: "Your Google Gmail Address",
                    value: customGoogleEmail,
                    onChange: (e) => setCustomGoogleEmail(e.target.value),
                    className: "w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                  }),
                  h("div", { className: "flex gap-2" },
                    h("button", {
                      type: "button",
                      onClick: () => {
                        if (!customGoogleName.trim() || !customGoogleEmail.trim()) {
                          setAuthError("Please enter both your Google name and Gmail address.");
                          return;
                        }
                        const em = customGoogleEmail.includes("@") ? customGoogleEmail.trim() : customGoogleEmail.trim() + "@gmail.com";
                        handleLoginGoogle({
                          id: "google_" + Date.now(),
                          name: customGoogleName.trim(),
                          email: em,
                          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(customGoogleName.trim())}&background=003376&color=fff&bold=true`
                        });
                      },
                      className: "flex-1 bg-brand-primary hover:bg-brand-primaryDark text-white font-bold py-2 rounded-xl text-xs transition shadow"
                    }, "Continue with Google"),
                    h("button", {
                      type: "button",
                      onClick: () => setAuthTab("choose"),
                      className: "px-3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-2 rounded-xl text-xs transition"
                    }, "Cancel")
                  )
                )
              ),

              // Terms & Privacy Checkbox (signup mode)
              authMode === "signup" && h("label", { className: "flex items-start space-x-2 text-xs text-slate-600 pt-1 cursor-pointer select-none" },
                h("input", {
                  type: "checkbox",
                  checked: authAgree,
                  onChange: (e) => { setAuthAgree(e.target.checked); setAuthError(""); },
                  className: "mt-0.5 w-4 h-4 rounded border-slate-300 text-brand-primary focus:ring-brand-primary cursor-pointer"
                }),
                h("span", null,
                  "I agree to the ",
                  h("button", {
                    type: "button",
                    onClick: (e) => { e.preventDefault(); setLegalModal("terms"); },
                    className: "text-brand-primary font-bold hover:underline"
                  }, "Terms"),
                  " and ",
                  h("button", {
                    type: "button",
                    onClick: (e) => { e.preventDefault(); setLegalModal("privacy"); },
                    className: "text-brand-primary font-bold hover:underline"
                  }, "Privacy Policy")
                )
              ),

              // Inline Validation Error
              authError && h("p", { className: "text-xs font-bold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2" }, authError),

              // Primary Submit Button
              h("button", {
                type: "submit",
                disabled: authLoading,
                className: "w-full bg-brand-primary hover:bg-brand-primaryDark text-white font-black py-3 rounded-2xl text-sm transition shadow-md hover:shadow-lg disabled:opacity-60"
              }, authLoading
                ? "Please wait..."
                : authMode === "signup"
                  ? "Create account"
                  : "Log in"
              )
            ),

            // Mode Switch Link
            h("p", { className: "mt-4 text-center text-xs text-slate-600" },
              authMode === "signup" ? "Already have an account? " : "Don't have an account? ",
              h("button", {
                type: "button",
                onClick: () => switchAuthMode(authMode === "signup" ? "login" : "signup"),
                className: "text-brand-primary font-black hover:underline"
              }, authMode === "signup" ? "Log in" : "Create account")
            ),

            // Honest Local Demo Note
            h("div", { className: "mt-4 pt-3 border-t border-slate-100 text-center text-[11px] text-slate-400" },
              "Accounts in this preview are saved locally in your browser."
            )
          )
        ),

        // IN-APP TERMS & PRIVACY POLICY MODAL
        legalModal && h("div", {
          className: "fixed inset-0 z-[60] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4",
          onClick: () => setLegalModal(null)
        },
          h("div", {
            className: "relative bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-100 max-h-[85vh] overflow-y-auto",
            onClick: (e) => e.stopPropagation()
          },
            h("button", {
              type: "button",
              onClick: () => setLegalModal(null),
              className: "absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition",
              "aria-label": "Close"
            }, h(IconClose, { className: "w-4 h-4" })),
            h("h3", { className: "text-lg font-black text-slate-900 pr-8 mb-3" },
              legalModal === "terms" ? "Terms of Service" : "Privacy Policy"
            ),
            legalModal === "terms"
              ? h("div", { className: "space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed" },
                  h("p", null, "Welcome to Mishra Mobile Care. By using this site or placing an order, you agree to these basic terms."),
                  h("p", null, "1. Orders placed through WhatsApp (9812380840) are confirmed once stock, pricing, and delivery details are verified by our team."),
                  h("p", null, "2. Prices are listed in Nepali Rupees (Rs.) and may change based on stock or promotional offers."),
                  h("p", null, "3. Eligible accessories carry official brand warranty and our 7-day replacement guarantee for manufacturing defects."),
                  h("p", null, "4. Promotional Gold Coins and coupons (such as MISHRA2083) are non-transferable store perks subject to offer rules.")
                )
              : h("div", { className: "space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed" },
                  h("p", null, "Your privacy matters to Mishra Mobile Care."),
                  h("p", null, "1. Demo accounts, shopping bag items, favorites, and Gold Coins are stored locally in your browser via localStorage—this static preview does not send passwords to a server."),
                  h("p", null, "2. When you choose to message or check out via WhatsApp, the order summary and contact details you type are sent only through your own WhatsApp app to 9812380840."),
                  h("p", null, "3. We never sell your contact details. For questions about your data or orders, reach us on WhatsApp at 9812380840.")
                ),
            h("button", {
              type: "button",
              onClick: () => setLegalModal(null),
              className: "mt-5 w-full bg-brand-primary hover:bg-brand-primaryDark text-white font-bold py-2.5 rounded-xl text-xs transition"
            }, "Close")
          )
        ),

        // USER PROFILE & GAMES ARCADE MODAL
        profileOpen && h("div", {
          className: "fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4",
          onClick: () => setProfileOpen(false)
        },
          h("div", {
            className: "relative bg-white rounded-3xl max-w-lg w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-100 overflow-hidden",
            onClick: (e) => e.stopPropagation()
          },
            // Top Header Banner
            h("div", { className: "bg-gradient-to-r from-brand-primaryDark via-brand-primary to-blue-800 p-4 sm:p-5 text-white flex-shrink-0 relative" },
              h("div", { className: "flex items-center justify-between" },
                h("div", { className: "flex items-center space-x-2" },
                  h("span", { className: "text-xl" }, "🇳🇵"),
                  h("div", null,
                    h("h3", { className: "text-base font-black tracking-tight leading-none" }, "Mishra Club & Games"),
                    h("p", { className: "text-[11px] text-blue-200 font-medium mt-0.5" }, "Play arcade games, collect coins & redeem discounts")
                  )
                ),
                h("button", {
                  onClick: () => setProfileOpen(false),
                  className: "w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white font-bold flex items-center justify-center transition"
                }, h(IconClose, { className: "w-4 h-4 text-white" }))
              ),
              // Navigation Tabs: Games vs Profile
              h("div", { className: "flex items-center mt-3 p-1 bg-black/20 backdrop-blur-md rounded-2xl border border-white/10" },
                h("button", {
                  onClick: () => setProfileTab("games"),
                  className: `flex-1 py-2 px-3 rounded-xl font-black text-xs transition flex items-center justify-center space-x-1.5 ${
                    profileTab === "games"
                      ? "bg-amber-400 text-amber-950 shadow-md"
                      : "text-white/80 hover:text-white"
                  }`
                },
                  h("span", null, "🎮"),
                  h("span", null, "Play & Earn Coins")
                ),
                h("button", {
                  onClick: () => setProfileTab("profile"),
                  className: `flex-1 py-2 px-3 rounded-xl font-black text-xs transition flex items-center justify-center space-x-1.5 ${
                    profileTab === "profile"
                      ? "bg-white text-brand-primary shadow-md"
                      : "text-white/80 hover:text-white"
                  }`
                },
                  h("span", null, "👤"),
                  h("span", null, "My Account")
                )
              )
            ),

            // Modal Scrollable Body
            h("div", { className: "flex-1 overflow-y-auto" },
              profileTab === "games" ? (
                // GAMES TAB BODY
                h("div", { className: "p-3 sm:p-4" },
                  // Game Switcher Tabs (Spin vs Timer)
                  h("div", { className: "flex items-center justify-center gap-2 p-1.5 bg-slate-100 rounded-2xl max-w-sm mx-auto mb-3 border border-slate-200" },
                    h("button", {
                      onClick: () => setGameType("spin"),
                      className: `flex-1 py-2 px-3 rounded-xl font-black text-xs transition flex items-center justify-center space-x-1.5 ${
                        gameType === "spin"
                          ? "bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-950 shadow-md"
                          : "text-slate-600 hover:text-slate-900"
                      }`
                    },
                      h("span", null, "🎡"),
                      h("span", null, "Spin the Wheel")
                    ),
                    h("button", {
                      onClick: () => setGameType("timer"),
                      className: `flex-1 py-2 px-3 rounded-xl font-black text-xs transition flex items-center justify-center space-x-1.5 ${
                        gameType === "timer"
                          ? "bg-gradient-to-r from-slate-900 to-slate-800 text-amber-400 shadow-md"
                          : "text-slate-600 hover:text-slate-900"
                      }`
                    },
                      h("span", null, "⏱️"),
                      h("span", null, "10:10 Timer Game")
                    )
                  ),

                  // GAME 1: SPIN THE WHEEL
                  gameType === "spin" ? (
                    h("div", {
                      className: "relative flex flex-col items-center justify-center p-2 sm:p-4 max-w-md mx-auto select-none overflow-hidden rounded-3xl bg-gradient-to-b from-sky-400/90 via-sky-600/95 to-slate-900 border border-sky-300/30 shadow-2xl"
                    },
                      // Wooden Sign Header "BONUS GAME"
                      h("div", { className: "relative mt-1 mb-2 transform hover:scale-102 transition duration-300" },
                        h("div", {
                          className: "relative px-8 py-2.5 flex items-center justify-center shadow-2xl",
                          style: {
                            background: "linear-gradient(180deg, #E28D3F 0%, #B9661B 45%, #924B0E 100%)",
                            clipPath: "polygon(12px 0%, calc(100% - 12px) 0%, 100% 50%, calc(100% - 12px) 100%, 12px 100%, 0% 50%)",
                            borderTop: "2px solid #FCD34D",
                            borderBottom: "3px solid #451A03",
                            filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.5))"
                          }
                        },
                          // Left Rope Wraps
                          h("div", { className: "absolute left-4 top-0 bottom-0 flex flex-col justify-around py-0.5 pointer-events-none" },
                            h("div", { className: "w-2.5 h-1.5 bg-[#FEF08A] rounded-full border border-[#78350F] shadow-xs" }),
                            h("div", { className: "w-2.5 h-1.5 bg-[#FDE047] rounded-full border border-[#78350F] shadow-xs" }),
                            h("div", { className: "w-2.5 h-1.5 bg-[#CA8A04] rounded-full border border-[#78350F] shadow-xs" })
                          ),
                          // Right Rope Wraps
                          h("div", { className: "absolute right-4 top-0 bottom-0 flex flex-col justify-around py-0.5 pointer-events-none" },
                            h("div", { className: "w-2.5 h-1.5 bg-[#FEF08A] rounded-full border border-[#78350F] shadow-xs" }),
                            h("div", { className: "w-2.5 h-1.5 bg-[#FDE047] rounded-full border border-[#78350F] shadow-xs" }),
                            h("div", { className: "w-2.5 h-1.5 bg-[#CA8A04] rounded-full border border-[#78350F] shadow-xs" })
                          ),
                          // 3D Embossed White Text
                          h("h2", {
                            className: "text-xl sm:text-2xl font-black text-white tracking-widest uppercase font-sans select-none px-4",
                            style: {
                              textShadow: "0 3px 0 #451A03, 0 4px 6px rgba(0,0,0,0.6), -1px -1px 0 #78350F, 1px -1px 0 #78350F, -1px 1px 0 #78350F, 1px 1px 0 #78350F"
                            }
                          }, "EARN COINS")
                        )
                      ),
                      // Cost & Balance Info
                      h("div", { className: "flex items-center justify-between w-full px-5 mb-1.5 text-xs font-bold" },
                        h("div", { className: "flex items-center space-x-1.5 text-amber-100 bg-black/40 backdrop-blur-xs px-3 py-1 rounded-full border border-amber-400/30 shadow-xs" },
                          h("span", { className: "text-amber-300" }, "Cost:"),
                          h("span", { className: "font-black text-white flex items-center gap-1" },
                            h("svg", { className: "w-3.5 h-3.5", viewBox: "0 0 24 24", fill: "currentColor" },
                              h("circle", { cx: "12", cy: "12", r: "10", fill: "#F59E0B", stroke: "#78350F", strokeWidth: "1.5" }),
                              h("circle", { cx: "12", cy: "12", r: "7.5", fill: "#FDE047" }),
                              h("text", { x: "12", y: "15", textAnchor: "middle", fill: "#78350F", fontSize: "9", fontWeight: "900" }, "C")
                            ),
                            "10 Coins"
                          )
                        ),
                        h("div", { className: "flex items-center space-x-1.5 text-amber-100 bg-black/40 backdrop-blur-xs px-3 py-1 rounded-full border border-amber-400/30 shadow-xs" },
                          h("span", { className: "text-amber-300" }, "Balance:"),
                          h("span", { className: "font-black text-yellow-300 flex items-center gap-1" },
                            h("svg", { className: "w-3.5 h-3.5", viewBox: "0 0 24 24", fill: "currentColor" },
                              h("circle", { cx: "12", cy: "12", r: "10", fill: "#F59E0B", stroke: "#78350F", strokeWidth: "1.5" }),
                              h("circle", { cx: "12", cy: "12", r: "7.5", fill: "#FDE047" }),
                              h("text", { x: "12", y: "15", textAnchor: "middle", fill: "#78350F", fontSize: "9", fontWeight: "900" }, "C")
                            ),
                            "" + Math.round(coins)
                          )
                        )
                      ),
                      // Wheel Stage
                      h("div", { className: "relative w-72 h-72 sm:w-80 sm:h-80 my-1 flex items-center justify-center" },
                        // Top Ruby Pointer Needle
                        h("div", { className: "absolute -top-3.5 z-30 flex flex-col items-center pointer-events-none filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)]" },
                          h("svg", { width: "34", height: "42", viewBox: "0 0 34 42", fill: "none" },
                            h("defs", null,
                              h("linearGradient", { id: "needleGoldGrad", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
                                h("stop", { offset: "0%", stopColor: "#FEF08A" }),
                                h("stop", { offset: "50%", stopColor: "#F59E0B" }),
                                h("stop", { offset: "100%", stopColor: "#78350F" })
                              ),
                              h("linearGradient", { id: "needleRubyGrad", x1: "0%", y1: "0%", x2: "0%", y2: "100%" },
                                h("stop", { offset: "0%", stopColor: "#EF4444" }),
                                h("stop", { offset: "60%", stopColor: "#DC2626" }),
                                h("stop", { offset: "100%", stopColor: "#7F1D1D" })
                              )
                            ),
                            h("path", {
                              d: "M3 4 C3 2, 31 2, 31 4 C31 16, 21 34, 17 41 C13 34, 3 16, 3 4 Z",
                              fill: "url(#needleGoldGrad)",
                              stroke: "#451A03",
                              strokeWidth: "1.5"
                            }),
                            h("path", {
                              d: "M6 6 C6 4.5, 28 4.5, 28 6 C28 15, 19.5 32, 17 37 C14.5 32, 6 15, 6 6 Z",
                              fill: "url(#needleRubyGrad)",
                              stroke: "#991B1B",
                              strokeWidth: "0.8"
                            }),
                            h("circle", { cx: "17", cy: "11", r: "3.5", fill: "#FFFBEB", stroke: "#78350F", strokeWidth: "0.8" }),
                            h("circle", { cx: "15.8", cy: "9.8", r: "1.2", fill: "#FFFFFF", opacity: "0.9" })
                          )
                        ),
                        // Rotating SVG Wheel
                        h("svg", {
                          viewBox: "0 0 360 360",
                          className: "w-full h-full rounded-full z-10 overflow-visible filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]",
                          style: {
                            transform: `rotate(${wheelRot}deg)`,
                            transition: wheelSpinning ? "transform 4.5s cubic-bezier(0.12, 0.9, 0.18, 1)" : "none"
                          }
                        },
                          h("defs", null,
                            h("radialGradient", { id: "woodOuterRim", cx: "50%", cy: "50%", r: "50%" },
                              h("stop", { offset: "82%", stopColor: "#B45309" }),
                              h("stop", { offset: "90%", stopColor: "#78350F" }),
                              h("stop", { offset: "96%", stopColor: "#9A3412" }),
                              h("stop", { offset: "100%", stopColor: "#451A03" })
                            ),
                            h("radialGradient", { id: "goldRingGrad", cx: "50%", cy: "50%", r: "50%" },
                              h("stop", { offset: "0%", stopColor: "#FEF08A" }),
                              h("stop", { offset: "70%", stopColor: "#F59E0B" }),
                              h("stop", { offset: "100%", stopColor: "#78350F" })
                            ),
                            h("radialGradient", { id: "goldStudGrad", cx: "35%", cy: "35%", r: "65%" },
                              h("stop", { offset: "0%", stopColor: "#FFFBEB" }),
                              h("stop", { offset: "35%", stopColor: "#FDE047" }),
                              h("stop", { offset: "75%", stopColor: "#D97706" }),
                              h("stop", { offset: "100%", stopColor: "#78350F" })
                            ),
                            h("linearGradient", { id: "jackpotBurstGrad", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
                              h("stop", { offset: "0%", stopColor: "#FFF59D" }),
                              h("stop", { offset: "40%", stopColor: "#FDD835" }),
                              h("stop", { offset: "100%", stopColor: "#F57C00" })
                            ),
                            h("linearGradient", { id: "jackpotRibbonGrad", x1: "0%", y1: "0%", x2: "0%", y2: "100%" },
                              h("stop", { offset: "0%", stopColor: "#EF4444" }),
                              h("stop", { offset: "60%", stopColor: "#DC2626" }),
                              h("stop", { offset: "100%", stopColor: "#991B1B" })
                            )
                          ),
                          // 12 Wheel Slices
                          WHEEL_SEGMENTS.map((seg, i) => {
                            const startAngle = (i * 30 * Math.PI) / 180;
                            const endAngle = (((i + 1) * 30) * Math.PI) / 180;
                            const cx = 180;
                            const cy = 180;
                            const r = 152;
                            const x1 = cx + r * Math.cos(startAngle);
                            const y1 = cy + r * Math.sin(startAngle);
                            const x2 = cx + r * Math.cos(endAngle);
                            const y2 = cy + r * Math.sin(endAngle);
                            const midAngleDeg = i * 30 + 15;
                            const midAngleRad = (midAngleDeg * Math.PI) / 180;
                            const textR = seg.isJackpot ? 100 : 104;
                            const tx = cx + textR * Math.cos(midAngleRad);
                            const ty = cy + textR * Math.sin(midAngleRad);
                            const rotText = midAngleDeg + 180;
                            const pathData = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`;
                            const sliceFill = seg.isJackpot
                              ? "url(#jackpotBurstGrad)"
                              : seg.isCream
                              ? "#FFFDF5"
                              : "#F6E5CF";

                            return h("g", { key: i },
                              h("path", {
                                d: pathData,
                                fill: sliceFill,
                                stroke: "#78350F",
                                strokeWidth: "2"
                              }),
                              h("g", { transform: `translate(${tx}, ${ty}) rotate(${rotText})` },
                                seg.isJackpot ? (
                                  h("g", null,
                                    h("rect", {
                                      x: "-38",
                                      y: "-17",
                                      width: "76",
                                      height: "34",
                                      rx: "7",
                                      fill: "url(#jackpotRibbonGrad)",
                                      stroke: "#FEF08A",
                                      strokeWidth: "1.5"
                                    }),
                                    h("text", {
                                      x: "0",
                                      y: "-3",
                                      textAnchor: "middle",
                                      fill: "#FEF08A",
                                      fontSize: "9.5",
                                      fontWeight: "900",
                                      letterSpacing: "1",
                                      fontFamily: "Arial Black, Impact, sans-serif"
                                    }, "JACKPOT"),
                                    h("text", {
                                      x: "0",
                                      y: "10",
                                      textAnchor: "middle",
                                      fill: "#FFFFFF",
                                      fontSize: "11.5",
                                      fontWeight: "900",
                                      fontFamily: "Arial Black, Impact, sans-serif"
                                    }, "5,000"),
                                    h("text", { x: "-27", y: "-5", fill: "#FEF08A", fontSize: "8", fontWeight: "bold" }, "✦"),
                                    h("text", { x: "22", y: "-5", fill: "#FEF08A", fontSize: "8", fontWeight: "bold" }, "✦")
                                  )
                                ) : (
                                  h("text", {
                                    x: "0",
                                    y: "5",
                                    textAnchor: "middle",
                                    fill: "#5C1D06",
                                    fontSize: "17",
                                    fontWeight: "900",
                                    fontFamily: "Arial Black, Impact, Montserrat, sans-serif",
                                    letterSpacing: "-0.5"
                                  }, seg.label)
                                )
                              )
                            );
                          }),
                          // Outer Wooden Rim
                          h("circle", {
                            cx: "180",
                            cy: "180",
                            r: "165",
                            fill: "none",
                            stroke: "url(#woodOuterRim)",
                            strokeWidth: "24"
                          }),
                          // Inner Gold Ring
                          h("circle", {
                            cx: "180",
                            cy: "180",
                            r: "152",
                            fill: "none",
                            stroke: "url(#goldRingGrad)",
                            strokeWidth: "3"
                          }),
                          // Outer Rim Lip
                          h("circle", {
                            cx: "180",
                            cy: "180",
                            r: "177",
                            fill: "none",
                            stroke: "#451A03",
                            strokeWidth: "2"
                          }),
                          // 12 Golden Studs
                          [0,1,2,3,4,5,6,7,8,9,10,11].map((idx) => {
                            const angleRad = (idx * 30 * Math.PI) / 180;
                            const sx = 180 + 165 * Math.cos(angleRad);
                            const sy = 180 + 165 * Math.sin(angleRad);
                            return h("g", { key: idx },
                              h("circle", {
                                cx: sx,
                                cy: sy,
                                r: "4.5",
                                fill: "url(#goldStudGrad)",
                                stroke: "#78350F",
                                strokeWidth: "0.8"
                              }),
                              h("circle", {
                                cx: sx - 1.2,
                                cy: sy - 1.2,
                                r: "1.3",
                                fill: "#FFFFFF",
                                opacity: "0.85"
                              })
                            );
                          })
                        ),
                        // Center Static Hub ("SPIN")
                        h("div", {
                          onClick: spinWheel,
                          className: `absolute z-20 w-18 h-18 sm:w-20 sm:h-20 rounded-full flex flex-col items-center justify-center cursor-pointer transition transform active:scale-95 shadow-[0_8px_16px_rgba(0,0,0,0.6)] ${
                            wheelSpinning ? "opacity-85 cursor-not-allowed" : "hover:scale-105"
                          }`,
                          style: {
                            background: "linear-gradient(135deg, #A16207 0%, #78350F 50%, #451A03 100%)",
                            border: "4px solid #D97706",
                            boxShadow: "inset 0 2px 4px rgba(255,255,255,0.4), 0 6px 12px rgba(0,0,0,0.7)"
                          }
                        },
                          h("div", {
                            className: "w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-b from-[#854D0E] via-[#5C1D06] to-[#3B1403] border border-amber-900 flex items-center justify-center shadow-inner"
                          },
                            h("span", {
                              className: "font-black text-base sm:text-lg tracking-widest uppercase font-sans select-none",
                              style: {
                                background: "linear-gradient(180deg, #FFF9A6 0%, #FEF08A 30%, #F59E0B 70%, #D97706 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                filter: "drop-shadow(0 2px 0 #300C02)"
                              }
                            }, wheelSpinning ? "..." : "SPIN")
                          )
                        )
                      ),
                      // Won Result Banner
                      wheelWon && h("div", {
                        className: `my-1.5 px-5 py-2 rounded-2xl text-center shadow-2xl border animate-in zoom-in-75 duration-300 ${
                          wheelWon.isJackpot
                            ? "bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-amber-950 border-amber-300"
                            : "bg-emerald-50 text-emerald-950 border-emerald-300"
                        }`
                      },
                        h("p", { className: "text-xs font-black uppercase tracking-wider" },
                          wheelWon.isJackpot ? "🔥 MEGA JACKPOT WON!" : "🎉 CONGRATULATIONS!"
                        ),
                        h("p", { className: "text-lg font-black mt-0.5" },
                          `+${wheelWon.value.toLocaleString()} Mishra Gold Coins!`
                        )
                      ),
                      // Chunky 3D Neon Lime START Button
                      h("div", { className: "w-full max-w-[280px] mt-2 flex flex-col items-center space-y-2" },
                        h("button", {
                          onClick: spinWheel,
                          disabled: wheelSpinning,
                          className: `w-full py-3.5 px-6 rounded-2xl font-black text-xl tracking-widest uppercase transition-all transform select-none relative overflow-hidden ${
                            wheelSpinning
                              ? "opacity-70 cursor-not-allowed bg-slate-500"
                              : "cursor-pointer active:translate-y-1 hover:brightness-105"
                          }`,
                          style: {
                            background: "linear-gradient(180deg, #6EE7B7 0%, #4ADE80 30%, #22C55E 70%, #16A34A 100%)",
                            border: "2px solid #BBF7D0",
                            borderBottom: "6px solid #14532D",
                            boxShadow: "0 8px 18px rgba(0,0,0,0.5), inset 0 2px 2px rgba(255,255,255,0.6)"
                          }
                        },
                          h("span", {
                            className: "font-black text-2xl tracking-wider select-none",
                            style: {
                              color: "#0F3805",
                              textShadow: "0 1px 0 rgba(255,255,255,0.8), 0 -1px 0 rgba(0,0,0,0.3)"
                            }
                          }, wheelSpinning ? "SPINNING..." : "START")
                        ),
                        // Dismiss Link "No thanks!"
                        h("button", {
                          onClick: () => setProfileOpen(false),
                          className: "text-xs font-bold text-white/80 hover:text-white transition cursor-pointer pt-0.5"
                        }, "No thanks!"),
                        // Free Coins Watch Video
                        coins < 10 && h("button", {
                          onClick: startWatchVideo,
                          className: "w-full py-2 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-950 font-black text-xs shadow-lg flex items-center justify-center space-x-1.5 transition transform hover:scale-102 animate-pulse mt-1"
                        },
                          h("span", null, "🎥"),
                          h("span", null, "Watch Video for +10 Free Coins!")
                        )
                      ),
                      // Overflowing Gold Coins Mound
                      h("div", { className: "flex items-center justify-center space-x-0.5 text-xl sm:text-2xl mt-1 opacity-90 select-none filter drop-shadow-md" },
                        h("span", null, "🪙"),
                        h("span", null, "🪙"),
                        h("span", null, "🪙"),
                        h("span", null, "🪙"),
                        h("span", null, "🪙"),
                        h("span", null, "🪙"),
                        h("span", null, "🪙")
                      )
                    )
                  ) : (
                    // GAME 2: TIMER GAME
                    h("div", { className: "flex flex-col items-center justify-center p-2 max-w-md mx-auto select-none" },
                      // Header Banner
                      h("div", { className: "relative mb-2 transform hover:scale-105 transition duration-300" },
                        h("div", { className: "px-6 py-1.5 rounded-xl bg-gradient-to-b from-[#1e293b] via-[#0f172a] to-[#020617] border-4 border-amber-400 shadow-xl flex items-center space-x-2" },
                          h("span", { className: "text-lg" }, "⏱️"),
                          h("h2", { className: "text-lg sm:text-xl font-black text-amber-400 tracking-wider uppercase font-sans" }, "10:10 TIMER GAME"),
                          h("span", { className: "text-lg" }, "🎯")
                        )
                      ),
                      // Cost & Balance
                      h("div", { className: "flex items-center justify-between w-full px-4 mb-2 text-xs font-bold" },
                        h("div", { className: "flex items-center space-x-1 text-slate-700 bg-white/80 px-2.5 py-1 rounded-full border border-slate-200 shadow-xs" },
                          h("span", null, "Cost:"),
                          h("span", { className: "text-amber-600 font-black" }, "🪙 10 Coins")
                        ),
                        h("div", { className: "flex items-center space-x-1 bg-amber-50 text-amber-950 px-3 py-1 rounded-full border border-amber-300 shadow-xs" },
                          h("span", null, "Balance:"),
                          h("span", { className: "font-black" }, "🪙 " + Math.round(coins))
                        )
                      ),
                      // Target prompt
                      h("div", { className: "text-center mb-2" },
                        h("p", { className: "text-xs text-slate-500 font-medium" },
                          "Challenge: Stop the timer at exactly ",
                          h("span", { className: "font-black text-amber-600 bg-amber-100 px-2.5 py-0.5 rounded-md font-mono text-sm tracking-wide" }, "10:10")
                        )
                      ),
                      // Digital Stopwatch Display
                      h("div", { className: "w-full max-w-xs p-5 rounded-3xl bg-slate-950 border-4 border-slate-800 shadow-2xl flex flex-col items-center justify-center my-2 relative overflow-hidden" },
                        h("span", { className: "text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1 z-10" }, "STOPWATCH PRECISION"),
                        h("div", { className: "text-5xl sm:text-6xl font-mono font-black tracking-widest text-white z-10 drop-shadow-[0_0_20px_rgba(34,197,94,0.7)]" },
                          formatTimerTime(timerElapsed)
                        ),
                        h("div", { className: "mt-2 flex items-center space-x-1 text-[11px] font-bold text-slate-400 z-10" },
                          h("span", null, "Target:"),
                          h("span", { className: "text-amber-300 font-black text-sm" }, "10:10"),
                          timerBestDiff !== null && h("span", { className: "text-slate-400 ml-2" }, `(Best: ±${timerBestDiff.toFixed(2)}s)`)
                        )
                      ),
                      // Result Banner
                      timerResult && h("div", {
                        className: `mt-2 mb-1 px-5 py-2 rounded-2xl text-center shadow-lg border w-full max-w-xs ${
                          timerResult.wonCoins > 0
                            ? "bg-gradient-to-r from-emerald-50 to-green-100 border-emerald-300 text-emerald-950"
                            : "bg-rose-50 border-rose-200 text-rose-950"
                        }`
                      },
                        h("p", { className: "text-xs font-black uppercase tracking-wider" }, timerResult.badge),
                        h("p", { className: "text-xs font-semibold mt-0.5" },
                          `Stopped at `,
                          h("span", { className: "font-black font-mono" }, timerResult.finalTime),
                          ` (Target: 10:10 | Diff: ±${timerResult.diff}s)`
                        ),
                        timerResult.wonCoins > 0 && h("p", { className: "text-base font-black text-emerald-700 mt-1" },
                          `+${timerResult.wonCoins} Mishra Gold Coins! 🎉`
                        )
                      ),
                      // Play/Stop Button
                      h("div", { className: "w-full max-w-xs mt-2 flex flex-col items-center space-y-2" },
                        !timerRunning ? (
                          h("button", {
                            onClick: startTimer,
                            className: "w-full py-3.5 px-6 rounded-2xl font-black text-base sm:text-lg text-white tracking-wider uppercase transition transform active:scale-95 shadow-xl flex items-center justify-center space-x-2 bg-gradient-to-b from-[#4ade80] via-[#22c55e] to-[#15803d] hover:from-[#22c55e] hover:to-[#166534] border-2 border-[#86efac] shadow-emerald-700/40 hover:scale-102 cursor-pointer"
                          },
                            h("span", null, timerResult ? "PLAY AGAIN (🪙 10)" : "START TIMER (🪙 10)"),
                            h("span", null, "⏱️")
                          )
                        ) : (
                          h("button", {
                            onClick: () => stopTimer(),
                            className: "w-full py-4 px-6 rounded-2xl font-black text-lg sm:text-xl text-white tracking-wider uppercase transition transform active:scale-95 shadow-2xl flex items-center justify-center space-x-2 bg-gradient-to-b from-rose-500 via-red-600 to-rose-800 hover:from-rose-600 hover:to-red-900 border-2 border-rose-300 shadow-red-700/50 hover:scale-105 cursor-pointer animate-pulse"
                          },
                            h("span", null, "STOP NOW!"),
                            h("span", null, "🛑")
                          )
                        ),
                        // Watch video
                        coins < 10 ? (
                          h("button", {
                            onClick: startWatchVideo,
                            className: "w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs shadow-md flex items-center justify-center space-x-2 transition transform hover:scale-102 animate-pulse"
                          },
                            h("span", null, "🎥"),
                            h("span", null, "Watch Video to Earn +10 Coins Free!")
                          )
                        ) : (
                          h("button", {
                            onClick: startWatchVideo,
                            className: "text-xs font-bold text-slate-500 hover:text-brand-primary flex items-center space-x-1 transition pt-1"
                          },
                            h("span", null, "🎥 Watch video for +10 bonus coins")
                          )
                        )
                      ),
                      // Tiers summary
                      h("div", { className: "w-full max-w-xs mt-3 p-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] text-slate-600 space-y-1" },
                        h("p", { className: "font-bold text-slate-800 mb-1 flex items-center justify-between" },
                          h("span", null, "🏆 Prize Tiers (Accuracy):"),
                          h("span", { className: "text-amber-700 font-black" }, "Top: +1,000 Coins")
                        ),
                        h("div", { className: "flex justify-between" },
                          h("span", null, "🎯 Exact 10:10 (±0.05s):"),
                          h("span", { className: "font-black text-emerald-600" }, "+1,000 Coins")
                        ),
                        h("div", { className: "flex justify-between" },
                          h("span", null, "⚡ Sharp (±0.15s):"),
                          h("span", { className: "font-black text-emerald-600" }, "+100 Coins")
                        ),
                        h("div", { className: "flex justify-between" },
                          h("span", null, "⭐ Great (±0.30s):"),
                          h("span", { className: "font-black text-emerald-600" }, "+50 Coins")
                        ),
                        h("div", { className: "flex justify-between" },
                          h("span", null, "👍 Good (±0.50s):"),
                          h("span", { className: "font-black text-emerald-600" }, "+20 Coins")
                        )
                      )
                    )
                  )
                )
              ) : (
                // PROFILE TAB BODY
                (() => {
                  const profileUser = user || {
                    name: "Mishra Member",
                    email: "Guest Player",
                    avatar: "https://ui-avatars.com/api/?name=Mishra+Member&background=003376&color=fff&bold=true",
                    provider: "guest"
                  };
                  return h("div", { className: "p-5 sm:p-6" },
                    // User Info Header
                    h("div", { className: "flex items-center justify-between pb-4 border-b border-slate-100" },
                      h("div", { className: "flex items-center space-x-3.5" },
                        h("div", { className: "relative" },
                          h("img", {
                            src: profileUser.avatar,
                            alt: profileUser.name,
                            className: "w-14 h-14 rounded-2xl object-cover border-2 border-slate-200 shadow-sm",
                            onError: (e) => {
                              e.target.onerror = null;
                              e.target.src = "https://ui-avatars.com/api/?name=" + encodeURIComponent(profileUser.name) + "&background=003376&color=fff&bold=true";
                            }
                          }),
                          user && h("div", { className: "absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white shadow-xs border border-slate-200 flex items-center justify-center" },
                            h(IconGoogle, { className: "w-3 h-3" })
                          )
                        ),
                        h("div", null,
                          h("h4", { className: "text-base font-black text-slate-900" }, profileUser.name),
                          h("p", { className: "text-xs text-slate-500" }, profileUser.email),
                          user ? (
                            h("span", { className: "inline-block mt-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200" }, "✓ Verified Google Account")
                          ) : (
                            h("button", {
                              onClick: () => {
                                setProfileOpen(false);
                                setAuthOpen(true);
                              },
                              className: "mt-1 text-[11px] font-bold text-brand-primary hover:underline block"
                            }, "Connect Google Account →")
                          )
                        )
                      ),
                      h("span", { className: "text-xs font-black px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200" }, "Online")
                    ),

                    // Stats Cards: Favorites, Cart
                    h("div", { className: "grid grid-cols-2 gap-3 my-4" },
                      h("button", {
                        onClick: () => {
                          setProfileOpen(false);
                          setWishlistOpen(true);
                        },
                        className: "p-3 bg-rose-50 hover:bg-rose-100/80 rounded-2xl border border-rose-200 text-center transition cursor-pointer"
                      },
                        h("span", { className: "text-lg block" }, "❤️"),
                        h("p", { className: "text-sm font-black text-rose-900 mt-1" }, wishlist.length),
                        h("p", { className: "text-[10px] font-bold text-rose-700 uppercase tracking-tight" }, "Favorites")
                      ),
                      h("button", {
                        onClick: () => {
                          setProfileOpen(false);
                          setCartOpen(true);
                        },
                        className: "p-3 bg-blue-50 hover:bg-blue-100/80 rounded-2xl border border-blue-200 text-center transition cursor-pointer"
                      },
                        h("span", { className: "text-lg block" }, "🛒"),
                        h("p", { className: "text-sm font-black text-brand-primary mt-1" }, cartCount),
                        h("p", { className: "text-[10px] font-bold text-blue-700 uppercase tracking-tight" }, "Cart Items")
                      )
                    ),

                    // Mobile Recharge & SIM Balance Action Banner
                    h("div", { className: "mb-3.5 p-3.5 rounded-2xl bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 border-2 border-emerald-300/80 shadow-xs" },
                      h("div", { className: "flex items-center justify-between mb-2" },
                        h("div", { className: "flex items-center space-x-2" },
                          h("span", { className: "text-xl" }, "📱"),
                          h("div", null,
                            h("h5", { className: "text-xs font-black text-emerald-950 leading-tight" }, "Mobile Recharge & SIM Balance"),
                            h("p", { className: "text-[10px] text-emerald-700 font-medium" }, "Recharge NTC, Ncell, Smart Cell SIM or Convert Coins")
                          )
                        ),
                        h("span", { className: "text-[9px] font-black uppercase tracking-wider bg-emerald-600 text-white px-2 py-0.5 rounded-full shadow-xs" }, "Nepal SIM")
                      ),
                      h("div", { className: "mt-2.5" },
                        h("button", {
                          onClick: () => { setTopUpTab("recharge"); setTopUpOpen(true); },
                          className: "w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 active:scale-98 text-white font-black text-xs shadow-sm transition flex items-center justify-center space-x-2 cursor-pointer"
                        },
                          h("span", null, "📲"),
                          h("span", null, "Recharge SIM Balance"),
                          h("span", { className: "text-[11px] opacity-80" }, "→")
                        )
                      )
                    ),

                    // Shortcuts
                    h("div", { className: "space-y-2 mb-4" },
                      h("button", {
                        onClick: () => setProfileTab("games"),
                        className: "w-full flex items-center justify-between p-3 rounded-2xl bg-amber-50 hover:bg-amber-100/80 transition border border-amber-200 text-xs font-bold text-amber-950"
                      },
                        h("span", { className: "flex items-center space-x-2" },
                          h("span", null, "🎮"),
                          h("span", null, "Play Spin the Wheel & Timer Games")
                        ),
                        h("span", { className: "text-amber-800 font-black" }, "Win Coins →")
                      ),
                      h("button", {
                        onClick: () => {
                          setProfileOpen(false);
                          setWishlistOpen(true);
                        },
                        className: "w-full flex items-center justify-between p-3 rounded-2xl bg-slate-50 hover:bg-slate-100 transition border border-slate-200 text-xs font-bold text-slate-800"
                      },
                        h("span", { className: "flex items-center space-x-2" },
                          h("span", null, "❤️"),
                          h("span", null, "View Saved Wishlist")
                        ),
                        h("span", { className: "text-slate-400" }, "→")
                      ),
                      h("button", {
                        onClick: () => {
                          setProfileOpen(false);
                          setCartOpen(true);
                        },
                        className: "w-full flex items-center justify-between p-3 rounded-2xl bg-slate-50 hover:bg-slate-100 transition border border-slate-200 text-xs font-bold text-slate-800"
                      },
                        h("span", { className: "flex items-center space-x-2" },
                          h("span", null, "🛍️"),
                          h("span", null, "View Shopping Cart")
                        ),
                        h("span", { className: "text-slate-400" }, "→")
                      ),
                      h("a", {
                        href: "./repair-form.html",
                        onClick: () => setProfileOpen(false),
                        className: "w-full flex items-center justify-between p-3 rounded-2xl bg-slate-50 hover:bg-slate-100 transition border border-slate-200 text-xs font-bold text-slate-800"
                      },
                        h("span", { className: "flex items-center space-x-2" },
                          h("span", null, "🔧"),
                          h("span", null, "Book Phone Repair Service")
                        ),
                        h("span", { className: "text-slate-400" }, "→")
                      )
                    ),

                    // Auth action button
                    user ? (
                      h("button", {
                        onClick: handleLogout,
                        className: "w-full py-2.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center justify-center space-x-1.5 transition shadow-sm"
                      },
                        h(IconLogOut, { className: "w-4 h-4 text-rose-700" }),
                        h("span", null, "Sign Out of Google Account")
                      )
                    ) : (
                      h("button", {
                        onClick: () => {
                          setProfileOpen(false);
                          setAuthOpen(true);
                        },
                        className: "w-full py-2.5 rounded-xl bg-brand-primary hover:bg-brand-primaryDark text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition shadow-sm"
                      },
                        h(IconUser, { className: "w-4 h-4 text-white" }),
                        h("span", null, "Sign In with Google Account")
                      )
                    )
                  );
                })()
              )
            )
          )
        ),

        // TOP-UP GOLD COINS & MOBILE RECHARGE MODAL
        topUpOpen && h("div", {
          className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200",
          onClick: () => setTopUpOpen(false)
        },
          h("div", {
            className: "relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[92vh]",
            onClick: (e) => e.stopPropagation()
          },
            // Header
            h("div", { className: "p-4 sm:p-5 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 text-white relative" },
              h("div", { className: "flex items-center justify-between" },
                h("div", { className: "flex items-center space-x-2.5" },
                  h("div", { className: "w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-xl shadow-inner" }, "📱"),
                  h("div", null,
                    h("h3", { className: "text-base sm:text-lg font-black tracking-tight leading-tight" }, "Mobile Recharge & Convert To Rs"),
                    h("p", { className: "text-[11px] text-emerald-100 font-medium" }, "Recharge your SIM balance or Convert Coins to Cash")
                  )
                ),
                h("button", {
                  onClick: () => setTopUpOpen(false),
                  className: "w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white font-bold flex items-center justify-center transition cursor-pointer"
                }, h(IconClose, { className: "w-4 h-4 text-white" }))
              ),

              // Current Balance Pill
              h("div", { className: "mt-3 flex items-center justify-between bg-black/25 backdrop-blur-xs rounded-xl px-3 py-1.5 border border-white/10 text-xs" },
                h("span", { className: "text-emerald-100 font-medium" }, "Your Current Balance:"),
                h("span", { className: "font-black text-yellow-300 flex items-center gap-1" },
                  h(IconGoldCoin, { className: "w-3.5 h-3.5" }),
                  Math.round(coins) + " Coins"
                )
              ),

              // Two Action Tabs
              h("div", { className: "flex items-center mt-3 p-1 bg-black/20 rounded-xl" },
                h("button", {
                  onClick: () => { setTopUpTab("recharge"); setTopUpSuccessMsg(null); },
                  className: `flex-1 py-1.5 px-2 rounded-lg font-black text-xs transition flex items-center justify-center space-x-1.5 cursor-pointer ${
                    topUpTab === "recharge"
                      ? "bg-white text-emerald-800 shadow-sm"
                      : "text-white/80 hover:text-white"
                  }`
                },
                  h("span", null, "📲"),
                  h("span", null, "Recharge SIM Balance")
                ),
                h("button", {
                  onClick: () => { setTopUpTab("convert_rs"); setTopUpSuccessMsg(null); },
                  className: `flex-1 py-1.5 px-2 rounded-lg font-black text-xs transition flex items-center justify-center space-x-1.5 cursor-pointer ${
                    topUpTab === "convert_rs"
                      ? "bg-white text-emerald-800 shadow-sm"
                      : "text-white/80 hover:text-white"
                  }`
                },
                  h("span", null, "💵"),
                  h("span", null, "Convert To Rs")
                )
              )
            ),

            // Body
            h("div", { className: "p-4 sm:p-5 overflow-y-auto space-y-4" },
              topUpSuccessMsg ? (
                h("div", { className: "text-center py-6 px-4 bg-emerald-50 rounded-2xl border border-emerald-200" },
                  h("span", { className: "text-4xl block mb-2" }, "🎉"),
                  h("h4", { className: "text-base font-black text-emerald-900 mb-1" }, "Success!"),
                  h("p", { className: "text-xs text-emerald-700 font-medium leading-relaxed" }, topUpSuccessMsg),
                  h("p", { className: "text-[11px] text-slate-500 mt-2" }, "WhatsApp confirmation has opened to connect with Mishra Mobile Care."),
                  h("button", {
                    onClick: () => setTopUpSuccessMsg(null),
                    className: "mt-4 py-2 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition cursor-pointer"
                  }, "Done")
                )
              ) : topUpTab === "recharge" ? (
                // TAB 1: Recharge SIM Balance
                h("form", { onSubmit: handlePhoneRecharge, className: "space-y-4" },
                  h("div", null,
                    h("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Enter Mobile Phone Number (Nepal)"),
                    h("div", { className: "relative flex items-center" },
                      h("span", { className: "absolute left-3 text-xs font-bold text-slate-500 flex items-center gap-1 pointer-events-none" }, "🇳🇵 +977"),
                      h("input", {
                        type: "tel",
                        required: true,
                        maxLength: 10,
                        placeholder: "98XXXXXXXX",
                        value: topUpPhone,
                        onChange: (e) => handleTopUpPhoneChange(e.target.value),
                        className: "w-full pl-20 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 text-sm font-bold text-slate-800 outline-none transition"
                      })
                    )
                  ),

                  // Operator Selection
                  h("div", null,
                    h("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Select Mobile Operator"),
                    h("div", { className: "grid grid-cols-3 gap-2" },
                      [
                        { id: "NTC", name: "NTC (Namaste)", color: "border-blue-500 bg-blue-50 text-blue-900" },
                        { id: "Ncell", name: "Ncell (Purple)", color: "border-purple-500 bg-purple-50 text-purple-900" },
                        { id: "Smart Cell", name: "Smart Cell", color: "border-amber-500 bg-amber-50 text-amber-900" }
                      ].map((op) =>
                        h("button", {
                          type: "button",
                          key: op.id,
                          onClick: () => setTopUpOperator(op.id),
                          className: `p-2 rounded-xl text-center border-2 text-xs font-black transition cursor-pointer ${
                            topUpOperator === op.id ? op.color : "border-slate-200 bg-slate-50 text-slate-600"
                          }`
                        }, op.name)
                      )
                    )
                  ),

                  // Recharge Amount Packs
                  h("div", null,
                    h("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Choose Recharge Amount"),
                    h("div", { className: "grid grid-cols-2 gap-2" },
                      RECHARGE_PACKS.map((pack) => {
                        const isAffordable = coins >= pack.coinsRequired;
                        const isSelected = selectedRecharge.rupees === pack.rupees;
                        return h("div", {
                          key: pack.rupees,
                          onClick: () => setSelectedRecharge(pack),
                          className: `p-3 rounded-2xl border-2 transition cursor-pointer relative ${
                            isSelected
                              ? "border-emerald-500 bg-emerald-50/70 shadow-sm"
                              : "border-slate-200 hover:border-slate-300 bg-white"
                          }`
                        },
                          pack.popular && h("span", { className: "absolute -top-2 right-2 bg-emerald-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full" }, "Popular"),
                          pack.jackpot && h("span", { className: "absolute -top-2 right-2 bg-amber-500 text-amber-950 text-[9px] font-black px-1.5 py-0.5 rounded-full" }, "Jackpot Prize"),
                          h("p", { className: "text-base font-black text-slate-900" }, "Rs. " + pack.rupees),
                          h("p", { className: `text-[11px] font-bold mt-0.5 flex items-center gap-1 ${
                            isAffordable ? "text-emerald-700" : "text-rose-600"
                          }` },
                            h(IconGoldCoin, { className: "w-3 h-3" }),
                            pack.coinsRequired + " Coins"
                          )
                        );
                      })
                    )
                  ),

                  // Submit Button
                  h("button", {
                    type: "submit",
                    disabled: topUpProcessing,
                    className: `w-full py-3 rounded-xl font-black text-sm text-white shadow-lg transition flex items-center justify-center space-x-2 ${
                      topUpProcessing
                        ? "bg-slate-400 cursor-not-allowed"
                        : "bg-emerald-600 hover:bg-emerald-700 active:scale-98 cursor-pointer"
                    }`
                  },
                    h("span", null, topUpProcessing ? "Processing Recharge..." : `Recharge Rs. ${selectedRecharge.rupees} Now`),
                    h("span", null, "→")
                  )
                )
              ) : (
                // TAB 2: Convert Coins to Rs (Cashout)
                h("form", { onSubmit: handleConvertToRs, className: "space-y-4" },
                  h("div", null,
                    h("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Enter Mobile / eSewa / Khalti Number (Nepal)"),
                    h("div", { className: "relative flex items-center" },
                      h("span", { className: "absolute left-3 text-xs font-bold text-slate-500 flex items-center gap-1 pointer-events-none" }, "🇳🇵 +977"),
                      h("input", {
                        type: "tel",
                        required: true,
                        maxLength: 10,
                        placeholder: "98XXXXXXXX",
                        value: topUpPhone,
                        onChange: (e) => handleTopUpPhoneChange(e.target.value),
                        className: "w-full pl-20 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 text-sm font-bold text-slate-800 outline-none transition"
                      })
                    )
                  ),

                  // Payout Wallet Selection
                  h("div", null,
                    h("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Select Payout Method"),
                    h("div", { className: "grid grid-cols-3 gap-2" },
                      [
                        { id: "eSewa", name: "eSewa", color: "border-emerald-500 bg-emerald-50 text-emerald-900" },
                        { id: "Khalti", name: "Khalti", color: "border-purple-500 bg-purple-50 text-purple-900" },
                        { id: "Mobile Balance", name: "SIM Balance", color: "border-blue-500 bg-blue-50 text-blue-900" }
                      ].map((w) =>
                        h("button", {
                          type: "button",
                          key: w.id,
                          onClick: () => setConvertWallet(w.id),
                          className: `p-2 rounded-xl text-center border-2 text-xs font-black transition cursor-pointer ${
                            convertWallet === w.id ? w.color : "border-slate-200 bg-slate-50 text-slate-600"
                          }`
                        }, w.name)
                      )
                    )
                  ),

                  // Convert Packs Grid
                  h("div", null,
                    h("div", { className: "flex items-center justify-between mb-1.5" },
                      h("label", { className: "block text-xs font-bold text-slate-700" }, "Choose Coins to Convert to Rs"),
                      h("span", { className: "text-[10px] font-bold text-slate-400" }, "100 Coins = Rs. 1")
                    ),
                    h("div", { className: "grid grid-cols-2 gap-2" },
                      CONVERT_RS_PACKS.map((pack) => {
                        const isAffordable = coins >= pack.coins;
                        const isSelected = selectedConvertPack.coins === pack.coins;
                        return h("div", {
                          key: pack.coins,
                          onClick: () => setSelectedConvertPack(pack),
                          className: `p-3 rounded-2xl border-2 transition cursor-pointer relative ${
                            isSelected
                              ? "border-amber-500 bg-amber-50/80 shadow-sm"
                              : "border-slate-200 hover:border-slate-300 bg-white"
                          }`
                        },
                          pack.popular && h("span", { className: "absolute -top-2 right-2 bg-amber-500 text-amber-950 text-[9px] font-black px-1.5 py-0.5 rounded-full" }, "Popular"),
                          pack.jackpot && h("span", { className: "absolute -top-2 right-2 bg-indigo-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full" }, "Jackpot Prize"),
                          h("p", { className: "text-base font-black text-slate-900" }, "Rs. " + pack.rupees + " Cash"),
                          h("p", { className: `text-[11px] font-bold mt-0.5 flex items-center gap-1 ${
                            isAffordable ? "text-amber-800" : "text-rose-600"
                          }` },
                            h(IconGoldCoin, { className: "w-3 h-3" }),
                            pack.coins.toLocaleString() + " Coins"
                          ),
                          h("p", { className: "text-[10px] font-medium text-slate-500 mt-0.5" },
                            isAffordable ? "✓ Available to convert" : `Need ${pack.coins - Math.round(coins)} more`
                          )
                        );
                      })
                    )
                  ),

                  // Payout Notice
                  h("div", { className: "p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1" },
                    h("p", { className: "font-bold text-slate-800" }, "Direct Cash Transfer in Nepal:"),
                    h("p", { className: "text-[10px] text-slate-500" }, `Transferred directly to your ${convertWallet} wallet or mobile number upon confirmation with Mishra Mobile Care.`)
                  ),

                  // Submit Button
                  h("button", {
                    type: "submit",
                    disabled: topUpProcessing,
                    className: `w-full py-3 rounded-xl font-black text-sm text-white shadow-lg transition flex items-center justify-center space-x-2 ${
                      topUpProcessing
                        ? "bg-slate-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-amber-950 active:scale-98 cursor-pointer"
                    }`
                  },
                    h("span", null, topUpProcessing ? "Processing..." : `Recharge Rs. ${selectedConvertPack.rupees} Now`),
                    h("span", null, "→")
                  )
                )
              )
            )
          )
        ),

        // WATCH VIDEO AD MODAL (+10 COINS FREE)
        watchVideoOpen && h("div", {
          className: "fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4",
          onClick: () => setWatchVideoOpen(false)
        },
          h("div", {
            className: "relative bg-white rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-slate-100 overflow-hidden",
            onClick: (e) => e.stopPropagation()
          },
            h("button", {
              onClick: () => setWatchVideoOpen(false),
              className: "absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold flex items-center justify-center z-10 transition"
            }, "✕"),
            h("div", { className: "flex items-center space-x-2 mb-3" },
              h("span", { className: "text-xl" }, "🎥"),
              h("div", null,
                h("h3", { className: "text-base font-black text-slate-900 leading-tight" }, "Watch Mishra Ad to Earn Coins"),
                h("p", { className: "text-[11px] text-slate-500" }, "Watch for 6 seconds to unlock +10 Gold Coins!")
              )
            ),
            h("div", { className: "relative rounded-2xl overflow-hidden bg-black aspect-video shadow-md border border-slate-200 mb-4 flex items-center justify-center" },
              h("video", {
                src: "assets/videos/new-year-offer.mp4",
                autoPlay: true,
                playsInline: true,
                loop: true,
                muted: true,
                className: "w-full h-full object-cover"
              }),
              !watchCanClaim ? (
                h("div", { className: "absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-xs font-black px-3 py-1 rounded-full border border-slate-700 shadow-md flex items-center space-x-1.5 animate-pulse" },
                  h("span", null, "⏱️"),
                  h("span", null, `Reward in ${watchCountdown}s`)
                )
              ) : (
                h("div", { className: "absolute top-3 right-3 bg-emerald-600 text-white text-xs font-black px-3 py-1 rounded-full shadow-md flex items-center space-x-1.5 animate-bounce" },
                  h("span", null, "✓"),
                  h("span", null, "Reward Ready!")
                )
              ),
              h("div", { className: "absolute bottom-2 left-3 text-[10px] text-white/90 font-bold drop-shadow bg-black/40 px-2 py-0.5 rounded" }, "New Year Offer 2083 Commercial")
            ),
            h("div", { className: "space-y-2 text-center" },
              watchCanClaim ? (
                h("button", {
                  onClick: claimVideoReward,
                  className: "w-full py-3.5 px-6 rounded-2xl font-black text-base text-slate-950 tracking-wider uppercase transition transform active:scale-95 shadow-xl flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 border-2 border-amber-300 hover:scale-102 cursor-pointer animate-bounce"
                },
                  h("span", null, "🪙 CLAIM +10 GOLD COINS!"),
                  h("span", null, "🎉")
                )
              ) : (
                h("div", { className: "w-full py-3 px-6 rounded-2xl font-bold text-xs text-slate-500 bg-slate-100 flex items-center justify-center space-x-2" },
                  h("span", null, `Watching video... ${watchCountdown}s remaining`)
                )
              ),
              h("p", { className: "text-[11px] text-slate-400" }, "Mishra Gold Coins can be used to play games and get instant discounts on orders!")
            )
          )
        ),

        // FAVORITES / WISHLIST MODAL
        wishlistOpen && h("div", {
          className: "fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4",
          onClick: () => setWishlistOpen(false)
        },
          h("div", {
            className: "relative bg-white rounded-3xl max-w-lg w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-100 overflow-hidden",
            onClick: (e) => e.stopPropagation()
          },
            // Header
            h("div", { className: "p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50" },
              h("div", { className: "flex items-center space-x-2" },
                h("span", { className: "text-xl" }, "❤️"),
                h("h3", { className: "text-lg font-black text-slate-900 tracking-tight" }, `My Favorites (${wishlist.length})`)
              ),
              h("button", {
                onClick: () => setWishlistOpen(false),
                className: "w-8 h-8 rounded-full bg-slate-200/80 hover:bg-slate-300 text-slate-600 font-bold flex items-center justify-center transition"
              }, h(IconClose, { className: "w-4 h-4" }))
            ),

            // Items List
            h("div", { className: "flex-1 overflow-y-auto p-5 space-y-3" },
              wishlist.length === 0 ? h("div", { className: "text-center py-12 px-4" },
                h("div", { className: "w-16 h-16 mx-auto mb-3 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center text-3xl" }, "🤍"),
                h("h4", { className: "text-base font-bold text-slate-800" }, "Your wishlist is empty"),
                h("p", { className: "text-xs text-slate-500 max-w-xs mx-auto mt-1" },
                  "Explore our catalog and tap the heart icon on any smartwatch, wireless audio or charger to save it here!"
                ),
                h("button", {
                  onClick: () => {
                    setWishlistOpen(false);
                    const el = document.getElementById("products");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  },
                  className: "mt-4 bg-brand-primary hover:bg-brand-primaryDark text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow transition"
                }, "Browse Products")
              ) :
              PRODUCTS.filter((p) => wishlist.includes(p.id)).map((item) =>
                h("div", {
                  key: item.id,
                  className: "flex items-center justify-between p-3 rounded-2xl border border-slate-100 bg-white hover:border-slate-200 hover:shadow-sm transition gap-3"
                },
                  h("img", {
                    src: item.image,
                    alt: item.name,
                    className: "w-16 h-16 object-contain rounded-xl bg-slate-50 p-1 flex-shrink-0",
                    onError: (e) => { e.target.onerror = null; e.target.src = STORE.logoDesign; }
                  }),
                  h("div", { className: "flex-1 min-w-0" },
                    h("span", { className: "text-[10px] font-bold text-brand-primary uppercase" }, item.brand),
                    h("h4", { className: "text-xs font-bold text-slate-900 truncate" }, item.name),
                    h("div", { className: "flex items-center space-x-2 mt-1" },
                      h("span", { className: "text-xs font-black text-slate-900" }, "Rs. " + item.price.toLocaleString()),
                      item.originalPrice && h("span", { className: "text-[10px] text-slate-400 line-through" }, "Rs. " + item.originalPrice.toLocaleString()),
                      item.discount && h("span", { className: "text-[10px] text-emerald-600 font-bold" }, item.discount)
                    )
                  ),
                  h("div", { className: "flex items-center space-x-1.5 flex-shrink-0" },
                    h("button", {
                      type: "button",
                      onClick: (e) => addToCart(item, 1, e.currentTarget),
                      className: "mm-bag-btn p-2 bg-brand-primary hover:bg-brand-primaryDark text-white rounded-xl shadow-xs text-xs font-bold flex items-center space-x-1",
                      title: "Add to Cart"
                    },
                      h(IconShoppingBag, { className: "w-3.5 h-3.5 text-white" }),
                      h("span", { className: "hidden sm:inline" }, "Add")
                    ),
                    h("button", {
                      onClick: () => toggleWish(item.id),
                      className: "p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition",
                      title: "Remove from favorites"
                    }, h(IconClose, { className: "w-3.5 h-3.5" }))
                  )
                )
              )
            ),

            // Footer
            wishlist.length > 0 && h("div", { className: "p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between" },
              h("span", { className: "text-xs text-slate-500" }, `Total ${wishlist.length} items saved`),
              h("button", {
                onClick: () => setWishlistOpen(false),
                className: "text-xs font-bold text-brand-primary hover:underline"
              }, "Continue Shopping →")
            )
          )
        ),
        h("div", { className: "fixed bottom-6 right-6 z-40 flex flex-col items-end pointer-events-none" },
          
          // CIRCULAR FLOATING "+10 Collect Coins" BUTTON (Glides up smoothly when WhatsApp pops in)
          (canCollectCoin || showCoinPop) && h("div", {
            className: "relative group flex items-center justify-center animate-in fade-in zoom-in-75 duration-300 pointer-events-auto",
            style: {
              transform: showWhatsApp ? "translate3d(0, -60px, 0)" : "translate3d(0, 0, 0)",
              transition: "transform 0.52s cubic-bezier(0.34, 1.56, 0.64, 1)"
            }
          },
            showCoinPop && h("div", {
              className: "absolute -top-8 bg-amber-400 text-amber-950 font-black text-xs px-2.5 py-1 rounded-full shadow-lg border border-amber-300 animate-bounce pointer-events-none whitespace-nowrap"
            }, "✨ +10 Coins!"),
            h("span", { className: "absolute -inset-1 rounded-full bg-amber-400/40 animate-ping pointer-events-none" }),
            h("button", {
              onClick: handleCollectCoins,
              className: "relative w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 via-amber-400 to-yellow-300 text-slate-950 shadow-2xl hover:shadow-amber-400/50 border-2 border-white flex flex-col items-center justify-center p-1 text-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer group",
              "aria-label": "Collect +10 Coins",
              title: "Collect +10 Free Mishra Coins!"
            },
              h("div", { className: "flex items-center justify-center gap-0.5 leading-none" },
                h("span", { className: "text-sm filter drop-shadow-sm" }, "🪙"),
                h("span", { className: "text-xs font-black tracking-tight text-amber-950" }, "+10")
              ),
              h("span", { className: "text-[9px] font-black uppercase tracking-tight leading-tight mt-0.5 text-amber-900" }, "Collect"),
              h("span", { className: "text-[8px] font-black uppercase tracking-tight leading-none text-amber-800" }, "Coins")
            )
          ),

          // FLOATING WHATSAPP CTA (Hidden on initial Hero view; springs in with ripple/sheen/wink at #products)
          h("div", {
            className: `absolute bottom-0 right-0 whitespace-nowrap ${
              showWhatsApp
                ? "mm-wa-enter"
                : (waHasEnteredRef.current ? "mm-wa-exit" : "mm-wa-hidden")
            }`
          },
            h("span", { className: "mm-wa-halo", "aria-hidden": "true" }),
            h("span", { className: "mm-wa-ring", "aria-hidden": "true" }),
            h("a", {
              href: `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent("Hello Mishra Mobile Care, I would like to order products!")}`,
              target: "_blank",
              rel: "noopener noreferrer",
              tabIndex: showWhatsApp ? 0 : -1,
              "aria-hidden": showWhatsApp ? "false" : "true",
              className: "relative overflow-hidden bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white px-4 py-3 rounded-full shadow-2xl shadow-emerald-600/35 flex items-center space-x-2 transition transform hover:scale-105 active:scale-95 border-2 border-white",
              "aria-label": "Chat with Mishra Mobile on WhatsApp"
            },
              h("span", { className: "mm-wa-sheen", "aria-hidden": "true" }),
              h("span", { className: "relative z-10 font-bold text-xs tracking-wide" }, "Chat Now"),
              h(IconWhatsApp, { className: "mm-wa-icon relative z-10 w-5 h-5 text-white" })
            )
          )
        )
      )
    );
  }

  // Mount React App
  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(h(App));
})();
