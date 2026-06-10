import { motion, useScroll, useTransform, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useRef, useState, useEffect } from "react";
import {
  Sunburst,
  FanMotif,
  ChevronDivider,
  DiamondOrnament,
  CornerOrnament,
  RevealSection,
  GeometricBackground,
} from "./components/DecoElements";
import {
  GoldParticles,
  AmbientGlow,
  MistEffect,
  CursorGlow,
} from "./components/AmbientEffects";

/* ═══════════════════════════════════════════════════════════════════════════
   IMMERSIVE IMAGE COMPONENTS
   ═══════════════════════════════════════════════════════════════════════════ */

// Full-width parallax image break
function ParallaxImage({
  src,
  alt,
  height = "h-[50vh] sm:h-[60vh]",
  overlay = true,
  children,
}: {
  src: string;
  alt: string;
  height?: string;
  overlay?: boolean;
  children?: React.ReactNode;
}) {
  // Accessibility: respect reduced motion preferences
  const shouldReduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = shouldReduce ? 0 : useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section ref={ref} className={`relative ${height} overflow-hidden`}>
      <motion.div className="absolute inset-0 -inset-y-[20%]" style={shouldReduce ? {} : { y }}>
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </motion.div>
      {overlay && (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-900/40 to-navy-900" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900/30 via-transparent to-navy-900/30" />
        </>
      )}
      {children && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          {children}
        </div>
      )}
    </section>
  );
}

