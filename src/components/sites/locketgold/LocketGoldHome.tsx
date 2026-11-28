"use client";

import React, { useEffect, useRef, useState } from "react";

interface SitePackage {
  id: number;
  name: string;
  code: string;
  price: number;
  original_price: number;
  badge: string;
  description: string;
  duration_days: number;
  os: string;
  device_count: number;
  features: string[];
}

const SITE_PACKAGES: SitePackage[] = [
  {
    id: 7,
    name: "Locket Gold Basic IOS",
    code: "basic_ios",
    price: 29000,
    original_price: 199000,
    badge: "SVIP 2",
    description: "Gói Locket Gold Basic dành cho thiết bị iOS thời hạn 1 năm.",
    duration_days: 365,
    os: "ios",
    device_count: 1,
    features: [
      "Mở khóa Locket Gold",
      "YouTube Premium (Không quảng cáo + PiP)",
      "Spotify Premium (Nghe nhạc chất lượng cao)",
      "Không quảng cáo",
      "Upload ảnh từ thư viện",
      "upload videos 10s",
      "Quay video Lockets 60s",
      "Xem những ai đã xem Lockets của bạn",
      "Thay đổi icon Locket",
      "Mở khóa giới hạn bạn bè",
      "Bảo hành 1 năm",
    ],
  },
  {
    id: 8,
    name: "Locket Gold Pro IOS",
    code: "pro_ios",
    price: 49000,
    original_price: 299000,
    badge: "BEST SELLER",
    description:
      "Gói Locket Gold Pro VIP cao cấp nhất dành cho thiết bị iOS, sở hữu trọn đời.",
    duration_days: 0,
    os: "ios",
    device_count: 1,
    features: [
      "Mở khóa Locket Gold",
      "YouTube Premium (Không quảng cáo + PiP)",
      "Spotify Premium (Nghe nhạc chất lượng cao)",
      "Không quảng cáo",
      "Upload ảnh từ thư viện",
      "Quay video Lockets 60s",
      "Xem những ai đã xem Lockets của bạn",
      "Thay đổi icon Locket",
      "Mở khóa giới hạn bạn bè",
      "Bảo hành đến website còn hoạt động",
    ],
  },
  {
    id: 9,
    name: "Locket Gold Android",
    code: "android_vip",
    price: 109000,
    original_price: 199000,
    badge: "BEST SELLER",
    description: "Gói Locket Gold cao cấp vĩnh viễn dành cho điện thoại Android.",
    duration_days: 0,
    os: "android",
    device_count: 1,
    features: [
      "Mở khóa Locket Gold",
      "Không quảng cáo",
      "Upload ảnh từ thư viện+videos",
      "Quay video Lockets vô hạn time",
      "Xem những ai đã xem Lockets của bạn",
      "Thay đổi icon Locket",
      "Mở khóa giới hạn bạn bè",
      "Bảo hành 1 năm",
    ],
  },
  {
    id: 17,
    name: "Locket Gold Basic Android",
    code: "android_basic",
    price: 39000,
    original_price: 149000,
    badge: "ANDROID 1 NĂM",
    description:
      "Gói Locket Gold Basic dành cho điện thoại Android thời hạn 1 năm, giá tiết kiệm.",
    duration_days: 365,
    os: "android",
    device_count: 1,
    features: [
      "Mở khóa Locket Gold 1 năm",
      "Không quảng cáo",
      "Upload ảnh thư viện & video 30s",
      "Xem những ai đã xem Lockets của bạn",
      "Mở khóa icon & giới hạn bạn bè",
      "Bảo hành 1 năm",
    ],
  },
  {
    id: 11,
    name: "Combo 2 Máy Locket Gold Pro",
    code: "combo_2_pro",
    price: 79000,
    original_price: 298000,
    badge: "TIẾT KIỆM 19K",
    description:
      "Combo 2 thiết bị Locket Gold Pro VIP (iOS & Android) vĩnh viễn — chỉ 39.500đ/máy, tiết kiệm 19.000đ.",
    duration_days: 0,
    os: "both",
    device_count: 2,
    features: [
      "Kích hoạt 2 tài khoản / máy Locket Gold",
      "YouTube Premium (Không quảng cáo + PiP)",
      "Spotify Premium (Nghe nhạc chất lượng cao)",
      "Sở hữu vĩnh viễn không giới hạn",
      "Không quảng cáo",
      "Upload ảnh thư viện & video 30s",
      "Xem ai đã xem locket",
      "Mở khóa icon & bạn bè",
      "Bảo hành trọn đời website",
    ],
  },
  {
    id: 12,
    name: "Combo 3 Máy Locket Gold Pro",
    code: "combo_3_pro",
    price: 109000,
    original_price: 447000,
    badge: "TIẾT KIỆM 38K",
    description:
      "Combo 3 thiết bị Locket Gold Pro VIP (iOS & Android) vĩnh viễn — chỉ 36.300đ/máy, tiết kiệm 38.000đ.",
    duration_days: 0,
    os: "both",
    device_count: 3,
    features: [
      "Kích hoạt 3 tài khoản / máy Locket Gold",
      "YouTube Premium (Không quảng cáo + PiP)",
      "Spotify Premium (Nghe nhạc chất lượng cao)",
      "Sở hữu vĩnh viễn không giới hạn",
      "Không quảng cáo",
      "Upload ảnh thư viện & video 30s",
      "Xem ai đã xem locket",
      "Mở khóa icon & bạn bè",
      "Bảo hành trọn đời website",
    ],
  },
];

interface IconTheme {
  name: string;
  bg: string;
  heart: string;
  stroke?: string;
  cls?: string;
}

const ICONS: IconTheme[] = [
  { name: "Gold Classic", bg: "#f0a800", heart: "#c47d00" },
  {
    name: "Gold Metallic",
    bg: "linear-gradient(145deg,#e8c535,#c9a000,#a07800)",
    heart: "#111",
  },
  { name: "Sky Blue", bg: "#4ec9e8", heart: "#fff", stroke: "#111" },
  { name: "Hot Pink", bg: "#f04b8f", heart: "#ffd6e8", stroke: "#111" },
  { name: "Purple Dream", bg: "#7c4dcc", heart: "#f0e6ff", stroke: "#111" },
  { name: "Warm Yellow", bg: "#f5a800", heart: "#fff9e6", stroke: "#111" },
  { name: "Daisy Red", bg: "#e8564e", heart: "#7a1a14", cls: "floral-bg" },
  {
    name: "Gem Candy",
    bg: "linear-gradient(135deg,#8ecaff,#9b7fe8,#c084fc,#4f7fe0)",
    heart: "#fff",
  },
];

interface VipApp {
  id: string;
  name: string;
  short: string;
  badge: string;
  icon: string;
  desc: string;
}

const VIP_APPS: VipApp[] = [
  {
    id: "locket",
    name: "Locket Gold",
    short: "Locket Gold",
    badge: "GOLD FULL",
    icon: "/images/apps/locket.png",
    desc: "Quay video 60s · Up thư viện 30s · 277 Filter AI & Photobooth · Mở sẵn toàn bộ quyền VIP.",
  },
  {
    id: "spotify",
    name: "Spotify Premium",
    short: "Spotify",
    badge: "PREMIUM",
    icon: "/images/apps/spotify.png",
    desc: "Chọn bài tùy thích · Tua & chuyển bài vô hạn · Chặn quảng cáo & chống nhảy bài.",
  },
  {
    id: "youtube",
    name: "YouTube Premium",
    short: "YouTube",
    badge: "NO-ADS + PiP",
    icon: "/images/apps/youtube.png",
    desc: "Chặn 100% quảng cáo video & Shorts · Phát nhạc nền tắt màn hình · Cửa sổ nổi PiP.",
  },
  {
    id: "soundcloud",
    name: "SoundCloud Go+",
    short: "SoundCloud",
    badge: "GO+ VIP",
    icon: "/images/apps/soundcloud.png",
    desc: "Mở khóa bài hát Go+ · Chặn quảng cáo âm thanh · Bỏ giới hạn preview 30 giây.",
  },
  {
    id: "picsart",
    name: "PicsArt Gold",
    short: "PicsArt",
    badge: "GOLD VIP",
    icon: "/images/apps/picsart.png",
    desc: "Mở khóa toàn bộ nhãn dán, font chữ, bộ lọc màu Gold & công cụ chỉnh ảnh chuyên sâu.",
  },
  {
    id: "truecaller",
    name: "TrueCaller Gold",
    short: "TrueCaller",
    badge: "GOLD",
    icon: "/images/apps/truecaller.png",
    desc: "Nhận diện số lạ, chặn cuộc gọi rác tự động, xem ai đã xem hồ sơ & tắt quảng cáo.",
  },
  {
    id: "camscanner",
    name: "CamScanner SVIP",
    short: "CamScanner",
    badge: "SVIP",
    icon: "/images/apps/camscanner.png",
    desc: "Scan tài liệu HD không watermark · Chuyển ảnh sang Word/Excel/OCR không giới hạn.",
  },
  {
    id: "vsco",
    name: "VSCO Pro",
    short: "VSCO Pro",
    badge: "PRO",
    icon: "/images/apps/vsco.png",
    desc: "Mở khóa toàn bộ 200+ Preset màu film huyền thoại & chỉnh sửa video chuyên nghiệp.",
  },
  {
    id: "ilovepdf",
    name: "iLovePDF Premium",
    short: "iLovePDF",
    badge: "PREMIUM",
    icon: "/images/apps/ilovepdf.png",
    desc: "Nén, ghép, tách, ký số và chuyển đổi file PDF sang Office không giới hạn dung lượng.",
  },
  {
    id: "vn",
    name: "VN & Flow Pro",
    short: "VN & Flow",
    badge: "PRO",
    icon: "/images/apps/vn.png",
    desc: "Dựng video 4K không giới hạn dự án · Mở khóa hiệu ứng chuyển cảnh, LUT & font Pro.",
  },
  {
    id: "snow",
    name: "Snow VIP",
    short: "Snow VIP",
    badge: "VIP",
    icon: "/images/apps/snow.png",
    desc: "Mở khóa toàn bộ filter làm đẹp, sticker AR, chỉnh dáng & hiệu ứng AI độc quyền.",
  },
  {
    id: "prism",
    name: "Prism Plus",
    short: "Prism Plus",
    badge: "PLUS",
    icon: "/images/apps/prism.png",
    desc: "Livestream đa nền tảng sắc nét · Bỏ watermark Prism & mở khóa toàn bộ hiệu ứng.",
  },
  {
    id: "duolingo",
    name: "Duolingo Max",
    short: "Duolingo",
    badge: "MAX VIP",
    icon: "/images/apps/duolingo.png?v=2",
    desc: "Mở khóa gói Duolingo Max · Học không giới hạn trái tim, không quảng cáo & luyện tập AI.",
  },
  {
    id: "alightmotion",
    name: "Alight Motion Pro",
    short: "Alight Motion",
    badge: "PRO",
    icon: "/images/apps/alightmotion.png?v=2",
    desc: "Xuất video không watermark · Mở khóa toàn bộ hiệu ứng, chuyển động nâng cao & layer Pro.",
  },
  {
    id: "wink",
    name: "Wink VIP",
    short: "Wink VIP",
    badge: "VIP",
    icon: "/images/apps/wink.png?v=2",
    desc: "Làm nét video AI HD/4K · Mở khóa toàn bộ công cụ chỉnh sửa chân dung & hiệu ứng VIP.",
  },
  {
    id: "kinemaster",
    name: "KineMaster Premium",
    short: "KineMaster",
    badge: "PREMIUM",
    icon: "/images/apps/kinemaster.png?v=2",
    desc: "Chỉnh sửa video chuyên nghiệp không watermark · Mở khóa kho hiệu ứng & tài nguyên Premium.",
  },
  {
    id: "beautyplus",
    name: "BeautyPlus VIP",
    short: "BeautyPlus",
    badge: "VIP",
    icon: "/images/apps/beautyplus.png?v=2",
    desc: "Mở khóa toàn bộ bộ lọc làm đẹp, công cụ trang điểm AR, xóa phông & chỉnh dáng VIP.",
  },
  {
    id: "xingtu",
    name: "Xingtu VIP (醒图)",
    short: "Xingtu VIP",
    badge: "VIP",
    icon: "/images/apps/xingtu.png?v=2",
    desc: "Mở khóa toàn bộ bộ lọc màu, công cụ chỉnh sửa chân dung AI, makeup & mẫu ghép ảnh VIP.",
  },
  {
    id: "meitu",
    name: "Meitu SVIP (美图秀秀)",
    short: "Meitu SVIP",
    badge: "SVIP",
    icon: "/images/apps/meitu.png?v=2",
    desc: "Mở khóa Meitu SVIP trọn bộ: làm đẹp AI, xóa vật thể, phục chế ảnh nét & tài nguyên không giới hạn.",
  },
];

