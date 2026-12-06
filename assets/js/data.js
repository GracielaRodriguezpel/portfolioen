/* ==========================================================================
   PORTFOLIO CONTENT
   Edit this file to update your information. No other file needs to change.
   - To add a project: copy one block inside `projects`, change its `id`
     (used in the URL: project.html?p=<id>) and fill in the fields.
   - Fields left empty ("" or []) are simply not shown.
   - Images live in assets/img/<folder>/. Recommended: JPG, max 1600 px wide.
   ========================================================================== */

window.PORTFOLIO = {
  profile: {
    name: "Graciela Rodríguez Peláez",
    shortName: "Graciela",
    initials: "GR",
    role: "Aerospace Engineer · Propulsion Systems",
    tagline:
      "Strong interest in propulsion systems, R&D, materials and satellites, and in laboratory work and experimental testing.",
    // Put your photo in assets/img/profile.jpg and set the path here.
    // Leave it empty ("") to show the monogram instead.
    photo: "assets/img/profile.jpg",
    location: "", // e.g. "León, Spain". Left empty: not shown.
    nationality: "Spanish",
    // Based on the CV and the opening paragraphs of the cover letter.
    about: [
      "I'm a graduate in Aerospace Engineering from the University of León, where I specialised in aircraft propulsion systems. I'm currently studying the Master's in Aeronautical Engineering at the same university, which will give me the qualifying engineering degree.",
      "I'm especially interested in propulsion systems, R&D, materials and satellites, as well as laboratory work and experimental testing. My goal is to gain more professional experience, learn new software and adapt to different working environments beyond propulsion. I'm motivated to apply my technical training to real engineering projects.",
      "I spent the third year of my degree at the Universidade da Beira Interior in Covilhã (Portugal) on an Erasmus+ scholarship. Working in multilingual and multicultural environments made me very adaptable and helped me learn new languages: besides English, I studied German for five years and I'm currently learning Arabic."
    ],
    interests: [
      "Aeronautical & aerospace engineering",
      "Propulsion & engines",
      "Mechanical engineering & design",
      "CFD & numerical simulation",
      "Testing & validation",
      "Materials & manufacturing",
      "Thermal & electromechanical systems",
      "Production & process engineering"
    ],
    highlights: [
      { value: "Master's", label: "Aeronautical Engineering, ULE · until Feb 2027" },
      { value: "Honours", label: "Matrícula de Honor in Combustion (Master's)" },
      { value: "Erasmus+", label: "Universidade da Beira Interior, Portugal" },
      { value: "C1", label: "Cambridge English · German B1" }
    ]
  },

  contact: {
    email: "gracirguezpelaez@gmail.com",
    linkedin: "https://www.linkedin.com/in/graciela-rodr%C3%ADguez-pel%C3%A1ez",
    linkedinLabel: "linkedin.com/in/graciela-rodríguez-peláez",
    phone: "", // e.g. "+34 669 73 28 84". Left empty: not shown.
    cv: "" // e.g. "assets/cv/Graciela_Rodriguez_CV.pdf". Left empty: no button.
  },

  /* Technical skills: only what is backed by the projects. */
  skills: [
    {
      area: "Simulation & CFD",
      items: ["OpenFOAM", "Mesh convergence (GCI, Richardson)", "Turbulence models: k-ε, k-ω SST", "XFOIL", "XFLR5 (VLM)", "Orbit propagation: Kepler, RK4 / RK45"]
    },
    {
      area: "Propulsion & performance",
      items: ["GasTurb: on/off-design", "Compressor maps, bleed & surge margin", "Electric propulsion: BLDC, ESC, propellers", "Actuator-disc theory"]
    },
    {
      area: "Structures & design",
      items: ["CATIA V5", "AutoCAD", "ANSYS Workbench (ACP, Static Structural)", "Composite laminate analysis", "Tsai–Hill failure criterion"]
    },
    {
      area: "Testing & manufacturing",
      items: ["Test bench design & build", "Instrumentation: load cell, wattmeter, tachometer", "Composite hand lay-up", "Tensile testing"]
    },
    {
      area: "Programming & documents",
      items: ["MATLAB", "Python (SciPy, pandas)", "Excel & VBA macros", "Microsoft Office", "Typst"]
    }
  ],

  /* Soft skills and languages, from the CV. */
  softSkills: ["Assertiveness", "Creativity", "Frustration tolerance", "Teamwork", "Adaptability", "Explaining technical concepts clearly"],
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "C1 · Cambridge English" },
    { name: "German", level: "B1" },
    { name: "Arabic", level: "A1" }
  ],

  education: [
    {
      period: "Sep 2025 — Feb 2027",
      title: "Master's in Aeronautical Engineering",
      place: "University of León (ULE) · León, Spain",
      text: "Qualifying engineering degree. Matrícula de Honor (top distinction) in Combustion."
    },
    {
      period: "Sep 2023 — Jul 2024",
      title: "Erasmus+ mobility programme · Engenharia Aeronáutica",
      place: "Universidade da Beira Interior (UBI) · Covilhã, Portugal",
      text: ""
    },
    {
      period: "Sep 2021 — Jul 2025",
      title: "Bachelor's in Aerospace Engineering",
      place: "University of León (ULE) · León, Spain",
      text: "Specialisation in aircraft engines (propulsion branch). Thesis: Electric propulsion of small UAVs and test bench."
    },
    {
      period: "Feb — Jul 2022",
      title: "Flight simulator course",
      place: "University of León (ULE)",
      text: ""
    }
  ],

  experience: [
    {
      period: "Jan 2026 — Jul 2026",
      title: "Private tutor · Aerospace Engineering subjects",
      place: "Self-employed",
      text: "One-to-one lessons for university students in subjects such as propulsion and thermodynamics: clear explanations, step-by-step problem solving, session planning and study materials adapted to each student."
    },
    {
      period: "Jan 2025 — Jun 2025",
      title: "User support · CRAI-TIC",
      place: "University of León · León, Spain",
      text: "IT support for university users, in contact with SCAYLE (Supercomputing Centre of Castilla y León): solving technical incidents, configuring software on university computers and prioritising requests."
    }
  ],

  /* ------------------------------------------------------------------------
     PROJECTS
     size: "feature" (large card) | "wide" | "normal"
     ------------------------------------------------------------------------ */
  projects: [
    {
      id: "electric-propulsion-test-bench",
      size: "feature",
      title: "Electric propulsion test bench & ducted propeller",
      kicker: "Bachelor's thesis · 2025",
      context: "University of León",
      team: "Individual project",
      sectors: ["Aerospace", "E-mobility", "Testing"],
      cover: "assets/img/tfg/duct-rear.jpg",
      summary:
        "I designed, built and instrumented a low-cost bench to characterise small UAV motor and propeller sets, then built a movable duct to compare free and ducted propellers.",
      objective:
        "Optimise the electric propulsion system of small unmanned aircraft through a theoretical and experimental study. I measured thrust, torque, power and efficiency for several motor and propeller configurations, with and without a duct.",
      role:
        "Individual thesis, supervised by Jesús Gonzalo de Grado. I developed the theoretical model, assembled and wired the bench, built the duct structure, ran every test and analysed the data.",
      method: [
        "Actuator-disc theory for free and ducted propellers. The manufacturer gave no propulsive efficiency, so I estimated it with a least-squares fit.",
        "Bench built around a Mayatech MT10 PRO thrust stand, with a 30 A ESC, a wattmeter (soldered XT60 connections), a laser tachometer and LiPo batteries.",
        "A movable duct made from a 22 cm brass cylinder, mounted on metal rails and wooden supports, so free and ducted runs share the same setup.",
        "Two BLDC motors (A2212 at 1400 Kv and 2200 Kv) and three propellers from 21 to 33 cm. Readings from two instruments were averaged to reduce uncertainty."
      ],
      tools: ["Mayatech MT10 PRO", "BLDC motors & ESC", "Wattmeter", "Laser tachometer", "Excel", "Actuator-disc theory"],
      kpis: [
        { value: "+70 %", label: "propulsive power with the duct (6.1 → 10.4 W)" },
        { value: "0.27 → 0.48", label: "propulsive efficiency, free vs ducted" },
        { value: "≈95 %", label: "measured BLDC motor efficiency" },
        { value: "€335", label: "total hardware budget" }
      ],
      results: [
        "The smallest propeller (21.32 cm) with the lower-Kv motor gave the best propulsive efficiency.",
        "The duct almost doubled propulsive efficiency but cut average thrust by about 10 % (1.34 → 1.21 N). I traced this to the tip gap between blades and duct, a clear input for an integrated duct design.",
        "An oversized propeller burnt an ESC early in testing, which showed in practice why motor and propeller matching matters."
      ],
      chart: {
        title: "Free vs ducted propeller: measured averages",
        note: "Same motor (A2212 1400 Kv) and propeller (Ø 21.32 cm). Bars are scaled per row.",
        legend: ["Free", "Ducted"],
        rows: [
          { label: "Thrust", unit: "N", a: 1.34, b: 1.21 },
          { label: "Propulsive power", unit: "W", a: 6.11, b: 10.39 },
          { label: "Torque", unit: "N·mm", a: 9.92, b: 15.81 },
          { label: "Efficiency", unit: "g/W", a: 6.59, b: 6.31 },
          { label: "Propulsive efficiency", unit: "", a: 0.27, b: 0.48 }
        ]
      },
      gallery: [
        { src: "assets/img/tfg/duct-front.jpg", caption: "Front view: three-blade propeller inside the brass duct." },
        { src: "assets/img/tfg/components.jpg", caption: "Bench components: propeller, thrust stand, 30 A ESC, LiPo battery and wattmeter." },
        { src: "assets/img/tfg/bench-free.jpg", caption: "Free-propeller configuration: thrust stand, ESC, wattmeter and battery." },
        { src: "assets/img/tfg/propulsive-efficiency.jpg", caption: "Propulsive efficiency vs RPM: free propeller (green), ducted (pink) and estimated value (dashed)." }
      ],
      next: "Next steps I proposed: testing in a wind tunnel to obtain thrust and power coefficients, and a CFD study of the propellers to complement the experiments."
    },

    {
      id: "turbofan-gasturb",
      size: "wide",
      title: "Three-spool turbofan: cycle design & off-design",
      kicker: "Master's · 2026",
      context: "University of León",
      team: "Team of 2, with Jaime Villamil García",
      sectors: ["Propulsion", "Gas turbines"],
      cover: "assets/img/gasturb/thrust-maps.jpg",
      coverFit: "contain", // "contain" shows the whole image (good for charts)
      summary:
        "We sized the engine for a four-engine, very large transport aircraft, optimised its design point in GasTurb and checked the flight envelope for compressor surge.",
      objective:
        "Define an engine that meets the cruise (M 0.89, 11 km) and take-off (M 0.3, 1 km) thrust requirements of an aircraft with a 5.49 MN take-off weight, with turbine-entry temperature limited to 1600 K.",
      role: "",
      method: [
        "Mission analysis to set thrust-to-weight (0.45): 617 kN of sea-level thrust and 207 kN at cruise per engine.",
        "Three-spool architecture (Trent 900 class) and iterative optimisation of the cycle and turbine stage counts in GasTurb, with the fan area limited to 11 m².",
        "Parametric studies of bypass ratio, turbine-entry temperature, fan pressure ratios and stage counts against net thrust.",
        "Off-design: operating lines on the LPC, IPC and HPC maps. The IPC reached surge, which we solved with a bleed schedule.",
        "Python thrust maps comparing GasTurb with an empirical thrust-lapse model."
      ],
      tools: ["GasTurb", "Python", "Excel"],
      kpis: [
        { value: "207 kN", label: "net thrust at cruise" },
        { value: "19.37", label: "TSFC, g/(kN·s). Trent 900 reference: 19.82" },
        { value: "47 / 45 / 30 %", label: "LPC / IPC / HPC surge margin at take-off" },
        { value: "up to 64 %", label: "error of the empirical model at cruise" }
      ],
      results: [
        "Design point: BPR 4.0 and a fan diameter of 3.74 m, slightly above current engines, consistent with an aircraft larger than the A380.",
        "Bleed (30 % flow, valves between 50 % and 80 % corrected speed) moved all operating lines away from surge.",
        "The empirical thrust-lapse model lost accuracy with altitude, so a proper cycle model is needed for design work."
      ],
      gallery: [
        { src: "assets/img/gasturb/architecture.jpg", caption: "Engine configuration in GasTurb, with the fan area constraint." },
        { src: "assets/img/gasturb/ipc-map.jpg", caption: "IPC map: operating lines close to surge before adding bleed." },
        { src: "assets/img/gasturb/lpc-map.jpg", caption: "LPC map with take-off and cruise operating lines." },
        { src: "assets/img/gasturb/fpr.jpg", caption: "Net thrust vs outer fan pressure ratio: an optimum exists." },
        { src: "assets/img/gasturb/thrust-mach.jpg", caption: "Net thrust vs Mach number at several altitudes." }
      ],
      next: ""
    },

    {
      id: "cfd-numerical-aerodynamics",
      size: "normal",
      title: "CFD & numerical aerodynamics",
      kicker: "Computational Fluid Dynamics · 2026",
      context: "University of León",
      team: "Individual work",
      sectors: ["CFD", "Aerodynamics"],
      cover: "assets/img/cfd/vortex-street.jpg",
      summary:
        "Seven studies, from my own MATLAB codes to transient OpenFOAM simulations, each one verified against reference data.",
      objective:
        "Build and verify numerical tools for aerodynamics, and learn to judge a CFD result through its mesh, wall treatment, convergence and validation.",
      role: "Individual coursework: codes, simulations, post-processing and report.",
      method: [
        "MATLAB: a Hess–Smith panel method (160 panels) and a Multhopp lifting-line code, validated against XFOIL and reference data.",
        "XFLR5: vortex-lattice analysis of a wing and tail configuration with NACA 2412 and 0016 sections.",
        "OpenFOAM: Low- vs High-Reynolds wall treatment (y+ ≈ 1 vs 30, k-ε with wall functions), reproducing the law of the wall.",
        "Mesh convergence study on three grids (r = 2): order of convergence, Richardson extrapolation and GCI.",
        "Transient flow past a cylinder at Re = 700 with k-ω SST: pressure distribution, drag and lift histories and Strouhal number."
      ],
      tools: ["OpenFOAM", "MATLAB", "XFOIL", "XFLR5", "Excel"],
      kpis: [
        { value: "0.17 %", label: "Multhopp code error vs reference" },
        { value: "Cd ≈ 1.05", label: "cylinder drag. Literature: 1.0–1.2" },
        { value: "St = 0.23", label: "Strouhal number. Literature: ≈ 0.21" },
        { value: "p = 3", label: "observed order of convergence" }
      ],
      results: [
        "The cylinder case captures the von Kármán vortex street: lift oscillates around zero once shedding starts, and drag settles around 1.05.",
        "The mesh study showed why the coarse grid was unusable (Cd ≈ 9.5) and quantified the discretisation error with GCI."
      ],
      gallery: [
        { src: "assets/img/cfd/u-mean.jpg", caption: "Time-averaged velocity field behind the cylinder (t = 81.4 s)." },
        { src: "assets/img/cfd/cl-transient.jpg", caption: "Lift coefficient over time: periodic oscillation from vortex shedding." },
        { src: "assets/img/cfd/mesh-cd.jpg", caption: "Drag coefficient over time for the coarse, medium and fine meshes." },
        { src: "assets/img/cfd/xflr5-wing.jpg", caption: "XFLR5 vortex-lattice model of the wing and tail." }
      ],
      next: ""
    },

    {
      id: "composite-fuselage",
      size: "normal",
      title: "Composite fuselage section: sizing, FEA & testing",
      kicker: "Erasmus+ · 2024",
      context: "Universidade da Beira Interior · Aerospace Structures II",
      team: "Team of 3, with Raquel Fernández Serrano and Jefferson Patrick Tavares Cardoso",
      sectors: ["Structures", "Materials", "Manufacturing"],
      cover: "assets/img/composites/cover.jpg",
      summary:
        "We sized a stiffened composite fuselage section for minimum mass and cost, checked it with finite elements, then made and tested carbon/epoxy specimens.",
      objective:
        "Size the skins and stringers of a fuselage section under combined shear, bending and torsion, minimising mass and cost under Tsai–Hill failure constraints. Then compare the analytical, numerical and experimental results.",
      role: "",
      method: [
        "Structural idealisation with 12 booms, laminate stiffness matrices and Tsai–Hill plus maximum-stress checks.",
        "CATIA V5 geometry. ANSYS Workbench: ACP (Pre) for plies, stack-ups and orientations, and Static Structural with the composite failure tool.",
        "Hand lay-up of a 13-ply carbon/epoxy laminate (0° and 45°), cured at room temperature, with bonded aluminium tabs.",
        "Tensile tests of three specimens on a Shimadzu AG-1C (50 kN load cell, 1 mm/min)."
      ],
      tools: ["CATIA V5", "ANSYS ACP", "ANSYS Static Structural", "Excel", "Shimadzu AG-1C"],
      kpis: [
        { value: "10.7 kg", label: "optimised section mass" },
        { value: "13 plies", label: "carbon/epoxy skins, plus 8-ply glass/epoxy stringers" },
        { value: "28.6–34.4 kN", label: "failure loads of the three specimens" }
      ],
      results: [
        "The FEA showed stress concentrations around the window cut-outs and in the upper skin, the areas to reinforce first.",
        "The specimens behaved linearly up to a sudden brittle failure, the typical response of a carbon/epoxy laminate."
      ],
      gallery: [
        { src: "assets/img/composites/ansys-stress.jpg", caption: "ANSYS: total deformation and maximum principal stress of the section." },
        { src: "assets/img/composites/catia.jpg", caption: "Fuselage section modelled in CATIA V5." },
        { src: "assets/img/composites/laminate.jpg", caption: "Carbon fibre fabric cut at 45° for the lay-up." },
        { src: "assets/img/composites/machine.jpg", caption: "Shimadzu AG-1C universal testing machine." },
        { src: "assets/img/composites/broken.jpg", caption: "Specimens after failure." },
        { src: "assets/img/composites/force-disp.jpg", caption: "Force vs displacement for the three specimens." }
      ],
      next: ""
    },

    {
      id: "orbit-propagation",
      size: "normal",
      title: "Satellite orbit propagation in Python",
      kicker: "Master's · 2026",
      context: "University of León · Flight Simulators",
      team: "Individual project",
      sectors: ["Space", "Numerical methods"],
      cover: "assets/img/orbital/orbit-b.jpg",
      coverFit: "contain",
      summary:
        "I built analytical and numerical orbit propagators in Python for two satellites, one nearly circular and one highly eccentric, and compared their accuracy, energy conservation and computational cost.",
      objective:
        "Starting from two initial state vectors, obtain the orbital elements and propagate each satellite's position and velocity over time. Then compare Kepler-based analytical methods with numerical integrators, with and without the J2 perturbation caused by Earth's oblateness.",
      role: "Individual coursework: code, verification and report.",
      method: [
        "Orbital elements (h, e, i, Ω, ω, θ) and true, eccentric and mean anomalies from the state vectors, verified by solving the inverse problem.",
        "Newton solver for Kepler's equation, validated on 400 cases (e from 0.1 to 0.8, 50 mean anomalies each).",
        "Two analytical propagators: one based on the eccentric anomaly, including the J2 drift of the node and the perigee, and one based on Lagrange f and g coefficients with the universal Kepler equation.",
        "Numerical propagators over 10 orbital periods: the two-body equation in first-order form, my own RK4 (h = 100, 50 and 10 s) and SciPy's adaptive RK45.",
        "Comparison of position and velocity errors against the analytical reference, specific-energy drift, and number of function evaluations."
      ],
      tools: ["Python", "SciPy", "pandas"],
      kpis: [
        { value: "≈10⁻⁹ m", label: "position error when recovering the initial state" },
        { value: "3–5", label: "Newton iterations to converge, in all 400 validation cases" },
        { value: "9× fewer", label: "function evaluations with RK45 than RK4 (h = 10 s) on the eccentric orbit" },
        { value: "e = 0.74", label: "eccentricity of the most demanding orbit (vs 0.10)" }
      ],
      results: [
        "With J2 = 0, both analytical propagators agree to within 10⁻¹⁰. With J2 included, the eccentric-anomaly method captures node regression and perigee advance, which the Lagrange method ignores.",
        "On the near-circular orbit the RK4 error oscillates without growing. On the eccentric orbit it builds up over time, and energy errors concentrate at each perigee pass.",
        "RK45 shortens its step only near perigee: 18,878 evaluations against 172,704 for RK4 at h = 10 s, with comparable accuracy. That makes it the most efficient propagator in both cases."
      ],
      gallery: [
        { src: "assets/img/orbital/orbit-a.jpg", caption: "Satellite A (e = 0.10) propagated with RK45 and RK4." },
        { src: "assets/img/orbital/error-b.jpg", caption: "Satellite B: position and velocity error of RK4 and RK45 against the analytical Lagrange propagator over 10 periods." },
        { src: "assets/img/orbital/energy-b.jpg", caption: "Satellite B: specific-energy drift, with spikes at each perigee pass." },
        { src: "assets/img/orbital/efficiency-b.jpg", caption: "Satellite B: function evaluations needed by each propagator." }
      ],
      next: ""
    }
  ],

  /* Smaller works shown as a compact list. */
  otherWork: [
    {
      title: "Turbine blade design tool",
      meta: "Turbomachinery · 2024/25 · Team of 6",
      text: "An Excel and VBA tool for axial turbine stages: velocity triangles with losses, blade angles and NACA blade sections at hub and tip, with macros that validate inputs."
    },
    {
      title: "Flight performance & ISA model",
      meta: "Universidade da Beira Interior · 2023/24 · Individual",
      text: "Standard atmosphere and propulsive models to compare the level-flight performance of a turbojet aircraft (CA-27 Sabre) and a piston-propeller aircraft (Cessna 185)."
    }
  ]
};
