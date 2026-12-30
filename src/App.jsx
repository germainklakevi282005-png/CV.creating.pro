import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowUpRight,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

/**
 * CONFIGURATION DU PROFIL
 * Modifie cet objet pour personnaliser instantanément tout le site CV.
 * Remplace également public/cv.pdf par ton vrai fichier PDF.
 */
const PROFILE = {
  initials: 'CL',
  shortName: 'C. Laurent',
  fullName: 'Camille Laurent',
  title: "Architecte d'intérieur & Directrice Artistique",
  // Laisse vide pour afficher les initiales dans le cercle placeholder,
  // ou renseigne un chemin/URL d'image (ex: '/photo.jpg').
  avatarUrl: '',
  heroImage:
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80',
  cvFile: './cv.pdf',
  cvDownloadName: 'CV-Camille-Laurent.pdf',
  stats: [
    { value: "8 ans d'expérience" },
    { value: '42 projets' },
    { value: 'Paris' },
  ],
  about:
    "J'imagine des espaces et des identités visuelles où chaque ligne, matière et silence trouve sa juste place. À la croisée de l'architecture d'intérieur et de la direction artistique, j'accompagne les marques, galeries et studios exigeants pour traduire leur vision en expériences tangibles et durables. Ma démarche privilégie la rigueur structurelle, la lumière naturelle et une sobriété qui traverse le temps sans jamais s'effacer.",
  aboutMeta: [
    { label: 'Approche', value: 'Minimalisme intentionnel' },
    { label: 'Disponibilité', value: 'Missions & direction créative' },
    { label: 'Base', value: 'Paris · Europe & remote' },
  ],
  experiences: [
    {
      period: '2022 — Présent',
      role: 'Fondatrice & Directrice Artistique',
      company: 'Atelier Ligne Claire · Paris',
      description:
        "Direction créative et conception architecturale pour des lieux culturels, boutiques concept et résidences privées. Pilotage d'une équipe pluridisciplinaire de 6 designers et artisans sur 18 livrables majeurs.",
    },
    {
      period: '2019 — 2022',
      role: "Architecte d'intérieur Senior",
      company: 'Studio Moreau & Associés · Paris',
      description:
        "Conception de A à Z d'espaces commerciaux haut de gamme et de bureaux d'exception en Europe. Coordination des chantiers, sélection des matériaux bruts et relation directe avec les maîtres d'ouvrage.",
    },
    {
      period: '2017 — 2019',
      role: 'Designer Spatial & Scénographe',
      company: 'Fondation Belvédère · Lyon',
      description:
        "Création de parcours d'exposition immersifs, dessin de mobilier sur mesure et modélisation 3D pour des rétrospectives d'art contemporain accueillant plus de 90 000 visiteurs par an.",
    },
  ],
  // Exactement 5 compétences pour le graphique Radar de Compétences
  skills: [
    {
      name: 'Direction Artistique',
      shortLabel: 'Direction Art.',
      level: 95,
      note: 'Vision globale, narration visuelle & curation',
    },
    {
      name: "Architecture d'intérieur",
      shortLabel: 'Architecture',
      level: 92,
      note: 'Espaces, circulations & lumière naturelle',
    },
    {
      name: 'Design Spatial & 3D',
      shortLabel: 'Spatial & 3D',
      level: 88,
      note: 'Volumes, rendus & prototypage d’ambiance',
    },
    {
      name: 'Gestion de Projet',
      shortLabel: 'Pilotage',
      level: 90,
      note: 'Budget, fournisseurs & suivi de chantier',
    },
    {
      name: 'Identité & Matériaux',
      shortLabel: 'Matériaux',
      level: 84,
      note: 'Bois brut, pierre, métal & palettes sur mesure',
    },
  ],
  education: [
    {
      year: '2015 — 2017',
      degree: "Master Architecture d'Intérieur & Scénographie",
      institution: "École Camondo — Les Arts Décoratifs, Paris",
      note: 'Mention très bien · Mémoire sur la lumière dans les espaces silencieux',
    },
    {
      year: '2012 — 2015',
      degree: "Licence Design d'Espace",
      institution: 'École Nationale Supérieure des Arts Appliqués et des Métiers d’Art',
      note: 'Spécialisation mobilier contemporain et éco-conception',
    },
    {
      year: '2021',
      degree: 'Formation Direction Artistique & Identité de Marque',
      institution: 'Institut Français de la Mode, Paris',
      note: 'Programme exécutif — stratégie de marque & direction photo',
    },
  ],
  contact: {
    email: 'bonjour@camillelaurent.fr',
    phone: '+33 6 12 34 56 78',
    location: 'Paris, France',
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
    instagram: 'https://instagram.com',
  },
  year: 2026,
}

