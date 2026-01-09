import React, { useEffect, useRef } from "react";

/* ===== IMPORT IMAGES ===== */
import google from "../assets/story/google4.avif";
import gathering from "../assets/story/gathering2.avif";
import hike from "../assets/story/hike.avif";
import ecomorders from "../assets/story/ecomorders.avif";
import bridge from "../assets/story/bridge.avif";
import dinner from "../assets/story/dinner2.avif";
import farm from "../assets/story/farm-v2.avif";
import stage from "../assets/story/stage-v2.avif";
import whiteboard from "../assets/story/whiteboard-v2.avif";
import ImageCard from "./components/ImageCard";




const images = [bridge, dinner, farm, stage, whiteboard];

const Story = () => {
  const scrollerRef = useRef(null);

useEffect(() => {
  const scroller = scrollerRef.current;
  if (!scroller) return;

  const cardWidth =
    scroller.firstElementChild?.offsetWidth || 0;

  let index = 0;

  const interval = setInterval(() => {
    index += 1;

    // loop back
    if (index >= scroller.children.length) {
      index = 0;
    }

    scroller.scrollTo({
      left: index * cardWidth,
      behavior: "smooth",
    });
  }, 1500); // 👈 time between slides (ms)

  return () => clearInterval(interval);
}, []);

  return (
    <section className="bg-slate-950 min-h-screen py-28 px-6">
      <div className="max-w-6xl mx-auto">

        {/* ================= HERO ================= */}
<div className="text-center max-w-3xl mx-auto space-y-8">

  <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest">
    Our Story
  </p>

  <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] leading-tight">
    <span className="block font-extrabold text-white">
      We Built the Ads Manager
    </span>
    <span className="block font-semibold text-white/70">
      We Always Wanted
    </span>
  </h1>

  <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
    Not because we wanted another tool —
    but because the way ads worked was broken.
  </p>

</div>


        {/* ================= STORY CONTENT ================= */}
        <div className="mt-32 space-y-32">

          <div className="grid md:grid-cols-2 gap-14 items-center">
            <div>
              <h2 className="text-2xl font-black text-white mb-4">
                We’ve Been There
              </h2>
              <p className="text-white/70 text-lg leading-relaxed">
                We’ve run ads at Google. DTC brands. Big companies. Small agencies.
                Late nights. Tight budgets. Impossible targets.
              </p>
            </div>

            <ImageCard src={google} alt="Late nights running ads" />
          </div>

          <div className="grid md:grid-cols-2 gap-14 items-center">
            <ImageCard src={gathering} alt="Building Ryze in San Francisco" />
            <div>
              <h2 className="text-2xl font-black text-white mb-4">
                The Truth About Ads
              </h2>
              <p className="text-white/70 text-lg leading-relaxed">
                Most ads lose money.
                Not because people are bad at marketing.
                But because the work is too manual, too slow, and too scattered.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-14 items-center">
            <div>
              <h2 className="text-2xl font-black text-white mb-4">
                So We Built Ryze
              </h2>
              <p className="text-white/70 text-lg leading-relaxed">
                We moved to San Francisco and built Ryze.
                Worked with the best agencies.
                Then built AI to do exactly that.
              </p>
            </div>

            <ImageCard src={hike} alt="AI optimizing ad campaigns" />
          </div>

        </div>

        {/* ================= CLOSING ================= */}
        <div className="text-center mt-36">
          <h3 className="text-3xl sm:text-4xl font-black text-white">
            Ads that make money.
          </h3>
          <p className="text-white/70 text-lg mt-4">
            The way it should’ve always worked.
          </p>
        </div>

{/* ================= AUTO SCROLLER ================= */}
        <div className="mt-24 overflow-hidden">
          <div
            ref={scrollerRef}
            className="flex gap-6 overflow-hidden pointer-events-none"
          >
            {/* duplicate images for seamless loop */}
            {[...images, ...images].map((img, i) => (
              <ImageCard
                key={i}
                src={img}
                alt={`Ryze story image ${i + 1}`}
              />
            ))}
          </div>
        </div>


      </div>
    </section>
  );
};

export default Story;
