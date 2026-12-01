"use client";

export default function HeroAvatar() {
  return (
    <div className="relative w-full flex items-center justify-center">
      <div className="relative w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[460px] h-[340px] sm:h-[460px] lg:h-[640px] flex items-end justify-center overflow-hidden">
        <img
          src="/images/hero-avatar.png"
          alt="Javeria Shabbir avatar"
          className="w-full h-full object-contain object-bottom select-none pointer-events-none"
        />
      </div>
    </div>
  );
}