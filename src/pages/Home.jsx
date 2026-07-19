import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import solarSystemDiagram from '../assets/solar-system-diagram.png';
import heroVideo from '../assets/videos/hero.mp4';
import halfcutMonoPerc from '../assets/components/HALFCUT MONO PERC SOLAR PANELS.png';
import gridTieSolarInverter from '../assets/components/GRID TIE SOLAR INVERTER.png';
import enphaseMicroInverter from '../assets/components/ENPHASE MICRO INVERTER.png';

import builtImage from "../assets/built.png";

import enphaseEnvoy from "../assets/components/ENPHASE ENVOY.png";
import microInverterACDB from "../assets/components/MICRO INVERTER ACDB.png";
import lightningArrester from "../assets/components/LIGHTNING ARRESTER.png";
import mainSwitch from "../assets/components/MAIN SWITCH.png";
import metreBox from "../assets/components/METRE BOX.png";
import biDirectionalMetre from "../assets/components/BI-DIRECTIONAL METRE.png";
import solarEnergyMeter from "../assets/components/SOLAR ENERGY METER.png";

import surgeProtectionDevice from "../assets/components/SURGE PROTECTION DEVICE.png";
import screws from "../assets/components/SCREWS.png";
import qCable from "../assets/components/Q CABLE.png";
import endTerminationCap from "../assets/components/END TERMINATION CAP.png";
import bootLeg from "../assets/components/BOOT LEG.png";
import dcAdaptor from "../assets/components/DC ADAPTOR.png";
import structureConcrete from "../assets/components/STRUCTURE CONCRTE.png";
import junctionBoxes from "../assets/components/JUNCTION BOXES.png";
import endClamp from "../assets/components/END CLAMP.png";
import midClamp from "../assets/components/MID CLAMP.png";
import cableTray from "../assets/components/CABLE TRAY.png";
import cableTie from "../assets/components/CABLE TIE.png";
import ssNutAndBolts from "../assets/components/Stainless Steel Nuts & Bolts.png";
import earthingChamber from "../assets/components/EARTHING CHAMBER.png";
import earthingCompound from "../assets/components/EARTHING COMPOUND.png";
import moduleMountingStructure from "../assets/components/MODULE MOUNTING STRUCTURE.png";
import earthingBench from "../assets/components/EARTHING BENCH.png";
import mc4Connectors from "../assets/components/MC4 CONNECTORS.png";
import mcb from "../assets/components/MCB S.png";
import anchorBolt from "../assets/components/ANCHUK BOLT.png";
import flexibleHose from "../assets/components/FLEXIBLE HOSE.png";
import stainlessSteelClamp from "../assets/components/STAINLESS STEELS CLAMP.png";
import epoxyPaint from "../assets/components/EPOXY PAINT.png";
import silicon from "../assets/components/SILICON.png";
import isiPlumbingConduits from "../assets/components/ISI PLUMBING CONDUITS.png";

import {
  expertTeam,
  getWhatsappLink,
  installationJourney,
  maintenanceServices,
  portfolioSeed,
  qualityCards,
  seoTopics,
  services,
  solarSolutions,
  stats,
  testimonials,
  trustBadges,
  whyChoose,
  whySolarNow,
  siteConfig
} from '../data';
import processIcon from "../assets/icons/process.svg";
import isoIcon from "../assets/icons/iso.png";
import materialIcon from "../assets/icons/material.png";
import componentIcon from "../assets/icons/component.png";
import panelIcon from "../assets/icons/panel.png";
import gradeIcon from "../assets/icons/grade.png";
import corrosionIcon from "../assets/icons/corrosion.png";
import performanceIcon from "../assets/icons/performance.png";
import safetyIcon from "../assets/icons/safety.png";

// ===============================
// TEAM CARD OVERLAY IMAGES
// ===============================
import engineerSketch from "../assets/team/engineer.png";
import technicianSketch from "../assets/team/technician.png";
import electricianSketch from "../assets/team/electrician.png";
import surveySketch from "../assets/team/survey.png";
import inspectionSketch from "../assets/team/inspection.png";
import supportSketch from "../assets/team/support.png";