// Reveal image that fades and scales in on scroll
function RevealImage({
  src,
  alt,
  className = "",
  delay = 0,
}: {
  src: string;
  alt: string;
  className?: string;
  delay?: number;
}) {
  // Respect users who prefer reduced motion
  const shouldReduce = useReducedMotion();

  const motionProps = shouldReduce
    ? { initial: {}, whileInView: {}, transition: {} }
    : {
        initial: { opacity: 0, scale: 1.08, y: 30 },
        whileInView: { opacity: 1, scale: 1, y: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] },
      };

  return (
    <motion.div {...motionProps} className={`overflow-hidden ${className}`}>
      <div className="deco-border p-1 bg-navy-800/20">
        <div className="overflow-hidden relative group">
          <motion.img
            src={src}
            alt={alt}
            className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            whileHover={shouldReduce ? {} : { scale: 1.03 }}
            transition={shouldReduce ? {} : { duration: 1 }}
          />
          {/* Gold corner accents on image */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold-400/30" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-gold-400/30" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-gold-400/30" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold-400/30" />
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   SCROLL PROGRESS
   ═══════════════════════════════════════════════════════════════════════════ */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[1px] z-[60] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, transparent, #d4af37, #f0d77b, #d4af37, transparent)",
      }}
    />
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   HERO SECTION
   ═══════════════════════════════════════════════════════════════════════════ */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.3]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 30, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 30, damping: 20 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 20);
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 20);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [mouseX, mouseY]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-spa-fr.jpg')", scale: bgScale }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/60 via-navy-900/40 to-navy-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/40 via-transparent to-navy-900/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(10,14,26,0.7)_100%)]" />
      </motion.div>

      <MistEffect className="z-[1]" />
      <AmbientGlow color="gold" className="top-[20%] left-[10%] z-[1]" />
      <AmbientGlow color="emerald" className="bottom-[10%] right-[5%] z-[1]" />

      <motion.div
        className="absolute inset-0 flex items-center justify-center z-[2] pointer-events-none"
        style={{ x: springX, y: springY }}
      >
        <Sunburst className="w-[900px] h-[900px] opacity-30 animate-rotate-slow" />
      </motion.div>

      <motion.div className="relative z-10 text-center px-6 max-w-4xl mx-auto" style={{ opacity, y: textY }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <FanMotif className="mx-auto mb-8 opacity-60" size={180} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="font-sans-clean text-[10px] sm:text-xs tracking-[0.5em] uppercase text-gold-300/80 mb-8"
        >
          Une Expérience de Bien-Être Privée
        </motion.p>

        <div className="overflow-hidden mb-2">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.9]"
          >
            <span className="text-gold-gradient">Le Sanctuaire</span>
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.2, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.9]"
          >
            <span className="text-ivory">Doré</span>
          </motion.h1>
        </div>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.4, ease: "easeOut" }}
          className="deco-line-thick mx-auto max-w-xs my-10"
        />

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.6 }}
          className="font-body text-xl sm:text-2xl md:text-3xl text-cream/70 max-w-xl mx-auto leading-relaxed italic"
        >
          Là où le silence devient un art
          <br />
          <span className="text-gold-300/60 text-lg sm:text-xl">et le temps, une offrande</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="mt-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-3"
          >
            <span className="font-sans-clean text-[9px] tracking-[0.4em] uppercase text-gold-400/40">
              Descendez
            </span>
            <div className="relative w-5 h-8 border border-gold-400/20 rounded-full">
              <motion.div
                className="absolute left-1/2 -translate-x-1/2 w-1 h-2 bg-gold-400/50 rounded-full"
                animate={{ top: ["4px", "18px", "4px"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-navy-900 via-navy-900/80 to-transparent z-10" />
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   OPENING WHISPER
   ═══════════════════════════════════════════════════════════════════════════ */
function OpeningWhisper() {
  return (
    <section className="relative py-24 sm:py-40 px-6 overflow-hidden section-glow">
      <AmbientGlow color="gold" className="top-0 left-[30%]" />
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <RevealSection>
          <p className="font-body text-2xl sm:text-3xl md:text-4xl leading-relaxed text-cream/60 italic">
            Il existe des lieux que l'on ne trouve pas —
            <br />
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 1.5 }}
              className="text-gold-300/80"
            >
              ce sont eux qui vous trouvent.
            </motion.span>
          </p>
        </RevealSection>
        <RevealSection delay={0.4}>
          <div className="flex items-center justify-center gap-4 mt-12">
            <div className="deco-line flex-1 max-w-20" />
            <div className="h-1.5 w-1.5 rotate-45 bg-gold-400/40" />
            <div className="deco-line flex-1 max-w-20" />
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PHILOSOPHY with side image
   ═══════════════════════════════════════════════════════════════════════════ */
function Philosophy() {
  return (
    <section className="relative py-32 px-6 overflow-hidden section-glow">
      <GeometricBackground className="opacity-20" />
      <MistEffect className="opacity-50" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <RevealSection>
          <ChevronDivider className="mb-16" />
        </RevealSection>

        <RevealSection delay={0.1}>
          <p className="font-sans-clean text-[10px] tracking-[0.5em] uppercase text-gold-400/80 text-center mb-4">
            Notre Philosophie
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-center font-bold mb-4">
            <span className="text-gold-gradient">L'Art du</span>{" "}
            <span className="text-ivory">Silence</span>
          </h2>
          <div className="deco-line mx-auto max-w-24 my-8" />
        </RevealSection>

        {/* Image + Text layout */}
        <div className="grid lg:grid-cols-5 gap-12 mt-16 items-center">
          {/* Large image */}
          <div className="lg:col-span-2">
            <RevealImage
              src="/images/elixir.jpg"
              alt="Élixir doré de bienvenue"
              delay={0.2}
            />
            <RevealSection delay={0.4}>
              <p className="font-body text-sm italic text-cream/25 text-center mt-4">
                L'Élixir de Bienvenue — curcuma, safran & miel
              </p>
            </RevealSection>
          </div>

          {/* Text columns */}
          <div className="lg:col-span-3 space-y-8">
            <RevealSection delay={0.3}>
              <p className="font-body text-xl leading-relaxed text-cream/80">
                Dans un monde qui exige un mouvement perpétuel, nous avons érigé
                un temple dédié à{" "}
                <em className="text-gold-300 not-italic">l'immobilité délibérée</em>.
                Le Sanctuaire Doré n'est pas un simple spa — c'est une philosophie
                de la restauration, une compréhension profonde que le véritable luxe
                réside dans l'abandon du temps lui-même.
              </p>
            </RevealSection>
            <RevealSection delay={0.4}>
              <p className="font-body text-lg leading-relaxed text-cream/55">
                Chaque élément a été composé avec la précision d'un maître
                parfumeur : la température exacte de la pierre sous vos pieds, le
                poids des huiles tièdes glissant sur les muscles fatigués,
                l'architecture du silence conçue pour apaiser même l'esprit le plus
                agité.
              </p>
            </RevealSection>
            <RevealSection delay={0.5}>
              <p className="font-body text-xl leading-relaxed text-cream/80">
                Nous croyons que{" "}
                <em className="text-gold-300 not-italic">le bien-être est un langage sacré</em>{" "}
                — celui qui se parle à travers des essences botaniques rares récoltées
                à l'aube, des techniques ancestrales perfectionnées au fil des
                générations.
              </p>
            </RevealSection>
            <RevealSection delay={0.6}>
              <p className="font-body text-lg leading-relaxed text-cream/50 italic">
                Ceci n'est pas de l'indulgence. C'est la restauration de soi —
                intime, intentionnelle et profondément transformatrice.
              </p>
            </RevealSection>
          </div>
        </div>

        <RevealSection delay={0.7}>
          <DiamondOrnament className="mt-20" />
        </RevealSection>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   FIRST PARALLAX IMAGE BREAK — Thermal Chamber
   ═══════════════════════════════════════════════════════════════════════════ */
function ThermalBreak() {
  return (
    <ParallaxImage
      src="/images/thermal-chamber.jpg"
      alt="Chambre thermale"
      height="h-[45vh] sm:h-[55vh] md:h-[65vh]"
    >
      <div className="text-center px-6 max-w-2xl">
        <RevealSection>
          <p className="font-sans-clean text-[9px] tracking-[0.5em] uppercase text-gold-400/60 mb-4">
            Le Passage Thermal
          </p>
          <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ivory/90 mb-4">
            Vapeur. Pierre. <span className="text-gold-gradient">Silence.</span>
          </h3>
          <div className="deco-line mx-auto max-w-20 my-6" />
          <p className="font-body text-lg sm:text-xl text-cream/50 italic leading-relaxed">
            Cinq chambres thermales conçues pour préparer le corps
            à recevoir la guérison — de la vapeur d'eucalyptus au repos sur marbre chauffé.
          </p>
        </RevealSection>
      </div>
    </ParallaxImage>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   TREATMENTS — with images on each card
   ═══════════════════════════════════════════════════════════════════════════ */
const treatments = [
  {
    number: "I",
    title: "Le Bain Rituel",
    subtitle: "Immersion Sacrée",
    description:
      "Une immersion cérémonielle dans des eaux minérales issues de sources thermales ancestrales, infusées de plantes rares et de feuilles d'or 24 carats — un baptême de lumière pour le corps et l'âme.",
    image: "/images/ritual-bath.jpg",
  },
  {
    number: "II",
    title: "Le Toucher d'Or",
    subtitle: "Massage Signature",
    description:
      "Notre massage signature à quatre mains, exécuté par des maîtres thérapeutes utilisant de l'huile d'ambre tiède et des pierres himalayennes chauffées — une symphonie composée sur le corps.",
    image: "/images/golden-touch.jpg",
  },
  {
    number: "III",
    title: "La Suite du Sanctuaire",
    subtitle: "Retraite Privée",
    description:
      "Une demi-journée de retraite dans votre propre chambre aux chandelles — des soins sur mesure, des élixirs botaniques sélectionnés et un silence ininterrompu pour une métamorphose totale.",
    image: "/images/sanctuary-suite.jpg",
  },
];

function Treatments() {
  return (
    <section className="relative py-32 px-6 overflow-hidden section-glow">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-800/50 to-navy-900" />
      <AmbientGlow color="emerald" className="top-[20%] right-0" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <RevealSection>
          <p className="font-sans-clean text-[10px] tracking-[0.5em] uppercase text-gold-400/80 text-center mb-4">
            Trois Piliers Sacrés
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-center font-bold mb-4">
            <span className="text-ivory">Les </span>
            <span className="text-gold-gradient">Soins</span>
          </h2>
          <div className="deco-line mx-auto max-w-24 my-8" />
        </RevealSection>

        {/* Stacked treatment cards with alternating image/text */}
        <div className="space-y-20 sm:space-y-28 mt-20">
          {treatments.map((t, i) => (
            <RevealSection key={i} delay={0.15}>
              <div className={`grid lg:grid-cols-2 gap-8 sm:gap-12 items-center ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}>
                {/* Image side */}
                <div className={`${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <RevealImage src={t.image} alt={t.title} delay={0.1} className="aspect-[4/3]" />
                </div>

                {/* Text side */}
                <div className={`${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <motion.div
                    initial={{ opacity: 0, x: i % 2 === 0 ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-5"
                  >
                    <p className="font-display text-6xl sm:text-7xl font-bold text-gold-400/10">
                      {t.number}
                    </p>
                    <p className="font-sans-clean text-[9px] tracking-[0.4em] uppercase text-gold-400/50">
                      {t.subtitle}
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl font-semibold text-gold-200">
                      {t.title}
                    </h3>
                    <div className="deco-line max-w-16" />
                    <p className="font-body text-lg sm:text-xl text-cream/55 leading-relaxed">
                      {t.description}
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.02, x: 4 }}
                      className="mt-4 font-sans-clean text-[10px] tracking-[0.35em] uppercase text-gold-400/70 hover:text-gold-300 transition-colors duration-500 cursor-pointer flex items-center gap-3 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-400"
                    >
                      <span>Découvrir</span>
                      <motion.span
                        className="inline-block"
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      >
                        →
                      </motion.span>
                    </motion.button>
                  </motion.div>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   THE JOURNEY SECTION
   ═══════════════════════════════════════════════════════════════════════════ */
const journeySteps = [
  {
    phase: "Phase I",
    title: "Le Seuil",
    description:
      "Franchissez le seuil vers un autre monde. Vous êtes accueilli par votre nom, enveloppé dans du lin chaud, et l'on vous offre un élixir doré de curcuma, safran et miel.",
  },
  {
    phase: "Phase II",
    title: "La Purification",
    description:
      "Un passage guidé à travers notre circuit thermal — vapeur d'eucalyptus, bain glacé et repos sur marbre chauffé — préparant le corps à recevoir ce qui va suivre.",
  },
  {
    phase: "Phase III",
    title: "La Restauration",
    description:
      "Votre rituel choisi commence. Des maîtres thérapeutes travaillent avec intuition et expertise, utilisant des techniques transmises à travers les siècles.",
  },
  {
    phase: "Phase IV",
    title: "L'Immobilité",
    description:
      "Reposez-vous dans un cocon privé de silence. Savourez des infusions d'herbes rares tandis que les soins pénètrent les couches les plus profondes du corps.",
  },
  {
    phase: "Phase V",
    title: "Le Retour",
    description:
      "Retrouvez le monde, renouvelé. Un mélange botanique sur mesure est préparé pour vous — un pont entre cette paix et votre vie quotidienne.",
  },
];

function Journey() {
  return (
    <section className="relative py-32 px-6 overflow-hidden section-glow">
      <GeometricBackground className="opacity-15" />
      <AmbientGlow color="gold" className="bottom-[20%] left-[10%]" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <RevealSection>
          <p className="font-sans-clean text-[10px] tracking-[0.5em] uppercase text-gold-400/80 text-center mb-4">
            Votre Passage
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-center font-bold mb-4">
            <span className="text-gold-gradient">Le Voyage</span>
          </h2>
          <div className="deco-line mx-auto max-w-24 my-8" />
        </RevealSection>

        <div className="relative mt-20">
          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold-400/25 to-transparent sm:-translate-x-px" />

          {journeySteps.map((step, i) => (
            <RevealSection key={i} delay={0.15 * (i + 1)}>
              <div
                className={`relative flex items-start gap-8 mb-20 last:mb-0 ${
                  i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                } flex-row`}
              >
                <div
                  className={`flex-1 pl-16 sm:pl-0 ${
                    i % 2 === 0 ? "sm:text-right sm:pr-14" : "sm:text-left sm:pl-14"
                  }`}
                >
                  <p className="font-sans-clean text-[10px] tracking-[0.4em] uppercase text-gold-400/60 mb-2">
                    {step.phase}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-gold-200 mb-3">
                    {step.title}
                  </h3>
                  <p className="font-body text-base sm:text-lg text-cream/50 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="absolute left-6 sm:left-1/2 sm:-translate-x-1/2 -translate-x-1/2 flex items-center justify-center">
                  <motion.div
                    whileInView={{ scale: [0.6, 1.15, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.15 * (i + 1), ease: "easeOut" }}
                    className="relative"
                  >
                    <div className="absolute inset-0 -m-2 bg-gold-400/10 rounded-full blur-md" />
                    <div className="h-4 w-4 rotate-45 border border-gold-400 bg-navy-900 relative" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="h-1.5 w-1.5 rotate-45 bg-gold-400" />
                    </div>
                  </motion.div>
                </div>

                <div className="hidden sm:block flex-1" />
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   STATS SECTION
   ═══════════════════════════════════════════════════════════════════════════ */
const stats = [
  { value: "87", label: "Essences Botaniques" },
  { value: "16", label: "Maîtres Thérapeutes" },
  { value: "5", label: "Chambres Thermales" },
  { value: "∞", label: "Instants de Paix" },
];

function Stats() {
  return (
    <section className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-emerald-deco-700/8 to-navy-900" />
      <div className="relative z-10 max-w-5xl mx-auto">
        <RevealSection>
          <ChevronDivider className="mb-16" />
        </RevealSection>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
          {stats.map((stat, i) => (
            <RevealSection key={i} delay={0.12 * (i + 1)}>
              <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.4 }} className="text-center cursor-default">
                <p className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-gold-gradient mb-2">
                  {stat.value}
                </p>
                <div className="deco-line mx-auto max-w-8 my-3" />
                <p className="font-sans-clean text-[10px] tracking-[0.3em] uppercase text-cream/40">
                  {stat.label}
                </p>
              </motion.div>
            </RevealSection>
          ))}
        </div>
        <RevealSection delay={0.6}>
          <ChevronDivider className="mt-16" />
        </RevealSection>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   SENSORY INTERLUDE — immersive word reveal
   ═══════════════════════════════════════════════════════════════════════════ */
function SensoryInterlude() {
  const words = [
    "Chaleur.", "Silence.", "Lumière dorée.", "Pierres chaudes.",
    "Vapeur d'eucalyptus.", "Huile d'ambre.", "Pétales de rose.", "Paix absolue.",
  ];

  return (
    <section className="relative py-28 sm:py-36 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-emerald-deco-700/5 to-navy-900" />
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <RevealSection>
          <p className="font-sans-clean text-[9px] tracking-[0.5em] uppercase text-gold-400/30 mb-12">
            Fermez les yeux. Imaginez.
          </p>
        </RevealSection>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
          {words.map((word, i) => (
            <RevealSection key={i} delay={0.15 * i}>
              <motion.span
                whileInView={{ opacity: [0, 1], filter: ["blur(8px)", "blur(0px)"] }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.15 * i }}
                className="font-display text-2xl sm:text-3xl md:text-4xl italic text-cream/30 hover:text-gold-300/60 transition-colors duration-700 cursor-default"
              >
                {word}
              </motion.span>
            </RevealSection>
          ))}
        </div>
        <RevealSection delay={1.2}>
          <div className="flex items-center justify-center gap-4 mt-16">
            <div className="deco-line flex-1 max-w-20" />
            <div className="h-1.5 w-1.5 rotate-45 bg-gold-400/30" />
            <div className="deco-line flex-1 max-w-20" />
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   BOTANICALS — with large hero image
   ═══════════════════════════════════════════════════════════════════════════ */
const botanicals = [
  { name: "Feuille d'Or 24 Carats", origin: "Alpes Suisses", note: "Éclat & renouvellement" },
  { name: "Extrait de Lotus Bleu", origin: "Vallée du Nil", note: "Calme profond & clarté" },
  { name: "Quartz Rose de l'Himalaya", origin: "Népal", note: "Guérison thermale" },
  { name: "Huile d'Oud & d'Ambre", origin: "Laos", note: "Chaleur ancrante" },
  { name: "Sérum de Truffe Blanche", origin: "Piémont", note: "Restauration cellulaire" },
  { name: "Argile de Cendres Volcaniques", origin: "Islande", note: "Purification & détox" },
];

function Botanicals() {
  return (
    <section className="relative py-32 px-6 overflow-hidden section-glow">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-800/30 to-navy-900" />
      <AmbientGlow color="emerald" className="top-[30%] left-[20%]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <RevealSection>
          <p className="font-sans-clean text-[10px] tracking-[0.5em] uppercase text-gold-400/80 text-center mb-4">
            Puisées de la Terre
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-center font-bold mb-4">
            <span className="text-ivory">Essences </span>
            <span className="text-gold-gradient">Signatures</span>
          </h2>
          <div className="deco-line mx-auto max-w-24 my-8" />
        </RevealSection>

        {/* Large botanicals image */}
        <RevealSection delay={0.15}>
          <RevealImage
            src="/images/botanicals.jpg"
            alt="Essences botaniques signatures"
            className="max-w-3xl mx-auto aspect-[16/9] mb-6"
          />
          <p className="font-body text-sm italic text-cream/20 text-center mb-16">
            Nos ingrédients sacrés — récoltés à leur apogée, appliqués comme une prière
          </p>
        </RevealSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {botanicals.map((item, i) => (
            <RevealSection key={i} delay={0.1 * (i + 1)}>
              <motion.div
                whileHover={{ scale: 1.03, transition: { duration: 0.4 } }}
                className="deco-border bg-navy-800/20 backdrop-blur-sm p-6 sm:p-7 group cursor-default"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-display text-lg font-semibold text-gold-200 mb-1">
                      {item.name}
                    </h4>
                    <p className="font-sans-clean text-[9px] tracking-[0.3em] uppercase text-gold-400/50 mb-3">
                      {item.origin}
                    </p>
                    <p className="font-body text-sm text-cream/40 italic">{item.note}</p>
                  </div>
                  <div className="shrink-0 mt-1 relative">
                    <div className="h-2.5 w-2.5 rotate-45 border border-gold-400/30 group-hover:border-gold-400 group-hover:bg-gold-400/20 transition-all duration-500" />
                  </div>
                </div>
              </motion.div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   TESTIMONIAL with background image
   ═══════════════════════════════════════════════════════════════════════════ */
function Testimonial() {
  return (
    <ParallaxImage
      src="/images/sanctuary-suite.jpg"
      alt="Suite du Sanctuaire"
      height="h-auto min-h-[60vh] sm:min-h-[70vh]"
    >
      <div className="py-28 sm:py-36 px-6 w-full">
        <div className="max-w-3xl mx-auto text-center">
          <RevealSection>
            <FanMotif className="mx-auto mb-14 opacity-40" size={100} />
          </RevealSection>
          <RevealSection delay={0.2}>
            <p className="font-sans-clean text-[9px] tracking-[0.5em] uppercase text-gold-400/50 mb-8">
              Paroles d'un Invité
            </p>
          </RevealSection>
          <RevealSection delay={0.3}>
            <blockquote className="font-display text-2xl sm:text-3xl md:text-4xl italic text-cream/90 leading-relaxed mb-10">
              « J'ai visité des sanctuaires à travers le monde entier. Aucun n'a
              compris l'architecture du silence comme celui-ci — ici, même le temps{" "}
              <motion.span
                initial={{ opacity: 0.3 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 1.5 }}
                className="text-gold-300 not-italic"
              >
                apprend à s'agenouiller
              </motion.span>
              . »
            </blockquote>
          </RevealSection>
          <RevealSection delay={0.5}>
            <div className="deco-line mx-auto max-w-16 my-8" />
            <p className="font-sans-clean text-[10px] tracking-[0.4em] uppercase text-gold-400/60">
              Un Invité Distingué
            </p>
            <p className="font-body text-sm text-cream/25 mt-2 italic">
              Suite du Sanctuaire, Retraite du Solstice d'Hiver
            </p>
          </RevealSection>
        </div>
      </div>
    </ParallaxImage>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PRICING / OFFERINGS
   ═══════════════════════════════════════════════════════════════════════════ */
const offerings = [
  {
    title: "Le Bain Rituel",
    duration: "90 minutes",
    price: "380",
    features: [
      "Immersion thermale minérale",
      "Infusion de feuilles d'or 24 carats",
      "Passage de vapeur botanique",
      "Service de champagne glacé",
    ],
  },
  {
    title: "Le Toucher d'Or",
    duration: "120 minutes",
    price: "620",
    features: [
      "Massage signature à quatre mains",
      "Thérapie aux pierres himalayennes",
      "Cérémonie d'huile d'ambre tiède",
      "Suite d'intégration privée",
    ],
    featured: true,
  },
  {
    title: "La Suite du Sanctuaire",
    duration: "Demi-journée",
    price: "1 400",
    features: [
      "Chambre privée aux chandelles",
      "Séquence de soins sur mesure",
      "Élixirs botaniques sélectionnés",
      "Mélange bien-être à emporter",
    ],
  },
];

function Pricing() {
  return (
    <section className="relative py-32 px-6 overflow-hidden section-glow">
      <GeometricBackground className="opacity-10" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <RevealSection>
          <p className="font-sans-clean text-[10px] tracking-[0.5em] uppercase text-gold-400/80 text-center mb-4">
            Investissement en Soi
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-center font-bold mb-4">
            <span className="text-gold-gradient">Nos Rituels</span>
          </h2>
          <div className="deco-line mx-auto max-w-24 my-8" />
        </RevealSection>

        <div className="grid md:grid-cols-3 gap-8 mt-16 items-start">
          {offerings.map((offer, i) => (
            <RevealSection key={i} delay={0.2 * (i + 1)}>
              <motion.div
                whileHover={{ y: -6, transition: { duration: 0.5, ease: "easeOut" } }}
                className={`relative deco-border p-8 sm:p-10 text-center h-full ${
                  offer.featured
                    ? "bg-gradient-to-b from-gold-400/8 via-navy-800/60 to-navy-800/40"
                    : "bg-navy-800/25"
                } backdrop-blur-sm`}
              >
                <CornerOrnament position="tl" />
                <CornerOrnament position="tr" />
                <CornerOrnament position="bl" />
                <CornerOrnament position="br" />

                {offer.featured && (
                  <p className="font-sans-clean text-[8px] tracking-[0.5em] uppercase text-gold-300/80 mb-6 border border-gold-400/25 inline-block px-4 py-1.5">
                    Signature
                  </p>
                )}

                <h3 className="font-display text-xl sm:text-2xl font-semibold text-gold-200 mb-2 mt-2">
                  {offer.title}
                </h3>
                <p className="font-sans-clean text-[9px] tracking-[0.3em] uppercase text-cream/35 mb-6">
                  {offer.duration}
                </p>
                <div className="deco-line mx-auto max-w-12 my-6" />
                <p className="font-display text-4xl sm:text-5xl font-bold text-gold-gradient mb-1">
                  {offer.price}€
                </p>
                <p className="font-sans-clean text-[9px] tracking-[0.25em] uppercase text-cream/25 mb-8">
                  par expérience
                </p>
                <ul className="space-y-3 mb-10">
                  {offer.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-left">
                      <div className="h-1.5 w-1.5 rotate-45 bg-gold-400/50 shrink-0" />
                      <span className="font-body text-sm text-cream/50">{f}</span>
                    </li>
                  ))}
                </ul>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className={`w-full border py-3.5 font-sans-clean text-[10px] tracking-[0.35em] uppercase transition-all duration-500 cursor-pointer ${
                    offer.featured
                      ? "border-gold-400/70 text-gold-200 bg-gold-400/8 hover:bg-gold-400/18"
                      : "border-gold-400/30 text-gold-300/70 hover:bg-gold-400/8 hover:text-gold-200 hover:border-gold-400/50"
                  }`}
                >
                  Réserver
                </motion.button>
              </motion.div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   MEMBERSHIP CTA
   ═══════════════════════════════════════════════════════════════════════════ */
function MembershipCTA() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="relative py-36 px-6 overflow-hidden section-glow">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-700/15 to-navy-900" />
      <GeometricBackground className="opacity-15" />
      <AmbientGlow color="gold" className="top-[20%] right-[30%]" />
      <MistEffect className="opacity-30" />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <RevealSection>
          <DiamondOrnament className="mb-14" />
        </RevealSection>

        <RevealSection delay={0.1}>
          <p className="font-sans-clean text-[10px] tracking-[0.5em] uppercase text-gold-400/80 mb-5">
            Sur Invitation Uniquement
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            <span className="text-ivory">Commencez Votre</span>
            <br />
            <span className="text-gold-gradient">Restauration</span>
          </h2>
        </RevealSection>

        <RevealSection delay={0.2}>
          <p className="font-body text-lg sm:text-xl text-cream/50 leading-relaxed mb-14 max-w-lg mx-auto">
            L'adhésion au Sanctuaire Doré est réservée à ceux qui comprennent
            que le véritable bien-être n'est pas un luxe — c'est une nécessité
            sacrée.
          </p>
        </RevealSection>

        <RevealSection delay={0.3}>
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="deco-border p-1 max-w-md mx-auto">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Votre nom"
                  className="w-full bg-navy-800/60 backdrop-blur-sm px-6 py-4 font-sans-clean text-sm tracking-wider text-ivory placeholder:text-cream/25 outline-none border-none"
                />
              </div>
              <div className="deco-border p-1 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Votre adresse email"
                  required
                  className="w-full bg-navy-800/60 backdrop-blur-sm px-6 py-4 font-sans-clean text-sm tracking-wider text-ivory placeholder:text-cream/25 outline-none border-none"
                />
              </div>
              <div className="pt-4">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative group cursor-pointer"
                >
                  <div className="gold-shimmer absolute inset-x-0 top-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{ height: "1px" }} />
                  <div className="border border-gold-400/50 px-14 py-4.5 font-sans-clean text-[10px] tracking-[0.45em] uppercase text-gold-300/90 hover:bg-gold-400/8 hover:text-gold-200 transition-all duration-700">
                    Demander une Consultation
                  </div>
                  <div className="gold-shimmer absolute inset-x-0 bottom-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{ height: "1px" }} />
                </motion.button>
              </div>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="deco-border p-14 bg-navy-800/30 backdrop-blur-sm"
            >
              <CornerOrnament position="tl" />
              <CornerOrnament position="tr" />
              <CornerOrnament position="bl" />
              <CornerOrnament position="br" />
              <div className="space-y-5">
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
                  className="h-8 w-8 rotate-45 border border-gold-400 mx-auto"
                >
                  <div className="h-full w-full flex items-center justify-center">
                    <div className="h-3 w-3 rotate-45 bg-gold-400/80" />
                  </div>
                </motion.div>
                <p className="font-display text-2xl sm:text-3xl text-gold-200">
                  Votre demande a été reçue
                </p>
                <p className="font-body text-base sm:text-lg text-cream/50 leading-relaxed">
                  Notre concierge bien-être vous contactera sous 24 heures pour
                  organiser votre consultation privée et votre visite du sanctuaire.
                </p>
              </div>
            </motion.div>
          )}
        </RevealSection>

        <RevealSection delay={0.6}>
          <p className="mt-14 font-sans-clean text-[9px] tracking-[0.25em] uppercase text-cream/20">
            Limité à 120 membres par saison
          </p>
        </RevealSection>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900 to-black" />
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <RevealSection>
          <FanMotif className="mx-auto mb-10 opacity-30" size={80} />
        </RevealSection>
        <RevealSection delay={0.1}>
          <h3 className="font-display text-3xl sm:text-4xl font-bold text-gold-gradient mb-2">
            Le Sanctuaire Doré
          </h3>
          <p className="font-sans-clean text-[9px] tracking-[0.5em] uppercase text-cream/25 mb-10">
            Une Expérience de Bien-Être Privée
          </p>
        </RevealSection>
        <RevealSection delay={0.2}>
          <div className="flex items-center justify-center gap-6 sm:gap-10 mb-10 flex-wrap">
            {["Les Soins", "Le Voyage", "Essences", "Rituels", "Contact"].map((item) => (
              <span key={item} className="font-sans-clean text-[11px] tracking-wider text-cream/35 hover:text-gold-300 transition-colors duration-500 cursor-pointer">
                {item}
              </span>
            ))}
          </div>
        </RevealSection>
        <RevealSection delay={0.3}>
          <div className="deco-line mx-auto max-w-72 mb-10" />
          <div className="flex items-center justify-center gap-5 mb-10">
            {["I", "F", "P"].map((letter) => (
              <motion.div
                key={letter}
                whileHover={{ scale: 1.1 }}
                className="h-9 w-9 border border-gold-400/20 flex items-center justify-center hover:bg-gold-400/8 transition-all duration-500 cursor-pointer"
              >
                <span className="font-sans-clean text-[10px] text-gold-400/50">{letter}</span>
              </motion.div>
            ))}
          </div>
          <p className="font-body text-sm text-cream/15 italic mb-4">
            « Là où l'art de la restauration devient rituel sacré »
          </p>
          <p className="font-sans-clean text-[9px] tracking-[0.25em] text-cream/15">
            © MMXXVI · LE SANCTUAIRE DORÉ · TOUS DROITS RÉSERVÉS
          </p>
        </RevealSection>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   NAV BAR
   ═══════════════════════════════════════════════════════════════════════════ */
function NavBar() {
  const { t, i18n } = useTranslation();
  const toggleLanguage = () => {
    const newLang = i18n.language === 'fr' ? 'ar' : 'fr';
    i18n.changeLanguage(newLang);
    document.documentElement.setAttribute('dir', newLang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.lang = newLang;
  };

  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 200], [0, 0.95]);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
        style={{
          backgroundColor: useTransform(bgOpacity, (v) => `rgba(10, 14, 26, ${v})`),
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-3 w-3 rotate-45 border border-gold-400 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-1 w-1 rotate-45 bg-gold-400" />
              </div>
            </div>
            <span className="font-display text-xs sm:text-sm font-semibold text-gold-200 tracking-wider">
              LE SANCTUAIRE DORÉ
            </span>
          </div>
       <div className="hidden md:flex items-center gap-8">
    {["Les Soins", "Le Voyage", "Rituels", "Adhésion"].map((item) => (
      <button
        key={item}
        type="button"
        aria-label={item}
        className="font-sans-clean text-[10px] tracking-[0.3em] uppercase text-cream/45 hover:text-gold-300 transition-colors duration-500 cursor-pointer
  focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-400"
      >
        {item}
      </button>
    ))}

    
          <div className="flex items-center gap-4">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="border border-gold-400/35 px-4 py-1.5 cursor-pointer hover:bg-gold-400/8 transition-all duration-500 hidden sm:block"
            >
              <span className="font-sans-clean text-[9px] tracking-[0.35em] uppercase text-gold-300/80">
                Réserver
              </span>
            </motion.div>
            <button
              onClick={toggleLanguage}
              aria-label="Toggle language"
              className="px-2 py-1 text-xs font-medium text-cream/80 border border-cream/30 rounded hover:bg-cream/10 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-400"
            >
              {i18n.language === 'fr' ? 'AR' : 'FR'}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5 cursor-pointer"
            >
              <motion.div animate={mobileOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }} className="w-5 h-px bg-gold-400/60" />
              <motion.div animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }} className="w-5 h-px bg-gold-400/60" />
              <motion.div animate={mobileOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }} className="w-5 h-px bg-gold-400/60" />
            </button>
          </div>
        </div>
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.2), transparent)",
            opacity: bgOpacity,
          }}
        />
      </motion.nav>

      <motion.div
        initial={false}
        animate={mobileOpen ? { opacity: 1, pointerEvents: "auto" as const } : { opacity: 0, pointerEvents: "none" as const }}
        transition={{ duration: 0.4 }}
        className="fixed inset-0 z-40 bg-navy-900/95 backdrop-blur-xl flex items-center justify-center md:hidden"
      >
        <div className="hidden md:flex items-center gap-8">
    {["Les Soins", "Le Voyage", "Rituels", "Adhésion"].map((item) => (
      <button
        key={item}
        type="button"
        aria-label={item}
        className="font-sans-clean text-[10px] tracking-[0.3em] uppercase text-cream/45 hover:text-gold-300 transition-colors duration-500 cursor-pointer
  focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-400"
      >
        {item}
      </button>
    ))}      </motion.div>


/* ═══════════════════════════════════════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════════════════════════════════════ */
export default function App() {
  return (
    <div className="relative bg-navy-900 text-ivory">
      {/* Global ambient effects */}
      <GoldParticles count={20} />
      <CursorGlow />
      <ScrollProgress />

      {/* Sections */}
      <NavBar />
      <Hero />
      <OpeningWhisper />
      <Philosophy />
      <ThermalBreak />
      <Treatments />
      <Journey />
      <Stats />
      <SensoryInterlude />
      <Botanicals />
      <Testimonial />
      <Pricing />
      <MembershipCTA />
      <Footer />
    </div>
  );
}