interface FriendItem {
  name: string;
  avatar: string;
}

const FRIENDS: FriendItem[] = [
  { name: "Gia Huy", avatar: "/assets/locket_official/assets/hero/hero-5.webp" },
  { name: "Minh Anh", avatar: "/assets/locket_official/assets/hero/hero-7.webp" },
  { name: "Bảo Ngọc", avatar: "/assets/locket_official/assets/hero/hero-8.webp" },
  { name: "Thảo Vy", avatar: "/assets/locket_official/assets/hero/hero-9.webp" },
];

function fmtVnd(n: number): string {
  return Number(n || 0).toLocaleString("vi-VN") + "đ";
}

function getDur(p: SitePackage): string {
  const dev = Number(p.device_count || 1);
  const d = Number(p.duration_days || 0);
  if (dev > 1) return `Vĩnh viễn (${dev} Máy)`;
  if (d >= 365) return `${Math.round(d / 365)} Năm`;
  if (d > 0) return `${d} Ngày`;
  return "Vĩnh viễn";
}

export function LocketGoldHome() {
  // Top announcement bar
  const [ctvBarClosed, setCtvBarClosed] = useState(false);

  // Header scroll state & mobile nav
  const [isHeroTop, setIsHeroTop] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Hero UID checker
  const [heroUidInput, setHeroUidInput] = useState("");
  const [heroChecking, setHeroChecking] = useState(false);
  const [heroUidErr, setHeroUidErr] = useState("");

  // Promo poster carousel
  const [promoSlide, setPromoSlide] = useState(0);
  const carouselBoxRef = useRef<HTMLDivElement | null>(null);
  const [dragDeltaPct, setDragDeltaPct] = useState(0);
  const [isDraggingPromo, setIsDraggingPromo] = useState(false);
  const dragStartRef = useRef<number>(0);
  const didSwipeRef = useRef<boolean>(false);

  // Pricing filter
  const [planFilter, setPlanFilter] = useState<"all" | "ios" | "android" | "combo">("all");

  // Privacy demo
  const [privMode, setPrivMode] = useState<"private" | "all" | "select">("select");
  const [selectedFriends, setSelectedFriends] = useState<string[]>([
    "Gia Huy",
    "Bảo Ngọc",
    "Thảo Vy",
  ]);

  // 3D Icon Switcher
  const [selectedIconIdx, setSelectedIconIdx] = useState<number>(7);
  const [iconChangedOnce, setIconChangedOnce] = useState<boolean>(false);
  const [isIconFlipping, setIsIconFlipping] = useState<boolean>(false);

  // 19 App VIP Ecosystem
  const [selectedAppId, setSelectedAppId] = useState<string>("locket");

  // 3D Live Agent Office embed
  const [officeOpen, setOfficeOpen] = useState<boolean>(false);
  const [officeLoaded, setOfficeLoaded] = useState<boolean>(false);
  const officeIframeRef = useRef<HTMLIFrameElement | null>(null);

  // Floating Video Guide Modal
  const [guideVideoOpen, setGuideVideoOpen] = useState<boolean>(false);
  const guideVideoRef = useRef<HTMLVideoElement | null>(null);

  // Precheck / Checkout Modal (also available if triggered)
  const [checkoutPlan, setCheckoutPlan] = useState<SitePackage | null>(null);
  const [voucherCode, setVoucherCode] = useState("");
  const [voucherChecking, setVoucherChecking] = useState(false);
  const [voucherMsg, setVoucherMsg] = useState("");
  const [agreePolicy, setAgreePolicy] = useState(true);
  const [orderUidInputs, setOrderUidInputs] = useState<string[]>([""]);
  const [orderSlotStatus, setOrderSlotStatus] = useState<
    Record<number, { state: "clear" | "loading" | "err"; err?: string }>
  >({});
  const [precheckErr, setPrecheckErr] = useState("");
  const [submittingOrder, setSubmittingOrder] = useState(false);

  // On mount: check sessionStorage + fire initial API calls (/api/me, /api/public/site-config) which return 404 as requested
  useEffect(() => {
    try {
      if (sessionStorage.getItem("lg_ctv_bar_closed") === "1") {
        setCtvBarClosed(true);
      }
    } catch {
      // ignore
    }

    fetch("/api/me").catch(() => {});
    fetch("/api/public/site-config").catch(() => {});
  }, []);

  // Scroll listener for sticky header
  useEffect(() => {
    const onScroll = () => {
      setIsHeroTop(window.scrollY < 180);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape key closes guide video modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeGuideVideo();
        setCheckoutPlan(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Promo carousel auto-advance
  useEffect(() => {
    if (isDraggingPromo) return;
    const timer = setInterval(() => {
      setPromoSlide((prev) => (prev + 1) % 2);
    }, 6500);
    return () => clearInterval(timer);
  }, [isDraggingPromo, promoSlide]);

  const handleCloseCtvBar = () => {
    setCtvBarClosed(true);
    try {
      sessionStorage.setItem("lg_ctv_bar_closed", "1");
    } catch {
      // ignore
    }
  };

  // Hero UID check -> calls POST /api/resolve-uid (returns 404)
  const heroCheckUid = async () => {
    const val = heroUidInput.trim();
    setHeroUidErr("");
    if (!val) {
      setHeroUidErr("Nhập Username hoặc link Locket trước nhé!");
      return;
    }
    setHeroChecking(true);
    try {
      const r = await fetch("/api/resolve-uid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ link: val }),
      });
      if (!r.ok) {
        setHeroUidErr(
          "Không tìm thấy UID tài khoản Locket. Vui lòng kiểm tra lại link hoặc đổi link mời khác!"
        );
        return;
      }
      const d = (await r.json()) as { ok?: boolean; error?: string };
      if (!d.ok) {
        setHeroUidErr(
          d.error ||
            "Không tìm thấy UID tài khoản Locket. Vui lòng kiểm tra lại link hoặc đổi link mời khác!"
        );
      }
    } catch {
      setHeroUidErr("Lỗi kết nối, vui lòng thử lại.");
    } finally {
      setHeroChecking(false);
    }
  };

  // Promo carousel drag/swipe handlers
  const handlePromoDragStart = (clientX: number) => {
    setIsDraggingPromo(true);
    didSwipeRef.current = false;
    dragStartRef.current = clientX;
    setDragDeltaPct(0);
  };

  const handlePromoDragMove = (clientX: number) => {
    if (!isDraggingPromo) return;
    const deltaX = clientX - dragStartRef.current;
    if (Math.abs(deltaX) > 8) didSwipeRef.current = true;
    const width = Math.max(carouselBoxRef.current?.clientWidth || 1, 1);
    setDragDeltaPct((deltaX / width) * 100);
  };

  const handlePromoDragEnd = (clientX?: number) => {
    if (!isDraggingPromo) return;
    const width = Math.max(carouselBoxRef.current?.clientWidth || 1, 1);
    const deltaX =
      typeof clientX === "number"
        ? clientX - dragStartRef.current
        : (dragDeltaPct / 100) * width;
    const threshold = Math.min(width * 0.16, 70);
    if (deltaX < -threshold) {
      setPromoSlide((prev) => (prev + 1) % 2);
    } else if (deltaX > threshold) {
      setPromoSlide((prev) => (prev - 1 + 2) % 2);
    }
    setIsDraggingPromo(false);
    setDragDeltaPct(0);
  };

  // Filtered packages
  const filteredPackages = SITE_PACKAGES.filter((p) => {
    const dev = Number(p.device_count || 1);
    const os = (p.os || "ios").toLowerCase();
    if (planFilter === "all") return true;
    if (planFilter === "combo") return dev > 1 || (p.code || "").includes("combo");
    if (planFilter === "android") return os === "android" || os === "both";
    if (planFilter === "ios") return (os === "ios" || os === "both") && dev <= 1;
    return true;
  });

  // Open checkout modal on clicking "Kích hoạt ngay"
  const openPayment = (pkg: SitePackage) => {
    const devCnt = Math.max(1, Number(pkg.device_count || 1));
    setCheckoutPlan(pkg);
    setVoucherCode("");
    setVoucherMsg("");
    setPrecheckErr("");
    setOrderUidInputs(Array(devCnt).fill(""));
    setOrderSlotStatus({});
  };

  // Auto-resolve slot UID in checkout modal (calls POST /api/resolve-uid -> 404)
  const resolveSlotUid = async (slotIndex: number, rawValue: string) => {
    const raw = rawValue.trim();
    if (!raw || raw.length < 2) {
      setOrderSlotStatus((prev) => ({ ...prev, [slotIndex]: { state: "clear" } }));
      return;
    }
    setOrderSlotStatus((prev) => ({ ...prev, [slotIndex]: { state: "loading" } }));
    try {
      const r = await fetch("/api/resolve-uid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ link: raw }),
      });
      if (!r.ok) {
        setOrderSlotStatus((prev) => ({
          ...prev,
          [slotIndex]: {
            state: "err",
            err: "Không tìm thấy tài khoản Locket.",
          },
        }));
        return;
      }
      const d = (await r.json()) as { ok?: boolean; error?: string };
      if (!d.ok) {
        setOrderSlotStatus((prev) => ({
          ...prev,
          [slotIndex]: {
            state: "err",
            err: d.error || "Không tìm thấy tài khoản Locket.",
          },
        }));
      }
    } catch {
      setOrderSlotStatus((prev) => ({
        ...prev,
        [slotIndex]: { state: "err", err: "Lỗi kết nối máy chủ." },
      }));
    }
  };

  const applyVoucher = async () => {
    if (!voucherCode.trim() || !checkoutPlan) return;
    setVoucherChecking(true);
    setVoucherMsg("");
    try {
      const r = await fetch("/api/voucher/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: voucherCode.trim(),
          plan_id: checkoutPlan.code,
          amount: checkoutPlan.price,
        }),
      });
      if (!r.ok) {
        setVoucherMsg("Mã giảm giá không hợp lệ (404).");
        return;
      }
      const d = (await r.json()) as { message?: string; error?: string };
      setVoucherMsg(d.message || d.error || "Mã giảm giá không hợp lệ.");
    } catch {
      setVoucherMsg("Lỗi kiểm tra mã.");
    } finally {
      setVoucherChecking(false);
    }
  };

  const submitOrder = async () => {
    if (!checkoutPlan) return;
    setPrecheckErr("");
    if (!agreePolicy) {
      setPrecheckErr("Vui lòng tích đồng ý với điều khoản của website!");
      return;
    }
    const devCnt = Math.max(1, Number(checkoutPlan.device_count || 1));
    const filled = orderUidInputs.map((v) => v.trim()).filter(Boolean);
    if (filled.length < devCnt) {
      setPrecheckErr(`Vui lòng nhập đủ ${devCnt} Username Locket!`);
      return;
    }
    setSubmittingOrder(true);
    try {
      const r = await fetch("/api/resolve-uid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ link: filled[0] }),
      });
      if (!r.ok) {
        throw new Error("Không tìm thấy tài khoản: " + filled[0]);
      }
      await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: filled[0],
          package: checkoutPlan.name,
          amount: checkoutPlan.price,
        }),
      });
      throw new Error("Lỗi tạo đơn hàng (404).");
    } catch (e: unknown) {
      setPrecheckErr(e instanceof Error ? e.message : "Có lỗi xảy ra.");
    } finally {
      setSubmittingOrder(false);
    }
  };

  // Privacy demo handlers
  const handleSelectPrivMode = (mode: "private" | "all" | "select") => {
    setPrivMode(mode);
    if (mode === "private") {
      setSelectedFriends([]);
    } else if (mode === "all") {
      setSelectedFriends(FRIENDS.map((f) => f.name));
    } else if (mode === "select" && selectedFriends.length === 0) {
      setSelectedFriends(["Gia Huy", "Bảo Ngọc", "Thảo Vy"]);
    }
  };

  const handleToggleFriend = (name: string) => {
    setPrivMode("select");
    setSelectedFriends((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]
    );
  };

  const getPrivPhonePillText = () => {
    if (privMode === "private") return "🔒 Riêng tư";
    if (privMode === "all") return "Tất cả bạn bè";
    return selectedFriends.length
      ? `${selectedFriends.length} người bạn`
      : "Chưa chọn ai";
  };

  const getPrivCaptionText = () => {
    if (privMode === "private") {
      return "Chỉ mình bạn thấy ảnh này. Bạn bè sẽ không thấy (Đặc quyền Gold).";
    }
    if (privMode === "all") {
      return "Tất cả bạn bè trong danh sách của bạn đều thấy ảnh này.";
    }
    if (selectedFriends.length === 0) {
      return "Chạm vào bạn bè để chọn người xem.";
    }
    if (selectedFriends.length === 1) {
      return `Chỉ ${selectedFriends[0]} thấy ảnh này.`;
    }
    return `Chỉ ${selectedFriends.slice(0, -1).join(", ")} và ${
      selectedFriends[selectedFriends.length - 1]
    } thấy ảnh này.`;
  };

  // 3D Icon Switcher handler
  const handleSelectIcon = (idx: number) => {
    setSelectedIconIdx(idx);
    setIconChangedOnce(true);
    setIsIconFlipping(false);
    setTimeout(() => {
      setIsIconFlipping(true);
      setTimeout(() => setIsIconFlipping(false), 460);
    }, 10);
  };

  const activeIcon = ICONS[selectedIconIdx] || ICONS[7];
  const activeVipApp = VIP_APPS.find((a) => a.id === selectedAppId) || VIP_APPS[0];

  // Toggle 3D Office preview
  const toggleOfficePreview = () => {
    if (!officeOpen) {
      setOfficeLoaded(true);
      setOfficeOpen(true);
      try {
        officeIframeRef.current?.contentWindow?.postMessage("office:resume", "*");
      } catch {
        // ignore
      }
    } else {
      setOfficeOpen(false);
      try {
        officeIframeRef.current?.contentWindow?.postMessage("office:pause", "*");
      } catch {
        // ignore
      }
    }
  };

  // Video Guide modal
  const openGuideVideo = () => {
    setGuideVideoOpen(true);
    setTimeout(() => {
      try {
        guideVideoRef.current?.play().catch(() => {});
      } catch {
        // ignore
      }
    }, 50);
  };

  const closeGuideVideo = () => {
    try {
      guideVideoRef.current?.pause();
    } catch {
      // ignore
    }
    setGuideVideoOpen(false);
  };

  return (
    <>
      {/* ==================== SMALL CTV ANNOUNCEMENT BAR ==================== */}
      {!ctvBarClosed && (
        <div
          id="lgCtvTopBar"
          className="relative z-40 bg-gradient-to-r from-[#1A1200] via-[#2b1d04] to-[#1A1200] text-[#FFFBF1] border-b border-[#FFB800]/30"
        >
          <div className="lg-container py-2 px-3 flex items-center justify-center gap-2 sm:gap-3 text-[11.5px] sm:text-[12.5px] font-bold pr-9">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFB800] text-[#1A1200] text-[10px] font-black uppercase tracking-wide shrink-0">
              👑 CTV
            </span>
            <span className="truncate sm:whitespace-normal text-[#FFF6DC]">
              Tuyển Cộng Tác Viên &amp; Đại Lý — Chiết khấu cao, xuất tới{" "}
              <strong className="text-[#FFE091]">50 key/lần</strong> tự động 3s
            </span>
            <a
              href="https://locketgold.sbs/ctv"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFE091] hover:bg-[#FFB800] text-[#1A1200] text-[11px] font-black no-underline transition shrink-0"
            >
              <span>Xem ngay</span>
              <span>→</span>
            </a>
            <button
              type="button"
              onClick={handleCloseCtvBar}
              aria-label="Đóng thông báo"
              className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 text-[#FFE091] text-[11px] font-black flex items-center justify-center border-0 cursor-pointer transition"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* ==================== STICKY MINIMAL HEADER (LOCKET.COM STYLE) ==================== */}
      <header id="lgHeader" className={`lg-nav ${isHeroTop ? "is-hero-top" : ""}`}>
        <div className="lg-container h-16 flex items-center justify-between gap-3">
          <a href="/" className="flex items-center gap-2.5 no-underline shrink-0">
            <img
              src="/assets/locket_official/favicon.svg"
              alt="Locket Gold"
              className="w-9 h-9 rounded-[11px] shadow-sm"
            />
            <span className="font-bold text-[19px] tracking-tight text-[#1A1200]">
              Locket <span className="text-[#B47800]">Gold</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1 text-[14px] font-semibold text-[#1A1200]/80">
            <a
              href="#pricing"
              className="px-3.5 py-2 rounded-full hover:bg-black/5 hover:text-[#1A1200] transition"
            >
              Bảng giá
            </a>
            <a
              href="/celebrity"
              className="px-3.5 py-2 rounded-full hover:bg-black/5 hover:text-[#1A1200] transition"
            >
              Săn Celeb
            </a>
            <a
              href="/guide"
              className="px-3.5 py-2 rounded-full hover:bg-black/5 hover:text-[#1A1200] transition"
            >
              Hướng dẫn
            </a>
            <a
              href="/ai-studio"
              className="px-3.5 py-2 rounded-full hover:bg-black/5 hover:text-[#1A1200] transition"
            >
              AI Studio
            </a>
            <a
              href="/store"
              className="px-3.5 py-2 rounded-full hover:bg-black/5 hover:text-[#1A1200] transition"
            >
              Cửa hàng
            </a>
            <a
              href="/contact"
              className="px-3.5 py-2 rounded-full hover:bg-black/5 hover:text-[#1A1200] transition"
            >
              Hỗ trợ
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#pricing"
              className="hidden sm:inline-flex lg-btn-ink px-4 py-2 text-[13px]"
            >
              Mua Gold
            </a>
            <a
              href="/login"
              className="hidden md:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13px] font-bold bg-white/80 hover:bg-white text-[#1A1200] border border-black/10 transition no-underline"
            >
              Đăng nhập
            </a>
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              className="md:hidden w-10 h-10 rounded-full bg-white/75 border border-black/10 flex items-center justify-center text-[#1A1200] cursor-pointer"
              aria-label="Menu"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobileNav"
          className={`${
            mobileNavOpen ? "" : "hidden"
          } md:hidden bg-[#FFFBF1] border-t border-black/10 px-5 py-4 space-y-2.5`}
        >
          <div className="grid grid-cols-2 gap-2 text-[13px] font-bold">
            <a
              href="#pricing"
              onClick={() => setMobileNavOpen(false)}
              className="px-3.5 py-2.5 rounded-2xl bg-white border border-black/5 text-[#1A1200]"
            >
              Bảng giá VIP
            </a>
            <a
              href="/celebrity"
              className="px-3.5 py-2.5 rounded-2xl bg-white border border-black/5 text-[#1A1200]"
            >
              Săn Celeb
            </a>
            <a
              href="/guide"
              className="px-3.5 py-2.5 rounded-2xl bg-white border border-black/5 text-[#1A1200]"
            >
              Hướng dẫn cài
            </a>
            <a
              href="/ai-studio"
              className="px-3.5 py-2.5 rounded-2xl bg-white border border-black/5 text-[#1A1200]"
            >
              AI Studio
            </a>
            <a
              href="/store"
              className="px-3.5 py-2.5 rounded-2xl bg-white border border-black/5 text-[#1A1200]"
            >
              Cửa hàng
            </a>
            <a
              href="https://zalo.me/g/tffozobon0lj7ythtim2"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2.5 rounded-2xl bg-white border border-black/5 text-[#0284C7]"
            >
              Zalo Hỗ trợ
            </a>
          </div>
          <a
            href="/login"
            className="block w-full text-center px-4 py-3 rounded-2xl bg-[#1A1200] text-white font-bold text-sm no-underline"
          >
            Đăng nhập / Quản lý gói
          </a>
        </div>
      </header>

      <main>
        {/* ==================== 1. HERO (SUNLIT GOLD #FFE091 — OFFICIAL LOCKET.COM VIBE) ==================== */}
        <section
          className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24"
          style={{
            background:
              "linear-gradient(180deg, #FFE091 0%, #FFEBB3 68%, #FFFBF1 100%)",
          }}
        >
          <div className="lg-container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6 text-center lg:text-left space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-black/10 text-[12px] font-bold text-[#1A1200] shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Tự động 24/7 • Không cần iCloud • Kích hoạt trong 5 giây
                </div>

                <h1
                  id="heroWaveTitle"
                  className="text-[38px] sm:text-[52px] lg:text-[58px] font-extrabold tracking-[-0.03em] leading-[1.12] text-[#1A1200]"
                >
                  <span
                    className="lg-hero-word"
                    style={{ "--w": 0 } as React.CSSProperties}
                  >
                    Locket
                  </span>{" "}
                  <span
                    className="lg-hero-word"
                    style={{ "--w": 1 } as React.CSSProperties}
                  >
                    Gold.
                  </span>
                  <br />
                  <span
                    className="lg-hero-word"
                    style={{ "--w": 2 } as React.CSSProperties}
                  >
                    Chỉ
                  </span>{" "}
                  <span
                    className="lg-hero-word"
                    style={{ "--w": 3 } as React.CSSProperties}
                  >
                    với
                  </span>{" "}
                  <span
                    className="lg-hero-word text-[#9A6700]"
                    style={{ "--w": 4 } as React.CSSProperties}
                  >
                    Username.
                  </span>
                </h1>

                <p className="text-[16px] sm:text-[18px] text-[#4A3B18] leading-relaxed max-w-lg mx-auto lg:mx-0 font-medium">
                  Mở khóa quay video 60s, up ảnh thư viện, full icon &amp; filter độc
                  quyền. Tặng kèm miễn phí{" "}
                  <strong className="text-[#1A1200]">Spotify Premium</strong> &amp;{" "}
                  <strong className="text-[#1A1200]">YouTube Premium</strong>.
                </p>

                {/* Instant Username Checker */}
                <div className="bg-white/90 backdrop-blur-md p-2 rounded-[22px] border border-black/10 shadow-[0_14px_34px_-12px_rgba(26,18,0,0.16)] max-w-lg mx-auto lg:mx-0">
                  <div className="flex items-center gap-2">
                    <input
                      id="heroUidInput"
                      type="text"
                      value={heroUidInput}
                      onChange={(e) => setHeroUidInput(e.target.value)}
                      placeholder="Nhập @username hoặc link locket.cam/..."
                      onKeyDown={(e) => {
                        if (e.key === "Enter") heroCheckUid();
                      }}
                      className="flex-1 px-4 py-3 bg-transparent text-[#1A1200] placeholder-[#8A7B5B] text-[14px] font-semibold outline-none min-w-0"
                    />
                    <button
                      type="button"
                      id="heroCheckBtn"
                      disabled={heroChecking}
                      onClick={heroCheckUid}
                      className="lg-btn-ink px-5 py-3 text-[13.5px] shrink-0"
                    >
                      {heroChecking ? "Đang quét..." : "Quét nick"}
                    </button>
                  </div>
                  {heroUidErr && (
                    <div
                      id="heroUidErr"
                      className="px-3 pb-2 pt-1 text-left text-[12px] font-bold text-rose-600"
                    >
                      {heroUidErr}
                    </div>
                  )}
                </div>

                {/* Primary CTA Row */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                  <a href="#pricing" className="lg-btn-ink px-7 py-3.5 text-[15px]">
                    Xem bảng giá (từ 29K) →
                  </a>
                  <a href="/guide" className="lg-btn-ghost px-6 py-3.5 text-[14.5px]">
                    Hướng dẫn cài 1 chạm
                  </a>
                </div>

                {/* Clean 3K Trust Row */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-[12.5px] font-bold text-[#4A3B18] pt-1">
                  <span>✓ Không cần iCloud</span>
                  <span>✓ Không cần mật khẩu</span>
                  <span>✓ Kích hoạt tự động 5s</span>
                </div>
              </div>

              {/* Right Visual: Official Locket.com Animated Widget Loop + Floating Official Stickers */}
              <div className="lg:col-span-6 relative flex justify-center">
                <div className="relative w-full max-w-[460px]">
                  <img
                    src="/assets/locket_official/assets/ambassadors/bits/locket-gold-member.png"
                    alt="Locket Gold Member"
                    className="lg-float hidden sm:block absolute -top-6 -left-6 w-28 z-20 drop-shadow-lg pointer-events-none"
                    style={{ "--r": "-6deg" } as React.CSSProperties}
                  />
                  <img
                    src="/assets/locket_official/assets/ambassadors/bits/pill-gold.png"
                    alt="Gold Pill"
                    className="lg-float-slow hidden sm:block absolute -bottom-4 -right-4 w-24 z-20 drop-shadow-lg pointer-events-none"
                    style={{ "--r": "5deg" } as React.CSSProperties}
                  />

                  <div className="rounded-[32px] overflow-hidden bg-[#1A1200] p-2.5 shadow-[0_32px_70px_-18px_rgba(26,18,0,0.34)] border border-black/15">
                    <div className="rounded-[24px] overflow-hidden bg-black relative">
                      <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        poster="/assets/locket_official/assets/og-index.jpg"
                        className="w-full h-auto block"
                      >
                        <source
                          src="/assets/locket_official/assets/og-index.mp4"
                          type="video/mp4"
                        />
                        <img
                          src="/assets/locket_official/assets/og-index.gif"
                          alt="Locket Widget Animation"
                          className="w-full h-auto block"
                        />
                      </video>
                    </div>
                    <div className="px-3 pt-3 pb-1.5 flex items-center justify-between text-white text-[12px] font-bold">
                      <div className="flex items-center gap-2">
                        <img
                          src="/assets/locket_official/assets/ambassadors/bits/emoji-gold-heart.png"
                          alt=""
                          className="w-5 h-5 object-contain"
                        />
                        <span>Locket Gold + Spotify + YouTube</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFB800] text-[#1A1200] text-[10.5px] font-extrabold">
                        3-IN-1
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 1.5. STUDIO PROMO POSTER CAROUSEL ==================== */}
        <section className="pt-2 pb-6 sm:pt-4 sm:pb-10">
          <div className="lg-container">
            <div
              id="promoPosterCarousel"
              ref={carouselBoxRef}
              onTouchStart={(e) => {
                if (e.touches.length === 1) handlePromoDragStart(e.touches[0].clientX);
              }}
              onTouchMove={(e) => {
                if (e.touches.length === 1) handlePromoDragMove(e.touches[0].clientX);
              }}
              onTouchEnd={() => handlePromoDragEnd()}
              onTouchCancel={() => handlePromoDragEnd()}
              onMouseDown={(e) => {
                if (e.button === 0) handlePromoDragStart(e.clientX);
              }}
              onMouseMove={(e) => handlePromoDragMove(e.clientX)}
              onMouseUp={(e) => handlePromoDragEnd(e.clientX)}
              onMouseLeave={() => {
                if (isDraggingPromo) handlePromoDragEnd();
              }}
              className="relative overflow-hidden rounded-[26px] sm:rounded-[32px] border border-[#FFB800]/45 shadow-[0_24px_60px_-20px_rgba(26,18,0,0.42)] bg-[#090806] select-none"
              style={{ touchAction: "pan-y" }}
            >
              <div
                id="promoPosterTrack"
                className="flex transition-transform duration-500 ease-out will-change-transform"
                style={{
                  transform: `translate3d(${
                    -promoSlide * 100 + dragDeltaPct
                  }%, 0, 0)`,
                  transition: isDraggingPromo
                    ? "none"
                    : "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <a
                  href="#pricing"
                  draggable={false}
                  onClick={(e) => {
                    if (didSwipeRef.current) {
                      e.preventDefault();
                      didSwipeRef.current = false;
                    }
                  }}
                  className="promo-slide w-full shrink-0 block no-underline"
                >
                  <img
                    src="/images/promo-banner-3in1.jpg?v=20261122"
                    alt="Combo 3-in-1 VIP Locket Gold + Tặng Free Spotify & YouTube Premium — Chỉ từ 29.000đ"
                    draggable={false}
                    loading="eager"
                    className="w-full h-auto block object-cover pointer-events-none"
                  />
                </a>
                <a
                  href="/cdk"
                  draggable={false}
                  onClick={(e) => {
                    if (didSwipeRef.current) {
                      e.preventDefault();
                      didSwipeRef.current = false;
                    }
                  }}
                  className="promo-slide w-full shrink-0 block no-underline"
                >
                  <img
                    src="/images/promo-banner-ctv.jpg?v=20261122"
                    alt="Tuyển CTV & Đại Lý Locket Gold — Giá Sỉ Tận Gốc • Xuất Key Tự Động 3S"
                    draggable={false}
                    loading="eager"
                    className="w-full h-auto block object-cover pointer-events-none"
                  />
                </a>
              </div>

              <button
                type="button"
                id="promoPrevBtn"
                aria-label="Slide trước"
                onClick={() => setPromoSlide((prev) => (prev - 1 + 2) % 2)}
                className="hidden sm:grid place-items-center absolute left-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 text-[#FFE091] border border-white/15 backdrop-blur-md cursor-pointer transition z-10"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                type="button"
                id="promoNextBtn"
                aria-label="Slide tiếp"
                onClick={() => setPromoSlide((prev) => (prev + 1) % 2)}
                className="hidden sm:grid place-items-center absolute right-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 text-[#FFE091] border border-white/15 backdrop-blur-md cursor-pointer transition z-10"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/45 border border-white/15 backdrop-blur-md z-10">
                <button
                  type="button"
                  onClick={() => setPromoSlide(0)}
                  className={`promo-dot h-2 rounded-full transition-all duration-300 cursor-pointer border-0 ${
                    promoSlide === 0 ? "bg-[#FFE091] w-6" : "bg-white/40 w-2"
                  }`}
                  aria-label="Poster 1"
                />
                <button
                  type="button"
                  onClick={() => setPromoSlide(1)}
                  className={`promo-dot h-2 rounded-full transition-all duration-300 cursor-pointer border-0 ${
                    promoSlide === 1 ? "bg-[#FFE091] w-6" : "bg-white/40 w-2"
                  }`}
                  aria-label="Poster 2"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 2. COMBO 3-IN-1 CLEAN BENTO ==================== */}
        <section id="combo-3in1" className="py-16 sm:py-24">
          <div className="lg-container">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-block px-3.5 py-1 rounded-full bg-[#FFE091] text-[#1A1200] text-[12px] font-extrabold mb-3">
                1 Profile Duy Nhất • 3 Đặc Quyền VIP
              </div>
              <h2 className="text-[30px] sm:text-[42px] font-extrabold tracking-[-0.025em] leading-tight text-[#1A1200]">
                Mua Locket Gold,
                <br />
                tặng trọn bộ giải trí VIP.
              </h2>
              <p className="mt-3 text-[15px] sm:text-[17px] text-[#6B5E42] font-medium">
                Không cần tải app lậu, không Jailbreak. Cài 1 cấu hình DNS chính chủ
                dùng ngay trên App Store gốc.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Locket Gold */}
              <div className="lg-card p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <img
                      src="/assets/locket_official/favicon.svg"
                      alt="Locket Gold"
                      className="w-13 h-13 rounded-2xl shadow-md"
                      style={{ width: 52, height: 52 }}
                    />
                    <span className="px-3 py-1 rounded-full bg-[#FFF3CD] text-[#9A6700] text-[11px] font-extrabold">
                      CHÍNH CHỦ
                    </span>
                  </div>
                  <h3 className="text-[21px] font-extrabold text-[#1A1200] mb-2">
                    Locket Gold Full
                  </h3>
                  <p className="text-[14px] text-[#6B5E42] leading-relaxed mb-5">
                    Quay video 60 giây siêu nét, up ảnh từ thư viện, xem ai đã xem
                    Locket, đổi 35+ icon app và kho Filter AI độc quyền.
                  </p>
                </div>
                <div className="rounded-2xl overflow-hidden border border-black/5 bg-[#FFFBF1]">
                  <img
                    src="/assets/locket_official/assets/hero/hero-2.webp"
                    alt="Locket Gold Feature"
                    loading="lazy"
                    className="w-full h-40 object-cover"
                  />
                </div>
              </div>

              {/* Spotify Premium */}
              <div className="lg-card p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <img
                      src="/images/apps/spotify.png"
                      alt="Spotify Premium"
                      className="w-13 h-13 rounded-2xl shadow-md"
                      style={{ width: 52, height: 52 }}
                    />
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">
                      TẶNG FREE
                    </span>
                  </div>
                  <h3 className="text-[21px] font-extrabold text-[#1A1200] mb-2">
                    Spotify Premium
                  </h3>
                  <p className="text-[14px] text-[#6B5E42] leading-relaxed mb-5">
                    Chặn 100% quảng cáo, chọn bài bất kỳ không ép trộn, tua &amp; next
                    bài vô hạn, hiển thị huy hiệu Premium ngay trên app gốc.
                  </p>
                </div>
                <div className="rounded-2xl overflow-hidden border border-black/5 bg-[#FFFBF1]">
                  <img
                    src="/assets/locket_official/assets/hero/hero-4.webp"
                    alt="Spotify Feature"
                    loading="lazy"
                    className="w-full h-40 object-cover"
                  />
                </div>
              </div>

              {/* YouTube Premium */}
              <div className="lg-card p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <img
                      src="/images/apps/youtube.png"
                      alt="YouTube Premium"
                      className="w-13 h-13 rounded-2xl shadow-md"
                      style={{ width: 52, height: 52 }}
                    />
                    <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-[11px] font-extrabold">
                      TẶNG FREE
                    </span>
                  </div>
                  <h3 className="text-[21px] font-extrabold text-[#1A1200] mb-2">
                    YouTube Premium
                  </h3>
                  <p className="text-[14px] text-[#6B5E42] leading-relaxed mb-5">
                    Xem video &amp; Shorts hoàn toàn không quảng cáo, tự động phát nhạc
                    trong nền khi tắt màn hình và cửa sổ nổi PiP mượt mà.
                  </p>
                </div>
                <div className="rounded-2xl overflow-hidden border border-black/5 bg-[#FFFBF1]">
                  <img
                    src="/assets/locket_official/assets/hero/hero-6.webp"
                    alt="YouTube Feature"
                    loading="lazy"
                    className="w-full h-40 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 3. PRICING SECTION ==================== */}
        <section id="pricing" className="py-16 sm:py-24 bg-white border-y border-black/5">
          <div className="lg-container">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-block px-3.5 py-1 rounded-full bg-[#FFE091] text-[#1A1200] text-[12px] font-extrabold mb-3">
                  Bảng Giá Niêm Yết 2026
                </div>
                <h2 className="text-[30px] sm:text-[42px] font-extrabold tracking-[-0.025em] leading-tight text-[#1A1200]">
                  Chọn gói phù hợp nhất.
                </h2>
                <p className="mt-2 text-[15px] text-[#6B5E42] font-medium">
                  Thanh toán VietQR tự động 24/7 — Nhận Profile &amp; lên VIP sau 5
                  giây.
                </p>
              </div>

              {/* Clean OS Filter Tabs */}
              <div
                id="planFilterTabs"
                className="inline-flex p-1.5 rounded-full bg-[#FFFBF1] border border-black/10 gap-1 self-start md:self-auto flex-wrap"
              >
                {(
                  [
                    { key: "all", label: "Tất cả" },
                    { key: "ios", label: "iOS" },
                    { key: "android", label: "Android" },
                    { key: "combo", label: "Combo 2–3 Máy" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    id={`plan-tab-${tab.key}`}
                    data-plan-tab={tab.key}
                    type="button"
                    onClick={() => setPlanFilter(tab.key)}
                    className={`plan-tab px-4 py-2 rounded-full text-[13px] font-bold transition cursor-pointer ${
                      planFilter === tab.key
                        ? "bg-[#1A1200] text-white"
                        : "text-[#6B5E42] hover:text-[#1A1200]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              id="pricingGrid"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredPackages.map((pkg) => {
                const isPro = pkg.code === "pro_ios";
                const price = Number(pkg.price || 0);
                const orig = Number(pkg.original_price || 0);
                const disc =
                  orig > price && orig > 0
                    ? Math.round((1 - price / orig) * 100)
                    : 0;
                const dur = getDur(pkg);
                const badgeLabel =
                  (pkg.badge && String(pkg.badge).trim()) ||
                  (isPro ? "BEST SELLER" : "VIP");

                return (
                  <div
                    key={pkg.code}
                    className={`${
                      isPro ? "lg-card-oled" : "lg-card"
                    } p-7 flex flex-col justify-between relative`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="inline-flex items-center gap-2">
                          <span className={`lg-tier-icon ${isPro ? "is-pro" : ""}`}>
                            {isPro ? (
                              <svg
                                className="w-4 h-4"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
                              </svg>
                            ) : (
                              <svg
                                className="w-4 h-4"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                              </svg>
                            )}
                          </span>
                          <span className={`lg-tier-pill ${isPro ? "is-pro" : ""}`}>
                            {badgeLabel}
                          </span>
                        </div>
                        <span
                          className={`text-[12px] font-bold ${
                            isPro ? "text-zinc-400" : "text-[#6B5E42]"
                          }`}
                        >
                          {dur}
                        </span>
                      </div>

                      <h3
                        className={`text-[21px] font-extrabold ${
                          isPro ? "text-white" : "text-[#1A1200]"
                        } mb-1`}
                      >
                        {pkg.name}
                      </h3>
                      <p
                        className={`text-[13px] ${
                          isPro ? "text-zinc-400" : "text-[#6B5E42]"
                        } mb-5 min-h-[36px]`}
                      >
                        {pkg.description}
                      </p>

                      <div
                        className={`flex items-center gap-2.5 pb-5 mb-5 border-b ${
                          isPro ? "border-white/10" : "border-black/10"
                        } flex-wrap`}
                      >
                        <span
                          className={`text-[30px] font-extrabold tracking-tight ${
                            isPro ? "text-[#FFE091]" : "text-[#1A1200]"
                          }`}
                        >
                          {fmtVnd(price)}
                        </span>
                        {orig > price && (
                          <span
                            className={`text-[13px] line-through ${
                              isPro ? "text-zinc-500" : "text-slate-400"
                            }`}
                          >
                            {fmtVnd(orig)}
                          </span>
                        )}
                        {disc > 0 && (
                          <span
                            className={`lg-sale-pill ${
                              isPro ? "is-pro" : ""
                            } ml-auto`}
                          >
                            -{disc}%
                          </span>
                        )}
                      </div>

                      <ul
                        className={`space-y-2.5 mb-7 text-[13.5px] ${
                          isPro ? "text-zinc-200" : "text-[#3B3018]"
                        }`}
                      >
                        {pkg.features.map((f, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span
                              className={`w-5 h-5 rounded-full ${
                                isPro
                                  ? "bg-[#FFE091]/20 text-[#FFE091]"
                                  : "bg-emerald-500/15 text-emerald-600"
                              } inline-flex items-center justify-center shrink-0 mt-0.5`}
                            >
                              <svg
                                className="w-3.5 h-3.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.8"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            </span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => openPayment(pkg)}
                      className={`${
                        isPro ? "lg-btn-gold" : "lg-btn-ink"
                      } w-full py-3.5 text-[14px]`}
                    >
                      <svg
                        className="w-4 h-4 shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" />
                      </svg>{" "}
                      <span>Kích hoạt ngay</span>
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 text-center">
              <a
                href="/pricing"
                className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#6B5E42] hover:text-[#1A1200] transition"
              >
                Xem tất cả gói &amp; gói Săn Slot Celeb →
              </a>
            </div>
          </div>
        </section>

        {/* ==================== 4. INTERACTIVE PRIVACY DEMO ==================== */}
        <section className="py-16 sm:py-24">
          <div className="lg-container">
            <div className="text-center max-w-xl mx-auto mb-10">
              <div className="inline-block px-3.5 py-1 rounded-full bg-[#FFE091] text-[#1A1200] text-[12px] font-extrabold mb-3">
                Quyền Riêng Tư Gold
              </div>
              <h2 className="text-[30px] sm:text-[40px] font-extrabold tracking-[-0.025em] leading-tight text-[#1A1200]">
                Ảnh của bạn,
                <br />
                bạn chọn ai xem.
              </h2>
              <p className="mt-2.5 text-[15px] text-[#6B5E42] font-medium">
                Đăng chỉ mình bạn thấy, cho cả hội, hoặc chọn từng người bạn thân.
                Bấm thử ngay bên dưới.
              </p>
            </div>

            <div className="max-w-[780px] mx-auto">
              {/* 3 Mode Buttons */}
              <div className="grid grid-cols-3 gap-2.5 mb-5" id="privModeTabs">
                <button
                  type="button"
                  onClick={() => handleSelectPrivMode("private")}
                  className={`priv-mode-btn relative flex flex-col items-center justify-center gap-2 py-4 px-2 rounded-[22px] cursor-pointer transition ${
                    privMode === "private"
                      ? "bg-[#1A1200] border-2 border-[#FFB800] text-white shadow-lg"
                      : "bg-white border border-black/10 text-[#1A1200]"
                  }`}
                >
                  <span className="absolute -top-2.5 right-3 px-2.5 py-0.5 rounded-full bg-[#FFB800] text-[#1A1200] text-[10px] font-black">
                    GOLD
                  </span>
                  <span className="w-10 h-10 rounded-2xl bg-[#FFF3CD] text-[#9A6700] flex items-center justify-center">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      viewBox="0 0 24 24"
                    >
                      <rect x="5" y="11" width="14" height="10" rx="2" />
                      <path d="M8 11V7a4 4 0 018 0v4" />
                    </svg>
                  </span>
                  <span className="text-[13px] font-extrabold">Riêng tư</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectPrivMode("all")}
                  className={`priv-mode-btn relative flex flex-col items-center justify-center gap-2 py-4 px-2 rounded-[22px] cursor-pointer transition ${
                    privMode === "all"
                      ? "bg-[#1A1200] border-2 border-[#FFB800] text-white shadow-lg"
                      : "bg-white border border-black/10 text-[#1A1200]"
                  }`}
                >
                  <span className="w-10 h-10 rounded-2xl bg-[#FFF3CD] text-[#9A6700] flex items-center justify-center">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </span>
                  <span className="text-[13px] font-extrabold">Tất cả bạn bè</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectPrivMode("select")}
                  className={`priv-mode-btn relative flex flex-col items-center justify-center gap-2 py-4 px-2 rounded-[22px] cursor-pointer transition ${
                    privMode === "select"
                      ? "bg-[#1A1200] border-2 border-[#FFB800] text-white shadow-lg"
                      : "bg-white border border-black/10 text-[#1A1200]"
                  }`}
                >
                  <span className="w-10 h-10 rounded-2xl bg-[#FFB800] text-[#1A1200] flex items-center justify-center">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 11l2 2 4-4"
                      />
                    </svg>
                  </span>
                  <span className="text-[13px] font-extrabold">Chọn bạn</span>
                </button>
              </div>

              {/* Stage */}
              <div className="lg-card p-5 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                {/* OLED iPhone */}
                <div className="sm:col-span-5 flex justify-center">
                  <div className="w-[215px] rounded-[36px] bg-[#0A0A0A] border-[4px] border-[#262626] p-3 text-white shadow-2xl">
                    <div className="flex items-center justify-between mb-2.5 px-1">
                      <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-[11px]">
                        🔊
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/10 text-[11px] font-bold">
                        Bạn ⌄
                      </span>
                      <img
                        src="/assets/locket_official/assets/hero/hero-1.webp"
                        alt="Bạn"
                        className="w-7 h-7 rounded-full object-cover ring-2 ring-[#FFB800]"
                      />
                    </div>
                    <div className="relative w-full aspect-square rounded-[28%] overflow-hidden bg-zinc-800 my-2">
                      <img
                        src="/assets/locket_official/assets/hero/hero-3.webp"
                        alt="Locket Photo"
                        className="w-full h-full object-cover"
                      />
                      {privMode === "private" && (
                        <span
                          id="privLockOv"
                          className="flex absolute top-2.5 left-2.5 w-7 h-7 rounded-xl bg-black/70 text-[#FFB800] items-center justify-center text-xs"
                        >
                          🔒
                        </span>
                      )}
                      <span className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-black/65 text-white text-[10px] font-black flex items-center justify-center">
                        1×
                      </span>
                    </div>
                    <div className="text-center my-2">
                      <div className="text-[11.5px] font-bold">
                        Bạn{" "}
                        <span className="text-zinc-400 font-normal ml-1">
                          Vừa xong
                        </span>
                      </div>
                      <div className="mt-2">
                        <span
                          id="privPhonePill"
                          className="inline-block px-3.5 py-1 rounded-full text-[11px] font-bold"
                          style={{
                            background:
                              privMode === "private"
                                ? "#FFB800"
                                : "rgba(255,255,255,0.15)",
                            color: privMode === "private" ? "#1A1200" : "#ffffff",
                          }}
                        >
                          {getPrivPhonePillText()}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between px-2 pt-2.5 border-t border-white/10 text-zinc-400 text-xs">
                      <span>⊞</span>
                      <span>📅</span>
                      <span className="w-7 h-7 rounded-full border-2 border-white inline-block" />
                      <span className="px-1.5 py-0.5 rounded-full bg-white text-black text-[9.5px] font-black">
                        16
                      </span>
                      <span>↑</span>
                    </div>
                  </div>
                </div>

                {/* 4 Interactive Friends */}
                <div className="sm:col-span-7">
                  <div className="grid grid-cols-2 gap-3" id="privFriendsGrid">
                    {FRIENDS.map((fr) => {
                      const isOn = selectedFriends.includes(fr.name);
                      return (
                        <button
                          key={fr.name}
                          type="button"
                          onClick={() => handleToggleFriend(fr.name)}
                          className={`priv-fr flex flex-col items-center gap-2 p-3 rounded-2xl cursor-pointer transition ${
                            isOn
                              ? "is-on bg-[#FFFBF1] border-2 border-emerald-500/50"
                              : "bg-[#FFFBF1]/60 border border-black/10"
                          }`}
                        >
                          <div className="relative w-16 h-16">
                            <img
                              src={fr.avatar}
                              alt={fr.name}
                              className={`priv-fr-img w-full h-full rounded-full object-cover ${
                                isOn
                                  ? "ring-2 ring-emerald-500"
                                  : "grayscale opacity-55"
                              }`}
                            />
                            <span
                              className={`priv-fr-chk absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full text-[11px] font-black flex items-center justify-center border-2 border-white ${
                                isOn
                                  ? "bg-emerald-500 text-white"
                                  : "bg-slate-200 text-transparent"
                              }`}
                            >
                              ✓
                            </span>
                          </div>
                          <span
                            className={`text-[13px] ${
                              isOn
                                ? "font-extrabold text-[#1A1200]"
                                : "font-bold text-[#6B5E42]"
                            }`}
                          >
                            {fr.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-4 p-3.5 rounded-2xl bg-[#FFF3CD]/60 border border-[#FFB800]/35 flex items-center gap-2.5 text-[13px] font-bold text-[#1A1200]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFB800] shrink-0" />
                    <span id="privLiveCap">{getPrivCaptionText()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 5. 3D APP ICON THEME SWITCHER ==================== */}
        <section className="py-16 sm:py-24 bg-white border-y border-black/5">
          <div className="lg-container">
            <div className="text-center max-w-xl mx-auto mb-10">
              <div className="inline-block px-3.5 py-1 rounded-full bg-[#FFE091] text-[#1A1200] text-[12px] font-extrabold mb-3">
                Chủ Đề App Icon 3D
              </div>
              <h2 className="text-[30px] sm:text-[40px] font-extrabold tracking-[-0.025em] leading-tight text-[#1A1200]">
                Đổi icon app,
                <br />
                đổi luôn phong cách.
              </h2>
              <p className="mt-2.5 text-[15px] text-[#6B5E42] font-medium">
                Chạm vào bất kỳ biểu tượng nào bên dưới để xem trước hiệu ứng 3D
                ngay lập tức.
              </p>
            </div>

            <div className="lg-card p-6 sm:p-8 max-w-xl mx-auto">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#FFFBF1] border border-black/5 mb-6">
                <div className="locket-3d-stage shrink-0">
                  <div
                    id="featuredIcon3d"
                    className={`locket-icon-3d-hero ${
                      isIconFlipping ? "is-flipping" : ""
                    } ${activeIcon.cls || ""}`}
                    style={{
                      background: activeIcon.bg,
                      backgroundColor: activeIcon.bg,
                    }}
                  >
                    <div
                      id="featuredIconInner"
                      className="w-full h-full flex items-center justify-center"
                    >
                      <svg
                        style={{ width: "58%", height: "58%" }}
                        viewBox="0 0 100 90"
                        fill="none"
                      >
                        <path
                          d="M50 85 C50 85 5 52 5 28 C5 13 17 3 30 3 C38 3 45 7 50 14 C55 7 62 3 70 3 C83 3 95 13 95 28 C95 52 50 85 50 85Z"
                          fill={activeIcon.heart}
                          stroke={activeIcon.stroke}
                          strokeWidth={activeIcon.stroke ? 5 : undefined}
                        />
                      </svg>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[20px] font-extrabold text-[#1A1200]">
                      Locket
                    </span>
                    <span
                      id="icon3dPill"
                      className="px-2.5 py-0.5 rounded-full bg-[#FFB800] text-[#1A1200] text-[10px] font-black"
                    >
                      {iconChangedOnce ? "ĐÃ ĐỔI ✓" : "3D LIVE"}
                    </span>
                  </div>
                  <div
                    id="icon3dName"
                    className="text-[14px] font-bold text-[#6B5E42] mt-0.5"
                  >
                    {activeIcon.name}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-3.5 mb-6" id="icon3dGrid">
                {ICONS.map((ic, idx) => (
                  <button
                    key={ic.name}
                    type="button"
                    onClick={() => handleSelectIcon(idx)}
                    className={`locket-icon-tile-btn ${ic.cls || ""} ${
                      selectedIconIdx === idx ? "is-selected" : ""
                    }`}
                    style={{ background: ic.bg, backgroundColor: ic.bg }}
                    title={ic.name}
                  >
                    <svg
                      style={{ width: "58%", height: "58%" }}
                      viewBox="0 0 100 90"
                      fill="none"
                    >
                      <path
                        d="M50 85 C50 85 5 52 5 28 C5 13 17 3 30 3 C38 3 45 7 50 14 C55 7 62 3 70 3 C83 3 95 13 95 28 C95 52 50 85 50 85Z"
                        fill={ic.heart}
                        stroke={ic.stroke}
                        strokeWidth={ic.stroke ? 5 : undefined}
                      />
                    </svg>
                  </button>
                ))}
              </div>

              <a href="#pricing" className="lg-btn-ink w-full py-3.5 text-[14px]">
                Mở khóa toàn bộ 35+ mẫu Icon với Locket Gold →
              </a>
            </div>
          </div>
        </section>

        {/* ==================== 6. 19 APP VIP ECOSYSTEM (OLED DARK SECTION) ==================== */}
        <section className="py-16 sm:py-24 bg-[#0A0A0A] text-white">
          <div className="lg-container">
            <div className="text-center max-w-xl mx-auto mb-10">
              <div className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-[#FFE091] text-[12px] font-bold mb-3 border border-white/10">
                Hệ Sinh Thái 19 App VIP • 1 DNS Duy Nhất
              </div>
              <h2 className="text-[30px] sm:text-[40px] font-extrabold tracking-[-0.025em] leading-tight">
                19 App VIP trên App Store gốc.
              </h2>
              <p className="mt-2.5 text-[15px] text-zinc-400 font-medium">
                Chạm vào từng app để xem đặc quyền mở khóa đi kèm hệ thống.
              </p>
            </div>

            <div className="max-w-[440px] mx-auto rounded-[40px] bg-[#141418] border-[5px] border-[#26262E] p-4 shadow-2xl">
              <div className="flex items-center justify-between px-2 mb-4 text-[11px] font-bold text-zinc-300">
                <span>9:41</span>
                <span className="px-3.5 py-1 rounded-full bg-black border border-white/10 flex items-center gap-2 text-white">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" /> 19 App VIP
                  Unlocked
                </span>
                <span>5G</span>
              </div>

              <div id="vip12Grid" className="grid grid-cols-3 gap-2.5 mb-4">
                {VIP_APPS.map((app) => {
                  const isOn = app.id === activeVipApp.id;
                  return (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => setSelectedAppId(app.id)}
                      className={`flex flex-col items-center gap-1.5 py-2.5 px-1.5 rounded-2xl cursor-pointer transition border ${
                        isOn
                          ? "bg-white/15 border-[#FFB800]"
                          : "bg-white/5 border-white/5 hover:bg-white/10"
                      }`}
                    >
                      <img
                        src={app.icon}
                        alt={app.short}
                        loading="lazy"
                        className="w-12 h-12 rounded-[14px] object-cover shadow-md"
                      />
                      <span className="text-[11px] font-bold text-white truncate max-w-full">
                        {app.short}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-3xl bg-white/5 border border-white/10 p-4">
                <div className="flex items-start gap-3">
                  <img
                    id="vip12Icon"
                    src={activeVipApp.icon}
                    alt=""
                    className="w-12 h-12 rounded-2xl object-cover shrink-0 shadow-md"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        id="vip12Name"
                        className="font-extrabold text-[14.5px] text-white"
                      >
                        {activeVipApp.name}
                      </span>
                      <span
                        id="vip12Badge"
                        className="px-2 py-0.5 rounded-full bg-[#FFB800] text-[#1A1200] text-[9.5px] font-black"
                      >
                        {activeVipApp.badge}
                      </span>
                    </div>
                    <p
                      id="vip12Desc"
                      className="text-[12px] text-zinc-300 mt-1 leading-snug"
                    >
                      {activeVipApp.desc}
                    </p>
                  </div>
                </div>
                <div className="mt-3.5 flex gap-2">
                  <a
                    href="/ai-studio"
                    className="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-center text-[12px] font-bold text-white no-underline transition"
                  >
                    ✨ AI Studio
                  </a>
                  <a
                    href="#pricing"
                    className="flex-1 py-2.5 rounded-xl bg-[#FFB800] hover:brightness-105 text-center text-[12px] font-extrabold text-[#1A1200] no-underline transition"
                  >
                    Mua gói VIP ↑
                  </a>
                </div>
              </div>
              <div className="w-28 h-1 rounded-full bg-white/25 mx-auto mt-3.5" />
            </div>
          </div>
        </section>

        {/* ==================== 7. FAQ & LIVE INFRASTRUCTURE ==================== */}
        <section className="py-16 sm:py-24">
          <div className="lg-container max-w-3xl">
            <h2 className="text-center text-[28px] sm:text-[36px] font-extrabold tracking-tight text-[#1A1200] mb-8">
              Câu hỏi thường gặp
            </h2>
            <div className="space-y-3">
              <details className="lg-card p-5 group" open>
                <summary className="flex items-center justify-between cursor-pointer font-extrabold text-[15px] text-[#1A1200] list-none">
                  <span>
                    Nâng cấp Locket Gold có cần mật khẩu hay iCloud không?
                  </span>
                  <span className="text-[#B47800] text-xl font-bold">+</span>
                </summary>
                <p className="mt-2.5 text-[14px] text-[#6B5E42] leading-relaxed">
                  Hoàn toàn KHÔNG. Bạn chỉ cần nhập Username Locket công khai. Ảnh
                  cũ, bạn bè và tài khoản được giữ nguyên 100%.
                </p>
              </details>
              <details className="lg-card p-5 group">
                <summary className="flex items-center justify-between cursor-pointer font-extrabold text-[15px] text-[#1A1200] list-none">
                  <span>
                    Tặng kèm Spotify Premium &amp; YouTube Premium kích hoạt thế
                    nào?
                  </span>
                  <span className="text-[#B47800] text-xl font-bold">+</span>
                </summary>
                <p className="mt-2.5 text-[14px] text-[#6B5E42] leading-relaxed">
                  YouTube Premium tự bật sẵn trong Profile DNS. Với Spotify Premium,
                  bạn chỉ cần vào{" "}
                  <a
                    href="/dashboard"
                    className="text-[#1A1200] font-bold underline"
                  >
                    Dashboard
                  </a>{" "}
                  dán UID Spotify là dùng ngay trên app gốc.
                </p>
              </details>
              <details className="lg-card p-5 group">
                <summary className="flex items-center justify-between cursor-pointer font-extrabold text-[15px] text-[#1A1200] list-none">
                  <span>
                    Thanh toán xong bao lâu lên VIP? Đổi máy có mất không?
                  </span>
                  <span className="text-[#B47800] text-xl font-bold">+</span>
                </summary>
                <p className="mt-2.5 text-[14px] text-[#6B5E42] leading-relaxed">
                  Hệ thống duyệt VietQR tự động sau 5 giây. Quyền VIP gắn vào tài
                  khoản trên server, đổi máy hoặc lên iOS mới chỉ cần tải lại Profile
                  miễn phí trọn đời.
                </p>
              </details>
            </div>

            {/* Compact On-Demand 3D Live Agent Office Card */}
            <div className="mt-10 lg-card p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-[#FFE091] border border-[#FFB800]/45 flex items-center justify-center text-[#1A1200] font-extrabold text-[13px] shrink-0">
                    3D
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-[15.5px] sm:text-[17px] font-extrabold text-[#1A1200] leading-tight truncate">
                        Trạng thái hệ thống · Văn phòng 3D Agent
                      </h3>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        14 AGENT LIVE
                      </span>
                    </div>
                    <p className="text-[12.5px] text-[#6B5E42] truncate">
                      Theo dõi trực tiếp các cụm API xử lý Locket Gold, Filter AI,
                      Spotify &amp; YouTube 24/7.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    id="btnToggleOffice3d"
                    onClick={toggleOfficePreview}
                    className="lg-btn-ghost px-4 py-2 text-[12px]"
                  >
                    {officeOpen ? "Thu gọn" : "Xem trực tiếp"}
                  </button>
                  <a
                    href="/office"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lg-btn-ink px-4 py-2 text-[12px]"
                  >
                    Mở toàn màn hình ↗
                  </a>
                </div>
              </div>
              <div
                id="lgOfficeWrap"
                className={`${
                  officeOpen ? "" : "hidden"
                } mt-4 relative rounded-2xl overflow-hidden border border-black/10 bg-[#FFFBF1]`}
                style={{ height: "clamp(300px, 42vw, 390px)" }}
              >
                {officeLoaded && (
                  <iframe
                    id="lg-office-embed"
                    ref={officeIframeRef}
                    src="/office?embed=1"
                    title="Văn phòng 3D Agent LocketGold"
                    className="w-full h-full border-0 block"
                    allow="accelerometer"
                  />
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==================== CLEAN FOOTER ==================== */}
      <footer className="bg-white border-t border-black/10 py-12 text-[13px] text-[#6B5E42]">
        <div className="lg-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <img
                src="/assets/locket_official/favicon.svg"
                alt="Locket Gold"
                className="w-8 h-8 rounded-lg"
              />
              <span className="font-extrabold text-[17px] text-[#1A1200]">
                Locket Gold
              </span>
            </div>
            <p className="leading-relaxed">
              Hệ thống nâng cấp Locket Gold, Spotify Premium &amp; YouTube Premium
              tự động 24/7 uy tín #1 Việt Nam.
            </p>
          </div>
          <div>
            <div className="font-extrabold text-[#1A1200] mb-3">Dịch vụ</div>
            <ul className="space-y-2">
              <li>
                <a href="/pricing" className="hover:text-[#1A1200]">
                  Bảng giá Locket Gold
                </a>
              </li>
              <li>
                <a href="/locket-gold-pro" className="hover:text-[#1A1200]">
                  Locket Gold Pro iOS
                </a>
              </li>
              <li>
                <a href="/celebrity" className="hover:text-[#1A1200]">
                  Săn Slot Celeb
                </a>
              </li>
              <li>
                <a href="/cdk" className="hover:text-[#1A1200]">
                  Mua &amp; Đổi Key CDK
                </a>
              </li>
              <li>
                <a href="/ai-studio" className="hover:text-[#1A1200]">
                  AI Studio Filter
                </a>
              </li>
              <li>
                <a href="/store" className="hover:text-[#1A1200]">
                  Cửa hàng tiện ích
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-extrabold text-[#1A1200] mb-3">Chính sách</div>
            <ul className="space-y-2">
              <li>
                <a href="/guide" className="hover:text-[#1A1200]">
                  Hướng dẫn cài đặt
                </a>
              </li>
              <li>
                <a href="/chinh-sach-bao-mat" className="hover:text-[#1A1200]">
                  Chính sách bảo mật
                </a>
              </li>
              <li>
                <a href="/chinh-sach-hoan-tien" className="hover:text-[#1A1200]">
                  Chính sách hoàn tiền
                </a>
              </li>
              <li>
                <a href="/dieu-khoan-su-dung" className="hover:text-[#1A1200]">
                  Điều khoản sử dụng
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-extrabold text-[#1A1200] mb-3">Hỗ trợ 24/7</div>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://zalo.me/g/tffozobon0lj7ythtim2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1A1200]"
                >
                  Nhóm Zalo Hỗ Trợ
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/locketgold.lol"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1A1200]"
                >
                  Fanpage Facebook
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-[#1A1200]">
                  Liên hệ trực tiếp
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="lg-container mt-10 pt-6 border-t border-black/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px]">
          <span>© 2026 LocketGold.lol — All rights reserved.</span>
          <span>Auto VietQR • SSL Secured</span>
        </div>
      </footer>

      {/* Minimal Floating Guide Video Pill (Bottom-Left) */}
      <button
        id="btnOpenGuideVideo"
        type="button"
        onClick={openGuideVideo}
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FFE091] text-[#1A1200] border border-black/15 font-extrabold text-[12.5px] shadow-xl hover:scale-105 transition cursor-pointer"
      >
        <span className="w-5 h-5 rounded-full bg-[#1A1200] text-[#FFE091] inline-flex items-center justify-center text-[10px] pl-0.5">
          ▶
        </span>
        <span>Hướng dẫn cài</span>
      </button>

      {/* Floating Guide Video Modal */}
      <div
        id="guideVideoOverlay"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeGuideVideo();
        }}
        className={`fixed inset-0 z-50 ${
          guideVideoOpen ? "flex" : "hidden"
        } items-center justify-center p-4`}
        style={{
          background: "rgba(10,10,10,0.78)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div className="w-full max-w-[340px] rounded-[28px] bg-[#1A1200] border border-white/15 shadow-2xl overflow-hidden">
          <div className="px-4 py-3 bg-[#FFE091] flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="font-extrabold text-[13.5px] text-[#1A1200] leading-tight truncate">
                Video Hướng Dẫn Mua &amp; Cài DNS
              </div>
              <div className="text-[11px] font-bold text-[#6B5E42]">
                Đầy đủ từng bước • 1 phút 40 giây
              </div>
            </div>
            <button
              type="button"
              onClick={closeGuideVideo}
              aria-label="Đóng"
              className="w-8 h-8 rounded-full bg-black/10 hover:bg-black/20 text-[#1A1200] font-black text-xs cursor-pointer border-0 shrink-0"
            >
              ✕
            </button>
          </div>
          <div className="bg-black flex items-center justify-center">
            <video
              id="guideVideoPlayer"
              ref={guideVideoRef}
              src="/assets/huong-dan-dns.mp4"
              poster="/assets/huong-dan-dns-poster.jpg"
              controls
              playsInline
              preload="none"
              className="w-full max-h-[72vh] object-contain bg-black"
            />
          </div>
          <div className="px-4 py-2.5 bg-[#1A1200] flex items-center justify-between gap-2 text-[12px]">
            <a
              href="/guide"
              className="text-[#FFE091] font-bold hover:underline no-underline"
            >
              Xem hướng dẫn chữ →
            </a>
            <button
              type="button"
              onClick={closeGuideVideo}
              className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold border-0 cursor-pointer"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>

      {/* Minimal Floating Zalo Pill */}
      <a
        href="https://zalo.me/g/tffozobon0lj7ythtim2"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1A1200] text-white font-bold text-[12.5px] shadow-xl hover:scale-105 transition no-underline"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400" /> Hỗ trợ Zalo
      </a>

      {/* ==================== MODAL 1: CLEAN CHECKOUT ==================== */}
      {checkoutPlan && (
        <div
          id="precheckOverlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCheckoutPlan(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{
            background: "rgba(10,10,10,0.68)",
            backdropFilter: "blur(10px)",
          }}
        >
          <div className="w-full max-w-[400px] max-h-[92vh] overflow-y-auto rounded-[28px] bg-white border border-black/10 shadow-2xl">
            <div className="px-5 py-4 bg-[#FFE091] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/locket_official/favicon.svg"
                  alt=""
                  className="w-8 h-8 rounded-lg shadow-sm"
                />
                <div>
                  <h3 className="font-extrabold text-[15px] text-[#1A1200] leading-tight">
                    Nâng Cấp Locket Gold
                  </h3>
                  <div className="text-[11px] font-bold text-[#6B5E42]">
                    Tự động duyệt VietQR sau 5 giây
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutPlan(null)}
                className="w-8 h-8 rounded-full bg-black/10 hover:bg-black/15 text-[#1A1200] font-black text-xs cursor-pointer border-0"
              >
                ✕
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Selected Plan + 1-Tap Switcher */}
              <div className="p-3.5 rounded-2xl bg-[#FFFBF1] border border-black/10">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[10.5px] font-bold text-[#6B5E42] uppercase">
                      Gói đang chọn
                    </div>
                    <div
                      id="precheckPlanName"
                      className="text-[14px] font-extrabold text-[#1A1200] truncate"
                    >
                      {checkoutPlan.name}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div
                      id="precheckPlanPrice"
                      className="text-[16px] font-extrabold text-[#1A1200]"
                    >
                      {fmtVnd(checkoutPlan.price)}
                    </div>
                    <div
                      id="precheckPlanDuration"
                      className="text-[10.5px] font-bold text-[#B47800]"
                    >
                      {getDur(checkoutPlan)}
                    </div>
                  </div>
                </div>
                <div id="precheckPlanPills" className="lg-co-pills">
                  {SITE_PACKAGES.map((p) => {
                    const isAct = p.code === checkoutPlan.code;
                    const shortN = String(p.name || p.code).replace(
                      /^Locket Gold\s*/i,
                      ""
                    );
                    const pK =
                      Number(p.price) >= 1000
                        ? Math.round(Number(p.price) / 1000) + "K"
                        : p.price + "đ";
                    return (
                      <button
                        key={p.code}
                        type="button"
                        onClick={() => openPayment(p)}
                        className={`lg-co-pill ${isAct ? "is-active" : ""}`}
                      >
                        <span className="text-[11.5px] font-extrabold whitespace-nowrap">
                          {shortN}
                        </span>
                        <span className="text-[10.5px] font-bold opacity-80 whitespace-nowrap">
                          {pK} • {getDur(p).replace(/\s*\(.*\)/, "")}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* UID Inputs */}
              <div id="uidInputsContainer" className="space-y-3">
                {orderUidInputs.map((val, idx) => {
                  const slotSt = orderSlotStatus[idx];
                  return (
                    <div key={idx} className="uid-slot space-y-2">
                      <label className="block text-[12px] font-bold text-[#1A1200]">
                        {orderUidInputs.length > 1
                          ? `Username Locket Máy #${idx + 1}`
                          : "Username hoặc Link Locket"}
                      </label>
                      <input
                        type="text"
                        value={val}
                        onChange={(e) => {
                          const next = [...orderUidInputs];
                          next[idx] = e.target.value;
                          setOrderUidInputs(next);
                        }}
                        onBlur={(e) => resolveSlotUid(idx, e.target.value)}
                        className="order-uid-input w-full px-3.5 py-3 rounded-xl bg-[#FFFBF1] border border-black/15 text-[14px] font-semibold text-[#1A1200] outline-none focus:border-[#FFB800]"
                        placeholder="VD: ten_ban hoặc locket.cam/ten_ban"
                        autoComplete="off"
                      />
                      {slotSt?.state === "loading" && (
                        <div className="uid-preview-slot flex items-center gap-2 px-3 py-2.5 rounded-2xl bg-[#FFFBF1] border border-[#FFB800]/45 text-[12px] font-bold text-[#6B5E42]">
                          <span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-[#FFB800] border-t-transparent animate-spin shrink-0" />
                          <span>Đang tự động lấy ảnh &amp; UID Locket...</span>
                        </div>
                      )}
                      {slotSt?.state === "err" && (
                        <div className="uid-preview-slot px-3 py-2 rounded-2xl bg-rose-50 border border-rose-200 text-[11.5px] font-bold text-rose-600">
                          ❌ {slotSt.err}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Voucher */}
              <div>
                <div className="flex items-center gap-2 w-full">
                  <input
                    id="voucherInput"
                    type="text"
                    value={voucherCode}
                    onChange={(e) => setVoucherCode(e.target.value)}
                    placeholder="Nhập mã ưu đãi (nếu có)"
                    className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#FFFBF1] border border-black/10 text-[13px] font-bold text-[#1A1200] uppercase outline-none focus:border-[#FFB800]"
                  />
                  <button
                    type="button"
                    id="voucherBtn"
                    disabled={voucherChecking}
                    onClick={applyVoucher}
                    className="px-4 py-2.5 rounded-xl bg-[#1A1200] text-white text-[12.5px] font-bold cursor-pointer border-0 shrink-0 whitespace-nowrap"
                  >
                    {voucherChecking ? "..." : "Áp dụng"}
                  </button>
                </div>
                {voucherMsg && (
                  <div
                    id="voucherMsg"
                    className="mt-1.5 text-[12px] font-bold text-rose-600"
                  >
                    {voucherMsg}
                  </div>
                )}
              </div>

              {/* Policy */}
              <label className="flex items-start gap-2.5 p-3 rounded-2xl bg-[#FFFBF1] border border-black/10 cursor-pointer text-[11.5px] text-[#6B5E42] leading-snug">
                <input
                  type="checkbox"
                  checked={agreePolicy}
                  onChange={(e) => setAgreePolicy(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#1A1200] shrink-0"
                />
                <span>
                  Tôi đồng ý với{" "}
                  <a
                    href="/dieu-khoan-su-dung"
                    target="_blank"
                    className="text-[#1A1200] font-bold underline"
                  >
                    Điều khoản
                  </a>
                  ,{" "}
                  <a
                    href="/chinh-sach-bao-mat"
                    target="_blank"
                    className="text-[#1A1200] font-bold underline"
                  >
                    Bảo mật
                  </a>{" "}
                  &amp;{" "}
                  <a
                    href="/chinh-sach-hoan-tien"
                    target="_blank"
                    className="text-[#1A1200] font-bold underline"
                  >
                    Hoàn tiền
                  </a>
                  .
                </span>
              </label>

              {precheckErr && (
                <div
                  id="precheckErr"
                  className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-[12px] font-bold"
                >
                  {precheckErr}
                </div>
              )}

              <button
                type="button"
                id="confirmOrderBtn"
                disabled={submittingOrder}
                onClick={submitOrder}
                className="lg-btn-gold w-full py-3.5 text-[14.5px]"
              >
                {submittingOrder
                  ? "Đang quét tài khoản..."
                  : "⚡ Tạo mã thanh toán VietQR"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