// ===============================
// TEAM CARD IMAGE LIST
// Easy to replace images later
// ===============================
const teamCardImages = [
  engineerSketch,
  technicianSketch,
  electricianSketch,
  surveySketch,
  inspectionSketch,
  supportSketch,
];
const qualityIcons = [
  isoIcon,
  materialIcon,
  componentIcon,
  panelIcon,
  gradeIcon,
  corrosionIcon,
  performanceIcon,
  safetyIcon
];
const sectionIcons = {
  solutions: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 12h16M12 4v16M7 7l10 10M17 7 7 17" />
    </svg>
  ),
  process: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 7h16M4 12h16M4 17h16" />
      <path d="M9 7l2-2 2 2M9 12l2-2 2 2M9 17l2-2 2 2" />
    </svg>
  ),
  quality: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 3 5 6v6c0 4.6 3.1 8.9 7 9 3.9-.1 7-4.4 7-9V6l-7-3Z" />
      <path d="m9.5 12 1.8 1.8 3.6-4" />
    </svg>
  ),
  service: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 13.5A8.5 8.5 0 0 1 12.5 5H15v4h4v2.5A8.5 8.5 0 0 1 10.5 20H8v-4H4v-2.5Z" />
      <path d="M8.5 12a3.5 3.5 0 1 0 7 0 3.5 3.5 0 0 0-7 0Z" />
    </svg>
  ),
  team: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M4.5 19c.8-3 3.2-5 6.2-5s5.4 2 6.3 5M13.1 19c.6-2.1 2.3-3.5 4.5-3.5s3.9 1.4 4.4 3.5" />
    </svg>
  ),
  choose: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="m5 12 4 4 10-10" />
      <path d="M4 6h16v12H4z" />
    </svg>
  ),
  seo: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z" />
      <path d="m16.5 16.5 3.5 3.5" />
      <path d="M8 11h6M8 8.5h4M8 13.5h5" />
    </svg>
  ),
  form: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M5 4h14v16H5z" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </svg>
  )
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
};

const cardList = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
};

const cardReveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

const cardTransition = { duration: 0.62, ease: [0.22, 1, 0.36, 1] };
const revealViewport = { once: true, amount: 0.16 };

const componentImages = {
  'Half-Cut Mono PERC Solar Panels': halfcutMonoPerc,
  'Grid-Tie Solar Inverter': gridTieSolarInverter,
  'Enphase Micro Inverter': enphaseMicroInverter,

  'Enphase Envoy': enphaseEnvoy,
  'Micro Inverter ACDB': microInverterACDB,
  'Lightning Arrester': lightningArrester,
  'Main Switch': mainSwitch,
  'Meter Box': metreBox,
  'Bi-Directional Meter': biDirectionalMetre,
  'Solar Energy Meter': solarEnergyMeter,

  'Surge Protection Device': surgeProtectionDevice,
'Stainless Steel Screws': screws,
'Q Cable': qCable,
'End Termination Cap': endTerminationCap,
'Boot Leg': bootLeg,
'DC Adaptor': dcAdaptor,
'Structure Concrete': structureConcrete,
'Junction Boxes': junctionBoxes,
'End Clamp': endClamp,
'Mid Clamp': midClamp,
'Cable Tray': cableTray,
'Cable Tie': cableTie,
'Stainless Steel Nuts & Bolts': ssNutAndBolts,
'Earthing Chamber': earthingChamber,
'Earthing Compound': earthingCompound,
'Module Mounting Structure (GI/GP 16 Gauge)': moduleMountingStructure,
'Earthing Bench': earthingBench,
'MC4 Connectors': mc4Connectors,
'MCB': mcb,
'Anchor Bolt': anchorBolt,
'Flexible Hose': flexibleHose,
'Stainless Steel Clamp': stainlessSteelClamp,
'Epoxy Paint': epoxyPaint,
'Silicone Sealant': silicon,
'ISI Plumbing Conduits (25 mm)': isiPlumbingConduits
};

