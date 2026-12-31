/* ==========================================================================
   Central Portfolio Data — Edit this file to update projects, links, or info.
   v2 Editorial Dark + Emerald — includes featured collage spans & case studies.
   ========================================================================== */

window.SITE_CONFIG = {
  name: "Atharva M",
  role: "ECE Student · VLSI, Embedded Hardware & Edge AI",
  tagline: "I build from 45nm silicon and custom PCBs to embedded firmware and Edge AI.",
  location: "Bengaluru, India",
  email: "matharva357@gmail.com",
  github: "https://github.com/ATHARVA316-DEV",
  linkedin: "https://www.linkedin.com/in/atharva-m-73770b333/",
  resumeUrl: "assets/Atharva_M_Resume.pdf",
  // Optional: Paste a Formspree endpoint (e.g. "https://formspree.io/f/xxxxxx")
  // to send Contact Form submissions directly without opening an email client.
  formspreeEndpoint: ""
};

window.CATEGORY_LABELS = {
  vlsi: "VLSI & Silicon",
  hardware: "PCB & Embedded",
  ai: "AI & Robotics"
};

window.PROJECTS = [
  {
    id: "axi4-lite-interface",
    featured: true,
    span: "wide",
    highlight: "100% Func Cov · 100 MHz",
    title: "AMBA AXI4-Lite Master–Slave Interface",
    category: "vlsi",
    shortDescription:
      "Parameterized Verilog AXI4-Lite master–slave subsystem verified with 57 SVA assertions and synthesized on SAED 90 nm at 100 MHz.",
    cover: "assets/axilite_ffvd.png",
    coverAlt: "Cadence Genus synthesized gate-level schematic of the AXI4-Lite master module",
    tags: ["Verilog", "SystemVerilog", "Xcelium", "Genus", "AXI4-Lite"],
    github: "https://github.com/ATHARVA316-DEV/Design-and-Verification-of-an-AXI4-Lite-Master-Slave-Interface",
    role: "RTL Design & Verification",
    timeline: "SAED 90 nm · 100 MHz",
    metrics: [
      { label: "Regression", value: "30/30 Passed" },
      { label: "Func Coverage", value: "100%" },
      { label: "SVA Checks", value: "57 Assertions" },
      { label: "Area / Power", value: "36.5k µm² · 561 µW" }
    ],
    caseStudy: {
      problem:
        "Modern SoC peripherals rely on rock-solid AMBA AXI4-Lite handshakes, where a single channel deadlock, stale write strobe, or protocol timing violation can stall an entire bus subsystem.",
      solution:
        "Designed a parameterized Verilog master with a clean 5-state FSM paired with a 16×32-bit register-bank slave, then closed verification with directed/randomized SystemVerilog regressions, SVA protocol monitors, and SAED 90 nm synthesis.",
      process: [
        "Architected independent AW, W, B, AR, and R channel logic inside axi4lite_master and a byte-masked WSTRB register bank in axi4lite_1.",
        "Built a SystemVerilog verification environment in Cadence Xcelium (22.09) with 7 covergroups, 40 coverpoints, and 12 cross-coverage bins.",
        "Bound 57 assert property and 29 cover property directives across axi_sva and cmd_sva to catch illegal handshake drops automatically.",
        "Synthesized the full subsystem in Cadence Genus (21.14) targeting the SAED 90 nm typical library and inspected timing, area, and power reports."
      ],
      results: [
        "Passed 30/30 regression runs (10 tests × 3 random seeds) with 100% functional coverage and zero protocol errors.",
        "Closed timing at 100 MHz with +7.169 ns setup slack (~353 MHz implied max frequency) and zero violations.",
        "Achieved 36,478.77 µm² total cell area (1,614 leaf cells) and 560.95 µW total power."
      ]
    },
    overview: [
      "Designed a parameterized AMBA AXI4-Lite master with a 5-state FSM, a 16×32-bit register-bank slave, and an integrated master–slave subsystem in Verilog. The interface was verified end-to-end in SystemVerilog using Cadence Xcelium (22.09) across 10 directed and randomized tests with 3 seeds each.",
      "Synthesis in Cadence Genus (21.14) targeting the SAED 90 nm typical standard-cell library closed timing at 100 MHz with +7.169 ns setup slack (implied ~353 MHz max frequency), zero violations, 1,614 leaf cells, and 560.95 µW total power."
    ],
    features: [
      "5-state master FSM handling independent AW, W, B, AR, and R handshake channels cleanly.",
      "16×32-bit register bank slave with byte-level write strobes (WSTRB) and response signaling.",
      "100% functional coverage across 7 covergroups, 40 coverpoints, and 12 cross-coverage bins.",
      "57 assert property checks and 29 cover property directives spanning axi_sva and cmd_sva.",
      "Clean synthesis closure: +7.169 ns slack at 100 MHz, 36,478.77 µm² cell area, 560.95 µW total power."
    ],
    gallery: [
      {
        src: "assets/axilite_ffvd.png",
        alt: "Cadence Genus synthesized schematic of the AXI4-Lite master module",
        caption: "Cadence Genus 21.1 gate-level schematic view of u_master (SAED 90 nm library)."
      },
      {
        src: "assets/axi_ffvd.png",
        alt: "Cadence SimVision waveform showing AXI4-Lite write transaction",
        caption: "SimVision write-transaction waveform verifying AW/W/B channel handshakes and WSTRB timing."
      },
      {
        src: "assets/axilite_3.png",
        alt: "RTL block schematic linking AXI4-Lite master and slave modules",
        caption: "Top-level interconnected AXI4-Lite master and register-bank slave schematic."
      }
    ]
  },
  {
    id: "team-haya-ev-infotainment",
    featured: true,
    span: "narrow",
    highlight: "UART/CAN · SEVC",
    title: "Team Haya EV Infotainment & LV System",
    category: "hardware",
    shortDescription:
      "UART/CAN telemetry links, low-voltage schematic & prototype, and real-time EV dashboard built for Team Haya Off-Roading's SEVC buggy.",
    cover: "assets/team-haya-ev-dashboard.jpeg",
    coverAlt: "Custom Team Haya Off-Roading EV instrument cluster display showing RPM, speed, SOC, and temperatures",
    tags: ["UART / CAN", "LV Schematic", "EV Telemetry", "Motorsport"],
    github: "https://github.com/ATHARVA316-DEV/thor_offroading-",
    role: "Electrical Team Member, Student EV Team",
    timeline: "Team Haya Off-Roading · SEVC",
    metrics: [
      { label: "Comms", value: "UART / CAN Links" },
      { label: "Hardware", value: "LV Schematic & Proto" },
      { label: "Dashboard", value: "Real-Time EV UI" },
      { label: "Competition", value: "SEVC" }
    ],
    caseStudy: {
      problem:
        "An electric off-road buggy needs reliable low-voltage distribution and instant cockpit visibility into battery SOC, motor RPM, and temperatures—under vibration, dust, and bright outdoor light.",
      solution:
        "Designed the LV schematic, assembled the physical LV prototype, implemented UART/CAN telemetry links tying the BMS and motor controller to the display unit, and built a high-contrast real-time EV dashboard.",
      process: [
        "Mapped low-voltage power rails, fusing, and signal paths across the buggy's electrical harness schematic.",
        "Implemented UART/CAN communication links between the BMS, motor controller, and cockpit display node.",
        "Built and bench-tested the LV prototype alongside a readable, real-time EV instrument cluster UI.",
        "Integrated the full electrical stack onto the chassis and validated it during off-road testing for SEVC."
      ],
      results: [
        "Live cockpit visibility of RPM, KM/H, SOC, and battery/motor thermal status during testing.",
        "Reliable multi-node telemetry exchange between BMS, motor controller, and display unit.",
        "Successfully fielded on Team Haya Off-Roading's electric buggy to compete at SEVC."
      ]
    },
    overview: [
      "As an Electrical Team Member on Team Haya Off-Roading, I implemented UART/CAN communication links connecting the BMS, motor controller, and display unit, and competed with the team at SEVC.",
      "I also designed the low-voltage (LV) schematic, built the LV prototype, and developed the real-time EV dashboard displaying speed, motor RPM, state of charge (SOC), battery/motor temperatures, and status alerts during workshop integration and off-road testing."
    ],
    features: [
      "Implemented UART/CAN links between the BMS, motor controller, and cockpit display unit.",
      "Designed the low-voltage (LV) schematic and built the physical LV prototype for the buggy.",
      "Developed the real-time EV dashboard showing RPM, KM/H, SOC, and battery/motor thermal readings.",
      "Integrated and tested on the electric off-road buggy to compete at SEVC."
    ],
    gallery: [
      {
        src: "assets/team-haya-ev-dashboard.jpeg",
        alt: "Team Haya EV dashboard infotainment screen",
        caption: "Custom EV instrument cluster & infotainment display showing live speed, RPM, SOC, and temperatures."
      },
      {
        src: "assets/ev-offroad-buggy-chassis.jpeg",
        alt: "Team Haya electric off-road buggy chassis in the workshop",
        caption: "Team Haya Off-Roading electric buggy chassis during workshop integration."
      }
    ]
  },
  {
    id: "ddr4-memory-controller",
    featured: true,
    span: "narrow",
    highlight: "32/32 RTL & SDF",
    title: "AXI4-Slave DDR4 Memory Controller",
    category: "vlsi",
    shortDescription:
      "Verilog DDR4-2400 controller with FR-FCFS scheduling, starvation control, init/refresh FSMs, and SDF gate-level verification.",
    cover: "assets/ddr_dsd2.png",
    coverAlt: "Cadence SimVision waveform of DDR4 command, bank, row, and column signals",
    tags: ["Verilog", "DDR4", "AXI4", "Xcelium", "Genus"],
    github: "https://github.com/ATHARVA316-DEV/DDR-Memory-Controller-DSD",
    role: "RTL Architecture & Synthesis",
    timeline: "SAED 90 nm · 100 MHz",
    metrics: [
      { label: "Verification", value: "32/32 RTL & SDF" },
      { label: "Scheduler", value: "FR-FCFS + Starvation" },
      { label: "Target Clock", value: "100 MHz (90 nm)" },
      { label: "Power / Area", value: "8.68 mW · 0.40 mm²" }
    ],
    caseStudy: {
      problem:
        "High-throughput DRAM access requires juggling strict DDR4 per-bank timing constraints, row-buffer conflicts, periodic refresh cycles, and request starvation without corrupting data.",
      solution:
        "Architected a modular AXI4-slave DDR4-2400 controller in Verilog with switchable FCFS / FR-FCFS scheduling, configurable starvation prevention, automated init/refresh FSMs, and hardware timing guards.",
      process: [
        "Implemented the AXI4 INCR-burst frontend, address mapper, and 8-bank (2 bank groups × 4 banks) open-page state tracker.",
        "Encoded MT40A512M16-083 (17-17-17) timing rules (tRCD, tRP, tRAS, tRC, tRRD_S/L, tFAW, tWR, tWTR, tRTP, tRFC, tREFI) in hardware guards.",
        "Added runtime control registers and performance counters tracking row hits, misses, and conflicts.",
        "Verified across RTL, functional gate-level, and SDF-annotated gate-level simulations in Cadence Xcelium after Genus SAED 90 nm synthesis."
      ],
      results: [
        "Passed 32/32 RTL and SDF gate-level verification checks with zero errors.",
        "Met 100 MHz timing closure on SAED 90 nm with 0.40 mm² cell area.",
        "Total power measured at 8.68 mW with live hit/miss observability built into hardware."
      ]
    },
    overview: [
      "Architected an AXI4-slave DDR4 memory controller modeled after DDR4-2400 (MT40A512M16-083 17-17-17) timing parameters across 8 banks (2 bank groups × 4 banks). Includes an AXI4 INCR-burst frontend, address mapper, command scheduler, bank state tracker, and hardware timing guard.",
      "Verified across RTL, functional gate-level, and SDF-annotated gate-level simulations in Cadence Xcelium (32/32 checks passed with 0 errors), and synthesized in Cadence Genus (SAED 90 nm) meeting 100 MHz at 8.68 mW and 0.40 mm²."
    ],
    features: [
      "Switchable FCFS and FR-FCFS scheduling with configurable starvation-prevention threshold (default 64).",
      "Per-bank open-page tracking and hardware timing guard enforcing tRCD, tRP, tRAS, tRC, tRRD_S/L, tFAW, tWR, tWTR, tRTP, tRFC, and tREFI.",
      "Automated power-up initialization FSM and periodic refresh manager with urgent/postponed refresh queues.",
      "Runtime control registers and built-in hardware performance counters for row hits, misses, and conflicts."
    ],
    gallery: [
      {
        src: "assets/ddr_dsd2.png",
        alt: "SimVision waveform showing DDR4 PHY command bus, row/column addressing, and read data",
        caption: "SimVision verification waveform capturing init commands, row activations, and column reads."
      },
      {
        src: "assets/ddr_dsd.png",
        alt: "Cadence Genus module floorplan view of ddr_controller_top",
        caption: "Cadence Genus synthesized module view of ddr_controller_top (0.40 mm², 8.68 mW at 100 MHz)."
      }
    ]
  },
  {
    id: "kicad-emf-inspector",
    featured: true,
    span: "wide",
    highlight: "KiCad 9 · No HFSS",
    title: "KiCad EMF Inspector & Single-Layer Fab Exporter",
    category: "hardware",
    shortDescription:
      "Physics-based EMI/SI analyzer for .kicad_pcb layouts (no HFSS needed) plus a KiCad 9 one-click fabrication PDF action plugin.",
    cover: "assets/kicad-usb-pcb-layout.jpeg",
    coverAlt: "KiCad PCB Editor routing layout of a custom USB board",
    tags: ["Python", "KiCad 9", "EMI / SI", "PCB Design"],
    github: "https://github.com/ATHARVA316-DEV/kicad-emf-inspector",
    secondaryLinks: [
      {
        label: "Fab Exporter Plugin Repo",
        url: "https://github.com/ATHARVA316-DEV/kicad-single-layer-fabrication-exporter"
      }
    ],
    role: "Creator & Maintainer",
    timeline: "KiCad 9 Tooling",
    metrics: [
      { label: "Analysis", value: "Physics-Based EMI/SI" },
      { label: "External EDA", value: "No HFSS Required" },
      { label: "Plugin API", value: "KiCad 9 Action Plugin" },
      { label: "Export Flow", value: "1-Click Mirror F.Cu" }
    ],
    caseStudy: {
      problem:
        "Student and indie PCB designers rarely have licenses for expensive full-wave EM solvers like Ansys HFSS, and KiCad's multi-step Plot dialog makes repeated single-layer toner-transfer exports slow and error-prone.",
      solution:
        "Built two open-source tools: EMF Inspector, a Python GUI that parses .kicad_pcb files to estimate E/B fields and EMI risks directly, and Ultra Fabrication Exporter, a one-click KiCad 9 toolbar plugin for fabrication-ready F.Cu PDFs.",
      process: [
        "Wrote a direct .kicad_pcb S-expression parser with selectable RF frequency, layer filters, and an included ESP32 RF demo board.",
        "Implemented physics-based E/B field estimation routines to highlight EMI hotspots and coupling risks visually.",
        "Packaged a KiCad 9 action plugin adding a toolbar button that merges F.Cu + Edge.Cuts with optional mirror mode.",
        "Validated exported PDFs by etching real single-layer copper PCBs in the PES University lab."
      ],
      results: [
        "Instant pre-fabrication EMI/SI visual review without leaving open-source tooling.",
        "Reduced single-layer PDF export to a single toolbar click with zero manual mirror mistakes.",
        "Used end-to-end to produce physical etched copper prototype boards."
      ]
    },
    overview: [
      "Two complementary KiCad engineering tools built to speed up layout review and in-house PCB fabrication. EMF Inspector is a standalone Python GUI that parses .kicad_pcb S-expressions directly to estimate E/B fields, EMI hotspots, and signal-integrity risks without expensive full-wave solvers like Ansys HFSS.",
      "Ultra Fabrication Exporter is a KiCad 9 action plugin that adds a toolbar button for one-click single-layer F.Cu fabrication PDF export, optionally merging Edge.Cuts outlines and enabling mirror mode for toner-transfer etching."
    ],
    features: [
      "Direct .kicad_pcb S-expression parser with frequency/layer selection and built-in ESP32 RF demo board.",
      "Automated E/B field estimation engine flagging potential RF layout and EMI issues early.",
      "One-click KiCad 9 PDF export merging F.Cu + Edge.Cuts with toner-transfer mirror mode and auto-open."
    ],
    gallery: [
      {
        src: "assets/kicad-usb-pcb-layout.jpeg",
        alt: "KiCad PCB Editor layout of a custom USB board",
        caption: "Custom USB PCB footprint and routing inside KiCad PCB Editor."
      },
      {
        src: "assets/etched-single-layer-pcbs.jpeg",
        alt: "Hand-etched single-layer copper PCBs",
        caption: "Etched single-layer copper boards fabricated using exported toner-transfer PDFs."
      },
      {
        src: "assets/atharva-pesu-pcb-lab.png",
        alt: "Atharva cutting a single-layer PCB mask in the PESU lab",
        caption: "Cutting the printed toner-transfer layout before copper transfer in the PESU lab."
      }
    ]
  },
  {
    id: "esp32-tinyml-gesture",
    featured: true,
    span: "wide",
    highlight: "4.47 KB MLP · 100% Acc",
    title: "ESP32-S3 TinyML Gesture Recognition",
    category: "ai",
    shortDescription:
      "On-device Circle vs. L gesture classifier on ESP32-S3 using dual HC-SR04 sensors, 3-point FIR filtering, and a 4.47 KB PyTorch MLP in C.",
    cover: "assets/g1.png",
    coverAlt: "ESP32-S3 TinyML Gesture Recognition Wokwi circuit with dual HC-SR04 ultrasonic sensors, SSD1306 OLED, LEDs, and pushbuttons",
    tags: ["ESP32-S3", "PyTorch", "TinyML", "C++", "Wokwi"],
    github: "https://github.com/ATHARVA316-DEV/ESP32-TinyML-Gesture-Recognition",
    role: "ML Training & Edge Firmware",
    timeline: "4.47 KB On-Device MLP",
    metrics: [
      { label: "Model Size", value: "90→12→2 (4.47 KB)" },
      { label: "Compute", value: "1,104 MACs / Run" },
      { label: "Val Accuracy", value: "100% (n=320)" },
      { label: "Sensing", value: "2× HC-SR04 + FIR" }
    ],
    caseStudy: {
      problem:
        "Mid-air gesture recognition typically relies on cameras or cloud inference—both too heavy, power-hungry, and privacy-invasive for ultra-low-cost microcontrollers.",
      solution:
        "Paired two orthogonal HC-SR04 ultrasonic sensors with a 3-point FIR filter and bounding-box normalization, then trained a tiny PyTorch MLP (90→12→2) and exported raw float32 weights straight to C on an ESP32-S3.",
      process: [
        "Captured 30-sample X/Y windows from dual orthogonal HC-SR04 rangefinders (~6.67 Hz live sampling).",
        "Applied a 3-point weighted FIR low-pass filter [0.25, 0.50, 0.25] and spatiotemporal min-max normalization into a 90-D feature vector.",
        "Trained and augmented the PyTorch MLP (90→12 ReLU→2 Softmax) and verified loss convergence on 320 held-out gestures.",
        "Exported weights to standalone C inference code with live SSD1306 128×64 OLED trajectory plotting and Wokwi simulation."
      ],
      results: [
        "100.00% validation accuracy (0.0003 cross-entropy loss) on n = 320 validation trajectories.",
        "Only 1,118 float32 parameters (4.47 KB flash footprint) and 1,104 MACs per inference.",
        "Runs completely offline with live OLED plotting, LED feedback, and Serial diagnostic output."
      ]
    },
    overview: [
      "An end-to-end Edge AI / TinyML pipeline running directly on the ESP32-S3-DevKitC-1. Two orthogonally mounted HC-SR04 ultrasonic rangefinders capture 2D mid-air hand trajectories (30 samples/window) conditioned with a 3-point weighted FIR low-pass filter [0.25, 0.50, 0.25].",
      "Normalized spatiotemporal features feed a compact PyTorch 90→12→2 MLP (1,118 float32 parameters, 4.47 KB) exported to raw C inference code, rendering live trajectories on an SSD1306 128×64 OLED alongside indicator LEDs and full Wokwi simulation support."
    ],
    features: [
      "Orthogonal dual HC-SR04 ultrasonic sensing with 3-point FIR low-pass filtering and bounding-box normalization.",
      "Pure C inference engine: 1,118 float32 parameters (4.47 KB) requiring only 1,104 MACs per classification.",
      "100.00% validation accuracy (0.0003 CE loss) across 320 held-out gesture trajectories.",
      "Live SSD1306 I2C OLED trajectory plotting, status LEDs, Serial console diagnostics, and Wokwi simulation."
    ],
    gallery: [
      {
        src: "assets/g1.png",
        alt: "ESP32-S3 TinyML Gesture Recognition Wokwi circuit with dual HC-SR04 ultrasonic sensors, SSD1306 OLED, LEDs, and pushbuttons",
        caption: "ESP32-S3-DevKitC-1 wired to dual HC-SR04 ultrasonic sensors, SSD1306 OLED plotting a Circle gesture, indicator LEDs, and 3 tactile buttons in Wokwi."
      }
    ]
  },
  {
    id: "autonomous-lunar-lander-ppo",
    featured: true,
    span: "narrow",
    highlight: "97% Safe · 100 Seeds",
    title: "Autonomous Lunar Lander (PPO RL)",
    category: "ai",
    shortDescription:
      "Closed-loop LunarLander-v3 rocket controller trained with PyTorch, Gymnasium, and PPO using potential-based reward shaping.",
    cover: "assets/lunar-lander-ppo-rl-simulation.jpeg",
    coverAlt: "Autonomous LunarLander-v3 PPO reinforcement learning simulation frame",
    tags: ["Python", "PyTorch", "Gymnasium", "SB3 PPO", "RL"],
    github: "https://github.com/ATHARVA316-DEV/autonomous-lunar-lander-ppo",
    role: "RL Engineer",
    timeline: "1M Steps · ~6.1 min CPU",
    metrics: [
      { label: "Unseen Seeds", value: "97% Safe (97/100)" },
      { label: "Stochastic Avg", value: "244.8 pts" },
      { label: "Overall Det.", value: "127/130 (97.7%)" },
      { label: "Flight Rules", value: "Zero Hardcoded" }
    ],
    caseStudy: {
      problem:
        "Controlling a discrete-thruster spacecraft with zero hardcoded stabilization rules often causes naive RL policies to reward-hack, hover indefinitely, or crash hard under unseen initial states.",
      solution:
        "Wrapped LunarLander-v3 in a custom potential-based reward shaping layer (CustomRewardWrapper) and trained a two-layer MLP PPO policy with success-first multi-seed checkpoint selection.",
      process: [
        "Set up 16 parallel LunarLander-v3 Gymnasium environments driving a PyTorch SB3 PPO MLP (8 → 128 → 128 → 4).",
        "Debugged and eliminated three failure modes: reward hacking, terminal impact-deceleration leakage, and grounded thruster jitter.",
        "Trained for 1,000,000 environment steps in ~6.1 minutes on CPU with validation checkpointing.",
        "Benchmarked deterministic and stochastic policies across 4 disjoint unseen seed suites."
      ],
      results: [
        "97% safe landings (97/100) on completely unseen deterministic seeds; 127/130 (97.7%) overall.",
        "Stochastic duty-cycle evaluation reached 244.8 avg score, 171.9 fuel usage, and 0 timeouts.",
        "Achieved autonomous soft touchdowns with zero hand-tuned if/else flight rules."
      ]
    },
    overview: [
      "Built a closed-loop spacecraft landing controller on Gymnasium's LunarLander-v3 environment using Stable-Baselines3 PPO and a two-layer MLP policy (8 → 128 → 128 → 4)—with zero hardcoded if/else stabilization rules.",
      "Wrapped the environment in a custom potential-based reward layer (CustomRewardWrapper) and systematically resolved reward hacking, terminal impact-deceleration leakage, and grounded thruster jitter, locking in the best checkpoint via multi-seed validation."
    ],
    features: [
      "97% safe landings on 100 completely unseen deterministic seeds (127/130 overall across 4 disjoint suites).",
      "Stochastic duty-cycle evaluation achieves 244.8 average score, 171.9 fuel efficiency, and 0 timeouts.",
      "Trained across 1,000,000 steps with 16 parallel environments in ~6.1 minutes on CPU."
    ],
    gallery: [
      {
        src: "assets/lunar-lander-ppo-rl-simulation.jpeg",
        alt: "LunarLander-v3 safe landing trajectory under PPO policy",
        caption: "Autonomous LunarLander-v3 controller powered by PPO and custom potential-based reward shaping."
      }
    ]
  },
  {
    id: "cmos-45nm-fpga-lab",
    featured: false,
    title: "45nm Full-Custom CMOS Layout & FPGA Lab",
    category: "vlsi",
    shortDescription:
      "Transistor-level 45nm CMOS layout in Cadence Virtuoso, hierarchical 8×1 MUX simulation in Spectre APS, and Basys 3 FPGA prototyping.",
    cover: "assets/cadence-virtuoso-45nm-cmos-layout.jpeg",
    coverAlt: "45nm full-custom CMOS transistor layout inside Cadence Virtuoso",
    tags: ["Cadence Virtuoso", "Spectre APS", "45nm PDK", "Artix-7", "Basys 3"],
    github: "https://github.com/ATHARVA316-DEV",
    role: "Full-Custom & FPGA Lab Work",
    timeline: "PESU VLSI & Digital Labs",
    metrics: [
      { label: "Process Node", value: "45nm PDK (L=45n)" },
      { label: "Testbench", value: "8×1 Hierarchical MUX" },
      { label: "Simulator", value: "Spectre APS / ADE L" },
      { label: "FPGA Board", value: "Xilinx Artix-7" }
    ],
    caseStudy: {
      problem:
        "Digital designers often treat logic gates as black boxes—missing how transistor sizing, parasitic routing, and physical layout rules govern real silicon timing and area.",
      solution:
        "Executed full-custom transistor-level cell layouts on the 45nm PDK in Cadence Virtuoso, built hierarchical Spectre APS testbenches, and bridged to live RTL prototyping on a Xilinx Artix-7 Basys 3 FPGA.",
      process: [
        "Laid out g45p1svt / g45n1svt CMOS devices (W=120n, L=45n) directly inside Cadence Virtuoso.",
        "Composed a hierarchical 8×1 multiplexer from modular 2×1 MUX cells and verified transient waveforms in ADE L / Spectre APS.",
        "Synthesized and mapped digital logic onto the Digilent Basys 3 Artix-7 board using physical switches, LEDs, and 7-segment displays."
      ],
      results: [
        "Validated clean switching behavior across hierarchical transistor-level simulations.",
        "Demonstrated end-to-end digital hardware verification from 45nm layout to live FPGA I/O."
      ]
    },
    overview: [
      "Full-custom IC lab builds in Cadence Virtuoso using 45nm PDK devices (g45p1svt and g45n1svt, W=120n, L=45n) alongside hierarchical schematic capture and transient simulation in ADE L / Spectre APS.",
      "Complemented transistor-level analog/digital layout work with hardware RTL prototyping on the Digilent Basys 3 (Xilinx Artix-7) FPGA board using switches, LEDs, and multiplexed 7-segment displays."
    ],
    features: [
      "Transistor-level layout in Cadence Virtuoso with g45p1svt / g45n1svt standard-Vt devices.",
      "Hierarchical 8×1 multiplexer composed from reusable 2×1 MUX sub-blocks and verified with Spectre APS.",
      "Synthesized and tested digital logic designs on Digilent Basys 3 (Xilinx Artix-7 FPGA)."
    ],
    gallery: [
      {
        src: "assets/cadence-virtuoso-45nm-cmos-layout.jpeg",
        alt: "45nm CMOS cell layout in Cadence Virtuoso",
        caption: "45nm full-custom CMOS transistor layout (W=120n, L=45n) in Cadence Virtuoso."
      },
      {
        src: "assets/cadence-virtuoso-mux8x1-schematic.jpeg",
        alt: "Hierarchical 8x1 MUX schematic in Cadence Virtuoso ADE L",
        caption: "Hierarchical 8×1 MUX schematic testbench simulated in ADE L with Spectre APS."
      },
      {
        src: "assets/basys3-xilinx-fpga-board.jpeg",
        alt: "Digilent Basys 3 Xilinx Artix-7 FPGA development board",
        caption: "Digilent Basys 3 (Xilinx Artix-7) FPGA board used for real-time RTL verification."
      }
    ]
  },
  {
    id: "simple-regulator-pcb",
    featured: false,
    title: "Linear Voltage Regulator PCB & 3D Enclosure",
    category: "hardware",
    shortDescription:
      "Compact 46.45 × 15.44 mm 2-layer linear voltage regulator board taken from KiCad 3D preview to soldered hardware and custom enclosure.",
    cover: "assets/voltage-regulator-pcb-vs-kicad-3d.jpeg",
    coverAlt: "Physical soldered voltage regulator PCB compared side by side with its KiCad 3D render",
    tags: ["KiCad", "2-Layer PCB", "Power Supply", "3D Printing"],
    github: "https://github.com/ATHARVA316-DEV/simple-regulator-pcb",
    role: "PCB & Mechanical Packaging",
    timeline: "Concept → Benchtop",
    metrics: [
      { label: "Board Size", value: "46.45 × 15.44 mm" },
      { label: "Stackup", value: "2-Layer + GND Pour" },
      { label: "Enclosure", value: "3D-Printed Case" },
      { label: "Workflow", value: "Schematic → Fab" }
    ],
    caseStudy: {
      problem:
        "Loose breadboard power supplies introduce contact noise and short-circuit risks during benchtop microcontroller debugging.",
      solution:
        "Designed a compact 2-layer linear regulator PCB with solid ground pours, status LEDs, decoupling capacitors, and a snap-fit 3D-printed protective enclosure.",
      process: [
        "Captured schematic and routed the 46.45 × 15.44 mm 2-layer layout in KiCad with 1.0 mm mounting holes and ground copper pour.",
        "Verified clearances and ergonomics in KiCad 3D Viewer before fabrication.",
        "Soldered screw terminals (J1/J2), filter caps (C1–C3), and input/output indicator LEDs (D1/D2), then fitted a custom 3D-printed housing."
      ],
      results: [
        "Compact, bench-safe regulated power module matching the KiCad 3D render 1:1.",
        "Clear visual input/output verification via dual onboard power LEDs."
      ]
    },
    overview: [
      "A compact 2-layer linear voltage regulator module designed to practice end-to-end power-supply layout, ground-pour thermal management, decoupling placement, and mechanical packaging.",
      "Includes input/output screw connectors (J1/J2), filtering capacitors (C1–C3), dual power indicator LEDs (D1/D2), four 1.0 mm mounting holes, and a custom-fitted 3D-printed orange benchtop enclosure."
    ],
    features: [
      "Compact 46.45 mm × 15.44 mm 2-layer footprint with solid ground copper pour.",
      "Dual status LEDs confirming both raw input availability and regulated DC output.",
      "Custom 3D-printed protective shell turning the bare PCB into a clean bench-ready module."
    ],
    gallery: [
      {
        src: "assets/voltage-regulator-pcb-vs-kicad-3d.jpeg",
        alt: "Side-by-side comparison of KiCad 3D render and physical regulator PCB",
        caption: "KiCad 3D render compared against the soldered physical voltage regulator PCB."
      },
      {
        src: "assets/voltage-regulator-pcb-3d-enclosure.jpeg",
        alt: "Voltage regulator PCB housed inside an orange 3D-printed enclosure",
        caption: "Custom 3D-printed enclosure packaging the regulator board for benchtop use."
      },
      {
        src: "assets/milled-copper-pcb-mini.jpeg",
        alt: "Mini fabricated single-layer copper PCB",
        caption: "Companion compact hand-fabricated copper PCB prototype."
      }
    ]
  },
  {
    id: "esp32-digital-oscilloscope",
    featured: false,
    title: "ESP32 DIY Digital Oscilloscope",
    category: "hardware",
    shortDescription:
      "Standalone pocket oscilloscope on ESP32 + 2.4\" ILI9341 TFT with flicker-free sprite rendering, auto-scale, and live FM waveform capture.",
    cover: "assets/esp32-oscilloscope-fm-waveform.jpeg",
    coverAlt: "ESP32 Digital Oscilloscope displaying live waveform from a 93.5 MHz FM source",
    tags: ["ESP32", "C", "ILI9341 TFT", "Signal Processing"],
    github: "https://github.com/ATHARVA316-DEV/ESP32-Digital-Oscilloscope",
    role: "Firmware & Hardware Build",
    timeline: "PlatformIO / Arduino",
    metrics: [
      { label: "Display", value: "2.4\" ILI9341 TFT" },
      { label: "Live Test", value: "93.5 MHz FM Audio" },
      { label: "Controls", value: "Auto-Scale + 4-Btn" },
      { label: "Rendering", value: "Off-Screen Sprites" }
    ],
    caseStudy: {
      problem:
        "Benchtop oscilloscopes aren't portable for quick audio, PWM, or sensor checks away from the electronics lab.",
      solution:
        "Built a standalone pocket scope using an ESP32 and a 2.4\" ILI9341 SPI TFT featuring off-screen sprite buffering, auto-scaling, digital noise filters, and a responsive 4-button UI.",
      process: [
        "Configured high-speed ESP32 ADC sampling paired with off-screen SPI TFT sprites to eliminate screen flicker.",
        "Added 4-button runtime controls for voltage/time divisions, auto-scaling, and digital smoothing filters.",
        "Validated live waveform fidelity against a lab Tektronix TBS 1072B-EDU scope using PWM servos and a 93.5 MHz FM audio source."
      ],
      results: [
        "Smooth, flicker-free real-time waveform plotting in a pocket-sized DIY build.",
        "Successfully captured live audio waveforms and servo PWM signals during bench testing."
      ]
    },
    overview: [
      "A low-cost standalone digital oscilloscope built around an ESP32 microcontroller and a 2.4-inch ILI9341 SPI TFT display. Uses off-screen sprite buffers to deliver smooth, flicker-free real-time waveform plotting.",
      "Controlled through a fast 4-button interface for adjusting voltage/time divisions, enabling auto-scaling, and applying digital pixel/data filters to clean up noisy signals—validated alongside a benchtop Tektronix TBS 1072B-EDU scope."
    ],
    features: [
      "Real-time waveform rendering via SPI off-screen sprites on a 2.4\" ILI9341 display.",
      "Auto-scaling voltage axis plus live time/voltage division adjustment via 4-button keypad.",
      "Built-in digital filtering and live testbench capture of audio waveforms from a 93.5 MHz FM receiver."
    ],
    gallery: [
      {
        src: "assets/esp32-oscilloscope-fm-waveform.jpeg",
        alt: "ESP32 oscilloscope displaying live audio waveform from 93.5 MHz FM source",
        caption: "Live waveform capture on the custom ESP32 2.4\" TFT oscilloscope from a 93.5 MHz FM source."
      },
      {
        src: "assets/esp32-oscilloscope-servo-testbench.jpeg",
        alt: "Multi-ESP32 servo actuator testbench with the custom oscilloscope",
        caption: "Multi-ESP32 and servo PWM testbench monitored with the pocket oscilloscope."
      },
      {
        src: "assets/tektronix-lab-oscilloscope-waveforms.jpeg",
        alt: "Tektronix TBS 1072B-EDU dual-channel lab oscilloscope waveforms",
        caption: "Reference benchtop waveform verification on a Tektronix TBS 1072B-EDU scope."
      }
    ]
  },
  {
    id: "deskbuddy-friday",
    featured: false,
    title: "FRIDAY DeskBuddy — ESP32 Smart Companion",
    category: "hardware",
    shortDescription:
      "Iron Man-inspired ESP32 desktop companion featuring a rotating radial TFT menu, weather station, Pomodoro timer, and engineering toolbox.",
    cover: "assets/deskbuddy-friday-tft-display.jpeg",
    coverAlt: "FRIDAY DeskBuddy ESP32 device showing TFT display interface",
    tags: ["ESP32", "C++", "PlatformIO", "TFT UI"],
    github: "https://github.com/ATHARVA316-DEV/Deskbuddy_friday",
    role: "Embedded UI & Firmware",
    timeline: "Version 1.0 · MIT",
    metrics: [
      { label: "Interface", value: "Radial Arc Menu" },
      { label: "Utilities", value: "Weather & Pomodoro" },
      { label: "Toolbox", value: "Ohm / Divider / RC" },
      { label: "Platform", value: "ESP32 + TFT" }
    ],
    caseStudy: {
      problem:
        "Most DIY desk clocks only display static time and lack practical tools hardware engineers actually reach for at the bench.",
      solution:
        "Designed FRIDAY (DeskBuddy) on ESP32/PlatformIO with a futuristic radial Arc Reactor TFT menu combining focus timers, live weather, system diagnostics, and quick electronics calculators.",
      process: [
        "Built a custom rotating radial TFT menu architecture optimized for low-memory ESP32 rendering.",
        "Implemented modular apps: clock/stopwatch, Pomodoro timer, weather station, calculator, and system health monitor.",
        "Added an Engineering Toolbox covering Ohm's Law, Voltage Divider, and RC Time Constant calculations."
      ],
      results: [
        "Delivered a polished, open-source v1.0 MIT-licensed handheld ESP32 assistant.",
        "Combined everyday productivity and lab utility tools in a single compact screen."
      ]
    },
    overview: [
      "FRIDAY (DeskBuddy) is a handheld ESP32 smart desktop assistant designed around a smooth radial Arc Reactor-style TFT interface. Built with PlatformIO/Arduino in C++, it blends everyday productivity tools with quick electronics calculators.",
      "Includes a digital/analog clock, stopwatch, Pomodoro focus timer, live weather station, system health monitor (RAM/CPU/WiFi uptime), scientific calculator, and an interactive DeskBuddy idle mode."
    ],
    features: [
      "Rotating radial Arc Reactor menu UI built for compact TFT screens.",
      "Engineering Toolbox with Ohm's Law, Voltage Divider, and RC Time Constant calculators.",
      "Live weather station, Pomodoro timer, clock/stopwatch, and system resource monitor."
    ],
    gallery: [
      {
        src: "assets/deskbuddy-friday-tft-display.jpeg",
        alt: "FRIDAY DeskBuddy ESP32 handheld assistant TFT screen",
        caption: "FRIDAY DeskBuddy running on ESP32 with its custom TFT interface."
      }
    ]
  },
  {
    id: "spaceship-smart-home",
    featured: false,
    title: "Spaceship Smart Home Security System",
    category: "hardware",
    shortDescription:
      "Among Us-themed physical smart-home model driven by a non-blocking ESP32 state machine, RFID access, servos, sensors, and WebSocket UI.",
    cover: "assets/among-us-home-automation-model.jpeg",
    coverAlt: "Physical spaceship smart home automation model with sensors and doors",
    tags: ["ESP32", "RFID RC522", "WebSockets", "DHT11 / MQ-135"],
    github: "https://github.com/ATHARVA316-DEV/HOME_AUTOMATION_SYSTEM_AMOUNG_US",
    role: "Firmware & Web Telemetry",
    timeline: "Embedded IoT Build",
    metrics: [
      { label: "Architecture", value: "Non-Blocking millis()" },
      { label: "Access", value: "RC522 RFID + Servo" },
      { label: "Sensing", value: "DHT11 / MQ-135 / IR" },
      { label: "Dashboard", value: "WebSocket Deck Plan" }
    ],
    caseStudy: {
      problem:
        "Beginner IoT builds rely on blocking delay() calls, causing RFID scans, servo doors, intrusion alarms, and web telemetry dashboards to freeze one another.",
      solution:
        "Refactored the entire smart-home firmware around non-blocking millis() state machines inside an interactive physical spaceship model synced with a live WebSocket deck-plan dashboard.",
      process: [
        "Mapped shared SPI bus wiring for RC522 RFID + ILI9341 TFT alongside dual door servos, ultrasonic, IR, DHT11, and MQ-135 sensors.",
        "Implemented independent non-blocking millis() timers for 3-second door locks, buzzer alarms, and sensor polling.",
        "Paired the ESP32 with an interactive WebSocket deck-plan UI and a custom 3D-printed crewmate centerpiece."
      ],
      results: [
        "Simultaneous real-time access control, environmental monitoring, and remote web overrides with zero UI blocking.",
        "Memorable physical showcase demonstrating embedded concurrency cleanly."
      ]
    },
    overview: [
      "An interactive smart-home security prototype housed inside a physical Among Us-inspired spaceship model. The ESP32 firmware is structured strictly around non-blocking millis() state machines so access control, environmental sensing, and WebSocket telemetry run concurrently with zero delay() stalls.",
      "Features RC522 RFID main-door authentication, IR visitor auto-entry, ultrasonic intrusion alarms, DHT11 temperature/humidity sensing, MQ-135 air quality tracking, and an interactive web deck-plan dashboard."
    ],
    features: [
      "Non-blocking millis() FSM coordinating SPI RFID/TFT, dual servo locks, sensors, and WebSockets.",
      "Authorized RFID card unlocks main door servo for 3 seconds with live web status updates.",
      "IR visitor detection, ultrasonic intrusion buzzer/LED alarm, and DHT11 + MQ-135 telemetry.",
      "Paired with a custom 3D-printed crewmate centerpiece fabricated for the physical showcase."
    ],
    gallery: [
      {
        src: "assets/among-us-home-automation-model.jpeg",
        alt: "Spaceship smart home security model prototype",
        caption: "Physical spaceship smart-home security model integrating servos, sensors, and ESP32."
      },
      {
        src: "assets/among-us-3d-printed-figurine.png",
        alt: "3D-printed Among Us crewmate figurine",
        caption: "Custom 3D-printed crewmate figurine made for the smart-home model showcase."
      }
    ]
  },
  {
    id: "action-camera-bionav-slam",
    featured: false,
    title: "Action Camera SLAM & BioNav-SLAM",
    category: "ai",
    shortDescription:
      "Real-time event-driven webcam vision with 32×32 motion grids, MOG2/CSRT tracking, Open3D point clouds, and insect-inspired SLAM.",
    cover: "assets/opencv-hsv-computer-vision.jpeg",
    coverAlt: "OpenCV HSV and saturation real-time computer vision segmentation pipeline",
    tags: ["Python", "OpenCV", "Open3D", "SLAM", "Robotics"],
    github: "https://github.com/ATHARVA316-DEV/action-camera-slam",
    demo: "https://atharva316-dev.github.io/action-camera-slam/",
    secondaryLinks: [
      {
        label: "BioNav-SLAM Simulation Repo",
        url: "https://github.com/ATHARVA316-DEV/BioNav-SLAM-A-Bio-Inspired-Robotic-Navigation-and-SLAM-Simulation"
      }
    ],
    role: "Computer Vision & Simulation",
    timeline: "Live Demo Available",
    metrics: [
      { label: "Motion Grid", value: "32×32 (1,024 Blocks)" },
      { label: "Tracking", value: "MOG2 + CSRT" },
      { label: "Bio-Model", value: "Central Complex CX" },
      { label: "3D Mapping", value: "Open3D Point Cloud" }
    ],
    caseStudy: {
      problem:
        "Processing full-frame video streams densely for robotics navigation wastes compute on static background regions, while biological insects solve mapping with remarkably lightweight neural circuits.",
      solution:
        "Combined an event-driven 32×32 block motion camera pipeline (Action Camera SLAM) with a Central Complex–inspired autonomous foraging and A* mapping simulator (BioNav-SLAM).",
      process: [
        "Partitioned live webcam frames into 1,024 blocks to accumulate motion heatmaps and trigger event-only recording.",
        "Added MOG2 background subtraction, CSRT tracking with velocity estimates, and optional Open3D 3D point clouds.",
        "Modeled a 4-state insect Central Complex FSM in Python storing home vectors and computing A* optimal foraging tours."
      ],
      results: [
        "Real-time webcam motion mapping with interactive live web demo published on GitHub Pages.",
        "Emergent explore → discover → return-home → optimize foraging behavior in BioNav-SLAM."
      ]
    },
    overview: [
      "Two linked robotics perception and mapping projects. Action Camera SLAM splits a live webcam feed into 1,024 blocks (32×32 grid) to trigger event-driven motion heatmaps, MOG2 background subtraction, CSRT object tracking, velocity estimation, and optional Open3D 3D point-cloud visualization.",
      "BioNav-SLAM models an autonomous insect-inspired agent using a simplified Central Complex (CX) path-integration network and a 4-state FSM (EXPLORING, FOUND_FOOD_EXPLORING, RETURNING_HOME, OPTIMAL_FORAGING) paired with A* shortest-path foraging."
    ],
    features: [
      "Event-driven 32×32 motion mosaic with auto-recorded motion clips and real-time FPS telemetry.",
      "MOG2 + CSRT tracking with velocity estimation and interactive Open3D point-cloud depth view.",
      "BioNav-SLAM Central Complex home-vector memory and A* optimal route planning."
    ],
    gallery: [
      {
        src: "assets/opencv-hsv-computer-vision.jpeg",
        alt: "OpenCV HSV saturation vision segmentation",
        caption: "Real-time OpenCV HSV / saturation segmentation feeding into motion and SLAM pipelines."
      }
    ]
  },
  {
    id: "medvision-ai-biosensor",
    featured: false,
    title: "MedVision AI & Optical Biosensor",
    category: "ai",
    shortDescription:
      "Portable multi-disease screening platform (eye, skin, hemoglobin, diabetes) pairing ESP32 optical biosensing with React/Vite + Flask.",
    cover: "assets/esp32-heart-rate-sensor-breadboard.jpeg",
    coverAlt: "ESP32 optical heart rate and SpO2 biosensor breadboard prototype with OLED",
    tags: ["PyTorch", "Flask", "React", "ESP32-CAM", "ONNX"],
    github: "https://github.com/ATHARVA316-DEV/MedVision_Al",
    secondaryLinks: [
      {
        label: "Oculus Repairo Depth Wearable",
        url: "https://github.com/ATHARVA316-DEV/SHIFTLY-HALLOWS-Horcrux2.0"
      }
    ],
    role: "Full-Stack ML & Hardware",
    timeline: "Healthcare + Assistive AI",
    metrics: [
      { label: "Modalities", value: "Eye / Skin / Hb / ECG" },
      { label: "Hardware", value: "ESP32-CAM + PPG" },
      { label: "Models", value: "MobileNet / EfficientNet" },
      { label: "Reports", value: "RAG PDF Export" }
    ],
    caseStudy: {
      problem:
        "Accessible preliminary screening for retinal disease, skin lesions, anemia, and cardiac anomalies is often fragmented across costly, clinic-bound instruments.",
      solution:
        "Engineered a portable React/Vite + Flask screening platform supporting webcam/ESP32-CAM capture, multi-model inference, optical PPG biosensing, and automated RAG-structured PDF reports.",
      process: [
        "Integrated vision classifiers (MobileNetV2, EfficientNet, ResNet) and Scikit-learn risk models behind a Flask REST API.",
        "Prototyped an ESP32 optical pulse/SpO2 biosensor on breadboard with live OLED UI alongside MATLAB ECG DSP filtering.",
        "Extended assistive-health exploration with Oculus Repairo using MiDaS ONNX depth estimation and ESP32 haptic alerts."
      ],
      results: [
        "Unified multi-modality screening dashboard generating printable doctor-ready PDF summaries via jsPDF.",
        "End-to-end hardware-to-cloud prototyping spanning ESP32-CAM, optical sensing, and deep learning."
      ]
    },
    overview: [
      "MedVision AI explores low-cost, portable multi-disease screening using computer vision and optical biosensing—covering eye disease detection (cataract, DR, glaucoma), skin lesion analysis, non-invasive hemoglobin estimation, and diabetes risk assessment with structured PDF reports.",
      "Hardware roots include an ESP32 optical heart-rate/SpO2 sensor breadboard prototype and MATLAB ECG DSP filtering. Related assistive work includes Oculus Repairo (SHIFTLY-HALLOWS-Horcrux2.0), using MiDaS ONNX depth estimation and ESP32/ESP8266 haptic alerts for visually impaired navigation."
    ],
    features: [
      "React + Vite dashboard backed by Python Flask serving MobileNetV2, EfficientNet, ResNet, and Scikit-learn pipelines.",
      "ESP32-CAM capture support and optical pulse/SpO2 breadboard sensing with OLED UI.",
      "Automated doctor-ready RAG-structured reports exported as print-ready PDFs via jsPDF."
    ],
    gallery: [
      {
        src: "assets/esp32-heart-rate-sensor-breadboard.jpeg",
        alt: "ESP32 optical pulse and SpO2 sensor breadboard setup",
        caption: "ESP32 optical heart-rate/SpO2 biosensor breadboard prototype with live OLED prompt."
      },
      {
        src: "assets/matlab-ecg-dsp-filtering.jpeg",
        alt: "MATLAB ECG digital signal processing and FFT filtering plots",
        caption: "Companion MATLAB FFT and multi-band ECG DSP filtering analysis."
      }
    ]
  },
  {
    id: "bootstrap-embedded-stm32",
    featured: false,
    title: "Bootstrap Embedded Suite & STM32 Firmware",
    category: "hardware",
    shortDescription:
      "Collection of Arduino, ESP32, and STM32 Nucleo-F303RE mini-builds including the DigiDog SSD1306 OLED virtual pet.",
    cover: "assets/digidog-oled-virtual-pet.jpeg",
    coverAlt: "DigiDog virtual pet running on an SSD1306 OLED display",
    tags: ["STM32", "ARM Cortex-M4", "ESP32", "Arduino", "OLED"],
    github: "https://github.com/ATHARVA316-DEV/Bootstrap-2026-27",
    role: "Embedded Hardware & Firmware",
    timeline: "Bootstrap 2026–27",
    metrics: [
      { label: "Highlight", value: "DigiDog OLED Pet" },
      { label: "MCU Board", value: "STM32 Nucleo-F303RE" },
      { label: "Core", value: "ARM Cortex-M4" },
      { label: "Focus", value: "Sensors & Displays" }
    ],
    caseStudy: {
      problem:
        "Strong embedded engineering requires fluency across both rapid-prototyping ecosystems (Arduino/ESP32) and lower-level ARM Cortex-M4 peripherals (STM32).",
      solution:
        "Curated a hands-on hardware suite combining interactive I2C OLED builds like DigiDog with bare-metal STM32 Nucleo-F303RE timer, ADC, and GPIO bring-up.",
      process: [
        "Built and animated the DigiDog virtual pet on a 128×64 I2C SSD1306 OLED display.",
        "Configured STM32 Nucleo-F303RE peripherals (timers, ADCs, GPIO) for low-level firmware experimentation.",
        "Documented modular sensor and display builds for rapid reuse and student lab demonstrations."
      ],
      results: [
        "Reusable collection of embedded mini-projects covering sensors, displays, and interactive state logic.",
        "Solid cross-platform command spanning 32-bit ESP32 and ARM Cortex-M4 STM32."
      ]
    },
    overview: [
      "Hands-on embedded experiments created for Bootstrap 2026–27 alongside ARM Cortex-M4 development on the STM32 Nucleo-F303RE board.",
      "Combines interactive display games like DigiDog on an I2C SSD1306 OLED with bare-metal timer, ADC, and peripheral-interfacing exercises on STM32 and ESP32."
    ],
    features: [
      "DigiDog interactive virtual pet driven on a compact SSD1306 I2C OLED display.",
      "STM32 Nucleo-F303RE bare-metal timer, ADC, and GPIO peripheral bring-up.",
      "Modular mini-builds showcasing rapid hardware prototyping with sensors and actuators."
    ],
    gallery: [
      {
        src: "assets/digidog-oled-virtual-pet.jpeg",
        alt: "DigiDog OLED virtual pet prototype",
        caption: "DigiDog interactive OLED virtual pet from the Bootstrap 2026–27 collection."
      },
      {
        src: "assets/stm32-nucleo-f303re-board.jpeg",
        alt: "STM32 Nucleo-F303RE ARM Cortex-M4 development board",
        caption: "STM32 Nucleo-F303RE board used for ARM Cortex-M4 embedded firmware."
      }
    ]
  },
  {
    id: "enterprise-network-gns3",
    featured: false,
    title: "Enterprise Multi-Department Network & DSP Lab",
    category: "hardware",
    shortDescription:
      "Multi-site HQ and branch enterprise topology (VLANs, redundant core switches, ISP WAN, wireless LAN) alongside MATLAB ECG DSP labs.",
    cover: "assets/gns3-enterprise-network-topology.png",
    coverAlt: "Enterprise multi-department HQ and branch network topology diagram",
    tags: ["GNS3", "Networking", "VLANs", "MATLAB", "DSP / FFT"],
    github: "https://github.com/ATHARVA316-DEV/ccn_lab_GNS3",
    role: "Network & Signal Lab",
    timeline: "PESU CCN & DSP Labs",
    metrics: [
      { label: "Sites", value: "HQ + Branch WAN" },
      { label: "Switching", value: "Redundant Core + VLAN" },
      { label: "Wireless", value: "HQ WLC + APs" },
      { label: "DSP Suite", value: "MATLAB ECG FFT" }
    ],
    caseStudy: {
      problem:
        "Multi-department campuses must isolate departmental traffic, provide redundant core routing, and expose shared DMZ services securely across WAN links.",
      solution:
        "Architected a dual-site HQ and branch topology with segmented VLANs (ECE, CSE, AIML, EEE, IT), redundant core switching, firewall/DMZ servers, and wireless LAN control—paired with MATLAB ECG DSP benchmarking.",
      process: [
        "Segmented HQ and branch subnets across departmental VLANs with dedicated DHCP/DNS/Web/Email server farm.",
        "Added redundant distribution/core switching links, firewall isolation, and dual-ISP WAN connectivity.",
        "Ran companion MATLAB FFT and HP/LP/BP/Notch filter comparisons across multi-record ECG signals."
      ],
      results: [
        "End-to-end routed multi-site campus topology with wireless access and centralized services.",
        "Quantified spectral noise attenuation across four classic digital filter classes in MATLAB."
      ]
    },
    overview: [
      "Comprehensive multi-department enterprise network architecture linking a headquarters campus (ECE, CSE, AIML, EEE, IT VLANs, server farm DMZ, firewall, and wireless LAN controller) to a remote branch campus across redundant core switches and dual ISP links.",
      "Paired with academic signal-processing work in MATLAB benchmarking FFT spectra and high-pass, low-pass, bandpass, and notch filter responses across multi-record ECG datasets."
    ],
    features: [
      "HQ and branch multi-VLAN segmentation across ECE, CSE, AIML, EEE, and IT departments.",
      "Redundant distribution/core switching links connecting enterprise firewall, server farm (DHCP/DNS/Web/Email), and ISP cloud.",
      "Companion MATLAB DSP lab analyzing ECG noise removal across HP, LP, BP, and Notch filters."
    ],
    gallery: [
      {
        src: "assets/gns3-enterprise-network-topology.png",
        alt: "Multi-department enterprise network topology",
        caption: "Full HQ + Branch multi-department enterprise network topology with redundant core switching and DMZ servers."
      },
      {
        src: "assets/matlab-ecg-dsp-filtering.jpeg",
        alt: "MATLAB ECG FFT and digital filter benchmarking plots",
        caption: "MATLAB FFT spectral analysis and filter comparison across ECG recordings."
      }
    ]
  }
];

