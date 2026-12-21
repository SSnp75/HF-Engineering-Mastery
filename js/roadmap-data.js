// HF Engineering Complete Mastery Roadmap: all curriculum content as data.
// Edit this file to change the site. app.js renders it.
// Scope: High Frequency (HF) radio engineering, 3-30 MHz (wavelengths about 100 m to 10 m).
const ROADMAP = {
  title: "HF Engineering: Complete Mastery Roadmap",
  version: "12/20/2026",
  scopeNote:
    "In radio engineering, HF refers to 3-30 MHz, corresponding to wavelengths of about 100 to 10 meters. It is distinct from the broader term high-frequency circuit engineering, which can also cover VHF, UHF, microwave, and millimeter-wave systems. This roadmap concentrates on the 3-30 MHz spectrum and includes supporting RF, analog, digital, and semiconductor engineering.",

  levels: [
    {
      level: 1,
      name: "HF Engineering Foundations",
      objective: "Understand the physics, mathematics, circuits, signals, and measurements underlying HF communication.",
      outcome: "Understand HF signals and make basic electrical and RF measurements.",
      sections: [
        {
          no: 1,
          title: "Introduction to HF Engineering",
          items: [
            "Definition of the HF spectrum",
            "HF frequency allocations",
            "HF versus MF",
            "HF versus VHF",
            "HF versus microwave engineering",
            "HF wavelength characteristics",
            "HF communication applications",
            "Shortwave broadcasting",
            "Amateur HF communication",
            "Maritime HF communication",
            "Aeronautical HF communication",
            "Emergency HF communication",
            "Fixed HF communication",
            "HF system architecture"
          ]
        },
        {
          no: 2,
          title: "Mathematical Foundations",
          items: [
            "Complex numbers",
            "Phasors",
            "Complex exponentials",
            "Trigonometry",
            "Vector calculus",
            "Differential equations",
            "Fourier series",
            "Fourier transforms",
            "Laplace transforms",
            "Z-transforms",
            "Linear algebra",
            "Probability theory",
            "Random processes",
            "Numerical methods",
            "Optimization fundamentals"
          ]
        },
        {
          no: 3,
          title: "Electrical Engineering Foundations",
          items: [
            "Voltage and current",
            "Resistance",
            "Capacitance",
            "Inductance",
            "Kirchhoff's laws",
            "AC circuit analysis",
            "Impedance",
            "Reactance",
            "Resonance",
            "Quality factor",
            "Electrical power",
            "Network theorems",
            "Two-port networks",
            "Resonant transformers",
            "Circuit bandwidth"
          ]
        },
        {
          no: 4,
          title: "HF Signals and Waveforms",
          items: [
            "Sinusoidal waveforms",
            "Frequency",
            "Phase",
            "Amplitude",
            "Period",
            "Wavelength",
            "Harmonics",
            "Fundamental frequency",
            "Frequency spectrum",
            "Bandwidth",
            "Signal power",
            "RMS values",
            "Peak voltage and current",
            "Signal-to-noise ratio",
            "Time-domain analysis",
            "Frequency-domain analysis"
          ]
        },
        {
          no: 5,
          title: "RF Power and Decibels",
          items: [
            "Watts",
            "Milliwatts",
            "dB",
            "dBm",
            "dBW",
            "dBc",
            "Power gain",
            "Voltage gain",
            "Insertion loss",
            "Return loss",
            "Power spectral density",
            "Cascaded gain",
            "Power efficiency",
            "Peak envelope power",
            "Average power"
          ]
        },
        {
          no: 6,
          title: "Electromagnetic Fundamentals",
          items: [
            "Electric fields",
            "Magnetic fields",
            "Maxwell's equations",
            "Electromagnetic wave propagation",
            "Plane waves",
            "Polarization",
            "Wave impedance",
            "Reflection",
            "Refraction",
            "Diffraction",
            "Interference",
            "Skin effect",
            "Near-field phenomena",
            "Far-field phenomena",
            "Radiation mechanisms",
            "Poynting vector"
          ]
        },
        {
          no: 7,
          title: "Introductory HF Instrumentation",
          items: [
            "Oscilloscopes",
            "Frequency counters",
            "RF signal generators",
            "Spectrum analyzers",
            "Vector network analyzers",
            "RF power meters",
            "SWR meters",
            "Antenna analyzers",
            "Dummy loads",
            "Attenuators",
            "Directional couplers",
            "Calibration basics",
            "Measurement uncertainty",
            "Grounding and isolation",
            "RF laboratory safety"
          ]
        }
      ]
    },
    {
      level: 2,
      name: "Intermediate HF Engineering",
      objective: "Understand electromagnetic propagation, transmission lines, antennas, impedance matching, and practical HF circuits.",
      outcome: "Design HF antennas, feed lines, filtering circuits, and impedance-matching networks.",
      sections: [
        {
          no: 8,
          title: "Transmission Line Engineering",
          items: [
            "Transmission line theory",
            "Telegrapher's equations",
            "Characteristic impedance",
            "Propagation constants",
            "Transmission line losses",
            "Reflection coefficients",
            "Standing waves",
            "VSWR",
            "Return loss",
            "Coaxial transmission lines",
            "Open-wire feed lines",
            "Ladder lines",
            "Balanced transmission lines",
            "Unbalanced transmission lines",
            "Quarter-wave transformers",
            "Stub matching",
            "Common-mode currents",
            "Transmission line measurement"
          ]
        },
        {
          no: 9,
          title: "HF Impedance Matching",
          items: [
            "Maximum power transfer",
            "Complex impedance",
            "Conjugate matching",
            "Smith charts",
            "L-networks",
            "T-networks",
            "Pi-networks",
            "Capacitive matching",
            "Inductive matching",
            "Transformer matching",
            "Broadband transformers",
            "Transmission line transformers",
            "Baluns",
            "Ununs",
            "Automatic antenna tuners",
            "Matching network efficiency",
            "High-voltage matching networks",
            "Matching network power handling"
          ]
        },
        {
          no: 10,
          title: "HF Passive Components",
          items: [
            "RF resistors",
            "RF capacitors",
            "RF inductors",
            "Air-core inductors",
            "Ferrite-core inductors",
            "Powdered-iron cores",
            "RF transformers",
            "Baluns",
            "Tunable capacitors",
            "Variable inductors",
            "RF chokes",
            "Common-mode chokes",
            "Parasitic capacitance",
            "Parasitic inductance",
            "Skin effect",
            "Proximity effect",
            "Core losses",
            "Component quality factor"
          ]
        },
        {
          no: 11,
          title: "Antenna Fundamentals",
          items: [
            "Antenna radiation",
            "Antenna gain",
            "Antenna directivity",
            "Antenna efficiency",
            "Radiation resistance",
            "Antenna impedance",
            "Antenna polarization",
            "Antenna bandwidth",
            "Antenna radiation patterns",
            "Dipole antennas",
            "Monopole antennas",
            "Vertical antennas",
            "Loop antennas",
            "End-fed antennas",
            "Ground-plane antennas",
            "Counterpoise design",
            "Feed-point impedance",
            "Antenna resonance"
          ]
        },
        {
          no: 12,
          title: "HF Antenna Systems",
          items: [
            "Half-wave dipoles",
            "Inverted-V antennas",
            "Vertical monopoles",
            "Multiband dipoles",
            "Fan dipoles",
            "Trap dipoles",
            "End-fed half-wave antennas",
            "Random-wire antennas",
            "Magnetic loop antennas",
            "Horizontal loop antennas",
            "Beverage receiving antennas",
            "Long-wire antennas",
            "Rhombic antennas",
            "Yagi antennas",
            "Log-periodic antennas",
            "Antenna arrays",
            "Grounding systems",
            "Radial systems",
            "Antenna tuning",
            "Field strength measurement"
          ]
        },
        {
          no: 13,
          title: "HF Propagation Fundamentals",
          items: [
            "Ground-wave propagation",
            "Sky-wave propagation",
            "Direct-wave propagation",
            "Surface-wave attenuation",
            "Ionospheric reflection and refraction",
            "D-region absorption",
            "E-region propagation",
            "F-region propagation",
            "Daytime propagation",
            "Nighttime propagation",
            "Seasonal variation",
            "Solar activity",
            "Geomagnetic activity",
            "Multipath propagation",
            "Fading",
            "Skip distance",
            "Skip zones",
            "Long-distance propagation"
          ]
        },
        {
          no: 14,
          title: "HF Noise and Interference",
          items: [
            "Thermal noise",
            "Atmospheric noise",
            "Lightning-generated noise",
            "Galactic noise",
            "Man-made electrical noise",
            "Power-line interference",
            "Switching power-supply noise",
            "Broadband interference",
            "Narrowband interference",
            "Adjacent-channel interference",
            "RF shielding",
            "Ground loops",
            "Common-mode interference",
            "Differential-mode interference",
            "Noise measurement",
            "Noise mitigation"
          ]
        },
        {
          no: 15,
          title: "HF Filters",
          items: [
            "Low-pass filters",
            "High-pass filters",
            "Band-pass filters",
            "Band-stop filters",
            "Notch filters",
            "Butterworth filters",
            "Chebyshev filters",
            "Elliptic filters",
            "Crystal filters",
            "LC ladder filters",
            "Tunable filters",
            "Preselector filters",
            "Harmonic suppression filters",
            "Filter insertion loss",
            "Filter selectivity",
            "Filter quality factor",
            "Filter power handling",
            "Filter measurement"
          ]
        }
      ]
    },
    {
      level: 3,
      name: "Advanced HF Circuit Engineering",
      objective: "Design and analyze HF receivers, transmitters, oscillators, amplifiers, and modulation systems.",
      outcome: "Design, simulate, assemble, and characterize HF transmitter and receiver subsystems.",
      sections: [
        {
          no: 16,
          title: "HF Receiver Architecture",
          items: [
            "Tuned radio-frequency receivers",
            "Direct-conversion receivers",
            "Superheterodyne receivers",
            "Double-conversion receivers",
            "Triple-conversion receivers",
            "Low-IF receivers",
            "Direct-sampling receivers",
            "Software-defined receivers",
            "Receiver frequency planning",
            "Image rejection",
            "IF filtering",
            "Automatic gain control",
            "Receiver dynamic range",
            "Receiver sensitivity",
            "Blocking",
            "Receiver linearity",
            "Reciprocal mixing",
            "Receiver calibration"
          ]
        },
        {
          no: 17,
          title: "HF Transmitter Architecture",
          items: [
            "Transmitter block diagrams",
            "Carrier generation",
            "VFO architectures",
            "Direct digital synthesis",
            "Frequency synthesis",
            "Modulation generation",
            "Driver amplifiers",
            "Power amplifiers",
            "Output matching networks",
            "Harmonic filtering",
            "Automatic level control",
            "Transmit-receive switching",
            "Output power monitoring",
            "SWR protection",
            "Thermal protection",
            "Transmitter calibration",
            "Spectral purity",
            "Transmitter efficiency"
          ]
        },
        {
          no: 18,
          title: "HF Semiconductor Devices",
          items: [
            "RF BJTs",
            "RF MOSFETs",
            "LDMOS transistors",
            "GaN transistors",
            "PIN diodes",
            "Schottky diodes",
            "Varactor diodes",
            "Transistor small-signal models",
            "Transistor large-signal models",
            "Device capacitances",
            "Switching behavior",
            "Device noise",
            "Nonlinear distortion",
            "Thermal effects",
            "Breakdown voltage",
            "Device reliability"
          ]
        },
        {
          no: 19,
          title: "HF Amplifier Engineering",
          items: [
            "Small-signal amplifiers",
            "Low-noise amplifiers",
            "Broadband amplifiers",
            "Tuned amplifiers",
            "Driver amplifiers",
            "RF power amplifiers",
            "Class A",
            "Class B",
            "Class AB",
            "Class C",
            "Class D",
            "Class E",
            "Class F",
            "Push-pull amplifiers",
            "Transformer-coupled amplifiers",
            "Feedback amplifiers",
            "Stability analysis",
            "Gain compression",
            "Intermodulation distortion",
            "Amplifier efficiency"
          ]
        },
        {
          no: 20,
          title: "HF Oscillator and Frequency Synthesis",
          items: [
            "LC oscillators",
            "Crystal oscillators",
            "VFO design",
            "Colpitts oscillators",
            "Hartley oscillators",
            "Clapp oscillators",
            "DDS",
            "PLL frequency synthesizers",
            "Fractional-N synthesizers",
            "Phase noise",
            "Frequency drift",
            "Temperature stability",
            "Reference oscillators",
            "Jitter",
            "Spur analysis",
            "Frequency calibration",
            "Oscillator buffering",
            "Frequency distribution"
          ]
        },
        {
          no: 21,
          title: "HF Mixer and Frequency Conversion",
          items: [
            "Frequency translation",
            "Passive mixers",
            "Active mixers",
            "Diode-ring mixers",
            "Balanced mixers",
            "Double-balanced mixers",
            "Gilbert-cell mixers",
            "Image-rejection mixers",
            "Conversion gain",
            "Conversion loss",
            "LO leakage",
            "Mixer noise",
            "Mixer linearity",
            "Intermodulation products",
            "Spurious response analysis",
            "Mixer measurement"
          ]
        },
        {
          no: 22,
          title: "Analog HF Modulation",
          items: [
            "Amplitude modulation",
            "Double-sideband modulation",
            "Single-sideband modulation",
            "Suppressed-carrier modulation",
            "Vestigial-sideband concepts",
            "Frequency modulation",
            "Phase modulation",
            "Continuous-wave signaling",
            "Modulation index",
            "Carrier suppression",
            "Sideband suppression",
            "Envelope detection",
            "Product detection",
            "Synchronous detection",
            "Modulation bandwidth",
            "Spectral emissions"
          ]
        },
        {
          no: 23,
          title: "Digital HF Modulation",
          items: [
            "ASK",
            "FSK",
            "MFSK",
            "PSK",
            "BPSK",
            "QPSK",
            "QAM",
            "OFDM",
            "Differential modulation",
            "Digital voice",
            "Symbol synchronization",
            "Carrier synchronization",
            "Channel coding",
            "Interleaving",
            "Error detection",
            "Error correction",
            "Bit error rate",
            "Spectral efficiency"
          ]
        },
        {
          no: 24,
          title: "HF Measurements and Troubleshooting",
          items: [
            "Antenna impedance measurement",
            "SWR measurement",
            "Receiver sensitivity testing",
            "Noise floor measurement",
            "Transmitter harmonic measurement",
            "Intermodulation measurement",
            "Phase-noise measurement",
            "Oscillator stability testing",
            "Filter response measurement",
            "VNA calibration",
            "Scope and probe loading",
            "Spectrum analyzer dynamic range",
            "RF power calibration",
            "Thermal performance testing",
            "Fault isolation",
            "Automated measurements"
          ]
        }
      ]
    },
    {
      level: 4,
      name: "Expert HF Communication Systems",
      objective: "Understand advanced ionospheric behavior, adaptive communication, propagation prediction, and digital HF systems.",
      outcome: "Architect adaptive, propagation-aware HF communication systems.",
      sections: [
        {
          no: 25,
          title: "Advanced Ionospheric Physics",
          items: [
            "Atmospheric ionization",
            "Electron density profiles",
            "D-region physics",
            "E-region physics",
            "F1-region physics",
            "F2-region physics",
            "Plasma frequency",
            "Critical frequency",
            "Magnetoionic propagation",
            "Ordinary and extraordinary waves",
            "Ionospheric dispersion",
            "Ionospheric absorption",
            "Geomagnetic field effects",
            "Solar ultraviolet ionization",
            "Solar X-ray effects",
            "Solar proton events",
            "Auroral absorption",
            "Ionospheric irregularities",
            "Traveling ionospheric disturbances",
            "Ionospheric scintillation"
          ],
          note: "NOAA identifies D-region absorption and solar activity as important influences on HF propagation and radio blackouts. See the NOAA Space Weather Prediction Center in the references."
        },
        {
          no: 26,
          title: "Advanced HF Propagation",
          items: [
            "Maximum usable frequency (MUF)",
            "Lowest usable frequency (LUF)",
            "Optimum working frequency",
            "Critical frequency",
            "Oblique propagation",
            "Vertical incidence",
            "Near-vertical incidence skywave (NVIS)",
            "Short-path propagation",
            "Long-path propagation",
            "Multihop propagation",
            "Sporadic-E propagation",
            "Gray-line propagation",
            "Polar propagation",
            "Equatorial propagation",
            "Antipodal paths",
            "Skip-distance prediction",
            "Ground-reflection losses",
            "Propagation reliability",
            "Multipath fading",
            "Propagation forecasting"
          ]
        },
        {
          no: 27,
          title: "HF Propagation Prediction Models",
          items: [
            "ITU-R P.533 methodology",
            "Ionospheric electron density models",
            "International Reference Ionosphere",
            "Ray tracing",
            "MUF calculation",
            "LUF calculation",
            "Field-strength prediction",
            "Received power prediction",
            "Frequency availability",
            "Propagation reliability",
            "Solar activity indices",
            "Geomagnetic indices",
            "Seasonal models",
            "Diurnal models",
            "Statistical propagation models",
            "Propagation simulation",
            "Prediction uncertainty",
            "Model validation"
          ],
          note: "ITU-R P.533 provides methods for predicting available HF frequencies, received signal levels, and communication reliability."
        },
        {
          no: 28,
          title: "Advanced HF Antenna Design",
          items: [
            "NVIS antenna optimization",
            "Low-angle radiation",
            "High-angle radiation",
            "Directional HF arrays",
            "Phased HF arrays",
            "Beam steering",
            "Ground conductivity",
            "Ground permittivity",
            "Earth-loss modeling",
            "Buried radial systems",
            "Elevated radial systems",
            "Antenna coupling",
            "Mutual impedance",
            "Broadband matching",
            "Electrically short antennas",
            "Loading coils",
            "Radiation resistance optimization",
            "Environmental effects",
            "Antenna simulation",
            "Antenna measurement"
          ]
        },
        {
          no: 29,
          title: "HF Digital Communication Systems",
          items: [
            "HF modem architecture",
            "Adaptive equalization",
            "Frequency-selective fading",
            "Time-varying channels",
            "Doppler spread",
            "Delay spread",
            "Coherent demodulation",
            "Carrier recovery",
            "Timing recovery",
            "Channel estimation",
            "Forward error correction",
            "Interleaving",
            "Adaptive modulation",
            "Adaptive coding",
            "Automatic repeat request",
            "Hybrid ARQ",
            "Synchronization",
            "BER testing",
            "Modem interoperability",
            "HF channel simulators"
          ]
        },
        {
          no: 30,
          title: "Automatic Link Establishment",
          items: [
            "ALE fundamentals",
            "Second-generation ALE",
            "Third-generation ALE",
            "Channel scanning",
            "Link-quality analysis",
            "Sounding",
            "Frequency selection",
            "Link establishment",
            "Link maintenance",
            "Network addresses",
            "Adaptive channel selection",
            "Frequency management",
            "Link failure recovery",
            "ALE interoperability",
            "Adaptive HF networking",
            "Link scheduling"
          ]
        },
        {
          no: 31,
          title: "HF System Link Budgeting",
          items: [
            "Transmitted power",
            "Antenna efficiency",
            "Antenna gain",
            "Feeder losses",
            "Ground losses",
            "Propagation attenuation",
            "Ionospheric absorption",
            "Multipath loss",
            "Fading margin",
            "Receiver sensitivity",
            "Atmospheric noise",
            "Man-made noise",
            "Required SNR",
            "Link availability",
            "Reliability margins",
            "Statistical link budgets"
          ]
        },
        {
          no: 32,
          title: "HF Network Architectures",
          items: [
            "Point-to-point HF links",
            "Point-to-multipoint systems",
            "Broadcast HF systems",
            "Adaptive HF networks",
            "HF data networks",
            "Store-and-forward communication",
            "Message routing",
            "Multi-frequency networks",
            "Network synchronization",
            "Network scheduling",
            "HF gateways",
            "IP-over-HF concepts",
            "Distributed receive systems",
            "Redundant communication nodes",
            "Resilient communications",
            "Communication continuity planning"
          ]
        }
      ]
    },
    {
      level: 5,
      name: "Professional HF Hardware and Software Engineering",
      objective: "Develop professional expertise in HF equipment architecture, embedded systems, signal processing, testing, and production.",
      outcome: "Design, integrate, test, and validate professional HF radio equipment.",
      sections: [
        {
          no: 33,
          title: "HF Transceiver Hardware Architecture",
          items: [
            "Receiver/transmitter integration",
            "Analog front-end partitioning",
            "Digital front-end partitioning",
            "Frequency synthesis distribution",
            "Gain-control architecture",
            "Receiver protection",
            "T/R switching",
            "Antenna switching",
            "RF switching matrices",
            "Preselector architecture",
            "Harmonic filter banks",
            "AGC architecture",
            "Digital control interfaces",
            "Calibration interfaces",
            "Fault monitoring",
            "System power management",
            "Clock distribution",
            "System-level isolation",
            "Thermal management",
            "Architecture optimization"
          ]
        },
        {
          no: 34,
          title: "HF ADC and DAC Engineering",
          items: [
            "Sampling theory",
            "Bandpass sampling",
            "Direct RF sampling",
            "Anti-aliasing filters",
            "ADC architectures",
            "DAC architectures",
            "Quantization noise",
            "Effective number of bits",
            "SFDR",
            "Aperture jitter",
            "Clock purity",
            "Sampling-clock phase noise",
            "Digital upconversion",
            "Digital downconversion",
            "Interpolation",
            "Decimation",
            "ADC dynamic range",
            "DAC reconstruction",
            "Converter calibration",
            "High-resolution receiver design"
          ]
        },
        {
          no: 35,
          title: "HF DSP Architecture",
          items: [
            "Complex IQ processing",
            "Digital oscillators",
            "FIR filters",
            "IIR filters",
            "CIC filters",
            "Polyphase filters",
            "Digital downconversion",
            "Digital upconversion",
            "Digital AGC",
            "Noise reduction",
            "Adaptive notch filtering",
            "Spectral estimation",
            "FFT processing",
            "Channel equalization",
            "Carrier synchronization",
            "Timing synchronization",
            "Modulation/demodulation",
            "FPGA DSP implementation",
            "Software optimization",
            "Real-time signal processing"
          ]
        },
        {
          no: 36,
          title: "HF SDR Engineering",
          items: [
            "SDR architecture",
            "Direct-sampling SDR",
            "Quadrature sampling",
            "IQ imbalance",
            "DC offset",
            "LO leakage",
            "Clock synchronization",
            "Multi-channel receivers",
            "Coherent receivers",
            "SDR front-end design",
            "FPGA processing",
            "Host processor integration",
            "Digital interfaces",
            "Streaming data",
            "Buffer management",
            "SDR latency",
            "SDR verification",
            "SDR calibration",
            "SDR interoperability",
            "Complete SDR system design"
          ]
        },
        {
          no: 37,
          title: "Advanced HF Power Amplifier Design",
          items: [
            "High-power transistor selection",
            "LDMOS amplifiers",
            "GaN amplifiers",
            "Broadband transformer design",
            "Push-pull amplifier design",
            "Drain efficiency",
            "Power-added efficiency",
            "Harmonic distortion",
            "Intermodulation performance",
            "Bias networks",
            "Thermal design",
            "Load mismatch protection",
            "Current limiting",
            "Overvoltage protection",
            "Automatic level control",
            "High-power matching",
            "Output transformers",
            "Harmonic filtering",
            "Amplifier stability",
            "Reliability testing"
          ]
        },
        {
          no: 38,
          title: "HF PCB and Electromagnetic Design",
          items: [
            "Multilayer PCB design",
            "Ground-plane architecture",
            "RF return currents",
            "Impedance control",
            "Common-mode coupling",
            "Shielding",
            "Crosstalk",
            "Power-supply noise",
            "Oscillator isolation",
            "ADC clock isolation",
            "Digital-to-analog interference",
            "RF connector implementation",
            "Thermal layout",
            "EMC design",
            "PCB parasitic extraction",
            "Component placement",
            "PCB stackup design",
            "High-power PCB design",
            "Manufacturing tolerance",
            "PCB validation"
          ]
        },
        {
          no: 39,
          title: "HF Embedded Systems",
          items: [
            "Microcontroller selection",
            "FPGA architecture",
            "DSP processor selection",
            "Hardware abstraction",
            "RF driver development",
            "Frequency control",
            "Filter-bank control",
            "Antenna tuner control",
            "Transceiver state machines",
            "Interrupt management",
            "DMA",
            "Real-time operating systems",
            "Firmware scheduling",
            "Calibration software",
            "Error logging",
            "Firmware updates",
            "Watchdog systems",
            "Equipment diagnostics",
            "Boot and initialization",
            "System reliability"
          ]
        },
        {
          no: 40,
          title: "HF Test and Validation Engineering",
          items: [
            "Receiver sensitivity",
            "Noise figure",
            "Blocking dynamic range",
            "Reciprocal mixing",
            "Intermodulation dynamic range",
            "Two-tone tests",
            "Third-order intercept point",
            "Transmitter harmonics",
            "Spurious emissions",
            "Phase noise",
            "Frequency stability",
            "Frequency accuracy",
            "Output power calibration",
            "Modulation fidelity",
            "Channel bandwidth",
            "Electrical safety",
            "Temperature testing",
            "EMC testing",
            "Automated test systems",
            "Production verification"
          ]
        },
        {
          no: 41,
          title: "HF Spectrum and Regulatory Engineering",
          items: [
            "ITU frequency allocations",
            "National frequency allocations",
            "Amateur radio regulations",
            "Maritime HF allocations",
            "Aeronautical HF allocations",
            "Broadcasting allocations",
            "Emission designators",
            "Occupied bandwidth",
            "Spectral masks",
            "Spurious emissions",
            "Transmitter certification",
            "Electromagnetic compatibility",
            "Interference assessment",
            "RF exposure",
            "Equipment documentation",
            "Compliance verification"
          ],
          note: "Applicable national rules must be checked before transmitting. The ITU Radio Regulations provide the international framework for spectrum allocation and radio services."
        }
      ]
    },
    {
      level: 6,
      name: "HF Research and System Architect Mastery",
      objective: "Master the underlying physics, mathematical modeling, advanced semiconductor engineering, adaptive signal processing, and research methodologies used in sophisticated HF systems.",
      outcome: "Independently design, simulate, build, measure, validate, and optimize complete HF communication systems, while understanding the physical and mathematical principles that govern their performance.",
      sections: [
        {
          no: 42,
          title: "Advanced Ionospheric Plasma Electrodynamics",
          items: [
            "Plasma electrodynamics",
            "Magnetized plasma theory",
            "Electron density modeling",
            "Plasma dielectric tensor",
            "Cold-plasma approximations",
            "Plasma dispersion relations",
            "Magnetoionic theory",
            "Appleton-Hartree equation",
            "Ordinary-wave propagation",
            "Extraordinary-wave propagation",
            "Polarization rotation",
            "Faraday rotation",
            "Collision frequency effects",
            "Electron-neutral interactions",
            "Plasma irregularities",
            "Plasma turbulence",
            "Wave-particle interactions",
            "Ionospheric anisotropy",
            "Plasma absorption",
            "Numerical plasma modeling"
          ]
        },
        {
          no: 43,
          title: "Advanced HF Propagation Modeling",
          items: [
            "Three-dimensional ray tracing",
            "Ray-path optimization",
            "Ionospheric electron-density reconstruction",
            "Magnetoionic ray tracing",
            "Multipath propagation modeling",
            "Ground reflection modeling",
            "Frequency-dependent absorption",
            "Polar-region propagation",
            "Equatorial propagation",
            "Traveling ionospheric disturbances",
            "Solar storm impacts",
            "Propagation uncertainty",
            "Statistical reliability modeling",
            "Ensemble propagation prediction",
            "Real-time assimilation of ionospheric data",
            "Oblique ionospheric sounding",
            "Multihop field-strength prediction",
            "Propagation model validation",
            "Prediction error analysis",
            "Data-driven HF propagation forecasting"
          ]
        },
        {
          no: 44,
          title: "Advanced HF Channel Theory",
          items: [
            "Time-varying channel impulse response",
            "Frequency-selective fading",
            "Time-selective fading",
            "Wide-sense stationary channel models",
            "Nonstationary channel models",
            "Delay-Doppler representations",
            "Scattering functions",
            "Coherence time",
            "Coherence bandwidth",
            "Frequency dispersion",
            "Time dispersion",
            "Multipath diversity",
            "Ionospheric mode coupling",
            "Channel estimation",
            "Adaptive equalization",
            "Channel prediction",
            "Stochastic fading models",
            "Channel state tracking",
            "Information-theoretic channel capacity",
            "Measurement-based channel modeling"
          ]
        },
        {
          no: 45,
          title: "Advanced HF Receiver Research",
          items: [
            "Extreme dynamic-range receiver design",
            "Multi-octave receiver architectures",
            "Direct RF sampling optimization",
            "ADC noise and distortion modeling",
            "Reciprocal mixing analysis",
            "Phase-noise-limited sensitivity",
            "Strong-signal desensitization",
            "High-order intermodulation",
            "Noise-correlated receiver design",
            "Adaptive preselectors",
            "Digital interference cancellation",
            "Multi-channel coherent reception",
            "Spatial diversity combining",
            "Adaptive beamforming",
            "Automatic interference classification",
            "Mixed-signal calibration",
            "Receiver self-test",
            "Receiver PVT optimization",
            "Robust receiver architecture",
            "High-reliability receiver design"
          ]
        },
        {
          no: 46,
          title: "Advanced HF Transmitter Research",
          items: [
            "Broadband transmitter architecture",
            "High-efficiency output stages",
            "Large-signal transistor modeling",
            "Harmonic balance simulation",
            "Load-pull characterization",
            "Source-pull characterization",
            "Broadband matching optimization",
            "Digital predistortion",
            "Nonlinear memory effects",
            "Envelope tracking",
            "Dynamic biasing",
            "Transmitter spectral optimization",
            "Wideband modulation linearity",
            "RF power measurement feedback",
            "Adaptive antenna matching",
            "Load mismatch tolerance",
            "Thermal compensation",
            "Efficiency versus linearity optimization",
            "Fault-tolerant transmitter architecture",
            "Production calibration"
          ]
        },
        {
          no: 47,
          title: "Advanced HF Antenna Electromagnetics",
          items: [
            "Method of moments",
            "Integral-equation formulations",
            "Thin-wire antenna theory",
            "Numerical antenna optimization",
            "Ground-loss modeling",
            "Sommerfeld ground-wave theory",
            "Norton surface-wave approximations",
            "Complex ground impedance",
            "NEC-based antenna modeling",
            "Mutual coupling",
            "Coupled antenna arrays",
            "Active antenna impedance",
            "Electrically short antenna limits",
            "Chu-Harrington bandwidth bounds",
            "Radiation efficiency optimization",
            "Reactive near-field energy",
            "Broadband matching bounds",
            "Adaptive antenna systems",
            "Reconfigurable antenna design",
            "Antenna-environment co-simulation"
          ]
        },
        {
          no: 48,
          title: "HF Semiconductor and Mixed-Signal IC Design",
          items: [
            "HF CMOS circuit design",
            "Wideband analog front ends",
            "Low-noise amplifier ICs",
            "High-linearity amplifier ICs",
            "Analog mixer ICs",
            "Passive mixer ICs",
            "Variable-gain amplifiers",
            "RF switches",
            "Direct-sampling RFIC architectures",
            "PLL IC design",
            "DDS integration",
            "Low-jitter clock circuits",
            "On-chip calibration",
            "Substrate noise coupling",
            "Mixed-signal isolation",
            "Device mismatch",
            "Process variations",
            "Temperature effects",
            "Analog circuit simulation",
            "PVT analysis",
            "Parasitic extraction",
            "IC layout techniques",
            "Design for testability",
            "Post-silicon characterization"
          ]
        },
        {
          no: 49,
          title: "Advanced Adaptive HF Waveforms",
          items: [
            "Adaptive modulation",
            "Adaptive coding",
            "Coded OFDM",
            "Multicarrier HF transmission",
            "Pilot-assisted channel estimation",
            "Blind channel estimation",
            "Decision-directed equalization",
            "Turbo equalization",
            "Iterative decoding",
            "LDPC coding",
            "Polar coding",
            "Time-frequency diversity",
            "Frequency hopping",
            "Adaptive frequency selection",
            "Adaptive interleaving",
            "Doppler compensation",
            "Multipath mitigation",
            "Link adaptation",
            "Waveform selection algorithms",
            "Spectral efficiency optimization"
          ]
        },
        {
          no: 50,
          title: "Cognitive and Autonomous HF Systems",
          items: [
            "Adaptive spectrum monitoring",
            "Automatic channel classification",
            "Propagation-aware channel selection",
            "Intelligent link management",
            "Adaptive antenna tuning",
            "Automated link recovery",
            "Real-time channel estimation",
            "Machine-learning-assisted propagation prediction",
            "Adaptive network scheduling",
            "Multi-objective RF optimization",
            "Predictive maintenance",
            "Anomaly detection",
            "Self-calibrating radios",
            "Self-healing hardware",
            "Autonomous HF networking",
            "Cross-layer optimization",
            "Environment-aware radio control",
            "Software-defined adaptation",
            "Reliability-aware autonomous operation",
            "Autonomous system verification"
          ]
        },
        {
          no: 51,
          title: "HF System Reliability and Fault Tolerance",
          items: [
            "Reliability engineering",
            "Failure mode and effects analysis",
            "Fault-tree analysis",
            "Hardware redundancy",
            "Software redundancy",
            "Receiver redundancy",
            "Transmitter redundancy",
            "Antenna switching redundancy",
            "Adaptive frequency redundancy",
            "Power-system reliability",
            "Thermal reliability",
            "Fault monitoring",
            "Self-diagnostics",
            "Watchdog recovery",
            "Firmware recovery",
            "Communication-path recovery",
            "Graceful degradation",
            "Availability modeling",
            "Reliability testing",
            "Maintenance engineering"
          ]
        },
        {
          no: 52,
          title: "HF Measurement Metrology",
          items: [
            "Traceable RF power measurement",
            "Frequency metrology",
            "VNA error models",
            "Impedance uncertainty",
            "Receiver noise temperature",
            "Noise figure calibration",
            "Phase-noise measurement uncertainty",
            "Field-strength calibration",
            "Antenna factor measurement",
            "Calibration reference planes",
            "Fixture de-embedding",
            "Instrument linearity",
            "Dynamic range characterization",
            "Measurement drift",
            "Environmental effects",
            "Automated characterization",
            "Statistical uncertainty",
            "Interlaboratory comparisons",
            "Measurement repeatability",
            "Calibration validation"
          ]
        },
        {
          no: 53,
          title: "HF Channel Simulation and Verification",
          items: [
            "Ionospheric channel simulator architecture",
            "Multipath delay profiles",
            "Doppler spreading",
            "Frequency-selective fading",
            "Time-varying attenuation",
            "Channel impulse-response generation",
            "Statistical fading models",
            "Channel sounding",
            "BER versus SNR testing",
            "Modem sensitivity testing",
            "Channel estimation validation",
            "Adaptive equalizer evaluation",
            "Synchronization stress testing",
            "Propagation event simulation",
            "Hardware-in-the-loop testing",
            "Real-time channel emulation",
            "FPGA channel simulators",
            "Simulation uncertainty",
            "Model-to-measurement correlation",
            "Compliance-oriented testing"
          ],
          note: "ITU-R F.1487 defines a methodology for HF modem testing with ionospheric channel simulators, including comparative and quantitative evaluation."
        },
        {
          no: 54,
          title: "Emerging HF Technologies and Research",
          items: [
            "AI-assisted HF propagation forecasting",
            "Real-time ionospheric data assimilation",
            "Machine-learning-based HF receivers",
            "Adaptive digital HF networks",
            "Cognitive HF radios",
            "Intelligent frequency management",
            "Wideband HF waveform research",
            "Distributed HF receivers",
            "Coherent multi-site reception",
            "Adaptive HF antenna arrays",
            "HF spectrum-sensing networks",
            "Passive HF sensing",
            "HF over-the-horizon radar principles",
            "Environmental HF sensing",
            "Distributed ionospheric monitoring",
            "Digital-twin modeling of HF systems",
            "Resilient long-distance communication",
            "Ultra-low-power HF receivers",
            "Integrated HF communications and sensing",
            "Future HF communication architectures"
          ],
          note: "These are suggested advanced research directions rather than mandatory features of an HF radio system."
        }
      ]
    }
  ],

  // Chapters 55-80: additions that extend the first 54 chapters.
  // levels: recommended mastery range. priority: Critical, High, or Specialized.
  extended: [
    {
      no: 55, title: "Ionospheric Sounding and Ionosondes", levels: "4-6", priority: "Critical",
      items: [
        "Vertical-incidence sounding",
        "Oblique-incidence sounding",
        "Ionosonde architecture",
        "Digital ionosondes",
        "Frequency-swept sounding",
        "FMCW ionospheric sounding",
        "Ionogram generation",
        "Ionogram interpretation",
        "Virtual height",
        "True-height reconstruction",
        "Critical-frequency extraction",
        "F2-layer characterization",
        "Electron density reconstruction",
        "Doppler ionosondes",
        "Oblique sounder networks",
        "Automated ionogram classification",
        "Real-time ionospheric monitoring",
        "Sounding-system calibration"
      ],
      note: "Ionospheric sounding can supply measurements for adaptive HF frequency management. ITU-R F.1337 specifically addresses FMCW oblique-incidence sounding for this purpose."
    },
    {
      no: 56, title: "Real-Time Channel Evaluation", levels: "4-6", priority: "Critical",
      items: [
        "Real-time channel sounding",
        "Channel occupancy measurements",
        "Link-quality analysis",
        "Instantaneous SNR estimation",
        "Doppler spread estimation",
        "Multipath delay estimation",
        "Channel availability prediction",
        "Frequency ranking algorithms",
        "Adaptive channel selection",
        "Measurement-based link maintenance"
      ]
    },
    {
      no: 57, title: "HF Radio Noise Statistics", levels: "4-6", priority: "Critical",
      items: [
        "Impulsive atmospheric noise",
        "Non-Gaussian noise models",
        "Amplitude probability distributions",
        "Lightning noise statistics",
        "Man-made noise modeling",
        "Galactic noise modeling",
        "Seasonal noise variations",
        "Frequency-dependent external noise",
        "Noise correlation",
        "Statistical receiver performance"
      ],
      note: "ITU-R P.372 provides models and measurement information addressing natural and man-made radio noise."
    },
    {
      no: 58, title: "HF Propagation Measurement and Validation", levels: "4-6", priority: "High",
      items: [
        "Field-strength measurements",
        "Propagation sounding",
        "Long-term propagation monitoring",
        "Multipath measurements",
        "Doppler measurements",
        "Geographic measurement campaigns",
        "Prediction-versus-measurement comparisons",
        "Statistical propagation validation",
        "Measurement uncertainty",
        "Propagation database development"
      ]
    },
    {
      no: 59, title: "HF Frequency Management and Spectrum Planning", levels: "4-6", priority: "Critical",
      items: [
        "Frequency allocation",
        "Channel assignment",
        "Frequency reuse",
        "Frequency coordination",
        "Adaptive frequency selection",
        "Spectrum occupancy analysis",
        "Interference probability",
        "Channel availability",
        "Spectrum monitoring",
        "Automated frequency management",
        "Dynamic scheduling",
        "Propagation-aware resource allocation"
      ]
    },
    {
      no: 60, title: "HF Communication Standards and Interoperability", levels: "4-6", priority: "Critical",
      items: [
        "ITU-R HF recommendations",
        "MIL-STD-188-110 modem family",
        "MIL-STD-188-141 ALE family",
        "STANAG 4285",
        "STANAG 4538",
        "STANAG 5066",
        "HF waveform interoperability",
        "Channel coding requirements",
        "Modem performance requirements",
        "Link-management interfaces",
        "Protocol compliance",
        "Cross-vendor interoperability"
      ]
    },
    {
      no: 61, title: "Advanced Automatic Link Establishment", levels: "4-6", priority: "High",
      items: [
        "Second-generation ALE",
        "Third-generation ALE",
        "Fourth-generation ALE concepts",
        "ALE signal detection",
        "Scan-list management",
        "Channel-quality ranking",
        "Time synchronization",
        "Link setup performance",
        "Link maintenance",
        "Multi-station coordination",
        "ALE network interoperability",
        "Adaptive link optimization"
      ],
      note: "ITU-R documentation describes adaptive HF systems as mechanisms for automatic frequency selection, establishment, maintenance, and termination of communication links."
    },
    {
      no: 62, title: "HF Digital Broadcasting", levels: "3-6", priority: "High",
      items: [
        "Digital Radio Mondiale fundamentals",
        "DRM below 30 MHz",
        "Coded OFDM",
        "DRM signal structure",
        "Audio coding",
        "Service multiplexing",
        "Synchronization",
        "Channel estimation",
        "Robustness modes",
        "Broadcasting transmitter design",
        "Broadcasting receiver design",
        "Coverage planning",
        "DRM measurement",
        "Broadcast interoperability"
      ],
      note: "The DRM standard includes broadcasting modes designed for frequencies below 30 MHz."
    },
    {
      no: 63, title: "HF Direction Finding and Geolocation", levels: "4-6", priority: "High",
      items: [
        "Direction-of-arrival estimation",
        "Phase interferometry",
        "Amplitude comparison",
        "Watson-Watt direction finding",
        "Adcock antenna arrays",
        "Array calibration",
        "Bearing estimation",
        "Multipath-induced bearing errors",
        "Direction-finding uncertainty",
        "Passive geolocation principles",
        "Time-difference-of-arrival methods",
        "Frequency-difference-of-arrival methods"
      ]
    },
    {
      no: 64, title: "HF Time and Frequency Synchronization", levels: "4-6", priority: "High",
      items: [
        "Precision reference oscillators",
        "Frequency stability",
        "Frequency standards",
        "Timing synchronization",
        "Coherent receiver synchronization",
        "Clock drift compensation",
        "Sampling-clock correction",
        "Timestamp accuracy",
        "Distributed receiver synchronization",
        "Time-transfer uncertainty"
      ]
    },
    {
      no: 65, title: "Advanced HF Antenna Array Engineering", levels: "5-6", priority: "High",
      items: [
        "Curtain antenna arrays",
        "Rhombic arrays",
        "Phased HF arrays",
        "Array factor synthesis",
        "Ground effects on array patterns",
        "Mutual coupling",
        "Element impedance",
        "Beam steering",
        "Sidelobe control",
        "Adaptive receive arrays",
        "Array calibration",
        "Large-aperture antenna design"
      ],
      note: "ITU-R BS.705 documents HF antenna characteristics, including curtain arrays, log-periodic antennas, rhombic antennas, vertical monopoles, and Yagi-Uda arrays."
    },
    {
      no: 66, title: "Electrically Small HF Antennas", levels: "4-6", priority: "Critical",
      items: [
        "Electrically small antenna theory",
        "Radiation resistance",
        "High-Q antenna behavior",
        "Bandwidth limitations",
        "Chu-Harrington bounds",
        "Matching bandwidth limits",
        "Bode-Fano constraints",
        "Loading networks",
        "Magnetic loop optimization",
        "Loss resistance",
        "Efficiency optimization",
        "Tuning sensitivity",
        "Adaptive matching",
        "High-voltage feed-point behavior"
      ]
    },
    {
      no: 67, title: "HF Magnetic Components and Ferrite Engineering", levels: "3-6", priority: "Critical",
      items: [
        "Ferrite permeability",
        "Core saturation",
        "Hysteresis",
        "Core loss",
        "Transmission-line transformers",
        "Guanella transformers",
        "Ruthroff transformers",
        "Common-mode chokes",
        "Temperature effects"
      ]
    },
    {
      no: 68, title: "HF High-Voltage and High-Power Engineering", levels: "4-6", priority: "Critical",
      items: [
        "RF voltage stress",
        "Insulation",
        "Dielectric breakdown",
        "Corona",
        "Arcing",
        "Capacitor current ratings",
        "Inductor heating",
        "Impedance-mismatch protection",
        "Thermal design"
      ]
    },
    {
      no: 69, title: "HF Passive Intermodulation", levels: "4-6", priority: "High",
      items: [
        "Nonlinear contacts",
        "Connector interfaces",
        "Material effects",
        "PIM measurement",
        "High-power nonlinearities",
        "Environmental effects"
      ]
    },
    {
      no: 70, title: "Advanced HF EMI and EMC Engineering", levels: "4-6", priority: "Critical",
      items: [
        "Conducted emissions",
        "Radiated emissions",
        "Common-mode currents",
        "Switching-converter interference",
        "Shielding",
        "Grounding",
        "Immunity",
        "Compliance testing"
      ]
    },
    {
      no: 71, title: "Lightning, Grounding, and Surge Protection", levels: "2-6", priority: "Critical",
      items: [
        "Ground electrodes",
        "Bonding",
        "Surge protection",
        "Feed-line entry panels",
        "Lightning current paths",
        "Induced surges",
        "Safety disconnects",
        "Inspection and maintenance"
      ]
    },
    {
      no: 72, title: "HF Receiver Diversity and Combining", levels: "4-6", priority: "High",
      items: [
        "Spatial diversity",
        "Polarization diversity",
        "Frequency diversity",
        "Time diversity",
        "Selection combining",
        "Equal-gain combining",
        "Maximum-ratio combining",
        "Coherent combining",
        "Diversity gain",
        "Distributed receiver networks",
        "Channel correlation",
        "Diversity system calibration"
      ]
    },
    {
      no: 73, title: "Advanced HF Modem Algorithms", levels: "5-6", priority: "Critical",
      items: [
        "Adaptive channel estimation",
        "Decision-feedback equalization",
        "Turbo equalization",
        "Frequency-domain equalization",
        "Doppler tracking",
        "Symbol timing recovery",
        "Carrier recovery",
        "Adaptive interleaving",
        "Error-correcting codes",
        "Coding gain analysis",
        "Joint synchronization and equalization",
        "Iterative decoding",
        "Low-SNR demodulation",
        "Robust signal detection",
        "Channel-aware waveform adaptation"
      ]
    },
    {
      no: 74, title: "HF Communication Security", levels: "4-6", priority: "High",
      items: [
        "Threat modeling",
        "Physical-layer security",
        "Link authentication",
        "Secure command and control interfaces",
        "Message integrity",
        "Encryption integration",
        "Key lifecycle management",
        "Replay protection",
        "Secure firmware updates",
        "Access control",
        "Security monitoring",
        "Resilient communication architecture"
      ],
      note: "NTIA technical research has addressed vulnerabilities and protective techniques associated with HF automatic link establishment."
    },
    {
      no: 75, title: "HF Over-the-Horizon Radar", levels: "5-6", priority: "Specialized",
      items: [
        "HF radar principles",
        "Skywave propagation",
        "Radar cross section",
        "Doppler processing",
        "Clutter modeling",
        "Ionospheric distortion",
        "System calibration"
      ]
    },
    {
      no: 76, title: "HF Maritime and Aviation Systems", levels: "4-6", priority: "High",
      items: [
        "HF voice systems",
        "Selective calling",
        "Data services",
        "Ground stations",
        "Mobile antennas",
        "Propagation planning",
        "Equipment certification"
      ]
    },
    {
      no: 77, title: "HF Remote Sensing and Radio Astronomy", levels: "5-6", priority: "Specialized",
      items: [
        "Passive HF sensing",
        "Ionospheric remote sensing",
        "HF radio astronomy",
        "Solar radio observations",
        "Radio-noise measurement"
      ]
    },
    {
      no: 78, title: "HF Production Test and Manufacturing", levels: "5-6", priority: "High",
      items: [
        "Design for testability",
        "RF production calibration",
        "Automated test equipment",
        "Production screening",
        "Yield analysis",
        "Field failure investigation"
      ]
    },
    {
      no: 79, title: "HF System Safety and Reliability", levels: "4-6", priority: "Critical",
      items: [
        "RF exposure",
        "Electrical safety",
        "High-voltage hazards",
        "Environmental reliability",
        "Lightning protection",
        "Fault monitoring",
        "System availability"
      ]
    },
    {
      no: 80, title: "Advanced HF Research and Experimental Methods", levels: "6", priority: "High",
      items: [
        "Experimental design",
        "Numerical simulation",
        "Propagation-model evaluation",
        "Hardware prototyping",
        "Uncertainty analysis",
        "Statistical validation"
      ]
    }
  ],

  // Important supporting topics that deserve their own detailed modules.
  supporting: [
    { title: "Radio astronomy at HF frequencies", levels: "4-6" },
    { title: "Shortwave broadcasting system design", levels: "3-5" },
    { title: "HF direction finding", levels: "4-6" },
    { title: "HF geolocation", levels: "5-6" },
    { title: "HF antenna array processing", levels: "4-6" },
    { title: "HF over-the-horizon radar", levels: "5-6" },
    { title: "Passive ionospheric sensing", levels: "5-6" },
    { title: "HF channel measurement campaigns", levels: "4-6" },
    { title: "Automated antenna tuning algorithms", levels: "4-6" },
    { title: "HF balanced-line network design", levels: "3-5" },
    { title: "HF transformer material characterization", levels: "4-6" },
    { title: "High-power magnetic-component design", levels: "4-6" },
    { title: "HF lightning and surge protection", levels: "2-5" },
    { title: "HF electromagnetic compatibility", levels: "3-6" },
    { title: "HF communication interoperability standards", levels: "4-6" },
    { title: "HF communication security architecture", levels: "5-6" },
    { title: "HF system production testing", levels: "5-6" },
    { title: "HF manufacturing yield optimization", levels: "5-6" },
    { title: "Long-duration propagation statistics", levels: "5-6" },
    { title: "HF system-level optimization", levels: "5-6" }
  ],
  supportingNote: "These cross-cutting topics deserve their own detailed modules when studying particular specializations.",

  projects: [
    { level: 1, project: "Measure and characterize HF signals", skills: "Instrumentation, signals" },
    { level: 1, project: "Build an LC resonant circuit", skills: "Resonance, quality factor" },
    { level: 2, project: "Design a 7 MHz band-pass filter", skills: "Filter synthesis, measurement" },
    { level: 2, project: "Model a 14 MHz dipole antenna", skills: "Antenna theory" },
    { level: 2, project: "Design an HF impedance-matching network", skills: "Network analysis" },
    { level: 3, project: "Build an HF receiver front end", skills: "Amplifiers, filtering" },
    { level: 3, project: "Design an HF mixer", skills: "Frequency conversion" },
    { level: 3, project: "Simulate an HF power amplifier", skills: "Matching, nonlinear analysis" },
    { level: 4, project: "Build an ionospheric propagation prediction model", skills: "Physics, numerical modeling" },
    { level: 4, project: "Develop an HF digital modem simulation", skills: "DSP, communications" },
    { level: 4, project: "Model an adaptive HF link", skills: "Channel selection" },
    { level: 5, project: "Design a direct-sampling HF receiver", skills: "ADC, DSP, RF architecture" },
    { level: 5, project: "Implement an HF receiver in FPGA", skills: "Digital hardware" },
    { level: 5, project: "Create automated HF equipment tests", skills: "Measurement engineering" },
    { level: 6, project: "Design a complete HF transceiver architecture", skills: "Hardware/software integration" },
    { level: 6, project: "Develop an HF channel simulator", skills: "Propagation, stochastic modeling" },
    { level: 6, project: "Validate an adaptive HF modem", skills: "System verification" },
    { level: 6, project: "Design a coherent multi-receiver system", skills: "Synchronization, signal processing" },
    { level: 6, project: "Perform research-level propagation modeling", skills: "Computational physics" }
  ],
  projectNote:
    "For projects involving transmissions, use appropriately authorized equipment and frequencies. Receive-only experiments and properly terminated bench tests are useful alternatives where transmission is not authorized.",

  disciplines: [
    { discipline: "HF Analog Circuit Design", sections: "3, 8-10, 15-21, 37, 46" },
    { discipline: "HF Receiver Engineering", sections: "14, 16, 24, 33-36, 45" },
    { discipline: "HF Transmitter Engineering", sections: "17-23, 33, 37, 46" },
    { discipline: "HF Antenna Engineering", sections: "11-13, 26, 28, 47" },
    { discipline: "Ionospheric Engineering", sections: "13, 25-27, 42-44" },
    { discipline: "HF Digital Communications", sections: "23, 29-30, 34-36, 49" },
    { discipline: "HF Semiconductor Design", sections: "18-21, 37, 48" },
    { discipline: "HF Test Engineering", sections: "7, 24, 40, 52-53" },
    { discipline: "Adaptive HF Networking", sections: "29-32, 49-51" },
    { discipline: "HF Research", sections: "42-54" }
  ],

  references: [
    { name: "ITU-R P.533 (HF propagation prediction method)", url: "https://www.itu.int/rec/R-REC-P.533", use: "Propagation prediction and link reliability" },
    { name: "ITU-R F.1487 (HF modem testing)", url: "https://www.itu.int/rec/R-REC-F.1487", use: "Modem testing through ionospheric channel simulation" },
    { name: "ITU-R F.1337 (FMCW oblique-incidence sounding)", url: "https://www.itu.int/rec/R-REC-F.1337", use: "Ionospheric sounding for frequency management" },
    { name: "ITU-R P.372 (radio noise)", url: "https://www.itu.int/rec/R-REC-P.372", use: "Natural and man-made radio noise models" },
    { name: "ITU-R BS.705 (HF broadcasting antennas)", url: "https://www.itu.int/rec/R-REC-BS.705", use: "HF antenna characteristics" },
    { name: "ITU Radio Regulations", url: "https://www.itu.int/pub/R-REG-RR", use: "International framework for spectrum allocation and radio services" },
    { name: "NOAA Space Weather Prediction Center", url: "https://www.swpc.noaa.gov", use: "Space-weather information relevant to HF propagation" },
    { name: "Digital Radio Mondiale (DRM)", url: "https://www.drm.org", use: "Digital broadcasting standard, including modes below 30 MHz" },
    { name: "NTIA Institute for Telecommunication Sciences", url: "https://its.ntia.gov", use: "Research on HF automatic link establishment vulnerabilities" },
    { name: "IEEE Technology Navigator", url: "https://technav.ieee.org", use: "Background on the HF and high-frequency engineering definitions" }
  ],
  referenceNote: "Links point to publisher home pages or standard landing pages. Check the current revision of each document before relying on it.",

  learningPriorities: [
    "HF receiver and transmitter architecture, including filters, power amplifiers, mixers, and oscillators.",
    "HF digital signal processing, particularly digital downconversion, channel estimation, adaptive equalization, and FPGA implementation.",
    "Semiconductor and mixed-signal HF design, concentrating on RFIC architecture, ADCs, DACs, clocking, and analog front ends.",
    "Ionospheric propagation engineering, which distinguishes HF communication from most higher-frequency terrestrial radio systems.",
    "Testing and measurement, including HF dynamic range, intermodulation, signal integrity, calibration, and instrument uncertainty."
  ],

  mandatoryAdditions: [
    "HF magnetic components and broadband transformer design",
    "Electrically small HF antennas and matching limitations",
    "High-power HF amplifier and protection engineering",
    "Advanced HF noise and interference modeling",
    "HF ADC, DSP, and direct-sampling receiver architectures",
    "HF channel simulation and modem verification",
    "Precision HF measurement and production testing"
  ],

  completeness: [
    ["HF electrical fundamentals", "Covered (sections 2-7)"],
    ["Electromagnetic theory", "Covered (section 6)"],
    ["Transmission lines", "Covered (section 8)"],
    ["Antenna design", "Expanded (sections 11-12, 28, 47; chapters 65-66)"],
    ["Ionospheric physics", "Expanded (sections 13, 25, 42)"],
    ["Ionospheric sounding", "Added (chapter 55)"],
    ["HF propagation prediction", "Expanded (sections 26-27, 43; chapter 58)"],
    ["HF transmitter design", "Covered (sections 17, 19-23, 37, 46)"],
    ["HF receiver design", "Covered (sections 16, 21, 33, 45; chapter 72)"],
    ["HF semiconductor engineering", "Covered (sections 18, 48)"],
    ["HF DSP and SDR", "Expanded (sections 34-36; chapter 73)"],
    ["HF modem algorithms", "Expanded (sections 23, 29, 49; chapter 73)"],
    ["HF communication standards", "Added (chapter 60)"],
    ["Automatic link establishment", "Expanded (sections 30, 61)"],
    ["Digital shortwave broadcasting", "Added (chapter 62)"],
    ["HF spectrum management", "Expanded (sections 41; chapter 59)"],
    ["RF noise modeling", "Expanded (sections 14; chapter 57)"],
    ["Advanced ferrite engineering", "Added (chapter 67)"],
    ["High-power HF hardware", "Expanded (sections 37; chapters 68, 71)"],
    ["EMC and interference", "Expanded (sections 14, 38, 41; chapter 70)"],
    ["Lightning protection", "Expanded (chapters 71, 79)"],
    ["HF measurements", "Covered (sections 7, 24, 40, 52-53)"],
    ["Production engineering", "Expanded (chapter 78)"],
    ["HF system safety", "Expanded (chapter 79)"],
    ["Advanced research", "Expanded (chapters 54, 80)"]
  ],

  finalTarget:
    "Level 6 mastery means being able to independently design, simulate, build, measure, validate, and optimize complete HF communication systems, while understanding the physical and mathematical principles governing their performance.",

  curriculumSummary:
    "The roadmap covers 54 core chapters across six levels, 26 additional chapters (55-80), 20 supporting topics, 19 practical projects, and 10 engineering disciplines."
};