const solarComponents = [
  {
    title: 'Half-Cut Mono PERC Solar Panels',
    text: 'High-efficiency DCR solar modules with 144 half-cut cells, more than 20% efficiency, and a 25-year performance warranty.'
  },
  {
    title: 'Grid-Tie Solar Inverter',
    text: 'Smart, high-efficiency inverter technology with Wi-Fi monitoring and a 10-year replacement warranty for dependable grid-tied output.'
  },
  {
    title: 'Enphase Micro Inverter',
    text: 'Panel-level optimization with excellent shade performance, safer AC conversion, and a 25-year replacement warranty.'
  },
  {
    title: 'Enphase Envoy',
    text: 'Smart monitoring gateway that tracks production, consumption, import, and export data for better system visibility.'
  },
  {
    title: 'Micro Inverter ACDB',
    text: 'Dedicated AC protection panel that helps safeguard the solar plant from over-voltage and over-current conditions.'
  },
  {
    title: 'Lightning Arrester',
    text: 'Surge and lightning protection hardware designed to protect both the home and the solar power plant.'
  },
  {
    title: 'Main Switch',
    text: 'Reliable isolation switch that safely separates the solar plant from the electrical grid during service or emergencies.'
  },
  {
    title: 'Meter Box',
    text: 'Premium meter enclosure sourced from trusted brands such as Delta, Aicon, and Havells for safe metering installations.'
  },
  {
    title: 'Bi-Directional Meter',
    text: 'Utility-grade meter that records both electricity exported to the grid and electricity imported from the grid.'
  },
  {
    title: 'Solar Energy Meter',
    text: 'Dedicated energy meter that records solar generation and supports accurate performance tracking over time.'
  },
  {
    title: 'Surge Protection Device',
    text: 'Protection device engineered to reduce the impact of voltage spikes and transient electrical surges.'
  },
  {
    title: 'Stainless Steel Screws',
    text: 'Corrosion-resistant fasteners selected for durable solar installations exposed to outdoor conditions.'
  },
  {
    title: 'Q Cable',
    text: 'High-quality Enphase Q Cable that enables faster installation and reliable AC power transfer from micro inverters.'
  },
  {
    title: 'End Termination Cap',
    text: 'Protective cap that safely seals unused Q Cable ends and helps maintain electrical safety.'
  },
  {
    title: 'Boot Leg',
    text: 'Premium electrical boot leg components sourced from trusted brands for reliable wiring support.'
  },
  {
    title: 'DC Adaptor',
    text: 'Efficient adaptor that supports reliable DC power transfer from solar modules to the inverter.'
  },
  {
    title: 'Structure Concrete',
    text: 'Leak-resistant concrete foundation enhanced with Dr. Fixit waterproofing for durable mounting support.'
  },
  {
    title: 'Junction Boxes',
    text: 'IP68-rated weatherproof junction boxes designed to protect electrical connections from dust and water ingress.'
  },
  {
    title: 'End Clamp',
    text: 'Heavy-duty aluminium clamp that secures edge solar modules firmly to the mounting structure.'
  },
  {
    title: 'Mid Clamp',
    text: 'Precision clamp used between adjacent solar panels to maintain secure and aligned module fixing.'
  },
  {
    title: 'Cable Tray',
    text: 'Neat cable support system that protects electrical routing while preserving a clean installation finish.'
  },
  {
    title: 'Cable Tie',
    text: 'UV-resistant cable ties selected for outdoor durability, weather resistance, and stable cable management.'
  },
  {
    title: 'Stainless Steel Nuts & Bolts',
    text: 'Premium stainless steel fasteners that improve mounting strength and long-term installation life.'
  },
  {
    title: 'Earthing Chamber',
    text: 'High-quality earthing chamber that supports effective grounding and safer fault current dissipation.'
  },
  {
    title: 'Earthing Compound',
    text: 'Conductive compound that reduces soil resistance and improves long-term grounding performance.'
  },
  {
    title: 'Module Mounting Structure (GI/GP 16 Gauge)',
    text: 'Heavy-duty galvanized mounting structure made with premium-grade steel for strong solar module support.'
  },
  {
    title: 'Earthing Bench',
    text: 'Central earthing terminal that organizes grounding connections and supports safer system operation.'
  },
  {
    title: 'MC4 Connectors',
    text: 'Industry-standard waterproof connectors that provide reliable solar module interconnections.'
  },
  {
    title: 'MCB',
    text: 'Miniature circuit breaker that protects the solar installation from overload and short-circuit conditions.'
  },
  {
    title: 'Anchor Bolt',
    text: 'Heavy-duty anchor bolt used to securely fasten mounting structures to concrete foundations.'
  },
  {
    title: 'Flexible Hose',
    text: 'Durable reinforced hose that provides mechanical protection for electrical cables and routing.'
  },
  {
    title: 'Stainless Steel Clamp',
    text: 'Strong stainless steel clamp used to secure conduits, hoses, and electrical piping in place.'
  },
  {
    title: 'Epoxy Paint',
    text: 'Protective anti-corrosion coating applied to metal structures for longer service life.'
  },
  {
    title: 'Silicone Sealant',
    text: 'High-quality silicone sealant used for reliable waterproofing around roof penetrations and sealing points.'
  },
  
  {
    title: 'ISI Plumbing Conduits (25 mm)',
    text: 'ISI-certified 25 mm conduits that provide safe routing and protection for electrical wiring.'
  }
].map((component) => ({
  ...component,
  image: componentImages[component.title] || ''
}));

