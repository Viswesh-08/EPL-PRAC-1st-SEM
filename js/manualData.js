// Complete structured data from RAJALAKSHMI ENGINEERING COLLEGE, EEE DEPT.
// ENGINEERING PRACTICES LABORATORY MANUAL (GE23123) — Experiments 1 to 5

window.MANUAL_DATA = {
  1: {
    id: 1,
    shortName: "House Wiring",
    title: "EXP. 1: Residential House Wiring Using Switches, Fuse, Indicator, Lamp & Energy Meter",
    aim: "To implement residential house wiring using switches, fuse, indicator, lamp and energy meter.",
    tools: "Wireman's tool kit – 1 No.",
    apparatus: [
      { sno: 1, name: "Switch", range: "SPST, 5A", qty: "3 Nos." },
      { sno: 2, name: "Incandescent lamp", range: "40W", qty: "2 Nos." },
      { sno: 3, name: "Lamp Holder", range: "-", qty: "2 Nos." },
      { sno: 4, name: "Indicator", range: "-", qty: "1 No." },
      { sno: 5, name: "Socket (3-pin)", range: "10A", qty: "1 No." },
      { sno: 6, name: "Wires", range: "-", qty: "As per required" },
      { sno: 7, name: "Energy meter", range: "300V, 16A, 750 rev/kWh, 50Hz", qty: "1 No." }
    ],
    theory: [
      "Conductors, switches, and accessories must carry the maximum load current safely using copper or aluminum conductors.",
      "Power sub-circuits should be kept separate from lighting and fan sub-circuits on the distribution system.",
      "Wires pass neatly through PVC/steel conduit pipes and junction boxes without twisting or crossing.",
      "A switch (always connected on the Phase/live wire) makes or breaks the circuit cleanly. The fuse protects against fault or overload currents.",
      "The single-phase Energy Meter has a Current Coil (C1–C2) in series with the Phase and a Pressure/Voltage Coil (P1–P2) across Phase and Neutral to measure kWh energy consumed (750 rev/kWh)."
    ],
    procedure: [
      "Study the given residential wiring diagram and circuit diagram.",
      "Mark the location points for the energy meter, fuse box, switchboard, junction box, and lamp holders on the wooden board.",
      "Draw the layout lines for conduit/wiring on the wooden board.",
      "Place the wires neatly along the lines through PVC pipes, clamps, and junction box without crossing.",
      "Fix the bulb holders (L1, L2), switches (S1, S2, S3), indicator (I), and 3-pin socket at the marked positions.",
      "Connect the energy meter (C1/P1, C2, N/P2) and fuse carrier on the Phase line as per the circuit diagram.",
      "Switch ON the 1φ 230V, 50Hz AC supply.",
      "Test the working of Lamps L1, L2, Indicator, 3-pin Socket, and verify energy meter disc rotation."
    ],
    safety: [
      "Always connect switches and fuse on the Phase (live) conductor, never on the Neutral.",
      "Remove the fuse carrier before modifying any wiring connections.",
      "Stand on a dry rubber mat or wooden board and use PVC-insulated tools."
    ],
    viva: [
      { q: "What is the purpose of neutral in the circuit?", a: "Neutral provides the return path for alternating current back to the supply source and keeps the circuit at zero reference potential." },
      { q: "What kind of supply is given to the circuit?", a: "Single-phase (1φ), 230V, 50Hz AC supply." },
      { q: "What is the purpose of fuse in a circuit?", a: "It protects the circuit and appliances from over-current and short-circuit faults by melting and breaking the live Phase line." },
      { q: "What is series and parallel connection of components?", a: "In series, components share the same current (like Fuse and Current Coil C1–C2). In parallel, components share the same voltage (230V across L1, L2, Indicator, and Socket)." }
    ],
    tableColumns: ["S.No", "Switch S1 (L1)", "Switch S2 (L2)", "Switch S3 (Ind & Socket)", "Total Power (W)", "Current (A)", "Meter Disc (RPM)"],
    wires: [
      { id: "w1", from: "sup_p", to: "fuse_in", color: "#ef4444", label: "Supply P → Fuse In", instruction: "Connect 230V AC Phase (P) to the Fuse input terminal (protection comes first on Phase)." },
      { id: "w2", from: "fuse_out", to: "em_c1", color: "#ef4444", label: "Fuse Out → Meter C1/P1", instruction: "Connect Fuse output to Energy Meter Phase In (C1 & P1 shorted internally)." },
      { id: "w3", from: "sup_n", to: "em_nin", color: "#94a3b8", label: "Supply N → Meter N/P2", instruction: "Connect 230V AC Neutral (N) directly to Energy Meter Neutral In (N / P2)." },
      { id: "w4", from: "em_c2", to: "s1_in", color: "#ef4444", label: "Meter C2 → Switch S1 In", instruction: "Run outgoing Phase from Energy Meter (C2) through PVC conduit to Switch S1 input." },
      { id: "w5", from: "s1_in", to: "s2_in", color: "#ef4444", label: "S1 In → S2 In (Loop)", instruction: "Loop live Phase from Switch S1 input terminal to Switch S2 input terminal inside the switch box." },
      { id: "w6", from: "s2_in", to: "s3_in", color: "#ef4444", label: "S2 In → S3 In (Loop)", instruction: "Loop live Phase from Switch S2 input terminal to Switch S3 input terminal." },
      { id: "w7", from: "s1_out", to: "l1_p", color: "#38bdf8", label: "S1 Out → Lamp 1 (L1)", instruction: "Route switched Phase from S1 output through the Junction Box up to Lamp 1 (L1)." },
      { id: "w8", from: "s2_out", to: "l2_p", color: "#38bdf8", label: "S2 Out → Lamp 2 (L2)", instruction: "Route switched Phase from S2 output through the Junction Box right to Lamp 2 (L2)." },
      { id: "w9", from: "s3_out", to: "ind_p", color: "#38bdf8", label: "S3 Out → Indicator (I)", instruction: "Connect Switch S3 output to the Neon Indicator (I) Phase terminal." },
      { id: "w10", from: "ind_p", to: "soc_p", color: "#38bdf8", label: "Indicator → Socket P", instruction: "Tap switched Phase in parallel from Indicator to the right-side Phase pin (P) of the 3-Pin Socket." },
      { id: "w11", from: "em_nout", to: "l1_n", color: "#94a3b8", label: "Meter N Out → Lamp 1 N", instruction: "Run Neutral return from Energy Meter N-Out through the Junction Box to Lamp 1 Neutral." },
      { id: "w12", from: "l1_n", to: "l2_n", color: "#94a3b8", label: "Lamp 1 N → Lamp 2 N", instruction: "Continue the Neutral bus from Lamp 1 Neutral to Lamp 2 Neutral inside the Junction Box." },
      { id: "w13", from: "em_nout", to: "ind_n", color: "#94a3b8", label: "Meter N Out → Indicator N", instruction: "Bring Neutral wire down into the Switch Box to the Indicator (I) Neutral terminal." },
      { id: "w14", from: "ind_n", to: "soc_n", color: "#94a3b8", label: "Indicator N → Socket N", instruction: "Loop Neutral from Indicator to the left-side Neutral pin (N) of the 3-Pin Socket." },
      { id: "w15", from: "earth_bus", to: "soc_e", color: "#22c55e", label: "Earth → Socket E", instruction: "Connect Green Earth wire from the Earth terminal to the top thick Earth pin (E) of the 3-Pin Socket." }
    ],
    getSchematicSVG: function () {
      return `
      <svg viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="230" fill="#0b1017"/>
        <!-- Labels -->
        <text x="12" y="28" fill="#ef4444" font-size="11" font-weight="bold">P (230V)</text>
        <text x="12" y="198" fill="#94a3b8" font-size="11" font-weight="bold">N (50Hz)</text>
        <!-- Fuse -->
        <rect x="64" y="16" width="34" height="14" rx="2" fill="#1e293b" stroke="#f0b44c" stroke-width="1.5"/>
        <text x="70" y="12" fill="#f0b44c" font-size="9">FUSE</text>
        <!-- Energy Meter -->
        <rect x="112" y="10" width="66" height="196" rx="4" fill="none" stroke="#64748b" stroke-dasharray="4 2"/>
        <text x="117" y="220" fill="#cbd5e1" font-size="9">Energy Meter</text>
        <text x="116" y="42" fill="#94a3b8" font-size="8">C1/P1</text>
        <text x="158" y="42" fill="#94a3b8" font-size="8">C2</text>
        <text x="116" y="184" fill="#94a3b8" font-size="8">P2/N</text>
        <path d="M135,24 q5,-8 10,0 q5,-8 10,0" fill="none" stroke="#f0b44c" stroke-width="1.5"/>
        <path d="M128,70 q-8,5 0,10 q-8,5 0,10 q-8,5 0,10" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
        <!-- Switches -->
        <text x="206" y="45" fill="#f0b44c" font-size="10">S1</text>
        <text x="262" y="45" fill="#f0b44c" font-size="10">S2</text>
        <text x="318" y="45" fill="#f0b44c" font-size="10">S3</text>
        <!-- Lamps, Indicator, Socket -->
        <circle cx="215" cy="122" r="14" fill="#1e293b" stroke="#f0b44c" stroke-width="1.5"/>
        <text x="208" y="126" fill="#fff" font-size="10">L1</text>
        <circle cx="271" cy="122" r="14" fill="#1e293b" stroke="#f0b44c" stroke-width="1.5"/>
        <text x="264" y="126" fill="#fff" font-size="10">L2</text>
        <circle cx="326" cy="122" r="11" fill="#1e293b" stroke="#ef4444" stroke-width="1.5"/>
        <text x="323" y="126" fill="#fff" font-size="10">I</text>
        <rect x="355" y="102" width="44" height="46" rx="5" fill="#1e293b" stroke="#22c55e" stroke-width="1.5"/>
        <circle cx="377" cy="113" r="3.5" fill="#22c55e"/>
        <circle cx="367" cy="131" r="3" fill="#94a3b8"/>
        <circle cx="387" cy="131" r="3" fill="#ef4444"/>
        <text x="360" y="160" fill="#cbd5e1" font-size="9">Socket</text>
        <!-- Interactive Wire Paths -->
        <g id="svg-wires">
          <path data-wire="w1" d="M26,23 L64,23" stroke="#ef4444" stroke-width="2.5" fill="none"/>
          <path data-wire="w2" d="M98,23 L122,23" stroke="#ef4444" stroke-width="2.5" fill="none"/>
          <path data-wire="w3" d="M26,194 L122,194" stroke="#94a3b8" stroke-width="2.5" fill="none"/>
          <path data-wire="w4" d="M168,23 L215,23 L215,52" stroke="#ef4444" stroke-width="2.5" fill="none"/>
          <path data-wire="w5" d="M215,23 L271,23 L271,52" stroke="#ef4444" stroke-width="2.5" fill="none"/>
          <path data-wire="w6" d="M271,23 L326,23 L326,52" stroke="#ef4444" stroke-width="2.5" fill="none"/>
          <path data-wire="w7" d="M215,58 L215,108" stroke="#38bdf8" stroke-width="2.5" fill="none"/>
          <path data-wire="w8" d="M271,58 L271,108" stroke="#38bdf8" stroke-width="2.5" fill="none"/>
          <path data-wire="w9" d="M326,58 L326,111" stroke="#38bdf8" stroke-width="2.5" fill="none"/>
          <path data-wire="w10" d="M326,82 L387,82 L387,128" stroke="#38bdf8" stroke-width="2.5" fill="none"/>
          <path data-wire="w11" d="M168,194 L215,194 L215,136" stroke="#94a3b8" stroke-width="2.5" fill="none"/>
          <path data-wire="w12" d="M215,194 L271,194 L271,136" stroke="#94a3b8" stroke-width="2.5" fill="none"/>
          <path data-wire="w13" d="M271,194 L326,194 L326,133" stroke="#94a3b8" stroke-width="2.5" fill="none"/>
          <path data-wire="w14" d="M326,194 L367,194 L367,134" stroke="#94a3b8" stroke-width="2.5" fill="none"/>
          <path data-wire="w15" d="M377,110 L377,72 L404,72" stroke="#22c55e" stroke-width="2.5" fill="none"/>
        </g>
        <text x="394" y="66" fill="#22c55e" font-size="9">E</text>
      </svg>`;
    }
  },

  2: {
    id: 2,
    shortName: "Fluorescent Lamp",
    title: "EXP. 2: Fluorescent Lamp Wiring",
    aim: "To make connections of a fluorescent lamp wiring and to study the accessories of the same.",
    tools: "Wireman's tool kit – 1 No.",
    apparatus: [
      { sno: 1, name: "Fluorescent Lamp fixture", range: "4 ft", qty: "1 No." },
      { sno: 2, name: "Fluorescent lamp (tube)", range: "40W", qty: "1 No." },
      { sno: 3, name: "Choke (Ballast)", range: "40W, 230V", qty: "1 No." },
      { sno: 4, name: "Starter", range: "Glow type", qty: "1 No." },
      { sno: 5, name: "Connecting wires & Switch", range: "SPST", qty: "As required" }
    ],
    theory: [
      "The fluorescent tube contains low-pressure mercury vapor and argon gas (2.5 mm pressure) with tungsten electrodes coated in electron-emitting oxide at both ends and a phosphor coating inside.",
      "When switched ON, 230V causes an argon glow discharge inside the starter bulb, heating its bimetallic strip so the contacts bend and close.",
      "Once closed, current flows in series through Choke → Filament 1 → Starter → Filament 2 → Neutral, pre-heating both tube filaments.",
      "As the starter glow stops, the bimetallic strip cools and snaps open suddenly. By Lenz's Law, the choke induces a ~1000V high-voltage kick across the tube ends, ionizing the gas to strike the arc.",
      "After ignition, the choke acts as a current-limiting ballast and drops voltage across the tube to steady operating conditions (~110V)."
    ],
    procedure: [
      "Give the connections strictly as per the circuit diagram.",
      "Fix the tube holders, 40W choke, and starter socket onto the 4 ft fluorescent fixture.",
      "Connect the Phase (P) wire through the Switch to the Choke, and from the Choke to one end of the tube.",
      "Connect the Starter in series across the inner pins of the two tube filaments.",
      "Connect the Neutral (N) wire directly to the outer pin of the second tube end.",
      "Switch ON the supply, observe the starter blink, filament pre-heat, and steady fluorescent lighting."
    ],
    safety: [
      "Handle the 4 ft glass tube carefully; it contains low-pressure mercury vapor.",
      "Ensure the choke (ballast) is connected on the Phase side via the switch.",
      "Verify tight seating of tube pins in rotary holders before switching ON."
    ],
    viva: [
      { q: "What are the gases filled in the fluorescent tube?", a: "Low-pressure mercury vapor and argon gas (at ~2.5 mm Hg pressure)." },
      { q: "What is the use of choke?", a: "1) Generates a ~1000V inductive voltage surge to start the discharge, and 2) Limits and stabilizes tube current during normal operation." },
      { q: "Why is starter used in fluorescent tube?", a: "It pre-heats the tube filaments when closed and then suddenly breaks the circuit to trigger the choke's high-voltage kick." },
      { q: "Will the tube light glow if the starter is removed after the tube light is on?", a: "Yes! The starter is only needed during ignition. Once the arc is established, removing the starter does not turn off the tube." },
      { q: "What is the material used for coating the tube light?", a: "Phosphor powder inside the glass wall, which converts ultraviolet radiation into visible white light." }
    ],
    tableColumns: ["S.No", "Switch Position", "Starter State", "Lamp Condition"],
    wires: [
      { id: "w1", from: "sup_p", to: "sw_in", color: "#ef4444", label: "Supply P → Switch In", instruction: "Connect 230V AC Phase (P) to the SPST Switch input terminal." },
      { id: "w2", from: "sw_out", to: "chk_in", color: "#ef4444", label: "Switch Out → Choke In", instruction: "Connect Switch output to the 40W, 230V Choke (Ballast) input terminal." },
      { id: "w3", from: "chk_out", to: "f1_a", color: "#38bdf8", label: "Choke Out → Tube Left Pin A", instruction: "Connect Choke output to the Left Filament outer pin of the 4 ft tube." },
      { id: "w4", from: "f1_b", to: "st_1", color: "#f59e0b", label: "Tube Left Pin B → Starter 1", instruction: "Connect the Left Filament inner pin to Terminal 1 of the Starter." },
      { id: "w5", from: "st_2", to: "f2_b", color: "#f59e0b", label: "Starter 2 → Tube Right Pin B", instruction: "Connect Terminal 2 of the Starter to the Right Filament inner pin." },
      { id: "w6", from: "f2_a", to: "sup_n", color: "#94a3b8", label: "Tube Right Pin A → Supply N", instruction: "Connect the Right Filament outer pin directly to AC Neutral (N)." }
    ],
    getSchematicSVG: function () {
      return `
      <svg viewBox="0 0 420 215" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="215" fill="#0b1017"/>
        <!-- Starter -->
        <circle cx="210" cy="34" r="14" fill="#1e293b" stroke="#f59e0b" stroke-width="1.8"/>
        <line x1="205" y1="26" x2="205" y2="42" stroke="#f59e0b" stroke-width="2"/>
        <line x1="215" y1="26" x2="215" y2="42" stroke="#f59e0b" stroke-width="2"/>
        <text x="192" y="14" fill="#f59e0b" font-size="10" font-weight="bold">STARTER</text>
        <!-- Tube -->
        <rect x="82" y="76" width="256" height="28" rx="6" fill="#172030" stroke="#cbd5e1" stroke-width="1.8"/>
        <text x="155" y="94" fill="#e2e8f0" font-size="10" font-weight="bold">40W Fluorescent Tube</text>
        <path d="M90,82 q6,8 0,16" stroke="#fb923c" stroke-width="2" fill="none"/>
        <path d="M330,82 q-6,8 0,16" stroke="#fb923c" stroke-width="2" fill="none"/>
        <!-- Choke -->
        <path d="M90,145 q6,-10 12,0 q6,-10 12,0 q6,-10 12,0 q6,-10 12,0 q6,-10 12,0" stroke="#38bdf8" stroke-width="2" fill="none"/>
        <line x1="90" y1="133" x2="150" y2="133" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 2"/>
        <text x="86" y="162" fill="#38bdf8" font-size="9.5">Choke (40W, 230V)</text>
        <!-- Switch & Supply -->
        <text x="166" y="178" fill="#f0b44c" font-size="9.5">Switch</text>
        <text x="172" y="206" fill="#ef4444" font-size="10" font-weight="bold">P (230V)</text>
        <text x="260" y="206" fill="#94a3b8" font-size="10" font-weight="bold">N (50Hz)</text>
        <g id="svg-wires">
          <path data-wire="w1" d="M192,193 L192,166" stroke="#ef4444" stroke-width="2.5" fill="none"/>
          <path data-wire="w2" d="M192,155 L178,145 L150,145" stroke="#ef4444" stroke-width="2.5" fill="none"/>
          <path data-wire="w3" d="M90,145 L62,145 L62,98 L82,98" stroke="#38bdf8" stroke-width="2.5" fill="none"/>
          <path data-wire="w4" d="M82,82 L62,82 L62,34 L196,34" stroke="#f59e0b" stroke-width="2.5" fill="none"/>
          <path data-wire="w5" d="M224,34 L358,34 L358,82 L338,82" stroke="#f59e0b" stroke-width="2.5" fill="none"/>
          <path data-wire="w6" d="M338,98 L358,98 L358,145 L270,145 L270,193" stroke="#94a3b8" stroke-width="2.5" fill="none"/>
        </g>
      </svg>`;
    }
  },

  3: {
    id: 3,
    shortName: "Staircase Wiring",
    title: "EXP. 3: Staircase Wiring",
    aim: "To control a single lamp from two different places.",
    tools: "Wireman's tool kit – 1 No.",
    apparatus: [
      { sno: 1, name: "Incandescent Lamp", range: "230V, 40W", qty: "1 No." },
      { sno: 2, name: "Lamp holder", range: "-", qty: "1 No." },
      { sno: 3, name: "Two-way switches (SPDT)", range: "230V, 5A", qty: "2 Nos." },
      { sno: 4, name: "Connecting Wires", range: "-", qty: "As required" }
    ],
    theory: [
      "A two-way (SPDT) switch has 3 terminals: one Common pole (2) and two throw terminals (1 and 3).",
      "Switch 1 is installed at the bottom of the stairs, and Switch 2 is installed at the top of the stairs (or two opposite corners of a bedroom/corridor).",
      "AC Phase (P) is fed to Common terminal (2) of Switch 1. Terminals (1) and (3) are connected via two traveler wires to (1') and (3') of Switch 2.",
      "Common terminal (2') of Switch 2 feeds the Lamp, whose other terminal returns to Neutral (N).",
      "The lamp turns ON whenever both switches select matching traveler paths (1–1' or 3–3') and turns OFF when mismatched (1–3' or 3–1'), allowing either switch to toggle the lamp independently."
    ],
    procedure: [
      "Give the connections strictly as per the staircase wiring circuit diagram.",
      "Connect AC Phase (P) to the Common terminal (2) of Two-way Switch 1.",
      "Connect traveler wires between terminal 1 → 1' and terminal 3 → 3' of Switch 1 and Switch 2.",
      "Connect Common terminal (2') of Switch 2 to one terminal of the 40W lamp, and the other lamp terminal to Neutral (N).",
      "Verify all connections, switch ON the 230V supply, and test all 4 combinations of S1 and S2."
    ],
    safety: [
      "Verify that Phase enters Common terminal 2 so the switch does not switch Neutral.",
      "Ensure traveler wires (1–1' and 3–3') do not touch inside the switch back-box."
    ],
    viva: [
      { q: "What is the type of switch used in this experiment?", a: "Two-way switch (SPDT — Single Pole Double Throw), rated 230V, 5A." },
      { q: "What are the applications?", a: "Staircases, long corridors, bedrooms (switch near door and near bed), and godowns/tunnels." },
      { q: "What is the difference between 1-way and 2-way switch?", a: "A 1-way (SPST) switch has 2 terminals (make/break one path). A 2-way (SPDT) switch has 3 terminals (diverts one common terminal between two paths)." },
      { q: "What is staircase wiring?", a: "A wiring arrangement using two 2-way switches to control a single lamp independently from two separate locations." },
      { q: "What is meant by incandescent lamp?", a: "A lamp that produces light by passing electric current through a thin tungsten filament until it glows white-hot." }
    ],
    tableColumns: ["S.No", "Switch S1 Position", "Switch S2 Position", "Active Path", "Condition of Lamp"],
    wires: [
      { id: "w1", from: "sup_p", to: "s1_2", color: "#ef4444", label: "Supply P → Switch 1 Common (2)", instruction: "Connect 230V AC Phase (P) to the Common terminal (2) of Two-way Switch 1." },
      { id: "w2", from: "s1_1", to: "s2_1", color: "#38bdf8", label: "S1 (1) → S2 (1') Traveler 1", instruction: "Connect top throw terminal (1) of Switch 1 to top throw terminal (1') of Switch 2." },
      { id: "w3", from: "s1_3", to: "s2_3", color: "#f59e0b", label: "S1 (3) → S2 (3') Traveler 2", instruction: "Connect bottom throw terminal (3) of Switch 1 to bottom throw terminal (3') of Switch 2." },
      { id: "w4", from: "s2_2", to: "lamp_p", color: "#38bdf8", label: "Switch 2 Common (2') → Lamp", instruction: "Connect Common terminal (2') of Two-way Switch 2 up to one terminal of the 40W Lamp." },
      { id: "w5", from: "lamp_n", to: "sup_n", color: "#94a3b8", label: "Lamp → Supply N", instruction: "Connect the second terminal of the Lamp back to AC Neutral (N)." }
    ],
    getSchematicSVG: function () {
      return `
      <svg viewBox="0 0 420 215" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="215" fill="#0b1017"/>
        <text x="16" y="45" fill="#94a3b8" font-size="11" font-weight="bold">N</text>
        <text x="16" y="148" fill="#ef4444" font-size="11" font-weight="bold">P</text>
        <circle cx="210" cy="40" r="18" fill="#1e293b" stroke="#f0b44c" stroke-width="2"/>
        <text x="172" y="15" fill="#e2e8f0" font-size="10">Lamp (40W, 230V)</text>
        <!-- Switch boxes -->
        <rect x="108" y="106" width="60" height="72" rx="6" fill="#131b26" stroke="#475569"/>
        <text x="115" y="192" fill="#f0b44c" font-size="10">Switch 1 (S1)</text>
        <text x="102" y="146" fill="#cbd5e1" font-size="9">2</text>
        <text x="158" y="121" fill="#cbd5e1" font-size="9">1</text>
        <text x="158" y="168" fill="#cbd5e1" font-size="9">3</text>

        <rect x="260" y="106" width="60" height="72" rx="6" fill="#131b26" stroke="#475569"/>
        <text x="267" y="192" fill="#f0b44c" font-size="10">Switch 2 (S2)</text>
        <text x="264" y="121" fill="#cbd5e1" font-size="9">1'</text>
        <text x="264" y="168" fill="#cbd5e1" font-size="9">3'</text>
        <text x="323" y="146" fill="#cbd5e1" font-size="9">2'</text>

        <g id="svg-wires">
          <path data-wire="w1" d="M30,143 L116,143" stroke="#ef4444" stroke-width="2.6" fill="none"/>
          <path data-wire="w2" d="M156,120 L272,120" stroke="#38bdf8" stroke-width="2.6" fill="none"/>
          <path data-wire="w3" d="M156,164 L272,164" stroke="#f59e0b" stroke-width="2.6" fill="none"/>
          <path data-wire="w4" d="M312,143 L370,143 L370,40 L228,40" stroke="#38bdf8" stroke-width="2.6" fill="none"/>
          <path data-wire="w5" d="M192,40 L30,40" stroke="#94a3b8" stroke-width="2.6" fill="none"/>
        </g>
        <circle cx="116" cy="143" r="3.5" fill="#fff"/>
        <circle cx="156" cy="120" r="3.5" fill="#fff"/>
        <circle cx="156" cy="164" r="3.5" fill="#fff"/>
        <circle cx="272" cy="120" r="3.5" fill="#fff"/>
        <circle cx="272" cy="164" r="3.5" fill="#fff"/>
        <circle cx="312" cy="143" r="3.5" fill="#fff"/>
      </svg>`;
    }
  },

  4: {
    id: 4,
    shortName: "RL Circuit",
    title: "EXP. 4: Measurement of Voltage, Current, Power & Power Factor in RL Circuit",
    aim: "To measure electrical quantities – voltage, current, power and to calculate power factor for RL load.",
    tools: "Connecting patch cords / leads",
    apparatus: [
      { sno: 1, name: "Voltmeter", range: "(0–300)V, MI type", qty: "1 No." },
      { sno: 2, name: "Ammeter", range: "(0–10)A, MI type", qty: "1 No." },
      { sno: 3, name: "Wattmeter", range: "300V, 10A, UPF", qty: "1 No." },
      { sno: 4, name: "Autotransformer (Variac)", range: "1 kVA, 230/(0–270)V", qty: "1 No." },
      { sno: 5, name: "Resistive & Inductive (RL) Load", range: "Variable Steps", qty: "1 No." },
      { sno: 6, name: "DPST Switch, Fuse & Wires", range: "-", qty: "As required" }
    ],
    theory: [
      "An electrodynamometer Wattmeter has a Current Coil (terminals M–L, connected in series with the load) and a Pressure/Potential Coil (terminals C–V, connected in parallel across the load).",
      "Terminal M (Mains) and C (Common) are shorted together with a jumper wire so the pressure coil receives load-side voltage reference.",
      "An MI Ammeter (0–10A) is connected in series before Wattmeter M to measure load current I, and an MI Voltmeter (0–300V) is connected in parallel across the Variac output to measure V.",
      "For an RL load, current lags voltage by phase angle φ, so True Power P = V·I·cosφ. Power factor is cosφ = Actual Power / (V × I)."
    ],
    formulae: "Actual Power = OR × MF (Watts) &nbsp;|&nbsp; Apparent Power = V × I (VA) &nbsp;|&nbsp; Power Factor, cosφ = Actual Power / (V × I)",
    procedure: [
      "Connect the circuit strictly as shown in the diagram (DPST → Fuse → Variac → Voltmeter in parallel, Ammeter in series, Wattmeter M–C shorted, L to RL Load, V to Neutral).",
      "Ensure the Autotransformer (Variac) knob is at ZERO (minimum) position before switching ON the DPST supply.",
      "Switch ON the supply and slowly vary the Autotransformer to build the rated voltage (e.g., 230V).",
      "Vary the RL Load steps and observe Voltmeter (V), Ammeter (I), and Observed Wattmeter Reading (OR).",
      "After taking all readings, bring the Variac voltage back to minimum (0V) and switch OFF the power supply.",
      "Calculate Actual Power (OR × MF) and Power Factor (cosφ = Actual Power / VI)."
    ],
    safety: [
      "NEVER switch ON or OFF the DPST supply with the Variac knob above 0V.",
      "Do not forget the M–C jumper on the Wattmeter; without it the wattmeter reads zero!",
      "Keep load current below the 10A meter/wattmeter limit."
    ],
    viva: [
      { q: "Define Voltage and Current?", a: "Voltage is the electrical potential difference per unit charge between two points (Volts). Current is the rate of flow of electric charge (Amperes)." },
      { q: "Define power and power factor?", a: "Real Power (W) is the rate at which electrical energy is consumed (P = VI cosφ). Power factor (cosφ) is the ratio of Actual Power to Apparent Power (VI)." },
      { q: "What is an auto-transformer?", a: "A single-winding transformer where primary and secondary share common turns, allowing smooth voltage variation via a sliding carbon brush." },
      { q: "What is the function of auto transformer?", a: "To smoothly vary the AC voltage from 0V to 270V from a 230V input without abrupt steps." },
      { q: "What is the use of wattmeter?", a: "To measure the real (active) electrical power consumed by an AC or DC load directly in Watts." }
    ],
    tableColumns: ["S.No", "Voltage V (V)", "Current I (A)", "Obs. OR (W)", "Act. (OR×MF) W", "Power Factor cosφ"],
    wires: [
      { id: "w1", from: "sup_p", to: "dp_p_in", color: "#ef4444", label: "Supply P → DPST In (P)", instruction: "Connect 230V Phase (P) to the DPST Main Switch Phase input." },
      { id: "w2", from: "sup_n", to: "dp_n_in", color: "#94a3b8", label: "Supply N → DPST In (N)", instruction: "Connect 230V Neutral (N) to the DPST Main Switch Neutral input." },
      { id: "w3", from: "dp_p_out", to: "fuse_in", color: "#ef4444", label: "DPST Out (P) → Fuse In", instruction: "Connect DPST Phase output to the Fuse input terminal." },
      { id: "w4", from: "fuse_out", to: "var_p_in", color: "#ef4444", label: "Fuse Out → Variac In (P)", instruction: "Connect Fuse output to the 1φ Autotransformer (Variac) Phase input." },
      { id: "w5", from: "dp_n_out", to: "var_n", color: "#94a3b8", label: "DPST Out (N) → Variac Common (NL)", instruction: "Connect DPST Neutral output to the Variac Common Neutral (NL) terminal." },
      { id: "w6", from: "var_p_out", to: "vm_p", color: "#ef4444", label: "Variac Out → Voltmeter (+)", instruction: "Connect Variac variable output (0–270V) to the MI Voltmeter (0–300V)." },
      { id: "w7", from: "vm_p", to: "am_in", color: "#ef4444", label: "Voltmeter → Ammeter In", instruction: "Continue from Voltmeter junction into the MI Ammeter (0–10A) in series." },
      { id: "w8", from: "am_out", to: "wm_m", color: "#38bdf8", label: "Ammeter Out → Wattmeter M", instruction: "Connect Ammeter output to Wattmeter Current Coil Mains terminal (M)." },
      { id: "w9", from: "wm_m", to: "wm_c", color: "#f59e0b", label: "Wattmeter M → C (Short Link)", instruction: "Short Wattmeter terminals M and C together with a short jumper link." },
      { id: "w10", from: "wm_l", to: "load_in", color: "#38bdf8", label: "Wattmeter L → RL Load In", instruction: "Connect Wattmeter Current Coil Load terminal (L) to the RL Load Bank input." },
      { id: "w11", from: "var_n", to: "vm_n", color: "#94a3b8", label: "Variac NL → Voltmeter (-)", instruction: "Connect Common Neutral (NL) to the other terminal of the Voltmeter." },
      { id: "w12", from: "vm_n", to: "wm_v", color: "#94a3b8", label: "Voltmeter (-) → Wattmeter V", instruction: "Continue the Neutral return to Wattmeter Pressure Coil terminal (V)." },
      { id: "w13", from: "wm_v", to: "load_out", color: "#94a3b8", label: "Wattmeter V → RL Load Return", instruction: "Connect Neutral return from Wattmeter V to the RL Load Bank return terminal." }
    ],
    getSchematicSVG: function () {
      return `
      <svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="220" fill="#0b1017"/>
        <text x="8" y="34" fill="#ef4444" font-size="10" font-weight="bold">P</text>
        <text x="8" y="192" fill="#94a3b8" font-size="10" font-weight="bold">N</text>
        <!-- DPST -->
        <rect x="28" y="20" width="22" height="178" rx="3" fill="none" stroke="#64748b" stroke-dasharray="3 2"/>
        <text x="24" y="211" fill="#94a3b8" font-size="8.5">DPST</text>
        <!-- Fuse -->
        <rect x="64" y="24" width="26" height="12" rx="2" fill="#1e293b" stroke="#f0b44c"/>
        <text x="64" y="18" fill="#f0b44c" font-size="8">Fuse</text>
        <!-- Variac -->
        <rect x="106" y="42" width="44" height="136" rx="4" fill="#131b26" stroke="#475569"/>
        <text x="106" y="198" fill="#cbd5e1" font-size="8.5">Variac</text>
        <!-- Voltmeter -->
        <circle cx="182" cy="110" r="15" fill="#1e293b" stroke="#f0b44c" stroke-width="1.5"/>
        <text x="177" y="114" fill="#fff" font-size="11" font-weight="bold">V</text>
        <!-- Ammeter -->
        <circle cx="222" cy="30" r="14" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
        <text x="217" y="34" fill="#fff" font-size="11" font-weight="bold">A</text>
        <!-- Wattmeter -->
        <rect x="258" y="20" width="70" height="72" rx="5" fill="#131b26" stroke="#f59e0b" stroke-dasharray="4 2"/>
        <text x="260" y="15" fill="#f59e0b" font-size="8.5">Wattmeter</text>
        <text x="263" y="42" fill="#cbd5e1" font-size="8.5">M</text>
        <text x="315" y="42" fill="#cbd5e1" font-size="8.5">L</text>
        <text x="263" y="84" fill="#cbd5e1" font-size="8.5">C</text>
        <text x="315" y="84" fill="#cbd5e1" font-size="8.5">V</text>
        <!-- RL Load -->
        <rect x="355" y="70" width="48" height="82" rx="5" fill="#1e293b" stroke="#a855f7" stroke-width="1.5"/>
        <text x="364" y="106" fill="#e9d5ff" font-size="10" font-weight="bold">RL</text>
        <text x="360" y="120" fill="#e9d5ff" font-size="9">LOAD</text>

        <g id="svg-wires">
          <path data-wire="w1" d="M18,30 L39,30" stroke="#ef4444" stroke-width="2.4" fill="none"/>
          <path data-wire="w2" d="M18,188 L39,188" stroke="#94a3b8" stroke-width="2.4" fill="none"/>
          <path data-wire="w3" d="M39,30 L64,30" stroke="#ef4444" stroke-width="2.4" fill="none"/>
          <path data-wire="w4" d="M90,30 L128,30 L128,42" stroke="#ef4444" stroke-width="2.4" fill="none"/>
          <path data-wire="w5" d="M39,188 L128,188 L128,178" stroke="#94a3b8" stroke-width="2.4" fill="none"/>
          <path data-wire="w6" d="M150,70 L182,70 L182,95" stroke="#ef4444" stroke-width="2.4" fill="none"/>
          <path data-wire="w7" d="M182,70 L182,30 L208,30" stroke="#ef4444" stroke-width="2.4" fill="none"/>
          <path data-wire="w8" d="M236,30 L264,30" stroke="#38bdf8" stroke-width="2.4" fill="none"/>
          <path data-wire="w9" d="M264,30 L264,74" stroke="#f59e0b" stroke-width="2.4" fill="none"/>
          <path data-wire="w10" d="M320,30 L379,30 L379,70" stroke="#38bdf8" stroke-width="2.4" fill="none"/>
          <path data-wire="w11" d="M128,188 L182,188 L182,125" stroke="#94a3b8" stroke-width="2.4" fill="none"/>
          <path data-wire="w12" d="M182,188 L320,188 L320,74" stroke="#94a3b8" stroke-width="2.4" fill="none"/>
          <path data-wire="w13" d="M320,188 L379,188 L379,152" stroke="#94a3b8" stroke-width="2.4" fill="none"/>
        </g>
      </svg>`;
    }
  },

  5: {
    id: 5,
    shortName: "Megger",
    title: "EXP. 5: Measurement of Earth Resistance Using Megger",
    aim: "To measure the resistance to earth / insulation resistance of the order of mega ohms.",
    tools: "Test leads",
    apparatus: [
      { sno: 1, name: "Insulation Tester (Megger)", range: "500V, 0–200 MΩ", qty: "1 No." },
      { sno: 2, name: "Voltmeter (MC Type)", range: "(0–600)V, DC", qty: "1 No." },
      { sno: 3, name: "Electrical Equipment (Transformer / Cable)", range: "-", qty: "1 No." }
    ],
    theory: [
      "A Megger is a portable insulation tester containing a hand-driven DC generator (typically 500V) and a crossed-coil direct-reading ohmmeter.",
      "The moving element has two coils (Coil A current coil and Coil B pressure coil) mounted rigidly on a central shaft over a C-shaped permanent magnet core.",
      "When test terminals L (Line) and E (Earth) are open (infinite resistance), current flows only in Coil B, pushing the pointer to ∞ MΩ.",
      "When L and E are shorted (0 Ω), maximum current flows in Coil A (protected by series resistor R1), overcoming Coil B to move the pointer to 0 MΩ.",
      "When connected across equipment insulation (L to winding/conductor, E to metal body/earth), opposing torques balance so the scale reads insulation resistance directly in Mega-Ohms (MΩ)."
    ],
    procedure: [
      "Connect the Megger Line (L) terminal to the equipment winding/conductor (L) and Earth (E) terminal to the equipment frame/earth (E).",
      "Connect the (0–600)V Moving Coil (MC) Voltmeter in parallel across L (+) and E (–).",
      "Rotate the Megger's hand-driven DC generator crank steadily (~160 RPM) to generate DC test voltage.",
      "Observe both the DC Voltmeter reading (V) and the Insulation Resistance reading (MΩ) on the Megger scale.",
      "Take 5 readings at different generator voltages (e.g., 100V to 500V) and compute the Average Insulation Resistance."
    ],
    safety: [
      "Never touch the bare L/E test clips while cranking the Megger — it generates up to 500V DC!",
      "Ensure the equipment under test is completely isolated from AC mains before connecting the Megger.",
      "Discharge capacitive cables to Earth after testing."
    ],
    viva: [
      { q: "What is the instrument used for finding earth / insulation resistance?", a: "Megger (Insulation Resistance Tester)." },
      { q: "What is purpose of Megger? Mention other name of Megger.", a: "To measure very high insulation/earth resistance in Mega-Ohms (MΩ). Another name is Insulation Tester (or Mega-ohmmeter)." },
      { q: "From where power is generated for megger?", a: "From an internal hand-driven DC generator (hand crank) inside the Megger." },
      { q: "What is earth of electrical equipment?", a: "Connecting the non-current-carrying metallic body/enclosure of equipment to the earth to prevent electric shock during insulation failure." },
      { q: "Where the earth terminal of electrical equipment is taken?", a: "To the outer metallic body / frame / earth pit grounding lug of the equipment." }
    ],
    tableColumns: ["S.No", "Voltage Reading (V)", "Resistance Reading (MΩ)"],
    wires: [
      { id: "w1", from: "meg_l", to: "vm_p", color: "#ef4444", label: "Megger L → MC Voltmeter (+)", instruction: "Connect Megger Line (L) terminal to the positive (+) terminal of the (0–600V) MC Voltmeter." },
      { id: "w2", from: "vm_p", to: "eq_l", color: "#ef4444", label: "Voltmeter (+) → Equipment L", instruction: "Connect Line (L) to the Equipment Under Test winding / conductor terminal (L)." },
      { id: "w3", from: "meg_e", to: "vm_n", color: "#22c55e", label: "Megger E → MC Voltmeter (-)", instruction: "Connect Megger Earth (E) terminal to the negative (–) terminal of the MC Voltmeter." },
      { id: "w4", from: "vm_n", to: "eq_e", color: "#22c55e", label: "Voltmeter (-) → Equipment E", instruction: "Connect Earth (E) to the Equipment metallic body / earth lug (E)." }
    ],
    getSchematicSVG: function () {
      return `
      <svg viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="205" fill="#0b1017"/>
        <!-- Megger box -->
        <rect x="28" y="30" width="110" height="86" rx="6" fill="#1e293b" stroke="#f0b44c" stroke-width="1.8"/>
        <text x="42" y="64" fill="#f0b44c" font-size="11" font-weight="bold">MEGGER</text>
        <text x="42" y="80" fill="#cbd5e1" font-size="9">500V, 0–200 MΩ</text>
        <text x="124" y="54" fill="#ef4444" font-size="10" font-weight="bold">L</text>
        <text x="124" y="102" fill="#22c55e" font-size="10" font-weight="bold">E</text>

        <!-- Equipment box -->
        <rect x="282" y="30" width="110" height="86" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="303" y="64" fill="#38bdf8" font-size="10.5" font-weight="bold">Electrical</text>
        <text x="303" y="80" fill="#38bdf8" font-size="10.5" font-weight="bold">Equipment</text>
        <text x="288" y="54" fill="#ef4444" font-size="10" font-weight="bold">L</text>
        <text x="288" y="102" fill="#22c55e" font-size="10" font-weight="bold">E</text>

        <!-- MC Voltmeter -->
        <circle cx="210" cy="154" r="20" fill="#1e293b" stroke="#f59e0b" stroke-width="1.8"/>
        <text x="204" y="159" fill="#fff" font-size="13" font-weight="bold">V</text>
        <text x="172" y="190" fill="#cbd5e1" font-size="9.5">(0–600V) MC Type</text>
        <text x="180" y="148" fill="#ef4444" font-size="11">+</text>
        <text x="234" y="148" fill="#22c55e" font-size="12">–</text>

        <g id="svg-wires">
          <path data-wire="w1" d="M138,50 L188,50 L188,154 L190,154" stroke="#ef4444" stroke-width="2.5" fill="none"/>
          <path data-wire="w2" d="M188,50 L282,50" stroke="#ef4444" stroke-width="2.5" fill="none"/>
          <path data-wire="w3" d="M138,98 L232,98 L232,154 L230,154" stroke="#22c55e" stroke-width="2.5" fill="none"/>
          <path data-wire="w4" d="M232,98 L282,98" stroke="#22c55e" stroke-width="2.5" fill="none"/>
        </g>
      </svg>`;
    }
  }
};