window.LAB_GALLERY = [
  {
    src: "assets/tektronix-lab-oscilloscope-waveforms.jpeg",
    title: "Tektronix TBS 1072B-EDU Scope",
    caption: "Dual-channel benchtop waveform capture, noise inspection, and analog/digital debugging.",
    badge: null
  },
  {
    src: "assets/basys3-xilinx-fpga-board.jpeg",
    title: "Digilent Basys 3 (Artix-7 FPGA)",
    caption: "Real-time RTL synthesis and hardware verification with switches, LEDs, and 7-segment outputs.",
    badge: null
  },
  {
    src: "assets/cadence-virtuoso-45nm-cmos-layout.jpeg",
    title: "45nm Full-Custom CMOS Layout",
    caption: "Transistor-level cell layout in Cadence Virtuoso using g45p1svt / g45n1svt devices.",
    badge: null
  },
  {
    src: "assets/etched-single-layer-pcbs.jpeg",
    title: "Etched Single-Layer Copper PCBs",
    caption: "Hand-fabricated copper boards exported with the KiCad 9 one-click fabrication plugin.",
    badge: null
  },
  {
    src: "assets/ev-offroad-buggy-chassis.jpeg",
    title: "Team Haya Off-Roading EV Buggy",
    caption: "Electric off-road buggy in the workshop during low-voltage and infotainment integration.",
    badge: null
  },
  {
    src: "assets/stm32-nucleo-f303re-board.jpeg",
    title: "STM32 Nucleo-F303RE",
    caption: "ARM Cortex-M4 development board for bare-metal timer, ADC, and peripheral interfacing.",
    badge: null
  },
  {
    src: "assets/matlab-ecg-dsp-filtering.jpeg",
    title: "MATLAB ECG DSP & FFT Lab",
    caption: "Spectral analysis and High-Pass / Low-Pass / Bandpass / Notch filter benchmarking.",
    badge: null
  },
  {
    src: "assets/atharva-pesu-pcb-lab.png",
    title: "PESU PCB Fabrication Lab",
    caption: "Preparing a printed toner-transfer layout mask before etching single-layer PCBs.",
    badge: null
  },
  {
    src: "assets/atharva-robotics-expo-demo.png",
    title: "Industrial Robotics Demo Event",
    caption: "Industrial Franka robot arm demo at a robotics showcase — third-party demo unit, not my build.",
    badge: "Industry Demo · Not My Build"
  }
];