function IconMark({ kind }) {
  return <span className="icon-mark">{sectionIcons[kind]}</span>;
}

function AnimatedStat({ item, index }) {
  const [displayValue, setDisplayValue] = useState(item.value);

  useEffect(() => {
    const match = item.value.match(/^(\d+)(.*)$/);

    if (!match) {
      setDisplayValue(item.value);
      return undefined;
    }

    const target = Number(match[1]);
    const suffix = match[2];
    const controls = animate(0, target, {
      duration: 1.4,
      delay: 0.45 + index * 0.08,
      ease: 'easeOut',
      onUpdate: (latest) => {
        setDisplayValue(`${Math.round(latest)}${suffix}`);
      }
    });

    return () => controls.stop();
  }, [index, item.value]);

  return (
    <motion.article
      className="stat-card"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.58 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <strong>{displayValue}</strong>
      <span>{item.label}</span>
    </motion.article>
  );
}

function Home() {
  const [enquiry, setEnquiry] = useState({ name: '', phone: '', project: 'Residential Solar', note: '' });
  const [showAllComponents, setShowAllComponents] = useState(false);
  const componentsSectionRef = useRef(null);
  const heroMouseX = useMotionValue(50);
  const heroMouseY = useMotionValue(45);
  const smoothMouseX = useSpring(heroMouseX, { stiffness: 90, damping: 24, mass: 0.35 });
  const smoothMouseY = useSpring(heroMouseY, { stiffness: 90, damping: 24, mass: 0.35 });
  const glowX = useTransform(smoothMouseX, (value) => `${value}%`);
  const glowY = useTransform(smoothMouseY, (value) => `${value}%`);

  useEffect(() => {
    document.title = `${siteConfig.name} | Solar EPC, Rooftop Installation and Maintenance`;
    const description =
      'Corporate solar EPC and rooftop installation for residential, commercial, and industrial projects with quality materials, subsidy support, and ongoing maintenance.';
    const meta = document.querySelector("meta[name='description']");
    if (meta) {
      meta.setAttribute('content', description);
    }
  }, []);

  const handleEnquirySubmit = (event) => {
    event.preventDefault();
    const message = [
      `Name: ${enquiry.name || 'Not provided'}`,
      `Phone: ${enquiry.phone || 'Not provided'}`,
      `Project Type: ${enquiry.project}`,
      `Requirement: ${enquiry.note || 'Please contact me with a quote.'}`
    ].join('\n');
    const whatsappLink = getWhatsappLink(message);
    if (whatsappLink === '#') {
      window.location.href = '/contact';
      return;
    }
    window.open(whatsappLink, '_blank', 'noreferrer');
  };

  const handleHeroPointerMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    heroMouseX.set(((event.clientX - bounds.left) / bounds.width) * 100);
    heroMouseY.set(((event.clientY - bounds.top) / bounds.height) * 100);
  };

  const handleComponentsToggle = () => {
    setShowAllComponents((current) => {
      if (current) {
        window.setTimeout(() => {
          componentsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }

      return !current;
    });
  };

  const visibleComponents = showAllComponents ? solarComponents : solarComponents.slice(0, 8);
  return (
   <>
  <motion.section
    className="hero-section home-hero"
    onPointerMove={handleHeroPointerMove}
    initial="hidden"
    animate="visible"
  >
    <motion.video
      className="hero-video"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      initial={{ scale: 1.08, opacity: 0 }}
      animate={{ scale: 1.01, opacity: 1 }}
      transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
          <source src={heroVideo} type="video/mp4" />
        </motion.video>
        <motion.div className="hero-mouse-glow" style={{ left: glowX, top: glowY }} aria-hidden="true" />
        <div className="hero-light hero-light-gold" aria-hidden="true" />
        <div className="hero-light hero-light-blue" aria-hidden="true" />
        <motion.div
          className="hero-copy hero-copy-home"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.09, delayChildren: 0.12 } }
          }}
        >
          <motion.span className="eyebrow" variants={fadeUp} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
            Corporate-grade solar delivery
          </motion.span>
          <motion.h1 variants={fadeUp} transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}>
            Trusted Solar Panel Installation & EPC Solutions for Homes, Businesses & Industries
          </motion.h1>
          <motion.p variants={fadeUp} transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}>
            We plan, install, and maintain rooftop solar systems with a clear process, premium components, and a
            professional handover that supports long-term performance.
          </motion.p>
                    <motion.div className="hero-badges hero-badges-wide" variants={fadeUp} transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}>
            <span>Design to commissioning</span>
            <span>Subsidy assistance</span>
            <span>Premium components</span>
            <span>After-sales support</span>
          </motion.div>
          <motion.div className="stats-grid" variants={fadeUp} transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}>
            {stats.map((item, index) => (
              <AnimatedStat item={item} index={index} key={item.label} />
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-scroll-indicator"
          aria-hidden="true"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.5 }}
        >
          <span />
        </motion.div>
      </motion.section>
      <motion.section
        className="quick-enquiry-section"
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
            className="hero-form-card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="section-intro compact">
              <IconMark kind="form" />
              <div>
                <span className="eyebrow">Quick enquiry</span>
                <h2>Request a proposal</h2>
              </div>
            </div>
            <form className="quick-enquiry-form" onSubmit={handleEnquirySubmit}>
              <label>
                Name
                <input
                  type="text"
                  value={enquiry.name}
                  onChange={(event) => setEnquiry((current) => ({ ...current, name: event.target.value }))}
                  placeholder="Your name"
                />
              </label>
              <label>
                Phone
                <input
                  type="tel"
                  value={enquiry.phone}
                  onChange={(event) => setEnquiry((current) => ({ ...current, phone: event.target.value }))}
                  placeholder="Mobile number"
                />
              </label>
              <label>
                Project type
                <select
                  value={enquiry.project}
                  onChange={(event) => setEnquiry((current) => ({ ...current, project: event.target.value }))}
                >
                  <option>Residential Solar</option>
                  <option>Commercial Solar</option>
                  <option>Industrial Solar</option>
                  <option>On-Grid Solar</option>
                  <option>Hybrid or Off-Grid</option>
                </select>
              </label>
              <label>
                Requirement
                <textarea
                  rows="4"
                  value={enquiry.note}
                  onChange={(event) => setEnquiry((current) => ({ ...current, note: event.target.value }))}
                  placeholder="Tell us about your roof, bill amount, or expected capacity"
                />
              </label>
              <button className="primary-button" type="submit">
                Send Enquiry
              </button>
            </form>
          </motion.div>
      </motion.section>

      <section className="split-section infographic-section">
        <motion.article className="copy-card infographic-copy" initial="hidden" whileInView="visible" viewport={revealViewport} variants={cardReveal} transition={cardTransition}>
          <SectionHeading
            eyebrow="How it works"
            title="How a solar power system works"
            text="This visual helps first-time visitors understand how sunlight becomes usable electricity and how the grid connection supports long-term savings."
          />
          <p>
            The diagram below is a simple way to explain the journey from solar radiation to DC generation, inverter
            conversion, household usage, and grid export.
          </p>
          <div className="pill-row">
            <span>Solar radiation</span>
            <span>Solar panels</span>
            <span>Inverter</span>
            <span>Bi-directional meter</span>
            <span>Grid connection</span>
          </div>
        </motion.article>
        <motion.figure className="diagram-card" initial="hidden" whileInView="visible" viewport={revealViewport} variants={cardReveal} transition={{ ...cardTransition, delay: 0.08 }}>
          <img src={solarSystemDiagram} alt="Diagram showing how a solar power system works" />
        </motion.figure>
      </section>

      <section className="trust-strip" aria-label="Trust badges">
        {trustBadges.map((badge) => (
          <span key={badge}>{badge}</span>
        ))}
      </section>

      <section className="content-section" id="why-solar-now">
        <SectionHeading
          eyebrow="Why solar now"
          title="A practical investment for cost control and energy resilience"
          text="These are the same buying questions serious customers ask before approving a project, so we address them upfront."
        />
        <motion.div className="insight-grid" initial="hidden" whileInView="visible" viewport={revealViewport} variants={cardList}>
          {whySolarNow.map((item) => (
            <motion.article className="info-card insight-card" key={item.title} variants={cardReveal} transition={cardTransition}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className="content-section" id="solar-solutions">
        <SectionHeading
          eyebrow="Solar systems"
          title="Solar solutions tailored to different property types"
          text="Each system is planned around the site, usage pattern, and savings target so customers can choose the right setup with confidence."
        />
        <motion.div className="solution-grid" initial="hidden" whileInView="visible" viewport={revealViewport} variants={cardList}>
          {solarSolutions.map((solution) => (
            <motion.article className="solution-card" key={solution.title} variants={cardReveal} transition={cardTransition}>
              <div className="solution-card-top">
                <IconMark kind="solutions" />
                <div>
                  <h3>{solution.title}</h3>
                  <p>{solution.summary}</p>
                </div>
              </div>
              <div className="solution-meta">
                <strong>Suitable for</strong>
                <span>{solution.applications}</span>
              </div>
              <div className="solution-meta">
                <strong>Key benefits</strong>
                <ul className="solution-list">
                  {solution.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </div>
              <div className="card-actions">
                <Link className="secondary-button" to="/contact">
                  {solution.cta}
                </Link>
                <Link className="text-button" to="/services">
                  Learn more
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className="split-section process-layout" id="installation-process">
        <div>
          <SectionHeading
            eyebrow="Installation process"
            title="Our Installation Process"
            text="The workflow is designed to make each stage clear, from the first roof visit through final commissioning and post-installation support."
          />
          <motion.div className="process-grid" initial="hidden" whileInView="visible" viewport={revealViewport} variants={cardList}>
            {installationJourney.map((step, index) => (
              <motion.article className="process-card" key={step.title} variants={cardReveal} transition={cardTransition}>
                <div className="process-card-header">
                  <img src={processIcon} alt="" className="process-icon" />
                  <span>Step {String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <ul className="process-points">
                  {step.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </motion.div>
        </div>

        <motion.aside className="side-card accent-card" initial="hidden" whileInView="visible" viewport={revealViewport} variants={cardReveal} transition={cardTransition}>
          <SectionHeading
            eyebrow="Why it works"
            title="A process built around clarity"
            text="Customers can see what happens next, what is included, and how we support the system after handover."
          />
         <div className="why-it-works-image">
  <img src={builtImage} alt="Solar installation process" />
</div>
        </motion.aside>
      </section>

      <section className="content-section" id="product-quality">
        <SectionHeading
          eyebrow="Product quality"
          title="Premium components and installation standards"
          text="We keep the build quality visible through the hardware, the mounting system, and the way each project is executed on site."
        />
        <motion.div className="quality-grid" initial="hidden" whileInView="visible" viewport={revealViewport} variants={cardList}>
          {qualityCards.map((item) => (
            <motion.article className="quality-card" key={item.title} variants={cardReveal} transition={cardTransition}>
              <div className="quality-icon">
  <img
    src={qualityIcons[qualityCards.indexOf(item)]}
    alt={item.title}
    className="quality-svg"
  />
</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </motion.article>
          ))}
        </motion.div>
        <div className="quality-badges">
          {qualityCards.map((badge) => (
            <span key={badge.title}>{badge.title}</span>
          ))}
        </div>
      </section>

      <section className="content-section" id="service-maintenance">
        <SectionHeading
          eyebrow="Service and maintenance"
          title="Support continues after installation"
          text="We stay involved after commissioning with regular checks, quick response support, and maintenance services that protect the system for the long haul."
        />
        <motion.div className="service-maintenance-grid" initial="hidden" whileInView="visible" viewport={revealViewport} variants={cardList}>
          <motion.article className="info-card maintenance-card" variants={cardReveal} transition={cardTransition}>
            <IconMark kind="service" />
            <h3>Post-installation care</h3>
            <p>
              Our team supports performance monitoring, cleaning, fault diagnosis, and warranty help so customers do not have to manage issues alone.
            </p>
            <div className="pill-row">
              {maintenanceServices.slice(0, 5).map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </motion.article>
          <motion.article className="info-card maintenance-card" variants={cardReveal} transition={cardTransition}>
            <h3>Always-on support coverage</h3>
            <p>
              We make it easy to raise a concern, schedule annual maintenance, and request a quick service visit when required.
            </p>
            <ul className="support-list">
              {maintenanceServices.slice(5).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </motion.article>
        </motion.div>
      </section>

      <section className="content-section" id="expert-team">
        <SectionHeading
          eyebrow="Expert team"
          title="The team behind every installation"
          text="Engineers, technicians, survey staff, and customer support specialists work together to keep the process efficient and accountable."
        />
        <motion.div className="team-grid" initial="hidden" whileInView="visible" viewport={revealViewport} variants={cardList}>
          {expertTeam.map((member, index) => (
            <motion.article className="team-card" key={member} variants={cardReveal} transition={cardTransition}>
              <img
                src={teamCardImages[index]}
                alt=""
                className="team-overlay-image"
                aria-hidden="true"
              />
              <div className="team-card-content">
                <div className="team-avatar">{String(index + 1).padStart(2, '0')}</div>
                <strong>{member}</strong>
                <p>
                  Focused on safety, accuracy, and a smoother customer experience from site survey to handover.
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className="content-section" id="why-choose-us">
        <SectionHeading
          eyebrow="Why choose us"
          title="More reasons to trust the project"
          text="This section expands the brand story with practical proof points that support conversion and SEO at the same time."
        />
        <motion.div className="why-grid" initial="hidden" whileInView="visible" viewport={revealViewport} variants={cardList}>
          {whyChoose.map((item, index) => (
            <motion.article className="why-card" key={item} variants={cardReveal} transition={cardTransition}>
              <span className="why-number">{String(index + 1).padStart(2, '0')}</span>
              <p>{item}</p>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className="trust-strip trust-strip-secondary" aria-label="Certification and trust badges">
        {trustBadges.map((badge) => (
          <span key={`${badge}-secondary`}>{badge}</span>
        ))}
      </section>

      <section className="content-section solar-components-section" id="solar-components-quality" ref={componentsSectionRef}>
        <SectionHeading
          eyebrow="Premium Components"
          title="Solar Components & Quality Standards"
          text="Every solar installation is only as reliable as the quality of its components. We use premium-grade products from trusted manufacturers to ensure maximum efficiency, safety, durability, and long-term performance for residential, commercial, and industrial solar projects."
        />
        <motion.div className="solar-components-grid" layout>
          {visibleComponents.map((component) => (
            <motion.article
              className="solar-component-card"
              key={component.title}
              layout
              initial="hidden"
              whileInView="visible"
              viewport={revealViewport}
              variants={cardReveal}
              transition={cardTransition}
            >
              <div className="solar-component-image-wrap">
                {component.image ? (
                  <img src={component.image} alt={`${component.title} component`} />
                ) : (
                  <div className="solar-component-placeholder" role="img" aria-label={`${component.title} image coming soon`}>
                    <span>Image Coming Soon</span>
                  </div>
                )}
              </div>
              <div className="solar-component-body">
                <h3>{component.title}</h3>
                <p>{component.text}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
        <div className="solar-components-actions">
          <button className="primary-button" type="button" onClick={handleComponentsToggle}>
            {showAllComponents ? 'Show Less' : 'View All Components'}
          </button>
        </div>
      </section>
      <section className="content-section" id="seo-topics">
        <SectionHeading
          eyebrow="Our Solar Services"
          title="Energy solutions tailored to your needs"
          text="Internal sections are written to align with common search terms while keeping the page useful for real visitors."
        />
        <motion.div className="seo-grid" initial="hidden" whileInView="visible" viewport={revealViewport} variants={cardList}>
          {seoTopics.map((topic) => (
            <motion.article className="seo-card" key={topic} variants={cardReveal} transition={cardTransition}>
              <IconMark kind="seo" />
              <h3>{topic}</h3>
              <p>
                Internal content now highlights this topic so visitors can quickly move toward the right service page or enquiry.
              </p>
            </motion.article>
          ))}
        </motion.div>
        <div className="seo-link-row">
          <Link className="secondary-button" to="/services">
            View services
          </Link>
          <Link className="secondary-button" to="/portfolio">
            Explore portfolio
          </Link>
          <Link className="secondary-button" to="/contact">
            Contact us
          </Link>
        </div>
      </section>

      <section className="content-section">
        <SectionHeading
          eyebrow="Featured services"
          title="A fuller service story for homeowners and businesses"
          text="The homepage still connects back to the wider site so visitors can move from the overview into details when they are ready."
        />
        <motion.div className="card-grid service-grid" initial="hidden" whileInView="visible" viewport={revealViewport} variants={cardList}>
          {services.slice(0, 6).map((service) => (
            <motion.article className="info-card" key={service.title} variants={cardReveal} transition={cardTransition}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className="content-section">
        <SectionHeading
          eyebrow="Featured portfolio"
          title="Sample projects with strong visual storytelling"
          text="Projects can be expanded from the dedicated portfolio page, including an admin panel for quick uploads."
        />
        <motion.div className="portfolio-preview" initial="hidden" whileInView="visible" viewport={revealViewport} variants={cardList}>
          {portfolioSeed.map((item) => (
            <motion.article className="portfolio-card" key={item.id} variants={cardReveal} transition={cardTransition}>
              <img src={item.image} alt={item.title} />
              <div className="portfolio-card-body">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className="content-section">
        <SectionHeading eyebrow="What clients say" title="Testimonials that support the sales story" />
        <motion.div className="card-grid testimonial-grid" initial="hidden" whileInView="visible" viewport={revealViewport} variants={cardList}>
          {testimonials.map((item) => (
            <motion.article className="quote-card" key={item.name} variants={cardReveal} transition={cardTransition}>
              <p>{item.quote}</p>
              <strong>{item.name}</strong>
              <span>{item.label}</span>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className="cta-band">
        <div>
          <span className="eyebrow">Ready to talk</span>
          <h2>Need a solar estimate, a portfolio update, or a site visit?</h2>
        </div>
        <a className="primary-button" href={getWhatsappLink()} target="_blank" rel="noreferrer">
          Chat on WhatsApp
        </a>
      </section>
    </>
  );
}

export default Home;




