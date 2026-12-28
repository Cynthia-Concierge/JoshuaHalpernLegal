import React, { useRef, useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Play, Pause, Volume2, VolumeX, GraduationCap, Building2, Award, FileText, Briefcase, TrendingUp } from "lucide-react";

interface VideoItem {
  id: number;
  src: string;
  poster: string;
  title: string;
  instagramUrl?: string;
}

const VIDEOS: VideoItem[] = [
  { id: 1, src: "/videos/1.mp4", poster: "/videos/1.jpg", title: "", instagramUrl: "https://www.instagram.com/p/PLACEHOLDER1/" },
  { id: 2, src: "/videos/3.mp4", poster: "", title: "", instagramUrl: "https://www.instagram.com/p/PLACEHOLDER2/" },
  { id: 3, src: "/videos/2.mp4", poster: "", title: "", instagramUrl: "https://www.instagram.com/p/PLACEHOLDER3/" },
  { id: 4, src: "/videos/5.mp4", poster: "", title: "", instagramUrl: "https://www.instagram.com/p/PLACEHOLDER4/" },
  { id: 5, src: "/videos/6.mp4", poster: "", title: "", instagramUrl: "https://www.instagram.com/p/PLACEHOLDER5/" },
];

const VideoCard: React.FC<{ video: VideoItem }> = ({ video }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);

  // Set webkit-playsinline attribute for iOS Safari compatibility
  useEffect(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.setAttribute('webkit-playsinline', 'true');
      vid.setAttribute('playsinline', 'true');
    }
  }, []);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const vid = videoRef.current;
        if (!vid) return;
        if (entry.isIntersecting) {
          // Lazy-load: set src only when card scrolls into view
          if (!videoLoaded) {
            vid.src = video.src;
            vid.load();
            setVideoLoaded(true);
          }
          // Attempt autoplay - iOS may block until user interaction
          const playPromise = vid.play();
          if (playPromise !== undefined) {
            playPromise
              .then(() => setIsPlaying(true))
              .catch((err) => {
                // Autoplay blocked - user needs to tap play button
                console.log('Autoplay prevented:', err);
                setIsPlaying(false);
              });
          }
        } else {
          vid.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.6 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [video.src, videoLoaded]);

  const togglePlay = useCallback((e: React.MouseEvent) => {
    // Don't toggle play if clicking the Instagram link
    if ((e.target as HTMLElement).closest('a[href]')) {
      return;
    }
    e.preventDefault();
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
    setShowControls(true);
  }, []);

  const toggleMute = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  }, []);

  useEffect(() => {
    if (!showControls || !isPlaying) return;
    const timer = setTimeout(() => setShowControls(false), 2000);
    return () => clearTimeout(timer);
  }, [showControls, isPlaying]);

  return (
    <div
      ref={cardRef}
      data-card
      className="flex-shrink-0 w-[220px] md:w-[250px] snap-start"
    >
      <div
        className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-black group cursor-pointer shadow-lg hover:shadow-xl transition-shadow"
        onClick={togglePlay}
        onMouseEnter={() => setShowControls(true)}
      >
        <video
          ref={videoRef}
          poster={video.poster}
          className="absolute inset-0 w-full h-full object-cover"
          loop
          muted
          playsInline
          preload="metadata"
          x-webkit-airplay="allow"
        />

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30 z-10 pointer-events-none" />

        {/* Play/Pause overlay */}
        <div
          className={`absolute inset-0 flex items-center justify-center z-20 pointer-events-none transition-opacity duration-300 ${
            showControls || !isPlaying ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="w-14 h-14 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
            {isPlaying ? (
              <Pause className="w-6 h-6 text-white fill-white" />
            ) : (
              <Play className="w-6 h-6 text-white fill-white ml-0.5" />
            )}
          </div>
        </div>

        {/* Mute button */}
        <button
          type="button"
          onClick={toggleMute}
          className="absolute bottom-4 right-4 z-30 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center hover:bg-black/60 transition-colors"
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-white" />
          ) : (
            <Volume2 className="w-4 h-4 text-white" />
          )}
        </button>

        {/* Instagram-style top bar */}
        <div className="absolute top-0 left-0 right-0 p-3 flex items-center gap-2 z-20 pointer-events-none">
          <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <span className="text-white text-[10px] font-bold">JH</span>
          </div>
          <span className="text-white/80 text-xs font-medium">joshuahalpern</span>
        </div>

        {/* Bottom title (if provided) */}
        {video.title && (
          <div className="absolute bottom-0 left-0 right-12 p-4 z-20 pointer-events-none">
            <p className="text-white font-semibold text-sm leading-snug">
              {video.title}
            </p>
          </div>
        )}

        {/* Instagram link button */}
        {video.instagramUrl && (
          <div className="absolute bottom-4 left-4 z-30">
            <a
              href={video.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/90 hover:bg-white backdrop-blur-sm rounded-full text-xs font-semibold text-slate-900 transition-all hover:scale-105 shadow-lg pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              View on Instagram
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

// showAboutLink is set on the homepage only, so the /lawyeroncall ad page stays focused on booking.
const VideoCarousel: React.FC<{ showAboutLink?: boolean }> = ({ showAboutLink = false }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const credentialsScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [credShowLeftArrow, setCredShowLeftArrow] = useState(false);
  const [credCanScrollRight, setCredCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  const checkCredScroll = () => {
    const el = credentialsScrollRef.current;
    if (!el) return;
    setCredShowLeftArrow(el.scrollLeft > 4);
    setCredCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  useEffect(() => {
    const el = credentialsScrollRef.current;
    if (!el) return;
    el.scrollLeft = 0;
    setCredShowLeftArrow(false);
    el.addEventListener("scroll", checkCredScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", checkCredScroll);
    };
  }, []);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.querySelector<HTMLElement>("[data-card]")?.offsetWidth ?? 280;
    const gap = 16;
    const distance = (cardWidth + gap) * 2;
    el.scrollBy({ left: direction === "left" ? -distance : distance, behavior: "smooth" });
  };

  const scrollCredentials = (direction: "left" | "right") => {
    const el = credentialsScrollRef.current;
    if (!el) return;
    const cardWidth = 220;
    const gap = 16;
    const distance = (cardWidth + gap) * 2;
    el.scrollBy({ left: direction === "left" ? -distance : distance, behavior: "smooth" });
  };

  return (
    <>
    <section id="about" className="py-20 md:py-28 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        {/* About Josh */}
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-6">
              <div className="absolute -inset-3 bg-gradient-to-br from-blue-500/15 to-blue-400/5 rounded-3xl blur-xl" />
              <img
                src="/josh-halpern-headshot.png"
                alt="Josh Halpern"
                className="relative w-32 h-32 md:w-40 md:h-40 rounded-2xl object-cover shadow-lg shadow-slate-900/10"
              />
            </div>
            <span className="inline-block py-1.5 px-4 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-widest mb-4">
              About
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Meet Josh Halpern
            </h2>
            <p className="text-slate-500 font-semibold mt-2 mb-6">Founder, Legal Halp</p>
            <div className="max-w-3xl mx-auto space-y-4 text-slate-600 text-base md:text-lg leading-relaxed">
              <p className="text-slate-900 font-semibold text-lg md:text-xl">
                I started my career at a major corporate law firm, where I saw
                firsthand how big firms bill their clients.
              </p>
              <p>
                Every call and email went on the clock in six-minute increments,
                so clients hesitated to reach out at all. Meanwhile, owners kept
                calling me for everyday corporate help big firms didn't want,
                stuck between expensive outside lawyers, doing it themselves, or
                an in-house salary they couldn't justify. So I built a better
                option: easy to reach, fast, powered by technology and AI, and
                built around knowing your business. Same big-firm training,
                without the big-firm bill.
              </p>
            </div>
            {showAboutLink && (
              <Link
                to="/about"
                className="mt-7 inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-900 font-bold py-3.5 px-7 rounded-xl border border-slate-300 hover:border-slate-400 transition-colors"
              >
                More About Josh
                <ArrowRight className="w-5 h-5 text-blue-600" />
              </Link>
            )}
            <div className="mt-10">
              <p className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                A lawyer on your team,{" "}
                <span className="relative inline-block italic text-blue-600 pr-1">
                  not on your payroll.
                  {/* Hand-drawn marker underline, slightly rising left to right */}
                  <svg
                    aria-hidden="true"
                    className="absolute left-0 -bottom-2 md:-bottom-3 w-full h-3 md:h-4 text-blue-500 pointer-events-none"
                    viewBox="0 0 300 20"
                    preserveAspectRatio="none"
                  >
                    <path d="M4 16 C 70 14, 150 10, 296 5" stroke="currentColor" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.55" />
                    <path d="M10 17 C 90 15, 190 11, 288 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.35" />
                  </svg>
                </span>
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-12">
            {[
              { icon: GraduationCap, primary: "Cleveland-Marshall", secondary: "J.D., College of Law" },
              { icon: Building2, primary: "Taft Stettinius & Hollister", secondary: "Former Corporate Associate" },
              { icon: Award, primary: "Since 2017", secondary: "Practicing corporate attorney" },
              { icon: FileText, primary: "1,000+", secondary: "Estate plans" },
              { icon: Briefcase, primary: "500+", secondary: "Businesses protected" },
              { icon: TrendingUp, primary: "$250M+", secondary: "Transactions closed" },
            ].map(({ icon: Icon, primary, secondary }, i) => (
              <div
                key={i}
                className="flex items-center gap-3 bg-white border border-slate-200 hover:border-slate-300 rounded-xl px-4 py-3.5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 ease-out"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-slate-900 font-bold text-sm leading-tight break-words">{primary}</p>
                  <p className="text-slate-500 text-xs leading-tight mt-0.5 break-words">{secondary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Social videos: separate section */}
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="inline-block py-1.5 px-4 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-widest mb-4">
                Social Media
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Get to Know Legal Halp
              </h2>
              <p className="text-slate-500 text-lg mt-2">
                Short videos breaking down how we think about law and help businesses like yours.
              </p>
            </div>

            {/* Desktop arrows */}
            <div className="hidden md:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll("left")}
                disabled={!canScrollLeft}
                className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                disabled={!canScrollRight}
                className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Carousel */}
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 -mx-4 px-4 no-scrollbar"
          >
            {VIDEOS.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>

          {/* Mobile scroll hint */}
          <div className="flex justify-center mt-4 md:hidden">
            <p className="text-slate-400 text-sm">Swipe to see more &rarr;</p>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default VideoCarousel;
