import Image from "next/image";
import Link from "next/link";

export default function JadooLanding() {
  return (
    <div className="relative min-h-screen bg-white overflow-hidden">

  <Image
  src="/decor.png"
  alt="decor"
  width={692}
  height={787}
  className="absolute z-0 object-contain top-[0px] left-[1000px]"
/>
      {/* ─────────────────────────────────────────
          NAVBAR
      ───────────────────────────────────────── */}
    <nav className="relative z-10 max-w-[1200px] mx-auto flex items-center justify-between pt-[44px]">

  {/* Logo */}
  <Image
    src="/logo.png"
    alt="logo"
    width={104}
    height={31}
  />

  {/* Middle + Right */}
  <div className="flex items-center gap-10">

    {/* Links */}
    {["Destinations", "Hotels", "Flights", "Bookings"].map((item) => (
      <a
        key={item}
        className="text-[#212832] text-[15.34px] font-[400] leading-[100%] tracking-[0em]"
        style={{ fontFamily: "Google Sans, sans-serif" }}
      >
        {item}
      </a>
    ))}

    {/* Login */}
    <button
      className="text-[#212832] text-[15.34px] font-[400] leading-[100%] tracking-[0em] ml-8"
      style={{ fontFamily: "Google Sans, sans-serif" }}
    >
      Login
    </button>

    {/* Sign Up */}
    <button
      className="border border-[#212832] px-5 py-[6px] rounded-md text-[15.34px] font-[400] leading-[100%] tracking-[0em]"
      style={{ fontFamily: "Google Sans, sans-serif" }}
    >
      Sign up
    </button>

    {/* Language */}
    <div className="flex items-center gap-1">
      <span
        className="text-[#212832] text-[15.34px] font-[400] leading-[100%] tracking-[0em]"
        style={{ fontFamily: "Google Sans, sans-serif" }}
      >
        EN
      </span>
      <svg
        className="w-3 h-3 mt-[2px]"
        fill="none"
        stroke="#212832"
        viewBox="0 0 24 24"
      >
        <path strokeWidth="2" d="M6 9l6 6 6-6" />
      </svg>
    </div>

  </div>

</nav>
      {/* ─────────────────────────────────────────
          HERO SECTION
      ───────────────────────────────────────── */}
<section className="relative max-w-[1200px] mx-auto pt-[80px] pb-[120px] flex items-center justify-between">

  {/* LEFT CONTENT */}
  <div className="w-[545px] mt-[40px]">

    <p className="text-[#DF6951] font-[700] text-[18.05px] tracking-[0.1em] uppercase mb-6">
      BEST DESTINATIONS AROUND THE WORLD
    </p>

    <div
  className="text-[75.8px] leading-[80px] tracking-[-0.04em] font-[700] text-[#181E4B]"
  style={{ fontFamily: "Volkhov, serif" }}
>
  Travel,{" "}
  <span className="relative inline-block">
    enjoy
    <Image
      src="/underline.png"
      alt="underline"
      width={140}
      height={12}
      className="absolute -bottom-3 left-0"
    />
  </span>
  <br />
  and live a new
  <br />
  and full life
</div>

    <p className="text-[#5E6282] text-[16px] leading-[30px] mt-6 mb-8 max-w-[400px]">
      Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.
    </p>

    <div className="flex items-center gap-6">
      <button className="bg-[#F1A501] text-white px-7 py-3 rounded-lg shadow-md">
        Find out more
      </button>

      <div className="flex items-center gap-4">
       <div className="w-[52px] h-[52px] bg-[#DF6951] rounded-full flex items-center justify-center shadow-md">
  <svg
    className="w-6 h-6 text-white ml-[2px]"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M8 5v14l11-7z" />
  </svg>
</div>
        <span className="text-[#686D77]">Play Demo</span>
      </div>
    </div>

  </div>

  {/* RIGHT SIDE */}
  <div className="absolute w-[719px] h-[689px] top-[60px] left-[510px]">

  {/* Plane 1 */}
  <Image
    src="/plane1.png"
    alt="plane"
    width={200}
    height={200}
    className="absolute top-[10px] left-[80px] -rotate-12 z-10"
  />

  {/* Plane 2 */}
  <Image
    src="/plane2.png"
    alt="plane"
    width={200}
    height={200}
    className="absolute top-[80px] right-[-40px] rotate-12 z-10"
  />

  {/* Traveler (FULL SIZE LIKE FIGMA) */}
  <Image
    src="/hero-traveler.png"
    alt="traveler"
    width={690}
    height={709}
    className="absolute top-0 left-0 w-full h-full object-contain z-10"
    priority
  />
</div>

</section>

      {/* ─────────────────────────────────────────
          SERVICES SECTION
      ───────────────────────────────────────── */}
      <section className="bg-gray-50 py-20 px-8 relative overflow-hidden">

        {/* Decorative + grid top-right */}
        <div className="absolute top-6 right-10 pointer-events-none select-none">
  <Image
    src="/grid-pattern.png"   // your image
    alt="pattern"
    width={150}
    height={150}
    className="object-contain"
  />
</div>

        <div className="max-w-7xl mx-auto">

          {/* Section Header */}
          <div className="text-center mb-16">
           <p className="font-poppins text-[16.24px] font-semibold leading-[100%] tracking-[0em] text-center uppercase text-[#5E6282] mb-3">
  Category
</p>
            <h2
  className="text-[45.12px] font-bold leading-[100%] tracking-[0em] text-center capitalize text-[#181E4B]"
  style={{ fontFamily: "Volkhov, serif" }}
>
  We Offer Best Services
</h2>
          </div>

          {/* Cards Grid */}
          {/* Cards Grid */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

  {/* ── Card 1 ── */}
  <div className="relative rounded-2xl p-7 text-center">

  {/* ICON WRAPPER */}
  <div className="relative w-16 h-16 mx-auto mb-5 flex items-center justify-center">

    {/* Beige corner background */}
    <div className="absolute right-0 bottom-0 w-10 h-10 bg-[#FFF1DA] rounded-[12px]" />

    {/* Icon */}
    <Image
      src="/satellite-dish.png"
      alt="Calculated Weather"
      width={40}
      height={40}
      className="relative z-10"
    />
  </div>

  {/* TITLE */}
  <h3
    className="text-[#1E1D4C] mb-3 text-[18.05px] font-semibold leading-[100%] tracking-[0em] text-center"
    style={{ fontFamily: "Open Sans, sans-serif" }}
  >
    Calculated Weather
  </h3>

  {/* DESCRIPTION */}
  <p
    className="text-[#5E6282] text-[14.44px] font-medium leading-[23.46px] tracking-[0em] text-center"
    style={{ fontFamily: "var(--font-poppins)" }}
  >
    Built Wicket longer admire do barton vanity itself do in it.
  </p>

</div>

  {/* ── Card 2 (Highlighted) ── */}
<div className="relative w-[272.52px] h-[315.25px]">

  {/* Orange Shape (bottom-left) */}
  <div className="absolute bottom-0 left-0 w-[90.24px] h-[90.24px] bg-[#DF6951] rounded-tl-[27.07px] rounded-br-[9.02px]" />

  {/* Main Card */}
  <div className="absolute top-[2px] left-[32px] w-[240.94px] h-[283.35px] bg-white rounded-[32.49px] shadow-xl flex flex-col items-center justify-center text-center px-6">

    {/* Icon */}
    <div className="relative w-20 h-20 mb-5 flex items-center justify-center">

      {/* small beige box */}
      <div className="absolute right-0 bottom-0 w-10 h-10 bg-[#FFF1DA] rounded-[12px]" />

      <Image
        src="/planeh.png"
        alt="Best Flights"
        width={80}
        height={80}
        className="relative z-10"
      />
    </div>

    {/* TITLE */}
    <h3
      className="text-[#1E1D4C] mb-3 text-[18.05px] font-semibold leading-[100%] tracking-[0em]"
      style={{ fontFamily: "Open Sans, sans-serif" }}
    >
      Best Flights
    </h3>

    {/* DESCRIPTION */}
    <p
      className="text-[#5E6282] text-[14.44px] font-medium leading-[23.46px] tracking-[0em]"
      style={{ fontFamily: "var(--font-poppins)" }}
    >
      Engrossed listening. Park gate sell they west hard for the.
    </p>

  </div>

</div>

  {/* ── Card 3: Local Events ── */}
<div className="relative rounded-2xl p-7 text-center">

  {/* Icon Wrapper */}
  <div className="relative w-16 h-16 mx-auto mb-5 flex items-center justify-center">

    {/* Beige corner box */}
    <div className="absolute right-0 bottom-0 w-10 h-10 bg-[#FFF1DA] rounded-[12px]" />

    {/* Icon */}
    <Image
      src="/icon-events.png"
      alt="Local Events"
      width={40}
      height={40}
      className="relative z-10"
    />
  </div>

  {/* Title */}
  <h3
    className="text-[#1E1D4C] mb-3 text-[18.05px] font-semibold leading-[100%] tracking-[0em]"
    style={{ fontFamily: "Open Sans, sans-serif" }}
  >
    Local Events
  </h3>

  {/* Description */}
  <p
    className="text-[#5E6282] text-[14.44px] font-medium leading-[23.46px] tracking-[0em]"
    style={{ fontFamily: "var(--font-poppins)" }}
  >
    Barton vanity itself do in it. Preferd to men it engrossed listening.
  </p>

</div>


{/* ── Card 4: Customization ── */}
<div className="relative rounded-2xl p-7 text-center">

  {/* Icon Wrapper */}
  <div className="relative w-16 h-16 mx-auto mb-5 flex items-center justify-center">

    {/* Beige corner box */}
    <div className="absolute right-0 bottom-0 w-10 h-10 bg-[#FFF1DA] rounded-[12px]" />

    {/* Icon */}
    <Image
      src="/power.png"
      alt="Customization"
      width={40}
      height={40}
      className="relative z-10"
    />
  </div>

  {/* Title */}
  <h3
    className="text-[#1E1D4C] mb-3 text-[18.05px] font-semibold leading-[100%] tracking-[0em]"
    style={{ fontFamily: "Open Sans, sans-serif" }}
  >
    Customization
  </h3>

  {/* Description */}
  <p
    className="text-[#5E6282] text-[14.44px] font-medium leading-[23.46px] tracking-[0em]"
    style={{ fontFamily: "var(--font-poppins)" }}
  >
    We deliver outsourced aviation services for military customers
  </p>

</div>

</div>
        </div>
      </section>

    </div>
  );
}