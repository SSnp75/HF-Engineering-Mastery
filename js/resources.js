// External resources per chapter (1-80). Only links checked by fetching the page are listed.
// Entries with an empty array have no verified external link yet.
const CHAPTER_RESOURCES = {
  1: [
    { title: "ITU Radio Regulations (international spectrum framework)", url: "https://www.itu.int", note: "Start here for allocation tables and definitions." }
  ],
  6: [
    { title: "MIT OpenCourseWare 6.013 Electromagnetics and Applications", url: "https://ocw.mit.edu/courses/6-013-electromagnetics-and-applications-spring-2009/", note: "Free lecture notes and problem sets covering Maxwell's equations, waves, guided waves, and radiation." }
  ],
  8: [
    { title: "scikit-rf (open-source Python RF network library)", url: "https://scikit-rf.org", note: "Read Touchstone files, convert S, Z, Y, ABCD parameters, plot on a Smith chart, and run TRL and SOLT calibration." }
  ],
  9: [
    { title: "Smith chart (Wikipedia)", url: "https://en.wikipedia.org/wiki/Smith_chart", note: "Explains the reflection coefficient mapping and how impedance matching is read from the chart." }
  ],
  12: [
    { title: "ITU-R BS.705: HF transmitting and receiving antenna characteristics", url: "https://www.itu.int/rec/R-REC-BS.705", note: "Antenna characteristics and diagrams for HF broadcasting antennas (approved 2025-11)." }
  ],
  13: [
    { title: "ITU-R P.533: HF propagation prediction method", url: "https://www.itu.int/rec/R-REC-P.533", note: "The current HF prediction method (P.533-14, approved 2019-08)." }
  ],
  14: [
    { title: "ITU-R P.372: Radio noise", url: "https://www.itu.int/rec/R-REC-P.372", note: "Natural and man-made radio noise models (P.372-18, approved 2026-09)." }
  ],
  15: [
    { title: "Butterworth filter (Wikipedia)", url: "https://en.wikipedia.org/wiki/Butterworth_filter", note: "Maximally flat passband response and the roll-off rule for each filter order." }
  ],
  16: [
    { title: "Software-defined radio (Wikipedia)", url: "https://en.wikipedia.org/wiki/Software-defined_radio", note: "Architecture of SDR receivers and the limits of direct sampling." }
  ],
  20: [
    { title: "Phase noise (Wikipedia)", url: "https://en.wikipedia.org/wiki/Phase_noise", note: "Definitions of L(f), phase-noise PSD, and the conversion from phase noise to jitter." }
  ],
  24: [
    { title: "scikit-rf (open-source Python RF network library)", url: "https://scikit-rf.org", note: "Offline VNA calibration (SOLT, TRL) and uncertainty bounds for measured data." }
  ],
  25: [
    { title: "Ionosphere (Wikipedia)", url: "https://en.wikipedia.org/wiki/Ionosphere", note: "Region structure, ionization by solar radiation, and effects on radio propagation." }
  ],
  26: [
    { title: "NOAA Space Weather Prediction Center", url: "https://www.spaceweather.gov/", note: "Current solar and geomagnetic conditions. This is the target of swpc.noaa.gov." }
  ],
  27: [
    { title: "ITU-R P.533: HF propagation prediction method", url: "https://www.itu.int/rec/R-REC-P.533", note: "The prediction method for HF circuit performance and reliability." }
  ],
  28: [
    { title: "ITU-R BS.705: HF transmitting and receiving antenna characteristics", url: "https://www.itu.int/rec/R-REC-BS.705", note: "Reference antenna patterns for HF work." }
  ],
  29: [
    { title: "ITU-R F.1487: Testing of HF modems using ionospheric channel simulators", url: "https://www.itu.int/rec/R-REC-F.1487", note: "Modem test methodology with channel simulators, for bandwidths up to about 12 kHz." },
    { title: "GNU Radio", url: "https://www.gnuradio.org", note: "Open-source signal processing framework for building and testing HF modems." }
  ],
  35: [
    { title: "GNU Radio", url: "https://www.gnuradio.org", note: "Open-source signal processing framework with tutorials for filters and synchronization." }
  ],
  36: [
    { title: "GNU Radio", url: "https://www.gnuradio.org", note: "Open-source SDR framework and tutorials." },
    { title: "Software-defined radio (Wikipedia)", url: "https://en.wikipedia.org/wiki/Software-defined_radio", note: "Concepts of SDR architecture and dynamic spectrum use." }
  ],
  42: [
    { title: "MIT OpenCourseWare 6.013 Electromagnetics and Applications", url: "https://ocw.mit.edu/courses/6-013-electromagnetics-and-applications-spring-2009/", note: "Wave propagation in media, dispersion, and guided waves." }
  ],
  52: [
    { title: "NIST Technical Note 1297: Guidelines for Evaluating and Expressing Uncertainty", url: "https://www.nist.gov/pml/nist-technical-note-1297", note: "The standard method for combined and expanded measurement uncertainty." }
  ],
  53: [
    { title: "ITU-R F.1487: Testing of HF modems using ionospheric channel simulators", url: "https://www.itu.int/rec/R-REC-F.1487", note: "The test method for HF modems on channel simulators." }
  ],
  55: [
    { title: "ITU-R F.1337: Frequency management of adaptive HF radio systems using FMCW oblique-incidence sounding", url: "https://www.itu.int/rec/R-REC-F.1337", note: "FMCW oblique sounding for adaptive frequency management (approved 1997-07)." }
  ],
  57: [
    { title: "ITU-R P.372: Radio noise", url: "https://www.itu.int/rec/R-REC-P.372", note: "Noise models for HF and other bands." }
  ],
  59: [
    { title: "ITU-R F.1337: Frequency management of adaptive HF radio systems using FMCW oblique-incidence sounding", url: "https://www.itu.int/rec/R-REC-F.1337", note: "Frequency management method using sounding data." }
  ],
  62: [
    { title: "Digital Radio Mondiale (DRM)", url: "https://www.drm.org", note: "Official DRM consortium site, with information on DRM modes below 30 MHz." }
  ],
  65: [
    { title: "ITU-R BS.705: HF transmitting and receiving antenna characteristics", url: "https://www.itu.int/rec/R-REC-BS.705", note: "Curtain, rhombic, log-periodic, and other HF array characteristics." }
  ],
  70: [
    { title: "ICNIRP (International Commission on Non-Ionizing Radiation Protection)", url: "https://www.icnirp.org", note: "RF exposure guidelines (100 kHz to 300 GHz), useful alongside EMC work." }
  ],
  79: [
    { title: "ICNIRP RF EMF Guidelines 2020", url: "https://www.icnirp.org", note: "RF exposure limits and the basis for site-safety assessment." }
  ]
};
