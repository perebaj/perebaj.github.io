export type LabDomain = 'analog-rf' | 'power-control' | 'robotics' | 'rl' | 'side-builds';

export type LabStatus = 'QUEUED' | 'IN SIM' | 'BUILDING' | 'DONE';

export type LabIcon =
  | 'sine'
  | 'pwm'
  | 'hairpin'
  | 'bldc'
  | 'pendulum'
  | 'quad'
  | 'cnc'
  | 'drone-sim'
  | 'rl-stand'
  | 'laser'
  | 'rfid'
  | 'lwr'
  | 'rf-sweep'
  | 'radiation'
  | 'star-tracker'
  | 'sonar'
  | 'multispectral';

export interface LabProject {
  code: string;
  title: string;
  domain: LabDomain;
  domainLabel: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  status: LabStatus;
  summary: string;
  newSkill: string;
  hardware: string;
  software: string[];
  note: string;
  icon: LabIcon;
  link?: { label: string; href: string };
}

export const LAB_DOMAINS: { id: 'all' | LabDomain; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'analog-rf', label: 'Analog & RF' },
  { id: 'power-control', label: 'Power & Control' },
  { id: 'robotics', label: 'Robotics' },
  { id: 'rl', label: 'Robot RL' },
  { id: 'side-builds', label: 'Side Builds' }
];

