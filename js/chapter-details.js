// Detailed notes for each chapter (1-80), keyed by chapter number.
// Each entry: overview (what the chapter covers and why it matters),
// formulas (key relations, where useful), pitfall (common engineering mistake),
// verify (how to confirm the work with measurement or simulation).
const CHAPTER_DETAILS = {
  1: {
    overview: "Defines HF as 3-30 MHz (wavelengths about 100 m to 10 m) and separates it from MF, VHF, and microwave work. HF signals can reach beyond line of sight through reflection from the ionosphere, which shapes every later chapter: antennas, propagation, link budgets, and receivers. The chapter also maps the main HF uses: broadcasting, amateur, maritime, aeronautical, emergency, and fixed services.",
    formulas: "lambda = c / f. At 14 MHz, lambda = 300 / 14 = 21.4 m.",
    pitfall: "Using 'high-frequency circuit engineering' (a general term that includes VHF, UHF, and microwave) to mean the 3-30 MHz radio band. Check which meaning a specification uses.",
    verify: "Find the HF allocations for your ITU region in the ITU Radio Regulations and in your national table before designing for a band."
  },
  2: {
    overview: "Gives the mathematics used throughout HF work. Phasors and complex exponentials describe steady-state AC. Fourier and Laplace transforms analyze linear filters and signals. Z-transforms describe sampled systems such as ADCs and DSP filters. Probability, random processes, and numerical methods describe noise, fading, and computer models.",
    formulas: "Phasor form of a sinusoid: v(t) = Re{V e^(j omega t)}. Fourier pair: X(f) = integral of x(t) e^(-j 2 pi f t) dt.",
    pitfall: "Adding sinusoids as scalars instead of complex phasors. This ignores phase, which determines combining, matching, and cancellation.",
    verify: "Check hand calculations against a numerical tool such as NumPy, SciPy, or a circuit simulator before building hardware."
  },
  3: {
    overview: "Covers the lumped-element behavior of R, L, and C at HF: impedance, reactance, resonance, Q, power, two-port networks, and bandwidth. These set how tuned circuits, filters, and matching networks behave near 3-30 MHz.",
    formulas: "f0 = 1 / (2 pi sqrt(LC)). Q = X / R for a series element. Bandwidth BW = f0 / Q.",
    pitfall: "Treating real inductors and capacitors as ideal. Lead length, equivalent series resistance (ESR), and self-resonance limit component use at HF.",
    verify: "Measure component impedance with an LCR meter or VNA, and check resonant frequency and bandwidth on the built circuit."
  },
  4: {
    overview: "Describes the sinusoid and the quantities that characterize HF signals: frequency, phase, amplitude, period, wavelength, harmonics, bandwidth, power, RMS value, and SNR. It also introduces time-domain and frequency-domain views of the same signal.",
    formulas: "v(t) = Vp sin(2 pi f t + phi). Vrms = Vp / sqrt(2). Period T = 1 / f.",
    pitfall: "Quoting peak voltage where RMS is meant, or the reverse. A 100 W output at 50 ohms has Vrms = 70.7 V and Vpeak = 100 V.",
    verify: "Compare scope readings (peak and RMS) against the spectrum analyzer's power reading for the same signal."
  },
  5: {
    overview: "Explains power levels and gains in decibels: watts, milliwatts, dB, dBm, dBW, and dBc. Covers power and voltage gain, insertion and return loss, power spectral density, cascaded gain, efficiency, and peak-envelope versus average power.",
    formulas: "P(dBm) = 10 log10(P / 1 mW). Voltage gain in dB = 20 log10(V2 / V1); power gain in dB = 10 log10(P2 / P1). Cascade gain in dB adds. 1 W = 30 dBm.",
    pitfall: "Using the 20 log factor for power ratios (or 10 log for voltages). Also mixing dBm with dBW.",
    verify: "Check a known attenuator with a power meter and confirm the measured dB matches the stated attenuation."
  },
  6: {
    overview: "Builds the electromagnetic basis of HF antennas, transmission lines, and propagation: fields, Maxwell's equations, plane waves, polarization, reflection and refraction, skin effect, near and far fields, and the Poynting vector.",
    formulas: "Free-space wave impedance Z0 = 377 ohms. Skin depth delta = sqrt(2 rho / (omega mu)). Far-field starts beyond about 2 D^2 / lambda, where D is the largest antenna dimension.",
    pitfall: "Applying far-field formulas to a point closer than 2 D^2 / lambda, or ignoring skin effect in conductors that carry HF current.",
    verify: "Compare calculated skin depth and field-region boundaries with a field-strength survey or an EM simulator."
  },
  7: {
    overview: "Introduces the instruments used in HF work: oscilloscopes, frequency counters, signal generators, spectrum and vector network analyzers, power meters, SWR and antenna analyzers, dummy loads, attenuators, and directional couplers. Also covers calibration, measurement uncertainty, grounding, isolation, and laboratory safety.",
    formulas: "Mismatch loss (dB) = -10 log10(1 - |Gamma|^2), with Gamma the reflection coefficient.",
    pitfall: "Probing high-impedance points with a 10x scope probe. Its input capacitance loads HF circuits and shifts resonances.",
    verify: "Calibrate each instrument against a known standard, and record the measurement uncertainty with each result."
  },
  8: {
    overview: "Covers transmission lines that carry HF energy from transmitter to antenna: telegrapher's equations, characteristic impedance, propagation constant, losses, reflection, standing waves, VSWR, coaxial and balanced feed lines, quarter-wave transformers, stub matching, and common-mode current.",
    formulas: "Z0 = sqrt(L / C). Gamma = (ZL - Z0) / (ZL + Z0). VSWR = (1 + |Gamma|) / (1 - |Gamma|). Quarter-wave transformer: Zin = Z0^2 / ZL.",
    pitfall: "Assuming the coax braid carries no current. Common-mode current on the outside of the shield radiates and disturbs the feed-point impedance.",
    verify: "Measure SWR and impedance along the line with a VNA, and check common-mode current with a current probe."
  },
  9: {
    overview: "Explains how to match a load to a source so power transfers efficiently: conjugate matching, Smith chart design, L, T, and pi networks, transformers, baluns, ununs, automatic tuners, and the power handling and efficiency of matching networks.",
    formulas: "Single-section L-network: Q = sqrt(R_high / R_low - 1). Maximum power transfer requires ZL = conj(ZS).",
    pitfall: "Designing a network for perfect match on paper but ignoring its loss and voltage rating. At high power, inductor losses and capacitor voltage can fail the network.",
    verify: "Measure insertion loss and tuning range of the built network across the operating band, and check component temperature at full power."
  },
  10: {
    overview: "Covers the passive parts used in HF circuits: resistors, capacitors, air-core and ferrite-core inductors, transformers, chokes, and tunable elements. It also covers parasitics, skin and proximity effects, core losses, and component Q.",
    formulas: "Component Q = X / R_loss. Inductor self-resonant frequency falls as parasitic capacitance rises.",
    pitfall: "Choosing a ferrite grade for the wrong frequency range. A core that is lossy at 10 MHz can overheat even at low power.",
    verify: "Measure the impedance versus frequency of each component with an impedance analyzer or VNA before use."
  },
  11: {
    overview: "Introduces antenna behavior: radiation, gain, directivity, efficiency, radiation resistance, impedance, polarization, bandwidth, and radiation patterns. Covers dipoles, monopoles, verticals, loops, end-fed antennas, ground-plane designs, counterpoises, and resonance.",
    formulas: "Efficiency eta = R_rad / (R_rad + R_loss). A half-wave dipole in free space has R_rad of about 73 ohms.",
    pitfall: "Judging an antenna by SWR alone. A low SWR can hide poor efficiency from ground loss or lossy traps.",
    verify: "Measure impedance with an antenna analyzer and check the pattern and gain with a field-strength survey or NEC model."
  },
  12: {
    overview: "Applies antenna theory to practical HF antennas: half-wave and inverted-V dipoles, multiband and trap dipoles, end-fed and random-wire antennas, magnetic and horizontal loops, Beverage receivers, long-wire and rhombic antennas, Yagis, log-periodics, arrays, grounding, radials, and tuning.",
    formulas: "Half-wave dipole length in feet = 468 / f(MHz). At 14 MHz, about 33.4 ft (10.2 m) per element, before end-effect correction.",
    pitfall: "Feeding a balanced dipole with unbalanced coax and no balun, which causes common-mode current and pattern distortion.",
    verify: "Sweep SWR across the band after installation, and record height, orientation, and ground conditions with each measurement."
  },
  13: {
    overview: "Describes how HF radio waves travel: ground wave, direct wave, and sky wave. Covers ionospheric reflection and refraction, D-region absorption, E and F region behavior, day and night differences, seasonal and solar effects, multipath, fading, skip distance, and skip zones.",
    formulas: "Skip distance depends on the reflection angle and layer height. Absorption in the D region is roughly proportional to 1 / f^2.",
    pitfall: "Assuming one propagation mode per path. Daytime D-region absorption and nighttime F-layer reflection often change the best frequency within hours.",
    verify: "Compare predicted propagation with ionosonde data, beacon monitoring, or reception logs for the path."
  },
  14: {
    overview: "Describes the noise and interference that limit HF reception: thermal noise, atmospheric and lightning noise, galactic noise, man-made noise, power-line and switching noise, broadband and narrowband interference, shielding, ground loops, and common- and differential-mode interference.",
    formulas: "Thermal noise power N = k T B, where k = 1.38e-23 J/K. At 290 K, N = -174 dBm per Hz.",
    pitfall: "Assuming thermal noise sets the sensitivity limit. On most HF bands, external (atmospheric and man-made) noise is far above thermal noise.",
    verify: "Measure the noise floor with a calibrated spectrum analyzer on quiet and noisy days, at several times of day."
  },
  15: {
    overview: "Covers filter types and their design trade-offs: low-pass, high-pass, band-pass, band-stop, notch, Butterworth, Chebyshev, elliptic, crystal, LC ladder, tunable, preselector, and harmonic filters. Also covers insertion loss, selectivity, Q, power handling, and measurement.",
    formulas: "Butterworth: maximally flat passband. Chebyshev: equal ripple in passband, steeper roll-off for the same order.",
    pitfall: "Choosing a steep filter without checking its insertion loss and power handling. Sharp selectivity often costs loss and voltage stress.",
    verify: "Measure S21 with a VNA, and check passband ripple, stopband rejection, and insertion loss against the design."
  },
  16: {
    overview: "Compares HF receiver architectures: tuned RF, direct conversion, superheterodyne, double and triple conversion, low-IF, direct sampling, and software-defined. Covers frequency planning, image rejection, IF filtering, AGC, dynamic range, sensitivity, blocking, linearity, reciprocal mixing, and calibration.",
    formulas: "Superhet image frequency = f_LO + f_IF when the LO is below the signal, or f_LO - f_IF on the other side. Image rejection is set by the front-end filter and the IF.",
    pitfall: "Ignoring the image frequency. A strong signal at the image can appear as a valid station.",
    verify: "Run two-tone and blocking tests, and measure image rejection with a known signal at the image frequency."
  },
  17: {
    overview: "Covers HF transmitter design: block diagrams, carrier generation, VFO and DDS sources, frequency synthesis, modulation, drivers, power amplifiers, output matching, harmonic filtering, ALC, T/R switching, power and SWR protection, thermal protection, calibration, spectral purity, and efficiency.",
    formulas: "Output power in dBm = 10 log10(P / 1 mW). Harmonic suppression is usually stated in dBc.",
    pitfall: "Testing power only into a perfect 50 ohm load. A real antenna mismatch can overstress the output stage.",
    verify: "Measure output power, harmonics, and spurious emissions into a dummy load, then repeat with a mismatched load within the rated limit."
  },
  18: {
    overview: "Introduces the active devices used in HF circuits: RF BJTs, MOSFETs, LDMOS, GaN, PIN, Schottky, and varactor diodes. Covers small-signal and large-signal models, capacitances, switching, noise, nonlinear distortion, thermal effects, breakdown, and reliability.",
    formulas: "Junction temperature Tj = Ta + P_diss x R_th(j-a). Keep Tj below the datasheet maximum with margin.",
    pitfall: "Using a DC bias point from the datasheet without checking thermal limits at full RF drive. Thermal runaway can destroy the device.",
    verify: "Measure device temperature under RF drive with an IR camera or a thermocouple, and test with pulsed RF before continuous operation."
  },
  19: {
    overview: "Covers amplifier design across the HF band: small-signal, low-noise, broadband, tuned, driver, and power amplifiers. Covers classes A, B, AB, C, D, E, and F, push-pull and transformer-coupled designs, feedback, stability, gain compression, IMD, and efficiency.",
    formulas: "Ideal class B efficiency = pi/4 = 78.5%. Unconditional stability requires K > 1 and |Delta| < 1, where K is the Rollett stability factor.",
    pitfall: "Checking stability only at the operating frequency. Oscillation can occur at frequencies far from the band.",
    verify: "Check K and Delta across a wide frequency range, then measure stability with a spectrum analyzer on a terminated input and output."
  },
  20: {
    overview: "Covers signal sources: LC, crystal, VFO, Colpitts, Hartley, and Clapp oscillators; DDS; PLL and fractional-N synthesizers. Also covers phase noise, drift, temperature stability, reference oscillators, jitter, spurs, calibration, buffering, and distribution.",
    formulas: "Leeson's model: phase noise L(f) depends on the loaded Q, noise figure, carrier power, and offset frequency. Phase noise falls about 6 dB per octave offset in the 1/f^2 region.",
    pitfall: "Judging a VFO by its frequency stability alone. Close-in phase noise often limits receiver performance more.",
    verify: "Measure phase noise at standard offsets with a phase-noise analyzer, and record drift over warm-up and temperature."
  },
  21: {
    overview: "Covers frequency conversion: passive, active, diode-ring, balanced, double-balanced, and Gilbert-cell mixers. Also covers conversion gain and loss, LO leakage, mixer noise, linearity, intermodulation, spurious responses, and measurement.",
    formulas: "Mixer output frequencies: m f_RF plus or minus n f_LO. Conversion loss = input power minus IF output power, in dB.",
    pitfall: "Ignoring unwanted mixing products. A third-order product from two strong signals can land in band.",
    verify: "Map spurious responses with a two-tone test and measure LO leakage and conversion loss with a spectrum analyzer."
  },
  22: {
    overview: "Covers analog modulation: AM, DSB, SSB, suppressed-carrier, vestigial sideband, FM, PM, CW. Also covers modulation index, carrier and sideband suppression, envelope, product, and synchronous detection, bandwidth, and spectral emissions.",
    formulas: "FM modulation index beta = delta_f / f_m. Carson's rule: B = 2 (delta_f + f_m). SSB voice bandwidth is about 2.7 to 3 kHz.",
    pitfall: "Overdriving AM or SSB stages, which spreads the spectrum and breaks the emission mask.",
    verify: "Measure the transmitted spectrum with a spectrum analyzer, and check sideband and carrier suppression against the design target."
  },
  23: {
    overview: "Covers digital modulation and coding for HF: ASK, FSK, MFSK, PSK, BPSK, QPSK, QAM, OFDM, and differential modulation. Also covers digital voice, symbol and carrier synchronization, channel coding, interleaving, error detection and correction, BER, and spectral efficiency.",
    formulas: "Spectral efficiency = bit rate / bandwidth, in bit/s/Hz. Shannon capacity C = B log2(1 + SNR).",
    pitfall: "Choosing a high-order constellation that the channel cannot support. QAM needs much higher SNR than BPSK for the same BER.",
    verify: "Measure BER against Eb/N0 with a modem test setup, and compare to the theoretical curve for the chosen modulation."
  },
  24: {
    overview: "Covers the measurements used to test and troubleshoot HF equipment: antenna impedance, SWR, receiver sensitivity, noise floor, harmonics, IMD, phase noise, oscillator stability, filter response, VNA calibration, probe loading, analyzer dynamic range, power calibration, thermal testing, fault isolation, and automation.",
    formulas: "Spectrum analyzer dynamic range is limited by its noise floor and distortion products, not only by its displayed range.",
    pitfall: "Measuring a weak signal near a strong one without checking the analyzer's dynamic range. Analyzer distortion can look like device distortion.",
    verify: "Check the measurement chain with a known standard before each test session, and log the calibration state."
  },
  25: {
    overview: "Describes the ionosphere physically: ionization by solar UV and X-rays, electron density profiles, the D, E, F1, and F2 regions, plasma and critical frequency, magnetoionic propagation, dispersion, absorption, geomagnetic effects, auroral absorption, irregularities, traveling disturbances, and scintillation.",
    formulas: "Plasma frequency f_p = 8.98 sqrt(N_e) Hz, with N_e in electrons per m^3. A wave reflects where its frequency equals the local plasma frequency.",
    pitfall: "Treating the ionosphere as steady. Solar flares and geomagnetic storms can change MUF and absorption within minutes.",
    verify: "Compare the measured critical frequency (foF2) from an ionosonde with the model value for the same time and location."
  },
  26: {
    overview: "Covers the propagation quantities that set which frequencies work: MUF, LUF, OWF, critical frequency, oblique and vertical incidence, NVIS, short and long path, multihop, sporadic E, gray line, polar and equatorial paths, antipodal paths, skip distance, ground-reflection losses, reliability, multipath fading, and forecasting.",
    formulas: "MUF approximately equals foF2 times sec(theta), where theta is the incidence angle at the layer. NVIS typically covers distances under about 400 km.",
    pitfall: "Choosing a frequency at MUF. Use a frequency below MUF with margin, because the MUF changes through the day.",
    verify: "Confirm the chosen frequency with a sounding or beacon test on the actual path."
  },
  27: {
    overview: "Covers how to predict HF propagation: ITU-R P.533, electron density models, the International Reference Ionosphere, ray tracing, MUF and LUF calculation, field-strength and received-power prediction, frequency availability, reliability, solar and geomagnetic indices, seasonal and diurnal models, simulation, uncertainty, and validation.",
    formulas: "Predicted received power is computed from transmit power, antenna gains, path loss, and absorption. Results are given as probabilities over time and frequency.",
    pitfall: "Treating a model prediction as a guarantee. Prediction error is large on disturbed days and at high latitudes.",
    verify: "Compare predictions with measured field strengths or oblique sounding data over several months, and report the error statistics."
  },
  28: {
    overview: "Covers advanced HF antenna design: NVIS optimization, low and high angle radiation, directional and phased arrays, beam steering, ground conductivity and permittivity, earth-loss modeling, buried and elevated radials, coupling, mutual impedance, broadband matching, short antennas, loading coils, radiation resistance, environmental effects, simulation, and measurement.",
    formulas: "Ground loss dominates low antennas. Radiation resistance of a short monopole is proportional to (h / lambda)^2.",
    pitfall: "Designing for free space. Ground type and radial system often set the real efficiency and takeoff angle.",
    verify: "Model the site with ground parameters in NEC or a similar tool, then compare the measured pattern or field strength."
  },
  29: {
    overview: "Covers HF digital communication systems: modem architecture, adaptive equalization, fading and time-varying channels, Doppler and delay spread, coherent demodulation, carrier and timing recovery, channel estimation, FEC, interleaving, adaptive modulation and coding, ARQ, hybrid ARQ, synchronization, BER testing, interoperability, and channel simulators.",
    formulas: "Coherence bandwidth is about 1 / (delay spread). Doppler spread sets the coherence time, which must exceed the packet or frame length.",
    pitfall: "Testing a modem only on a static channel. Doppler and multipath cause most HF failures.",
    verify: "Test the modem on a standard HF channel simulator with fading and Doppler, and record BER versus SNR."
  },
  30: {
    overview: "Covers automatic link establishment: second and third generation ALE, scanning, link quality analysis, sounding, frequency selection, link setup and maintenance, network addressing, adaptive channel selection, frequency management, link failure recovery, interoperability, and scheduling.",
    formulas: "Link quality metrics are based on measured SNR, error rate, and sounding success rate per channel.",
    pitfall: "Assuming the channel with the best average SNR is always the best now. Channel quality changes over minutes and hours.",
    verify: "Test link setup time and success rate over many attempts on several channels, at different times of day."
  },
  31: {
    overview: "Covers HF link budgets: transmitted power, antenna efficiency and gain, feeder and ground losses, propagation attenuation, ionospheric absorption, multipath loss, fading margin, receiver sensitivity, atmospheric and man-made noise, required SNR, availability, reliability margins, and statistical link budgets.",
    formulas: "P_rx (dBm) = P_tx + G_tx + G_rx - L_path - L_feed - L_fading. SNR = P_rx - N, where N includes the noise in the receiver bandwidth.",
    pitfall: "Using median or free-space path loss for an ionospheric link. Use statistical fading margins for a stated availability.",
    verify: "Compare the budget to measured received levels and SNR over a test campaign, and update the fading margin from the data."
  },
  32: {
    overview: "Covers HF network architectures: point-to-point and point-to-multipoint links, broadcast systems, adaptive networks, data networks, store-and-forward, routing, multi-frequency networks, synchronization, scheduling, gateways, IP over HF, distributed receivers, redundancy, resilience, and continuity planning.",
    formulas: "Network throughput is limited by the slowest link in the route and by channel access time, not only by the peak data rate.",
    pitfall: "Designing a network with a single frequency or single site. One fault or interference source can stop the whole network.",
    verify: "Simulate the routing and scheduling under channel outages, then test the network with planned link failures."
  },
  33: {
    overview: "Covers the hardware structure of an HF transceiver: receiver and transmitter integration, analog and digital front-end partitioning, synthesizer distribution, gain control, receiver protection, T/R and antenna switching, RF switching matrices, preselectors, harmonic filter banks, AGC, digital and calibration interfaces, fault monitoring, power management, clock distribution, isolation, and thermal management.",
    formulas: "Total gain distribution is set by the cascade noise figure and IP3 equations from chapter 5 and chapter 16.",
    pitfall: "Placing the receiver protection switch too far from the LNA. The protection must act before the first active device sees high power.",
    verify: "Test receiver protection with a high-power step, and check the system with the full cascade at worst-case gain settings."
  },
  34: {
    overview: "Covers converters: sampling theory, bandpass sampling, direct RF sampling, anti-aliasing filters, ADC and DAC architectures, quantization noise, ENOB, SFDR, aperture jitter, clock purity, digital up and down conversion, interpolation, decimation, dynamic range, reconstruction, and calibration.",
    formulas: "Ideal SNR of an N-bit ADC = 6.02 N + 1.76 dB. Jitter-limited SNR = -20 log10(2 pi f_in t_j).",
    pitfall: "Sampling without enough clock purity. Aperture jitter limits SNR at high input frequencies even when the bit count is high.",
    verify: "Measure ENOB and SFDR with a coherent FFT test on a low-jitter clock, and compare with the datasheet."
  },
  35: {
    overview: "Covers HF digital signal processing: complex IQ processing, digital oscillators, FIR, IIR, CIC, and polyphase filters, digital up and down conversion, digital AGC, noise reduction, adaptive notch filtering, spectral estimation, FFT, equalization, carrier and timing synchronization, modem functions, FPGA and software implementation, and real-time constraints.",
    formulas: "A CIC decimator of order N and rate R has a passband droop that must be compensated by a FIR filter. FFT bin width = f_s / N.",
    pitfall: "Designing a filter in floating point and then implementing it in fixed point without checking overflow and quantization noise.",
    verify: "Compare the fixed-point implementation with the floating-point reference on test vectors, and check the output with an FFT."
  },
  36: {
    overview: "Covers software-defined radio: architecture, direct-sampling and quadrature sampling, IQ imbalance, DC offset, LO leakage, clock synchronization, multi-channel and coherent receivers, front-end design, FPGA processing, host integration, digital interfaces, streaming, buffering, latency, verification, calibration, and interoperability.",
    formulas: "Image rejection ratio (dB) is limited by IQ amplitude and phase errors. For a 1 dB gain error and 1 degree phase error, the image rejection is about 24 dB.",
    pitfall: "Ignoring DC offset and IQ imbalance. They produce a spur at DC and a mirror image that can mask weak signals.",
    verify: "Measure image rejection and DC spur levels with a known tone, then calibrate the IQ correction and repeat."
  },
  37: {
    overview: "Covers HF power amplifiers: transistor selection for high power, LDMOS and GaN designs, broadband transformers, push-pull layout, drain and power-added efficiency, harmonic distortion, IMD, bias networks, thermal design, load mismatch and current and voltage protection, level control, high-power matching, output transformers, harmonic filtering, stability, and reliability testing.",
    formulas: "PAE = (P_out - P_in) / P_dc. Output power of a Class E amplifier with ideal switching is set by the load and supply voltage.",
    pitfall: "Testing with a perfect 50 ohm load only. Antenna mismatch can drive the device beyond its voltage and current ratings.",
    verify: "Run load-mismatch tests across a range of VSWR values at rated power, with protection active, and log the temperature rise."
  },
  38: {
    overview: "Covers PCB and electromagnetic design for HF: multilayer boards, ground planes, return currents, impedance control, common-mode coupling, shielding, crosstalk, supply noise, oscillator and ADC clock isolation, connector implementation, thermal layout, EMC design, parasitic extraction, placement, stackup, high-power boards, and manufacturing tolerance.",
    formulas: "Microstrip characteristic impedance depends on trace width, dielectric thickness, and permittivity. Use a field solver for values above about 1 GHz and for critical HF traces.",
    pitfall: "Routing a high-current return path through a split or broken ground plane. The return current then finds a large loop.",
    verify: "Extract parasitics, run an EM simulation of the layout, and measure impedance of the fabricated traces with a TDR."
  },
  39: {
    overview: "Covers the embedded control of HF equipment: microcontroller and FPGA and DSP selection, hardware abstraction, RF driver development, frequency and filter-bank control, antenna tuner control, state machines, interrupts, DMA, RTOS, firmware scheduling, calibration software, logging, updates, watchdogs, diagnostics, boot, and reliability.",
    formulas: "Worst-case interrupt latency must be below the time allowed by the control loop, such as the ALC or the T/R switch timing.",
    pitfall: "Changing frequency or transmitting without checking antenna and PA state. Control software must enforce interlocks in hardware where possible.",
    verify: "Test state transitions with fault injection, including loss of power, watchdog timeout, and SWR trip, and confirm the safe state each time."
  },
  40: {
    overview: "Covers test and validation of HF equipment: sensitivity, noise figure, blocking, reciprocal mixing, intermodulation dynamic range, two-tone tests, IP3, harmonics, spurious emissions, phase noise, stability, accuracy, power calibration, modulation fidelity, bandwidth, electrical safety, temperature and EMC testing, automation, and production verification.",
    formulas: "Third-order intercept IIP3 = P_in + (P_in - P_IM3) / 2, where P_IM3 is the third-order product referred to the input.",
    pitfall: "Passing a unit on a single test point. Blocking and IMD vary with frequency and gain setting, so test across the band and settings.",
    verify: "Run the full test plan on calibrated equipment, and record each result with its uncertainty."
  },
  41: {
    overview: "Covers the rules for HF transmission: ITU frequency allocations, national allocations, amateur, maritime, aeronautical, and broadcasting rules, emission designators, occupied bandwidth, spectral masks, spurious emissions, certification, EMC, interference assessment, RF exposure, documentation, and compliance.",
    formulas: "Emission designator format: bandwidth, emission class, and signal description. Occupied bandwidth is commonly measured as the band containing 99% of the power.",
    pitfall: "Assuming an allocation or license applies everywhere. Each country sets its own rules within the ITU framework.",
    verify: "Confirm the allocation and license requirement with the national regulator, then measure occupied bandwidth and spurious emissions before transmitting."
  },
  42: {
    overview: "Covers the plasma physics of the ionosphere: magnetized plasma theory, electron density modeling, the plasma dielectric tensor, cold-plasma approximations, dispersion relations, magnetoionic theory, the Appleton-Hartree equation, ordinary and extraordinary waves, Faraday rotation, collisions, plasma irregularities and turbulence, wave-particle interaction, and numerical plasma modeling.",
    formulas: "Appleton-Hartree, collisionless quasi-longitudinal case: n^2 = 1 - X / (1 +/- Y cos theta), with X = (f_p / f)^2, Y = f_H / f, and theta the angle between the wave direction and the geomagnetic field. The +/- sign gives the two magnetoionic modes. Faraday rotation angle is proportional to the field along the path and to 1 / f^2.",
    pitfall: "Ignoring the geomagnetic field. It splits a wave into ordinary and extraordinary modes with different paths and absorption.",
    verify: "Compare modeled polarization rotation and mode splitting with measured data from an oblique sounder or a receiving array."
  },
  43: {
    overview: "Covers advanced propagation modeling: 3D ray tracing, path optimization, electron density reconstruction, magnetoionic ray tracing, multipath, ground reflection, frequency-dependent absorption, polar and equatorial paths, traveling disturbances, storm impacts, uncertainty, reliability, ensemble prediction, data assimilation, oblique sounding, multihop field strength, validation, error analysis, and data-driven forecasting.",
    formulas: "Ray path follows Snell's law in a stratified medium with refractive index n(h), where the plasma index depends on electron density and frequency.",
    pitfall: "Reporting a single predicted path without an uncertainty estimate. Ensemble runs or confidence bounds are needed to judge a link.",
    verify: "Validate predictions against measured paths over many days, and report bias and spread for each path and time of day."
  },
  44: {
    overview: "Covers the statistical HF channel: time-varying impulse response, frequency-selective and time-selective fading, WSS and nonstationary models, delay-Doppler representation, scattering functions, coherence time and bandwidth, frequency and time dispersion, multipath diversity, mode coupling, channel estimation and prediction, stochastic models, state tracking, capacity, and measurement-based modeling.",
    formulas: "Coherence bandwidth B_c approximately 1 / (5 sigma_tau) and coherence time T_c approximately 0.423 / f_D, where sigma_tau is the RMS delay spread and f_D the Doppler spread.",
    pitfall: "Using a Gaussian fading model for HF channels without checking the measured statistics. Ionospheric fading often differs from the Rayleigh assumption.",
    verify: "Estimate delay and Doppler spreads from channel sounding data, then compare the fitted model with the measured statistics."
  },
  45: {
    overview: "Covers advanced receiver research: extreme dynamic range, multi-octave architectures, direct RF sampling optimization, ADC noise and distortion modeling, reciprocal mixing, phase-noise-limited sensitivity, strong-signal desensitization, high-order IMD, correlated noise, adaptive preselectors, interference cancellation, coherent multi-channel reception, spatial combining, beamforming, interference classification, calibration, self-test, PVT optimization, and reliability.",
    formulas: "Reciprocal mixing noise depends on the LO phase noise integrated over the receiver bandwidth at the offset of each strong interferer.",
    pitfall: "Specifying a receiver by its sensitivity alone. Strong nearby signals often limit performance through reciprocal mixing and desensitization.",
    verify: "Measure reciprocal mixing and desensitization with two signal generators at several offsets and levels."
  },
  46: {
    overview: "Covers advanced transmitter research: broadband architectures, high-efficiency output stages, large-signal transistor modeling, harmonic balance, load-pull and source-pull characterization, broadband matching, digital predistortion, memory effects, envelope tracking, dynamic biasing, spectral optimization, wideband linearity, power feedback, adaptive matching, load mismatch tolerance, thermal compensation, efficiency versus linearity trade-offs, fault tolerance, and production calibration.",
    formulas: "Digital predistortion inverts the PA's AM-AM and AM-PM characteristic. Adjacent channel power ratio (ACPR) is the ratio of power in the adjacent channel to the power in the main channel.",
    pitfall: "Optimizing efficiency without checking linearity. A high-efficiency stage often generates more spectral regrowth.",
    verify: "Measure ACPR, EVM, and efficiency together at several power levels, and use load-pull data to set the matching network."
  },
  47: {
    overview: "Covers advanced antenna electromagnetics: method of moments, integral-equation formulations, thin-wire theory, numerical optimization, ground loss, Sommerfeld ground-wave theory, Norton approximations, complex ground impedance, NEC modeling, mutual coupling, active impedance, short-antenna limits, Chu-Harrington bounds, radiation efficiency, reactive near-field energy, broadband matching bounds, adaptive and reconfigurable antennas, and co-simulation with the environment.",
    formulas: "Chu-Harrington bound: a small antenna of radius a has a minimum Q of about 1/(ka)^3 + 1/(ka), where k = 2 pi / lambda.",
    pitfall: "Trusting a wire model without checking segment size and ground parameters. NEC results are sensitive to both.",
    verify: "Compare the NEC model with measured impedance and pattern on the built antenna, and adjust ground parameters until the two agree."
  },
  48: {
    overview: "Covers HF semiconductor and mixed-signal IC design: CMOS circuit design, wideband front ends, LNA, high-linearity amplifier, mixer, and VGA ICs, RF switches, direct-sampling RFIC architectures, PLL and DDS integration, low-jitter clocks, on-chip calibration, substrate coupling, mixed-signal isolation, device mismatch, process, temperature, simulation, PVT analysis, parasitic extraction, layout, design for test, and post-silicon characterization.",
    formulas: "Device mismatch standard deviation scales with 1 / sqrt(W L) for MOS transistors (Pelgrom's law).",
    pitfall: "Simulating only typical process corners. Mismatch and temperature variation often decide the yield of a wideband RFIC.",
    verify: "Characterize silicon across process, voltage, and temperature corners, and compare with the Monte Carlo simulation results."
  },
  49: {
    overview: "Covers adaptive HF waveforms: adaptive modulation and coding, coded OFDM, multicarrier transmission, pilot-assisted and blind channel estimation, decision-directed and turbo equalization, iterative decoding, LDPC and polar codes, time-frequency diversity, frequency hopping, adaptive frequency and interleaving, Doppler compensation, multipath mitigation, link adaptation, waveform selection, and spectral efficiency optimization.",
    formulas: "Adaptive modulation picks the highest-order constellation whose required Eb/N0 is met with margin at the current SNR.",
    pitfall: "Adapting too quickly. Channel estimates go stale within the adaptation time, so the chosen mode can fail at the moment of switching.",
    verify: "Simulate the adaptation loop on recorded or modeled channels, and compare throughput and failure rate with fixed-mode operation."
  },
  50: {
    overview: "Covers cognitive and autonomous HF systems: adaptive spectrum monitoring, channel classification, propagation-aware channel selection, intelligent link management, antenna tuning, automated link recovery, real-time channel estimation, machine-learning propagation prediction, scheduling, multi-objective optimization, predictive maintenance, anomaly detection, self-calibration, self-healing hardware, autonomous networking, cross-layer optimization, and verification.",
    formulas: "A multi-objective optimization minimizes a weighted cost of outage probability, power use, and interference, subject to regulatory limits.",
    pitfall: "Allowing automatic transmission changes without limits on power, frequency, and emissions. Autonomous control must stay inside the license and the safety interlocks.",
    verify: "Test autonomy in simulation first, then run supervised field trials with logging and a manual override."
  },
  51: {
    overview: "Covers HF reliability and fault tolerance: reliability engineering, FMEA, fault-tree analysis, hardware, software, receiver, transmitter, antenna, and frequency redundancy, power and thermal reliability, fault monitoring, self-diagnostics, watchdog and firmware recovery, communication-path recovery, graceful degradation, availability modeling, reliability testing, and maintenance.",
    formulas: "Availability A = MTBF / (MTBF + MTTR). For two independent units in parallel, the system unavailability is the product of the individual unavailabilities.",
    pitfall: "Calculating availability from a component MTBF alone. Repair time, spares, and common-cause faults often dominate the result.",
    verify: "Run accelerated life or fault-injection tests, and compare the measured failure rate with the FMEA and fault-tree predictions."
  },
  52: {
    overview: "Covers measurement metrology: traceable power measurement, frequency metrology, VNA error models, impedance uncertainty, receiver noise temperature, noise figure calibration, phase-noise uncertainty, field-strength and antenna-factor calibration, reference planes, fixture de-embedding, linearity, dynamic range, drift, environment, automation, statistics, interlaboratory comparison, repeatability, and calibration validation.",
    formulas: "Combined standard uncertainty u_c = sqrt(sum of u_i^2) for uncorrelated contributions. Report expanded uncertainty with coverage factor k = 2 (about 95%).",
    pitfall: "Reporting a measured value without its uncertainty. Two results cannot be compared meaningfully without it.",
    verify: "Compare results with an accredited calibration lab or with an interlaboratory comparison, and track the drift of your reference standards."
  },
  53: {
    overview: "Covers channel simulation and verification: ionospheric simulator architecture, multipath delay profiles, Doppler spreading, frequency-selective fading, time-varying attenuation, impulse-response generation, statistical fading models, sounding, BER versus SNR, sensitivity testing, equalizer evaluation, synchronization stress tests, propagation event simulation, hardware-in-the-loop, real-time emulation, FPGA simulators, uncertainty, correlation, and compliance testing.",
    formulas: "Watterson model: a tapped delay line where each tap is a Rayleigh (or Rician) fading process with a Gaussian Doppler spectrum. Its parameters are the delay spread and the Doppler spread for each path.",
    pitfall: "Testing a modem only in AWGN. The modem can pass AWGN and fail on fading channels with Doppler and multipath.",
    verify: "Run BER versus SNR tests on standard channel profiles, and compare the simulator's output against measured channel statistics (model-to-measurement correlation)."
  },
  54: {
    overview: "Surveys emerging HF research: AI-assisted propagation forecasting, real-time ionospheric assimilation, machine-learning receivers, adaptive digital networks, cognitive radios, intelligent frequency management, wideband waveforms, distributed and coherent multi-site receivers, adaptive arrays, spectrum sensing, passive sensing, OTH radar, environmental and ionospheric monitoring, digital twins, resilient communications, ultra-low-power receivers, and integrated communication and sensing.",
    formulas: "Research claims should state the baseline, the data set, and the error metric, so that other groups can reproduce the result.",
    pitfall: "Comparing a new method to a weak baseline. Use the best existing method on the same data.",
    verify: "Publish or record the data, code, and test conditions so that another group can rerun the experiment."
  },
  55: {
    overview: "Covers ionospheric sounding: vertical and oblique incidence sounders, ionosonde architecture, digital and FMCW sounding, ionogram generation and interpretation, virtual and true height, critical frequency extraction, F2 characterization, electron density reconstruction, Doppler and oblique networks, automated classification, real-time monitoring, and calibration.",
    formulas: "Virtual height h' = (c / 2) times the group delay of the echo. True height differs from virtual height because the group velocity changes with electron density.",
    pitfall: "Reading the ionogram's virtual height as the true reflection height. The difference can be tens of kilometers.",
    verify: "Compare ionogram-derived foF2 and h'F with a reference ionosonde and with a published ionospheric model."
  },
  56: {
    overview: "Covers real-time channel evaluation: channel sounding, occupancy measurement, link quality analysis, instantaneous SNR estimation, Doppler and delay estimation, availability prediction, frequency ranking, adaptive channel selection, and measurement-based link maintenance.",
    formulas: "Channel quality score often combines SNR, delay spread, and Doppler spread into one ranking value, with weights set by the application.",
    pitfall: "Ranking channels on one short measurement. Use a sliding window long enough to average the fading.",
    verify: "Compare the ranking with the measured link success rate over several hours on each channel."
  },
  57: {
    overview: "Covers HF radio noise statistics: impulsive atmospheric noise, non-Gaussian noise models, amplitude probability distributions, lightning noise, man-made noise, galactic noise, seasonal and frequency dependence, noise correlation, and the effect of noise statistics on receiver performance.",
    formulas: "Noise amplitude is often modeled with a Middleton-class or Laplacian-type distribution. Report the amplitude probability distribution (APD) rather than only the RMS value.",
    pitfall: "Designing for Gaussian noise. Impulsive noise causes errors in bursts that a Gaussian-based decoder does not handle well.",
    verify: "Record noise on several days and times, compute the APD, and compare the modem's BER with a Gaussian and a non-Gaussian noise model."
  },
  58: {
    overview: "Covers propagation measurement: field-strength measurement, sounding, long-term monitoring, multipath, Doppler, geographic campaigns, prediction-versus-measurement comparisons, statistical validation, uncertainty, and building a propagation database.",
    formulas: "Field strength E (dBuV/m) = 20 log10(E in uV/m). Convert from received voltage using the antenna factor.",
    pitfall: "Comparing a single day's measurement to a monthly prediction. Compare the statistics over the same time window.",
    verify: "Calibrate the receiving system and antenna factor, log the conditions, and compare the measured median and percentiles with the prediction."
  },
  59: {
    overview: "Covers HF spectrum management: frequency allocation, channel assignment, reuse, coordination, adaptive frequency selection, occupancy analysis, interference probability, channel availability, monitoring, automated management, dynamic scheduling, and propagation-aware resource allocation.",
    formulas: "Interference probability can be estimated from occupancy statistics and the predicted SNR distribution on each channel.",
    pitfall: "Assigning frequencies from the allocation table alone. Real availability depends on occupancy and propagation at the time of use.",
    verify: "Monitor occupancy for several weeks, and check that the assigned channels meet the reliability target during the test period."
  },
  60: {
    overview: "Covers HF standards and protocols: ITU-R HF recommendations, MIL-STD-188-110 modem family, MIL-STD-188-141 ALE family, STANAG 4285, STANAG 4538, STANAG 5066, waveform interoperability, coding and modem performance requirements, link-management interfaces, protocol compliance, and cross-vendor interoperability.",
    formulas: "Conformance is shown by meeting the performance tables in each standard, not only by reproducing its waveform.",
    pitfall: "Implementing a standard from a secondary summary. Use the controlling document and its current revision.",
    verify: "Run the conformance tests defined in the standard, and check interoperability with at least one other vendor's equipment."
  },
  61: {
    overview: "Covers advanced ALE: second, third, and fourth generation concepts, signal detection, scan-list management, channel quality ranking, time synchronization, link setup performance, maintenance, multi-station coordination, network interoperability, and adaptive link optimization.",
    formulas: "Link setup time is the sum of the scan wait time, the handshake time, and any retries.",
    pitfall: "Setting scan intervals that are too long for the expected traffic. Missed calls increase setup time.",
    verify: "Measure setup time and success rate over many calls on several channels and times of day."
  },
  62: {
    overview: "Covers digital broadcasting with DRM: DRM fundamentals and its use below 30 MHz, coded OFDM, signal structure, audio coding, service multiplexing, synchronization, channel estimation, robustness modes, transmitter and receiver design, coverage planning, measurement, and interoperability.",
    formulas: "OFDM symbol duration = 1 / subcarrier spacing. Guard interval must exceed the expected multipath delay spread.",
    pitfall: "Choosing a robustness mode by bit rate alone. The robustness mode must match the expected delay and Doppler spread of the path.",
    verify: "Measure coverage with field tests across the planned area, and check the receiver against the DRM conformance measurements."
  },
  63: {
    overview: "Covers HF direction finding and geolocation: direction-of-arrival estimation, phase interferometry, amplitude comparison, Watson-Watt direction finding, Adcock arrays, array calibration, bearing estimation, multipath errors, uncertainty, passive geolocation, and time and frequency difference of arrival.",
    formulas: "Interferometer bearing from the phase difference: sin(theta) = (delta_phi lambda) / (2 pi d), where d is the spacing between the two antennas.",
    pitfall: "Ignoring multipath and ground reflections. They produce bearing errors that a single measurement cannot reveal.",
    verify: "Calibrate the array with a known source at many bearings, and report the bearing error statistics."
  },
  64: {
    overview: "Covers time and frequency synchronization: precision reference oscillators, frequency stability, standards, timing synchronization, coherent receiver sync, clock drift, sampling-clock correction, timestamp accuracy, distributed receiver synchronization, and time-transfer uncertainty.",
    formulas: "Allan deviation describes frequency stability versus averaging time. Timing error accumulates as the integral of frequency offset.",
    pitfall: "Judging a reference by its short-term stability alone. Drift over hours can break coherent combining.",
    verify: "Measure Allan deviation of the reference against a calibrated standard, and check the timestamp accuracy across the network."
  },
  65: {
    overview: "Covers advanced HF arrays: curtain and rhombic arrays, phased arrays, array factor synthesis, ground effects on patterns, mutual coupling, element impedance, beam steering, sidelobe control, adaptive receive arrays, calibration, and large-aperture design.",
    formulas: "Array factor for N isotropic elements spaced d: AF = sin(N psi / 2) / sin(psi / 2), where psi = (2 pi d / lambda) cos(theta) + beta.",
    pitfall: "Ignoring mutual coupling when designing close-spaced elements. Coupling changes each element's impedance and pattern.",
    verify: "Measure element patterns and impedance in the installed environment, then compare the array pattern with the model."
  },
  66: {
    overview: "Covers electrically small HF antennas: small antenna theory, radiation resistance, high-Q behavior, bandwidth limits, Chu-Harrington and Bode-Fano bounds, matching limits, loading networks, magnetic loop optimization, loss resistance, efficiency, tuning sensitivity, adaptive matching, and high-voltage feed points.",
    formulas: "For a small antenna, the minimum Q is set by its size (see chapter 47). Efficiency = R_rad / (R_rad + R_loss), and the loss resistance is often larger than the radiation resistance.",
    pitfall: "Assuming a tuner removes the bandwidth limit. A tuner can match the impedance, but the bandwidth and efficiency stay limited by the antenna's Q.",
    verify: "Measure efficiency with a gain comparison or a Wheeler-style method, and measure bandwidth and loss resistance on the installed antenna."
  },
  67: {
    overview: "Covers magnetic components and ferrite engineering: ferrite permeability, core saturation, hysteresis, core loss, transmission-line transformers, Guanella and Ruthroff transformers, common-mode chokes, and temperature effects.",
    formulas: "Guanella (current-mode) and Ruthroff (voltage-mode) transmission-line transformers differ in how their windings are connected, and that connection sets the impedance ratio. Core saturation sets the maximum volt-seconds before the core saturates, so check the flux density at the lowest operating frequency.",
    pitfall: "Driving a ferrite core into saturation at low frequency. At HF, the core heats and its permeability drops, changing the match and the loss.",
    verify: "Measure the impedance and insertion loss of the balun across the band, and check the core temperature at rated power."
  },
  68: {
    overview: "Covers high-voltage and high-power engineering: RF voltage stress, insulation, dielectric breakdown, corona, arcing, capacitor current ratings, inductor heating, impedance-mismatch protection, and thermal design.",
    formulas: "Peak voltage on a matched line: V_peak = sqrt(2 P Z0). Voltage on a mismatched line rises with VSWR, so check the peak voltage at the worst-case load.",
    pitfall: "Rating components for average power only. The peak voltage can exceed the rating even when the average power is within it.",
    verify: "Measure the voltage and temperature at the worst-case load with a high-voltage probe or thermal imaging, and confirm the insulation spacing."
  },
  69: {
    overview: "Covers passive intermodulation (PIM): nonlinear contacts, connector interfaces, materials, PIM measurement, high-power nonlinearities, and environmental effects. PIM products can fall in the receive band and raise the noise floor.",
    formulas: "Third-order PIM products appear at 2 f1 - f2 and 2 f2 - f1 for two carriers. Measured in dBc relative to the carrier power.",
    pitfall: "Using loose or corroded connectors on a high-power line. Mechanical looseness and oxidation create nonlinear junctions.",
    verify: "Measure PIM with a two-carrier PIM analyzer on each connector and cable assembly, and repeat after vibration and temperature cycling."
  },
  70: {
    overview: "Covers EMI and EMC: conducted and radiated emissions, common-mode currents, switching-converter interference, shielding, grounding, immunity, and compliance testing.",
    formulas: "Limits are stated in dBuV or dBuV/m versus frequency, in the standards that apply to the product.",
    pitfall: "Passing a pre-compliance test on a bench but failing the full test in a chamber. The set-up, cables, and grounding differ.",
    verify: "Run pre-compliance scans with a near-field probe and a LISN, then test in an accredited lab against the applicable emission and immunity standards."
  },
  71: {
    overview: "Covers lightning, grounding, and surge protection: ground electrodes, bonding, surge protectors, feed-line entry panels, lightning current paths, induced surges, safety disconnects, and inspection and maintenance.",
    formulas: "Ground resistance should be low enough that a lightning current does not raise the equipment to a dangerous potential. Many standards give a target such as 5 ohms or less for a station ground, but check the applicable code.",
    pitfall: "Bonding equipment to a single ground rod with long leads. Long leads add inductance and raise the surge voltage.",
    verify: "Measure the ground resistance with a fall-of-potential or clamp method, and inspect the bonds and surge devices after each storm season."
  },
  72: {
    overview: "Covers diversity reception: spatial, polarization, frequency, and time diversity; selection, equal-gain, and maximum-ratio combining; coherent combining; diversity gain; distributed receivers; channel correlation; and calibration of diversity systems.",
    formulas: "Maximum-ratio combining output SNR = sum of the branch SNRs. Diversity gain is the SNR improvement at a fixed outage probability.",
    pitfall: "Combining correlated branches and expecting full diversity gain. Antennas too close together, or with the same polarization, are highly correlated.",
    verify: "Measure the correlation between branches, then compare the combined SNR and outage probability with and without diversity."
  },
  73: {
    overview: "Covers advanced modem algorithms: adaptive channel estimation, decision-feedback and turbo equalization, frequency-domain equalization, Doppler tracking, timing and carrier recovery, adaptive interleaving, error-correcting codes, coding gain, joint synchronization and equalization, iterative decoding, low-SNR demodulation, signal detection, and channel-aware adaptation.",
    formulas: "Coding gain (dB) = Eb/N0 of uncoded system minus Eb/N0 of coded system, at the same BER.",
    pitfall: "Tuning the equalizer on a benign channel. Adaptation that works in calm conditions can diverge when Doppler and multipath increase.",
    verify: "Measure BER versus SNR on standard HF channel profiles, including fast fading, and compare with the uncoded reference."
  },
  74: {
    overview: "Covers HF communication security: threat modeling, physical-layer security, link authentication, secure command and control, message integrity, encryption integration, key lifecycle, replay protection, secure firmware updates, access control, monitoring, and resilient architecture.",
    formulas: "Use a message authentication code (MAC) for integrity and a nonce or sequence counter for replay protection. Keys should be generated and stored with a tested key lifecycle.",
    pitfall: "Securing the data link but leaving the command interface or firmware update path open. Attackers often use the weakest interface.",
    verify: "Run a threat-model review and authorized penetration tests on the system you own, and test replay, key rotation, and firmware signature checks."
  },
  75: {
    overview: "Covers HF over-the-horizon radar: radar principles, skywave propagation, radar cross section, Doppler processing, clutter modeling, ionospheric distortion, and system calibration.",
    formulas: "Doppler shift of a target moving at radial speed v: f_d = 2 v f / c. Ionospheric path delay and Doppler distort the echo and must be corrected.",
    pitfall: "Assuming a fixed ionosphere. Traveling disturbances shift the echo position and Doppler over minutes.",
    verify: "Calibrate with a known target, and compare ionospheric corrections with a co-located sounder's measurements."
  },
  76: {
    overview: "Covers maritime and aviation HF: voice systems, selective calling, data services, ground stations, mobile antennas, propagation planning, and equipment certification.",
    formulas: "Propagation planning uses the predicted MUF and LUF for the route and the time of use, with a frequency set for each time block.",
    pitfall: "Relying on a single frequency for a whole voyage or flight. Propagation changes over the route and the day.",
    verify: "Check certification requirements for the installation with the applicable authority, and test the link over the planned route before use."
  },
  77: {
    overview: "Covers HF remote sensing and radio astronomy: passive HF sensing, ionospheric remote sensing, HF radio astronomy, solar radio observations, and radio-noise measurement.",
    formulas: "Radio brightness temperature T_b relates measured power to sky emission: P = k T_b B, referred to the antenna and receiver.",
    pitfall: "Interpreting man-made noise as astronomical signal. Local interference often exceeds the sky signal at HF.",
    verify: "Record the local noise environment with the antenna pointed at a known reference, and calibrate with a hot and cold load."
  },
  78: {
    overview: "Covers HF production testing and manufacturing: design for testability, RF production calibration, automated test equipment, production screening, yield analysis, and field failure investigation.",
    formulas: "Yield = good units / total units. Process capability index C_pk compares the spread of a parameter with its specification limits.",
    pitfall: "Testing only at a single frequency and power. Production faults often show up at band edges or at high temperature.",
    verify: "Set up a test plan with corner conditions, track yield and C_pk per lot, and investigate every returned unit with a failure analysis record."
  },
  79: {
    overview: "Covers HF safety and reliability: RF exposure, electrical safety, high-voltage hazards, environmental reliability, lightning protection, fault monitoring, and system availability.",
    formulas: "Use the exposure limits and calculation method in the applicable standard. Compute power density at the nearest accessible point, including all antennas.",
    pitfall: "Computing exposure for one antenna only. Multiple transmitters near the same site add together.",
    verify: "Conduct a site survey with a calibrated field meter, mark exposure areas, and post the safety signs required by the regulator."
  },
  80: {
    overview: "Covers research methods for HF: experimental design, numerical simulation, propagation-model evaluation, hardware prototyping, uncertainty analysis, and statistical validation.",
    formulas: "Use confidence intervals for measured statistics, and report the number of independent samples, not only the total number of measurements.",
    pitfall: "Drawing conclusions from one day, one site, or one simulation run. Ionospheric and fading results vary strongly with time and place.",
    verify: "Pre-register the test plan, repeat measurements across days and seasons, and publish the data and the uncertainty analysis."
  }
};
