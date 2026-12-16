// Seed data for the first prototype. Dates are ISO-8601 and sorted by the app.
export const missions = [
  {
    id: "sputnik-1",
    name: "Sputnik 1",
    agency: "OKB-1 · Soviet Union",
    date: "1957-10-04",
    status: "Completed",
    category: "Satellite",
    destination: "Earth orbit",
    launchSite: "Baikonur Cosmodrome, Kazakhstan",
    launcher: "Sputnik (8K71PS)",
    summary: "The first artificial satellite to orbit Earth, marking the beginning of the Space Age.",
    objectives: ["Demonstrate the feasibility of an artificial Earth satellite", "Transmit radio signals from orbit"],
    vehicle: {
      manufacturer: "OKB-1",
      height: "Approximately 29 m",
      stages: "2 stages",
      propulsion: "Liquid oxygen / kerosene on the strap-on boosters and core stage",
      payloadMass: "83.6 kg",
      notes: "The launch vehicle was derived from the R-7 intercontinental ballistic missile."
    },
    payload: {
      name: "Sputnik 1",
      manufacturer: "OKB-1",
      mass: "83.6 kg",
      description: "A polished metal sphere carrying radio transmitters and temperature instrumentation."
    },
    profile: ["Launch from Baikonur", "Insertion into low Earth orbit", "Radio beacon transmissions", "Orbital decay and re-entry"]
  },
  {
    id: "apollo-11",
    name: "Apollo 11",
    agency: "NASA",
    date: "1969-07-16",
    status: "Completed",
    category: "Crewed lunar mission",
    destination: "Moon",
    launchSite: "Kennedy Space Center, Florida, USA",
    launcher: "Saturn V",
    summary: "The first crewed mission to land astronauts on the Moon and return them safely to Earth.",
    objectives: ["Perform a crewed lunar landing", "Conduct surface activities and collect samples", "Return the crew and lunar samples to Earth"],
    vehicle: {
      manufacturer: "NASA / contractors including Boeing, North American Aviation and Douglas",
      height: "110.6 m",
      stages: "3 main stages, plus spacecraft and escape system",
      propulsion: "F-1 engines on S-IC; J-2 engines on S-II and S-IVB",
      payloadMass: "Approximately 45,000 kg translunar spacecraft stack (configuration-dependent)",
      notes: "Cryogenic liquid oxygen/liquid hydrogen was used on upper stages; the first stage used RP-1 and liquid oxygen."
    },
    payload: {
      name: "Apollo Command/Service Module and Lunar Module",
      manufacturer: "North American Aviation / Grumman",
      mass: "Varies by spacecraft element",
      description: "Crewed spacecraft stack comprising command, service and lunar modules."
    },
    profile: ["Saturn V launch", "Earth parking orbit", "Trans-lunar injection", "Lunar orbit insertion", "Lunar Module descent and landing", "Ascent, rendezvous and docking", "Trans-Earth injection and splashdown"]
  },
  {
    id: "voyager-1",
    name: "Voyager 1",
    agency: "NASA / JPL",
    date: "1977-09-05",
    status: "Operating",
    category: "Deep-space probe",
    destination: "Interstellar space",
    launchSite: "Cape Canaveral, Florida, USA",
    launcher: "Titan IIIE-Centaur",
    summary: "A deep-space probe that conducted landmark flybys of Jupiter and Saturn before continuing into interstellar space.",
    objectives: ["Study the outer planets and their moons", "Investigate the heliosphere and interstellar environment"],
    vehicle: {
      manufacturer: "Martin Marietta / General Dynamics",
      height: "Launch vehicle configuration-specific",
      stages: "Titan IIIE with Centaur upper stage",
      propulsion: "Solid rocket boosters, storable liquid-propellant core and cryogenic Centaur upper stage",
      payloadMass: "Voyager spacecraft approximately 825 kg at launch",
      notes: "The spacecraft used radioisotope thermoelectric generators for electrical power."
    },
    payload: {
      name: "Voyager 1 spacecraft",
      manufacturer: "NASA Jet Propulsion Laboratory",
      mass: "Approximately 825 kg at launch",
      description: "Scientific instruments, high-gain antenna, magnetometer, cameras and the Golden Record."
    },
    profile: ["Launch", "Jupiter flyby (1979)", "Saturn flyby (1980)", "Heliopause crossing (2012)", "Interstellar-space operations"]
  },
  {
    id: "jwst",
    name: "James Webb Space Telescope",
    agency: "NASA / ESA / CSA",
    date: "2021-12-25",
    status: "Operating",
    category: "Space observatory",
    destination: "Sun–Earth L2 region",
    launchSite: "Guiana Space Centre, French Guiana",
    launcher: "Ariane 5 ECA",
    summary: "A space observatory studying the early universe, galaxy formation, stars and the atmospheres of exoplanets.",
    objectives: ["Observe the first galaxies and stars", "Study stellar and planetary-system formation", "Characterize exoplanet atmospheres"],
    vehicle: {
      manufacturer: "Arianespace / ArianeGroup",
      height: "Approximately 53 m (Ariane 5 configuration)",
      stages: "Core stage, cryogenic upper stage and solid boosters",
      propulsion: "Vulcain 2 core engine; HM7B upper-stage engine; solid boosters",
      payloadMass: "Webb observatory approximately 6,200 kg",
      notes: "The Ariane 5 ECA used liquid hydrogen and liquid oxygen in its cryogenic stages."
    },
    payload: {
      name: "James Webb Space Telescope",
      manufacturer: "NASA / ESA / CSA",
      mass: "Approximately 6,200 kg",
      description: "A 6.5 m segmented infrared telescope with four scientific instrument packages."
    },
    profile: ["Ariane 5 launch", "Upper-stage separation and deployment sequence", "Solar-array deployment", "Mid-course corrections", "Sunshield and telescope deployment", "Insertion into halo orbit around L2"]
  },
  {
    id: "perseverance",
    name: "Mars 2020 · Perseverance",
    agency: "NASA / JPL",
    date: "2020-07-30",
    status: "Operating",
    category: "Mars rover",
    destination: "Mars · Jezero Crater",
    launchSite: "Cape Canaveral, Florida, USA",
    launcher: "Atlas V 541",
    summary: "A robotic Mars mission investigating ancient habitability, geology and collecting samples for possible future return.",
    objectives: ["Search for signs of ancient microbial life", "Characterize geology and climate", "Collect and cache rock and regolith samples"],
    vehicle: {
      manufacturer: "United Launch Alliance",
      height: "Approximately 58 m",
      stages: "Common Core Booster, Centaur upper stage and payload fairing",
      propulsion: "RD-180 first-stage engine; RL10C-1 upper-stage engine; solid boosters",
      payloadMass: "Perseverance rover approximately 1,025 kg",
      notes: "The Atlas V 541 configuration used four solid rocket boosters."
    },
    payload: {
      name: "Perseverance rover and Ingenuity helicopter",
      manufacturer: "NASA / JPL",
      mass: "Rover approximately 1,025 kg",
      description: "A nuclear-powered mobile laboratory carrying cameras, spectrometers, environmental sensors and a sample-caching system."
    },
    profile: ["Launch", "Interplanetary cruise", "Atmospheric entry", "Powered descent and sky-crane landing", "Surface exploration and sample caching"]
  }
];