// Ordered from easiest (LVL 1) to hardest (LVL 5)
export const LAB_PROJECTS: LabProject[] = [
  {
    code: 'PRJ-01',
    title: 'Analog Guitar Pedal',
    domain: 'analog-rf',
    domainLabel: 'Analog',
    difficulty: 1,
    status: 'QUEUED',
    summary:
      'Lowest-risk 9 V starting point — building a Fuzz Face / boost pedal from kit to custom PCB inside a drilled Hammond enclosure.',
    newSkill: 'Soldering, transistor biasing, audio probing & enclosure wiring',
    hardware: 'Fuzz Face kit → bare PedalPCB / Aion FX board, Hammond 1590B, 9 V center-negative supply',
    software: ['LTspice', 'KiCad'],
    note: 'Add a reverse-polarity protection diode; skip stripboard for the first build to avoid silent wiring bugs.',
    icon: 'sine'
  },
  {
    code: 'PRJ-02',
    title: 'UHF RFID Lighter Gate',
    domain: 'side-builds',
    domainLabel: 'Side Build · RF',
    difficulty: 2,
    status: 'QUEUED',
    summary:
      'Tag every lighter at home with a passive UHF RFID sticker and mount a doorway gate — if a guest walks out with a lighter in their pocket, an alarm fires.',
    newSkill: '860–960 MHz EPC Gen2 UHF RFID, circular-polarized antennas & ESP32 UART integration',
    hardware: 'YRM100 UHF reader, 5–9 dBi circular-polarized antenna, passive & on-metal UHF tags, ESP32, door reed switch',
    software: ['ESP32', 'UART', 'WiFi Alerts'],
    note: 'Cheap 13.56 MHz RC522 readers only reach ~3 cm; UHF Gen2 reaches 1–5 m, gated by a door reed switch to avoid couch false alarms.',
    icon: 'rfid'
  },
  {
    code: 'PRJ-03',
    title: 'Small CNC Mill',
    domain: 'robotics',
    domainLabel: 'Fabrication',
    difficulty: 2,
    status: 'QUEUED',
    summary:
      'Desktop fabrication pipeline — starting with a 3018 PCB mill, upgrading to ESP32 FluidNC / grblHAL firmware, then building a rigid aluminium mill.',
    newSkill: 'Stepper motion control, FluidNC firmware, CAM toolpaths & fixture design',
    hardware: '3018-PROVer V2 (FR1 PCBs) → ESP32 FluidNC + TMC2209 → Root 4 Lite / PrintNC + 1.5 kW 220 V VFD spindle',
    software: ['FreeCAD', 'KiCad', 'pcb2gcode', 'bCNC', 'FluidNC'],
    note: 'Mill same-day single-sided test coupons at home; order fine-pitch multi-layer or high-current boards from JLCPCB.',
    icon: 'cnc'
  },
  {
    code: 'PRJ-04',
    title: 'Laser Surround Sound',
    domain: 'side-builds',
    domainLabel: 'Side Build · Optics',
    difficulty: 3,
    status: 'QUEUED',
    summary:
      'Wireless surround sound with zero visible cables — encoding SPDIF/TOSLINK audio onto Class-1 red lasers bounced off the ceiling into Dayton Audio speaker towers.',
    newSkill: 'Optical audio modulation, per-channel DSP crossovers & 3D-printed acoustic enclosures',
    hardware: 'Class-1 red laser diodes, TOSLINK receivers, Dayton TCP115-4 / ND25FA-4 drivers, 4-ch amp, DSP, acrylic tubes',
    software: ['DSP Crossover', '3D CAD', 'REW'],
    note: 'Fill printed acrylic enclosures with plaster-of-Paris + PVA and acoustic wool for dead, non-resonant cabinets.',
    icon: 'laser'
  },
  {
    code: 'PRJ-05',
    title: 'Class D Amplifier',
    domain: 'analog-rf',
    domainLabel: 'Switching Audio',
    difficulty: 3,
    status: 'QUEUED',
    summary:
      'High-efficiency switching audio amplifier — progressing from TPA3116D2 to a 3E Audio TPA3255 PFFB reference and a custom 2 oz copper PCB.',
    newSkill: 'Switching power stages, LC output filters & real distortion measurement',
    hardware: '48 V Mean Well LRS-350-48, 2× 4–8 Ω 100–300 W dummy load, Focusrite Scarlett Solo + DIY AUX-0025 LC filter',
    software: ['LTspice', 'KiCad', 'REW'],
    note: 'Bridged (BTL) outputs are both live — never clip an earth-referenced scope ground onto speaker terminals.',
    icon: 'pwm'
  },
  {
    code: 'PRJ-06',
    title: 'Laser Warning Receiver',
    domain: 'analog-rf',
    domainLabel: 'Optics · TIA',
    difficulty: 3,
    status: 'QUEUED',
    summary:
      'Multi-quadrant optical receiver that detects incoming visible and near-IR laser beams, estimates angle of arrival (AoA), and measures pulse repetition frequency (PRF) in microseconds.',
    newSkill: 'High-speed photodiode transimpedance amplifiers (TIA), optical bandpass filtering & AoA estimation',
    hardware: '4-quadrant Si / InGaAs photodiode array, fast op-amp TIA stage, optical IR/visible filters, comparator + STM32 timer capture',
    software: ['LTspice', 'KiCad', 'STM32', 'Analog TIA'],
    note: 'Test safely on the bench with Class-1 red pointers and modulated IR remote emitters before tuning microsecond pulse capture.',
    icon: 'lwr'
  },
  {
    code: 'PRJ-07',
    title: 'Counter-Surveillance Sweep Kit',
    domain: 'side-builds',
    domainLabel: 'Side Build · RF',
    difficulty: 3,
    status: 'QUEUED',
    summary:
      'Pocket multi-modal RF and optical inspection tool combining a wideband log RF power detector, Wi-Fi/BLE beacon scanner, and pulsed red-LED optical lens finder.',
    newSkill: 'Wideband RF log-detector layout, RSSI direction-finding, BLE/Wi-Fi promiscuous scanning & retro-reflective optics',
    hardware: 'AD8317 / AD8318 log RF detector (1 MHz–8 GHz), wideband PCB antenna, ESP32-S3, pulsed red LED ring + OLED display',
    software: ['ESP32', 'RF Power', 'BLE / Wi-Fi', 'KiCad'],
    note: 'Shield the log-detector front end carefully and keep the RF trace short to avoid picking up the ESP32’s own Wi-Fi radio.',
    icon: 'rf-sweep'
  },
  {
    code: 'PRJ-08',
    title: 'Environmental & Radiation Sensor Node',
    domain: 'side-builds',
    domainLabel: 'Side Build · Sensing',
    difficulty: 3,
    status: 'QUEUED',
    summary:
      'Autonomous CBRN-inspired field-monitoring node combining ionizing radiation detection with a multi-gas and particulate sensor array — streaming telemetry over LoRa and OpenTelemetry.',
    newSkill: 'High-voltage Geiger-Müller bias (400 V) or PIN-diode spectroscopy, MOX gas calibration & low-power telemetry',
    hardware: 'Geiger-Müller tube (or PIN photodiode detector), BME688 / SGP41 VOC + CO/NO₂ + PM2.5 sensors, ESP32 + LoRa radio',
    software: ['ESP32', 'LoRa', 'OpenTelemetry', 'KiCad'],
    note: 'Isolate the 400 V Geiger bias rail cleanly on the PCB and log background counts per minute (CPM) continuously.',
    icon: 'radiation'
  },
  {
    code: 'PRJ-09',
    title: 'Geometric RF Filter',
    domain: 'analog-rf',
    domainLabel: 'RF / EM',
    difficulty: 4,
    status: 'QUEUED',
    summary:
      'At 1–2 GHz the copper geometry itself is the circuit — designing stepped-impedance lowpass and hairpin bandpass microstrip filters.',
    newSkill: 'Microstrip design, 3D EM simulation & S-parameter VNA measurement',
    hardware: 'LiteVNA-64 (50 kHz–6.3 GHz), SMA edge-launch connectors, FR-4 → Rogers RO4350B PCBs',
    software: ['Qucs-S', 'openEMS', 'KiCad', 'scikit-rf'],
    note: 'Compare simulated vs. measured .s2p files in Python; FR-4 is great for learning up to ~3 GHz before moving to Rogers.',
    icon: 'hairpin'
  },
  {
    code: 'PRJ-10',
    title: 'High-Current BLDC Controller',
    domain: 'power-control',
    domainLabel: 'Power & FOC',
    difficulty: 4,
    status: 'QUEUED',
    summary:
      'Field-oriented control (FOC) brushless motor driver — stepping from SimpleFOC low-current boards to VESC reference hardware and a custom PCB.',
    newSkill: 'FOC, gate-drive debugging, phase-current sensing & thermal management',
    hardware: 'ST B-G431B-ESC1, Flipsky 75100 (VESC), 6374 190KV motor, Micsig DP750-100 diff probe, back-to-back dyno',
    software: ['SimpleFOC', 'VESC Tool', 'STM32CubeIDE', 'LTspice', 'KiCad'],
    note: 'Inline fuse, anti-spark XT90-S, physical DC-bus kill switch, and brake resistor for motor regen on the bench PSU.',
    icon: 'bldc'
  },
  {
    code: 'PRJ-11',
    title: 'Custom Flight Controller',
    domain: 'robotics',
    domainLabel: 'Embedded Flight',
    difficulty: 4,
    status: 'QUEUED',
    summary:
      'Fly a known-good STM32F405 Betaflight stack first, then flash custom flight firmware onto the same board, and finally spin a custom PCB.',
    newSkill: 'IMU sensor fusion, DShot ESC protocols, CRSF radio parsing & real-time firmware',
    hardware: 'SpeedyBee F405 V4 + ICM-42688-P IMU, 5" carbon frame, 4S LiPos, RadioMaster Pocket ELRS, ST-Link V3',
    software: ['STM32CubeIDE', 'Betaflight Blackbox', 'C / Embedded'],
    note: 'Props off on the bench always, smoke stopper on first power-up, and tethered rig before free flight.',
    icon: 'quad'
  },
  {
    code: 'PRJ-12',
    title: 'Star-Tracker Celestial Navigation',
    domain: 'robotics',
    domainLabel: 'Aerospace · Vision',
    difficulty: 4,
    status: 'QUEUED',
    summary:
      'Lost-in-space attitude determination from the night sky — capturing star fields, matching geometric star triangles against the Hipparcos catalog, and solving 3D orientation with zero GPS.',
    newSkill: 'Star centroiding, geometric hashing, Wahba’s problem (SVD / quaternion attitude estimation) & low-light optics',
    hardware: 'Global-shutter monochrome camera (or Raspberry Pi HQ cam), fast 25–50 mm C-mount lens, lens baffle, Raspberry Pi / Jetson',
    software: ['Python', 'OpenCV', 'Hipparcos', 'NumPy / SVD'],
    note: 'Verify the lost-in-space solver first on synthetic star fields with injected sensor noise before taking it under the real night sky.',
    icon: 'star-tracker'
  },
  {
    code: 'PRJ-13',
    title: 'Underwater Acoustic Modem',
    domain: 'analog-rf',
    domainLabel: 'Acoustics · DSP',
    difficulty: 4,
    status: 'QUEUED',
    summary:
      'Wireless data link through water where RF dies instantly — modulating digital packets onto 20–40 kHz acoustic carriers using piezoelectric transducers and multipath-resistant DSP.',
    newSkill: 'Underwater acoustics, FSK / chirp-spread-spectrum modulation, analog RX preamps, matched filtering & FEC',
    hardware: '2× waterproof ultrasonic piezo transducers, push-pull TX driver, low-noise op-amp RX preamp, STM32 / Teensy ADC-DAC',
    software: ['DSP', 'FSK / Chirp', 'STM32', 'GNU Radio'],
    note: 'Start with chirp-spread-spectrum or slow FSK in a water tank — echoes off tank walls are brutal without multipath handling.',
    icon: 'sonar'
  },
  {
    code: 'PRJ-14',
    title: 'Multispectral Camouflage Detector',
    domain: 'robotics',
    domainLabel: 'Optics · Vision',
    difficulty: 4,
    status: 'QUEUED',
    summary:
      'Dual-band RGB + Near-Infrared (850 nm) camera rig that computes vegetation/reflectance ratios (NDVI-style) to separate living foliage from painted fabrics and synthetic materials.',
    newSkill: 'Multispectral optical alignment, IR-cut removal, narrowband 850 nm filtering, radiometric calibration & image registration',
    hardware: '2× synchronized cameras (standard RGB + NoIR with 850 nm bandpass filter), rigid dual-camera mount, Jetson / Pi',
    software: ['OpenCV', 'NDVI / NIR', 'Python', 'Calibration'],
    note: 'Chlorophyll reflects strongly at 850 nm while most synthetic paints absorb it — making false-color NIR overlays pop immediately.',
    icon: 'multispectral'
  },
  {
    code: 'PRJ-15',
    title: 'Balancing Double Pendulum',
    domain: 'power-control',
    domainLabel: 'Control Theory',
    difficulty: 5,
    status: 'QUEUED',
    summary:
      'Classic nonlinear control milestone — single pendulum, swing-up, then full double pendulum stabilized at 500 Hz–1 kHz on a BLDC linear rail.',
    newSkill: 'System identification, LQR / MPC state-feedback control & high-rate telemetry',
    hardware: 'Reuses #10 BLDC driver, MGN12 rail + GT2 belt, AS5048A SPI encoders, Nucleo-G431 / Teensy 4.x',
    software: ['SymPy', 'SciPy / LQR', 'CasADi', 'MuJoCo', 'Go Logger'],
    note: 'Use a BLDC-driven belt rather than a stepper so fast reversals never skip steps and torque stays directly controllable.',
    icon: 'pendulum'
  },
  {
    code: 'PRJ-16',
    title: 'Autonomous Drone Missions',
    domain: 'robotics',
    domainLabel: 'Autonomy',
    difficulty: 5,
    status: 'IN SIM',
    summary:
      'Full autonomous drone stack with zero hardware required to start — PX4 SITL, ROS 2, Gazebo, ArUco/YOLO vision, and OpenTelemetry mission observability.',
    newSkill: 'PX4 SITL, ROS 2 autonomy, computer vision loops & OpenTelemetry for robotics',
    hardware: 'PC + Docker (Phase 1) → Pixhawk HITL over USB (Phase 2) → Crazyflie / 5" quad (Phase 3)',
    software: ['PX4 SITL', 'ROS 2', 'Gazebo', 'Nectar SDK', 'OpenTelemetry'],
    note: 'Never debug mission software and flight hardware simultaneously — prove state machines & failsafes in SITL first.',
    icon: 'drone-sim',
    link: { label: 'Nectar SDK', href: 'https://black-bee-drones.github.io/nectar-sdk/' }
  },
  {
    code: 'PRJ-17',
    title: 'Self-Righting Robot (RL)',
    domain: 'rl',
    domainLabel: 'Robot Learning',
    difficulty: 5,
    status: 'QUEUED',
    summary:
      'Knock it over, lay it flat on the floor, and it figures out how to stand back up on its own — reinforcement learning policies trained in simulation and transferred to hardware.',
    newSkill: 'Reinforcement learning, reward shaping, domain randomization & sim-to-real transfer',
    hardware: 'IMU + joint actuators / servo or BLDC limbs on 3D-printed frame',
    software: ['MuJoCo', 'Isaac Lab', 'PyTorch', 'Sim-to-Real'],
    note: 'Train contact-rich recovery policies across randomized friction, mass, and latency so the policy survives real floors.',
    icon: 'rl-stand'
  }
];