const NAV_LINKS = [
  { label: 'À propos', href: '#a-propos' },
  { label: 'Expérience', href: '#experience' },
  { label: 'Compétences', href: '#competences' },
  { label: 'Contact', href: '#contact' },
]

function getRadarPoint(index, total, radius, cx, cy) {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / total
  return {
    x: cx + radius * Math.cos(angle),
    y: cy + radius * Math.sin(angle),
    angle,
  }
}

export default function App() {
  const appRef = useRef(null)
  const heroRef = useRef(null)
  const [navScrolled, setNavScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSkillIndex, setActiveSkillIndex] = useState(null)

  // Navbar morphing via IntersectionObserver
  useEffect(() => {
    const heroEl = heroRef.current
    if (!heroEl) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setNavScrolled(!entry.isIntersecting)
      },
      {
        threshold: 0.12,
        rootMargin: '-60px 0px 0px 0px',
      },
    )

    observer.observe(heroEl)
    return () => observer.disconnect()
  }, [])

  // All GSAP animations scoped inside gsap.context()
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero stagger entrance (0.12s step)
      gsap.from('.hero-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        stagger: 0.12,
        clearProps: 'transform,opacity',
      })

      // Subtle architectural parallax on hero backdrop
      gsap.to('.hero-backdrop', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // About manifesto fade-up + vertical coral divider draw
      gsap.from('.about-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: '#a-propos',
          start: 'top 78%',
          once: true,
        },
      })

      gsap.from('.about-divider', {
        scaleY: 0,
        transformOrigin: 'top center',
        duration: 0.9,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: '#a-propos',
          start: 'top 78%',
          once: true,
        },
      })

      // Experience central line draw
      gsap.from('.timeline-stem', {
        scaleY: 0,
        transformOrigin: 'top center',
        ease: 'none',
        scrollTrigger: {
          trigger: '.timeline-wrapper',
          start: 'top 78%',
          end: 'bottom 70%',
          scrub: 0.6,
        },
      })

      // Experience cards slide-in + single dot pulse
      gsap.utils.toArray('.experience-item').forEach((item, idx) => {
        const card = item.querySelector('.experience-card')
        const dot = item.querySelector('.timeline-dot')
        const ring = item.querySelector('.timeline-dot-ring')
        const isLeft = idx % 2 === 0
        const fromX = window.innerWidth >= 768 ? (isLeft ? -48 : 48) : 28

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: 'top 84%',
            once: true,
          },
        })

        tl.from(card, {
          x: fromX,
          y: 22,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
        })

        if (dot) {
          tl.from(
            dot,
            {
              scale: 0,
              duration: 0.45,
              ease: 'back.out(1.8)',
            },
            '-=0.55',
          )
        }

        if (ring) {
          tl.fromTo(
            ring,
            { scale: 1, opacity: 0.85 },
            {
              scale: 2.8,
              opacity: 0,
              duration: 0.95,
              ease: 'power2.out',
            },
            '-=0.25',
          )
        }
      })

      // Skills Radar animation (axes -> polygon stroke-dashoffset -> fill -> dots + counters)
      const radarTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#competences',
          start: 'top 72%',
          once: true,
        },
      })

      radarTl.from('.skills-header', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.08,
      })

      const axes = gsap.utils.toArray('.radar-axis')
      axes.forEach((axis) => {
        const length = axis.getTotalLength()
        gsap.set(axis, { strokeDasharray: length, strokeDashoffset: length })
      })

      radarTl.to(
        axes,
        {
          strokeDashoffset: 0,
          duration: 0.5,
          ease: 'power2.out',
          stagger: 0.09,
        },
        '-=0.3',
      )

      const polygonStroke = document.querySelector('.radar-polygon-stroke')
      if (polygonStroke) {
        const polyLength = polygonStroke.getTotalLength()
        gsap.set(polygonStroke, {
          strokeDasharray: polyLength,
          strokeDashoffset: polyLength,
        })
        radarTl.to(
          polygonStroke,
          {
            strokeDashoffset: 0,
            duration: 1.15,
            ease: 'power2.inOut',
          },
          '-=0.15',
        )
      }

      radarTl.to(
        '.radar-polygon-fill',
        {
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
        },
        '-=0.45',
      )

      radarTl.from(
        '.radar-node',
        {
          scale: 0,
          transformOrigin: 'center center',
          duration: 0.45,
          ease: 'back.out(2)',
          stagger: 0.08,
        },
        '-=0.5',
      )

      radarTl.from(
        '.radar-label',
        {
          opacity: 0,
          y: 8,
          duration: 0.55,
          ease: 'power2.out',
          stagger: 0.06,
        },
        '-=0.55',
      )

      // Skills list rows stagger + animated percentage counters
      gsap.from('.skill-row', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.skills-list',
          start: 'top 80%',
          once: true,
        },
      })

      gsap.utils.toArray('.skill-counter').forEach((counterEl) => {
        const targetVal = Number(counterEl.getAttribute('data-target') || 0)
        const state = { val: 0 }
        gsap.to(state, {
          val: targetVal,
          duration: 1.3,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#competences',
            start: 'top 72%',
            once: true,
          },
          onUpdate: () => {
            counterEl.textContent = `${Math.round(state.val)}%`
          },
        })
      })

      // Education stagger fade-up
      gsap.from('.education-card', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: '#formation',
          start: 'top 78%',
          once: true,
        },
      })

      // Contact reveal & icon stagger
      gsap.from('.contact-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 78%',
          once: true,
        },
      })

      gsap.from('.contact-item', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        stagger: 0.09,
        scrollTrigger: {
          trigger: '.contact-links',
          start: 'top 86%',
          once: true,
        },
      })
    }, appRef)

    return () => ctx.revert()
  }, [])

  // Radar geometry calculations
  const radarSize = 420
  const cx = radarSize / 2
  const cy = radarSize / 2
  const maxRadius = 128
  const labelRadius = 158
  const gridLevels = [0.25, 0.5, 0.75, 1]
  const totalSkills = PROFILE.skills.length

  const dataPoints = PROFILE.skills.map((skill, idx) =>
    getRadarPoint(idx, totalSkills, (skill.level / 100) * maxRadius, cx, cy),
  )
  const dataPolygonPoints = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')

  const contactLinks = [
    {
      label: PROFILE.contact.email,
      href: `mailto:${PROFILE.contact.email}`,
      caption: 'Email',
      icon: Mail,
      external: false,
    },
    {
      label: PROFILE.contact.phone,
      href: `tel:${PROFILE.contact.phone.replace(/\s+/g, '')}`,
      caption: 'Téléphone',
      icon: Phone,
      external: false,
    },
    {
      label: 'LinkedIn',
      href: PROFILE.contact.linkedin,
      caption: 'Réseau',
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      href: PROFILE.contact.github,
      caption: 'Archive',
      icon: Github,
      external: true,
    },
    {
      label: 'Instagram',
      href: PROFILE.contact.instagram,
      caption: 'Journal visuel',
      icon: Instagram,
      external: true,
    },
  ]

  return (
    <div ref={appRef} className="relative min-h-screen bg-neige text-graphite">
      {/* Overlay de bruit SVG global (0.05 opacité) */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* A. NAVBAR — La Signature Flottante */}
      <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl">
        <nav
          className={`flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-full border transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${navScrolled
              ? 'bg-neige/60 backdrop-blur-xl text-encre border-encre/10 shadow-[0_12px_40px_rgba(28,28,30,0.08)]'
              : 'bg-transparent text-neige border-white/15'
            }`}
          aria-label="Navigation principale"
        >
          <a
            href="#hero"
            className="flex items-center gap-2.5 shrink-0 link-lift group"
          >
            <span
              className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-medium tracking-wider border transition-colors ${navScrolled
                  ? 'bg-encre text-neige border-encre'
                  : 'bg-white/10 text-neige border-white/25'
                }`}
            >
              {PROFILE.initials}
            </span>
            <span className="hidden sm:inline font-sans text-sm font-semibold tracking-tight">
              {PROFILE.shortName}
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`inline-block text-sm font-medium tracking-tight link-lift ${navScrolled
                      ? 'text-graphite/80 hover:text-corail'
                      : 'text-neige/85 hover:text-neige'
                    }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.cvFile}
              download={PROFILE.cvDownloadName}
              className="btn-magnetic inline-flex items-center gap-2 rounded-full bg-corail text-neige px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold tracking-tight shadow-[0_6px_20px_rgba(232,99,74,0.3)]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Télécharger CV</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors ${navScrolled
                  ? 'border-encre/15 text-encre hover:bg-encre/5'
                  : 'border-white/25 text-neige hover:bg-white/10'
                }`}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Menu mobile compact */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 rounded-[2rem] bg-neige/95 backdrop-blur-xl border border-encre/10 shadow-[0_18px_40px_rgba(28,28,30,0.14)] p-4">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-full px-4 py-2.5 text-sm font-medium text-encre hover:bg-encre/5 hover:text-corail transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <main>
        {/* B. SECTION HERO — La Première Impression */}
        <section
          id="hero"
          ref={heroRef}
          className="relative min-h-[100dvh] w-full overflow-hidden bg-encre text-neige flex items-center justify-center px-6 py-28"
        >
          {/* Image texture Unsplash + overlay gradient lourd */}
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <img
              src={PROFILE.heroImage}
              alt="Architecture minimaliste baignée de lumière naturelle"
              className="hero-backdrop w-full h-[112%] object-cover object-center opacity-40 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-encre/85 via-encre/72 to-encre" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(232,99,74,0.12),transparent_58%)]" />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
            {/* Photo de profil placeholder (cercle + bordure accent 2px) */}
            <div className="hero-reveal mb-8 relative">
              <div className="w-[128px] h-[128px] sm:w-[148px] sm:h-[148px] rounded-full border-2 border-corail p-1.5 bg-encre/50 backdrop-blur-sm shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
                {PROFILE.avatarUrl ? (
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.fullName}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <div
                    className="w-full h-full rounded-full bg-graphite flex items-center justify-center text-neige/90 font-sans text-3xl sm:text-4xl font-bold tracking-tight select-none"
                    title="Remplacez par votre photo via PROFILE.avatarUrl dans src/App.jsx"
                  >
                    {PROFILE.initials}
                  </div>
                )}
              </div>
              <span
                className="absolute bottom-2 right-2 w-4 h-4 rounded-full bg-corail border-2 border-encre"
                aria-hidden="true"
              />
            </div>

            {/* Nom massif en Sans Gras */}
            <h1 className="hero-reveal font-sans font-extrabold text-[clamp(2.85rem,7.8vw,6.25rem)] leading-[0.95] tracking-[-0.045em] text-neige">
              {PROFILE.fullName}
            </h1>

            {/* Titre professionnel en Serif Italique élégant */}
            <p className="hero-reveal mt-4 sm:mt-5 font-serif italic font-normal text-[clamp(1.6rem,3.4vw,2.75rem)] leading-[1.15] text-neige/90 max-w-3xl">
              {PROFILE.title}
            </p>

            {/* 3 indicateurs monospace */}
            <div className="hero-reveal mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-xs sm:text-sm tracking-wide text-neige/70">
              {PROFILE.stats.map((stat, idx) => (
                <div key={stat.value} className="flex items-center gap-4">
                  <span>{stat.value}</span>
                  {idx < PROFILE.stats.length - 1 && (
                    <span className="text-corail font-medium" aria-hidden="true">
                      |
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Double CTA magnétique */}
            <div className="hero-reveal mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={PROFILE.cvFile}
                download={PROFILE.cvDownloadName}
                className="btn-magnetic inline-flex items-center gap-2.5 rounded-full bg-corail text-neige px-8 py-4 text-sm font-semibold tracking-tight shadow-[0_12px_32px_rgba(232,99,74,0.34)]"
              >
                <Download className="w-4 h-4" />
                <span>Télécharger CV</span>
              </a>
              <a
                href="#contact"
                className="btn-magnetic inline-flex items-center gap-2.5 rounded-full border border-neige/35 bg-white/5 backdrop-blur-sm text-neige px-8 py-4 text-sm font-semibold tracking-tight hover:border-neige hover:bg-neige hover:text-encre"
              >
                <span>Me contacter</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Repère discret de scroll */}
          <div
            className="hidden sm:flex flex-col items-center gap-2 absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-neige/45 font-mono text-[11px] uppercase tracking-[0.2em]"
            aria-hidden="true"
          >
            <span>Scroll</span>
            <span className="w-px h-8 bg-gradient-to-b from-corail to-transparent" />
          </div>
        </section>

        {/* C. À PROPOS — Le Manifeste Personnel */}
        <section
          id="a-propos"
          className="relative bg-neige text-graphite py-24 sm:py-32 md:py-40 px-6"
        >
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_2px_1.65fr] gap-10 md:gap-16 items-start">
              {/* Colonne gauche */}
              <div className="about-reveal md:sticky md:top-32">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-corail mb-4">
                  01 — Manifeste
                </p>
                <h2 className="font-serif italic font-medium text-5xl sm:text-6xl md:text-7xl leading-[0.95] text-encre">
                  À propos
                </h2>
              </div>

              {/* Séparateur vertical accent 2px */}
              <div
                className="about-divider hidden md:block w-[2px] h-full min-h-[220px] bg-corail rounded-full"
                aria-hidden="true"
              />
              <div
                className="md:hidden h-[2px] w-16 bg-corail rounded-full"
                aria-hidden="true"
              />

              {/* Colonne droite */}
              <div className="about-reveal space-y-10">
                <p className="font-sans text-[19px] sm:text-[21px] leading-[1.78] text-graphite font-normal max-w-2xl">
                  {PROFILE.about}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-encre/10">
                  {PROFILE.aboutMeta.map((item) => (
                    <div key={item.label} className="space-y-1.5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-graphite/55">
                        {item.label}
                      </p>
                      <p className="font-sans text-sm font-semibold text-encre">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* D. EXPÉRIENCE — La Timeline Vivante */}
        <section
          id="experience"
          className="relative bg-[#F3F2EF] py-24 sm:py-32 md:py-40 px-6"
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-16 sm:mb-24">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-corail mb-4">
                02 — Parcours
              </p>
              <h2 className="font-serif italic font-medium text-5xl sm:text-6xl md:text-7xl leading-[0.95] text-encre">
                Expérience
              </h2>
            </div>

            <div className="timeline-wrapper relative">
              {/* Ligne verticale centrale (desktop) / gauche (mobile) */}
              <div
                className="absolute top-0 bottom-0 left-4 md:left-1/2 md:-translate-x-1/2 w-px bg-encre/10"
                aria-hidden="true"
              />
              <div
                className="timeline-stem absolute top-0 bottom-0 left-4 md:left-1/2 md:-translate-x-1/2 w-px bg-corail"
                aria-hidden="true"
              />

              <div className="space-y-12 md:space-y-16">
                {PROFILE.experiences.map((exp, idx) => {
                  const isLeft = idx % 2 === 0
                  return (
                    <article
                      key={`${exp.company}-${exp.period}`}
                      className="experience-item relative grid grid-cols-1 md:grid-cols-2 items-center"
                    >
                      {/* Point accent sur la timeline + halo de pulse */}
                      <div
                        className="absolute left-4 md:left-1/2 -translate-x-1/2 top-10 md:top-1/2 md:-translate-y-1/2 z-10 flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <span className="timeline-dot-ring absolute w-4 h-4 rounded-full border border-corail opacity-0" />
                        <span className="timeline-dot w-3.5 h-3.5 rounded-full bg-corail ring-4 ring-[#F3F2EF]" />
                      </div>

                      {/* Carte positionnée en alternance gauche / droite sur desktop */}
                      <div
                        className={`pl-12 md:pl-0 ${isLeft
                            ? 'md:col-start-1 md:pr-14'
                            : 'md:col-start-2 md:pl-14'
                          }`}
                      >
                        <div className="experience-card bg-neige rounded-[2rem] p-7 sm:p-9 border border-encre/5 shadow-[0_14px_40px_-20px_rgba(28,28,30,0.12)]">
                          <span className="inline-block font-mono text-xs uppercase tracking-[0.14em] text-corail mb-3">
                            {exp.period}
                          </span>
                          <h3 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-encre">
                            {exp.role}
                          </h3>
                          <p className="font-sans text-sm sm:text-base text-graphite/65 mt-1 mb-5">
                            {exp.company}
                          </p>
                          <p className="font-sans text-sm sm:text-[15px] leading-[1.72] text-graphite/90">
                            {exp.description}
                          </p>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* E. COMPÉTENCES — Le Tableau de Bord (Pattern 1 : Radar de Compétences) */}
        <section
          id="competences"
          className="relative bg-neige py-24 sm:py-32 md:py-40 px-6"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 sm:mb-20">
              <div>
                <p className="skills-header font-mono text-xs uppercase tracking-[0.2em] text-corail mb-4">
                  03 — Tableau de bord
                </p>
                <h2 className="skills-header font-serif italic font-medium text-5xl sm:text-6xl md:text-7xl leading-[0.95] text-encre">
                  Compétences
                </h2>
              </div>
              <p className="skills-header font-mono text-xs text-graphite/55 uppercase tracking-[0.14em] max-w-xs">
                Cartographie des 5 expertises clés — survol pour isoler un axe
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Radar SVG animé */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <div className="w-full max-w-[440px] rounded-[2.5rem] bg-[#F6F5F2] border border-encre/5 p-5 sm:p-7 shadow-[0_18px_50px_-28px_rgba(28,28,30,0.16)]">
                  <svg
                    viewBox={`0 0 ${radarSize} ${radarSize}`}
                    className="w-full h-auto overflow-visible"
                    role="img"
                    aria-label="Graphique radar des 5 compétences principales"
                  >
                    {/* Grilles pentagonales concentriques */}
                    {gridLevels.map((level) => {
                      const pts = PROFILE.skills
                        .map((_, idx) => {
                          const p = getRadarPoint(idx, totalSkills, maxRadius * level, cx, cy)
                          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
                        })
                        .join(' ')
                      return (
                        <polygon
                          key={level}
                          points={pts}
                          fill="none"
                          stroke="#1C1C1E"
                          strokeOpacity={level === 1 ? 0.16 : 0.08}
                          strokeWidth="1"
                        />
                      )
                    })}

                    {/* Axes radiaux animés */}
                    {PROFILE.skills.map((skill, idx) => {
                      const outer = getRadarPoint(idx, totalSkills, maxRadius, cx, cy)
                      const isActive = activeSkillIndex === idx
                      return (
                        <line
                          key={skill.name}
                          className="radar-axis"
                          x1={cx}
                          y1={cy}
                          x2={outer.x}
                          y2={outer.y}
                          stroke={isActive ? '#E8634A' : '#1C1C1E'}
                          strokeOpacity={isActive ? 0.9 : 0.18}
                          strokeWidth={isActive ? 1.6 : 1}
                        />
                      )
                    })}

                    {/* Remplissage translucide du polygone */}
                    <polygon
                      className="radar-polygon-fill"
                      points={dataPolygonPoints}
                      fill="#E8634A"
                      fillOpacity="0.18"
                      opacity="0"
                    />

                    {/* Contour du polygone animé via stroke-dashoffset */}
                    <polygon
                      className="radar-polygon-stroke"
                      points={dataPolygonPoints}
                      fill="none"
                      stroke="#E8634A"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />

                    {/* Sommets interactifs */}
                    {dataPoints.map((pt, idx) => {
                      const isActive = activeSkillIndex === idx
                      return (
                        <g
                          key={PROFILE.skills[idx].name}
                          className="radar-node cursor-pointer"
                          onMouseEnter={() => setActiveSkillIndex(idx)}
                          onMouseLeave={() => setActiveSkillIndex(null)}
                        >
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={isActive ? 9 : 6}
                            fill="#E8634A"
                            fillOpacity={isActive ? 0.25 : 0}
                            className="transition-all duration-300"
                          />
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={isActive ? 5.5 : 4.2}
                            fill={isActive ? '#E8634A' : '#FAFAFA'}
                            stroke="#E8634A"
                            strokeWidth="2"
                            className="transition-all duration-300"
                          />
                        </g>
                      )
                    })}

                    {/* Labels monospace autour du radar */}
                    {PROFILE.skills.map((skill, idx) => {
                      const lp = getRadarPoint(idx, totalSkills, labelRadius, cx, cy)
                      const cosVal = Math.cos(lp.angle)
                      const textAnchor =
                        Math.abs(cosVal) < 0.2 ? 'middle' : cosVal > 0 ? 'start' : 'end'
                      const isActive = activeSkillIndex === idx
                      return (
                        <text
                          key={skill.name}
                          x={lp.x}
                          y={lp.y}
                          textAnchor={textAnchor}
                          dominantBaseline="middle"
                          className={`radar-label font-mono text-[10.5px] uppercase tracking-[0.06em] transition-colors duration-200 cursor-pointer ${isActive ? 'fill-corail font-medium' : 'fill-encre/75'
                            }`}
                          onMouseEnter={() => setActiveSkillIndex(idx)}
                          onMouseLeave={() => setActiveSkillIndex(null)}
                        >
                          {skill.shortLabel}
                        </text>
                      )
                    })}
                  </svg>
                </div>
              </div>

              {/* Index typographique des 5 compétences (zéro barre générique) */}
              <div className="skills-list lg:col-span-6 divide-y divide-encre/10 border-t border-b border-encre/10">
                {PROFILE.skills.map((skill, idx) => {
                  const isActive = activeSkillIndex === idx
                  return (
                    <div
                      key={skill.name}
                      onMouseEnter={() => setActiveSkillIndex(idx)}
                      onMouseLeave={() => setActiveSkillIndex(null)}
                      className={`skill-row group flex items-center justify-between gap-6 py-6 px-4 -mx-4 rounded-[2rem] transition-all duration-300 cursor-default ${isActive ? 'bg-[#F6F5F2]' : 'bg-transparent'
                        }`}
                    >
                      <div className="flex items-start gap-4 sm:gap-5">
                        <span
                          className={`font-mono text-xs pt-1 transition-colors ${isActive ? 'text-corail' : 'text-graphite/45'
                            }`}
                        >
                          0{idx + 1}
                        </span>
                        <div>
                          <h3 className="font-sans text-lg sm:text-xl font-semibold tracking-tight text-encre">
                            {skill.name}
                          </h3>
                          <p className="font-sans text-sm text-graphite/60 mt-1">
                            {skill.note}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span
                          className={`skill-counter font-mono text-lg sm:text-xl font-medium tabular-nums transition-colors ${isActive ? 'text-corail' : 'text-encre'
                            }`}
                          data-target={skill.level}
                        >
                          0%
                        </span>
                        <span
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${isActive ? 'bg-corail scale-125' : 'bg-encre/15'
                            }`}
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* F. FORMATION — Les Fondations */}
        <section
          id="formation"
          className="relative bg-encre text-neige py-24 sm:py-32 md:py-40 px-6"
        >
          <div className="max-w-5xl mx-auto">
            <div className="mb-16 sm:mb-20">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-corail mb-4">
                04 — Fondations
              </p>
              <h2 className="font-serif italic font-medium text-5xl sm:text-6xl md:text-7xl leading-[0.95] text-neige">
                Formation
              </h2>
            </div>

            <div className="space-y-6">
              {PROFILE.education.map((edu) => (
                <article
                  key={`${edu.year}-${edu.degree}`}
                  className="education-card rounded-[2rem] bg-graphite/60 border border-white/10 p-7 sm:p-10 hover:border-corail/45 transition-colors duration-300"
                >
                  <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 md:gap-8 items-start">
                    <span className="font-mono text-sm tracking-wide text-corail md:pt-1">
                      {edu.year}
                    </span>
                    <div>
                      <h3 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-neige">
                        {edu.degree}
                      </h3>
                      <p className="font-sans text-base text-neige/65 mt-1.5">
                        {edu.institution}
                      </p>
                      {edu.note && (
                        <p className="font-mono text-xs text-neige/45 mt-4 tracking-wide">
                          {edu.note}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* G. CONTACT — Le Pont */}
        <section
          id="contact"
          className="relative bg-encre text-neige pt-8 pb-24 sm:pb-32 px-6 overflow-hidden"
        >
          <div className="max-w-6xl mx-auto">
            <div className="relative rounded-[2.5rem] sm:rounded-[3rem] bg-graphite/55 border border-white/10 px-7 py-14 sm:px-14 sm:py-20 overflow-hidden">
              <div
                className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-corail/15 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-6 space-y-6">
                  <p className="contact-reveal font-mono text-xs uppercase tracking-[0.2em] text-corail">
                    05 — Contact
                  </p>
                  <h2 className="contact-reveal font-serif italic font-medium text-5xl sm:text-6xl md:text-7xl leading-[0.95] text-neige">
                    Travaillons ensemble
                  </h2>
                  <p className="contact-reveal font-sans text-base sm:text-lg leading-[1.7] text-neige/70 max-w-md">
                    Un projet architectural, une direction artistique ou une
                    collaboration éditoriale ? Écrivez-moi pour en discuter.
                  </p>

                  <div className="contact-reveal flex items-center gap-2 font-mono text-xs text-neige/50 pt-2">
                    <MapPin className="w-3.5 h-3.5 text-corail" />
                    <span>{PROFILE.contact.location}</span>
                  </div>

                  <div className="contact-reveal pt-4 flex flex-wrap gap-4">
                    <a
                      href={`mailto:${PROFILE.contact.email}`}
                      className="btn-magnetic inline-flex items-center gap-2.5 rounded-full bg-corail text-neige px-8 py-4 text-sm font-semibold tracking-tight shadow-[0_12px_32px_rgba(232,99,74,0.3)]"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Envoyer un message</span>
                    </a>
                    <a
                      href={PROFILE.cvFile}
                      download={PROFILE.cvDownloadName}
                      className="btn-magnetic inline-flex items-center gap-2.5 rounded-full border border-white/25 text-neige px-7 py-4 text-sm font-semibold tracking-tight hover:border-neige hover:bg-neige hover:text-encre"
                    >
                      <Download className="w-4 h-4" />
                      <span>Télécharger mon CV</span>
                    </a>
                  </div>
                </div>

                {/* Liens sociaux avec lift + underline animé */}
                <div className="contact-links lg:col-span-6 lg:pl-8 divide-y divide-white/10">
                  {contactLinks.map((item) => {
                    const Icon = item.icon
                    return (
                      <a
                        key={item.caption}
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noreferrer' : undefined}
                        className="contact-item group flex items-center justify-between gap-4 py-5 link-lift"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <span className="w-11 h-11 rounded-full bg-encre/80 border border-white/10 flex items-center justify-center text-corail group-hover:bg-corail group-hover:text-neige group-hover:border-corail transition-colors duration-300 shrink-0">
                            <Icon className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-neige/45">
                              {item.caption}
                            </span>
                            <span className="link-underline inline-block font-sans text-base sm:text-lg font-medium text-neige truncate max-w-full">
                              {item.label}
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-neige/40 group-hover:text-corail group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* H. PIED DE PAGE */}
      <footer className="bg-encre">
        <div className="bg-[#121214] text-neige/70 rounded-t-[3rem] sm:rounded-t-[4rem] px-6 py-12 border-t border-white/5">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div className="space-y-1">
              <p className="font-sans text-sm font-semibold text-neige">
                {PROFILE.fullName}
              </p>
              <p className="font-mono text-xs text-neige/45">
                Fait avec le vibe coding · {PROFILE.year}
              </p>
            </div>

            <div className="inline-flex items-center gap-2.5 rounded-full bg-white/5 border border-white/10 px-4 py-2 font-mono text-xs text-neige/80">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span>En ligne</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
