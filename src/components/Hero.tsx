import { useEffect, useRef } from "react"

// Hero component renders the top section with a background video and CTA
export default function Hero() {
  // Keep a reference to the <video> element so we can imperatively change playbackRate
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    // This effect runs once after mount. If the video element is available,
    // set a faster playback rate (2x).
    // Note: changing playbackRate requires the element to be present, hence the null check.
    if (videoRef.current) videoRef.current.playbackRate = 2;
  }, []) // empty deps -> run once on mount

  return (
    <div className="h-fit lg:h-[80vh] col-center mt-40 lg:mt-20 2xl:mt-[7vh]">
      <section className="relative z-10 col-center lg:translate-y-16">
        {/* Main heading for the hero */}
        <h1 className="font-semibold lg:text-3xl 2xl:text-5xl text-white">MacBook Pro</h1>

        {/* Decorative/title image; keep meaningful alt text */}
        <img className="mx-auto w-1/2" src="/title.png" alt="MacBook Title" />
      </section>

      {/* 
        Background/hero video.
        - ref: used to control playbackRate above
        - autoPlay + muted: browsers typically require videos to be muted to autoplay
        - playsInline: hint for mobile browsers to play the video inline rather than fullscreen
      */}
      <video className="mx-auto lg:translate-y-5 2xl:translate-y-0" ref={videoRef} src="/videos/hero.mp4" autoPlay muted playsInline />

      {/* Primary call-to-action */}
      <button className="relative z-10 bg-primary text-white py-2 px-6 mt-10 lg:mt-0 mb-5 rounded-full font-semibold text-lg cursor-pointer hover:bg-white hover:text-black transition-all duration-300 ease-in-out">Buy</button>

      {/* Pricing blurb */}
      <p className="lg:h3-semibold base-semibold">From $1599 or $133/mo for 12 months</p>
    </div>
  )
}
