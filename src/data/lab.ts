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
  | 'rfid';

export interface LabProject {
  code: string;
  title: string;
  domain: LabDomain;
  domainLabel: string;
  status: LabStatus;
  summary: string;
  newSkill: string;
  hardware: string;
  software: string[];
  note: string;
  icon: LabIcon;
  link?: { label: string; href: string };
}

export interface BenchTool {
  name: string;
  pick: string;
  role: string;
}

export const LAB_DOMAINS: { id: 'all' | LabDomain; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'analog-rf', label: 'Analog & RF' },
  { id: 'power-control', label: 'Power & Control' },
  { id: 'robotics', label: 'Robotics' },
  { id: 'rl', label: 'Robot RL' },
  { id: 'side-builds', label: 'Side Builds' }
];

export const LAB_PROJECTS: LabProject[] = [
  {
    code: 'PRJ-01',
    title: 'Analog Guitar Pedal',
    domain: 'analog-rf',
    domainLabel: 'Analog',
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
    title: 'Class D Amplifier',
    domain: 'analog-rf',
    domainLabel: 'Switching Audio',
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
    code: 'PRJ-03',
    title: 'Geometric RF Filter',
    domain: 'analog-rf',
    domainLabel: 'RF / EM',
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
    code: 'PRJ-04',
    title: 'High-Current BLDC Controller',
    domain: 'power-control',
    domainLabel: 'Power & FOC',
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
    code: 'PRJ-05',
    title: 'Balancing Double Pendulum',
    domain: 'power-control',
    domainLabel: 'Control Theory',
    status: 'QUEUED',
    summary:
      'Classic nonlinear control milestone — single pendulum, swing-up, then full double pendulum stabilized at 500 Hz–1 kHz on a BLDC linear rail.',
    newSkill: 'System identification, LQR / MPC state-feedback control & high-rate telemetry',
    hardware: 'Reuses #4 BLDC driver, MGN12 rail + GT2 belt, AS5048A SPI encoders, Nucleo-G431 / Teensy 4.x',
    software: ['SymPy', 'SciPy / LQR', 'CasADi', 'MuJoCo', 'Go Logger'],
    note: 'Use a BLDC-driven belt rather than a stepper so fast reversals never skip steps and torque stays directly controllable.',
    icon: 'pendulum'
  },
  {
    code: 'PRJ-06',
    title: 'Custom Flight Controller',
    domain: 'robotics',
    domainLabel: 'Embedded Flight',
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
    code: 'PRJ-07',
    title: 'Small CNC Mill',
    domain: 'robotics',
    domainLabel: 'Fabrication',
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
    code: 'PRJ-08',
    title: 'Autonomous Drone Missions',
    domain: 'robotics',
    domainLabel: 'Autonomy',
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
    code: 'PRJ-09',
    title: 'Self-Righting Robot (RL)',
    domain: 'rl',
    domainLabel: 'Robot Learning',
    status: 'QUEUED',
    summary:
      'Knock it over, lay it flat on the floor, and it figures out how to stand back up on its own — reinforcement learning policies trained in simulation and transferred to hardware.',
    newSkill: 'Reinforcement learning, reward shaping, domain randomization & sim-to-real transfer',
    hardware: 'IMU + joint actuators / servo or BLDC limbs on 3D-printed frame',
    software: ['MuJoCo', 'Isaac Lab', 'PyTorch', 'Sim-to-Real'],
    note: 'Train contact-rich recovery policies across randomized friction, mass, and latency so the policy survives real floors.',
    icon: 'rl-stand'
  },
  {
    code: 'PRJ-10',
    title: 'Laser Surround Sound',
    domain: 'side-builds',
    domainLabel: 'Side Build · Optics',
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
    code: 'PRJ-11',
    title: 'UHF RFID Lighter Gate',
    domain: 'side-builds',
    domainLabel: 'Side Build · RF',
    status: 'QUEUED',
    summary:
      'Tag every lighter at home with a passive UHF RFID sticker and mount a doorway gate — if a guest walks out with a lighter in their pocket, an alarm fires.',
    newSkill: '860–960 MHz EPC Gen2 UHF RFID, circular-polarized antennas & ESP32 UART integration',
    hardware: 'YRM100 UHF reader, 5–9 dBi circular-polarized antenna, passive & on-metal UHF tags, ESP32, door reed switch',
    software: ['ESP32', 'UART', 'WiFi Alerts'],
    note: 'Cheap 13.56 MHz RC522 readers only reach ~3 cm; UHF Gen2 reaches 1–5 m, gated by a door reed switch to avoid couch false alarms.',
    icon: 'rfid'
  }
];

export const SHARED_BENCH: BenchTool[] = [
  { name: 'Oscilloscope', pick: 'Rigol DHO804 (4 ch, 12-bit)', role: 'Switching, gate drive, PWM & bus decode' },
  { name: 'Bench PSU', pick: 'Riden RD6018 (60 V / 18 A)', role: 'Current-limited bring-up + brake resistor' },
  { name: 'Soldering', pick: 'Pinecil V2 (USB-C PD) + T12', role: 'Through-hole, SMD & heavy XT60 leads' },
  { name: 'Multimeter', pick: 'UNI-T UT61E+', role: 'Bias, continuity & rail checks' },
  { name: '3D Printer', pick: 'Bambu Lab A1 mini', role: 'Mounts, enclosures, pendulum arms & rigs' },
  { name: 'Logic Analyzer', pick: '24 MHz 8-ch + PulseView', role: 'SPI, I2C & UART firmware debugging' }
];
