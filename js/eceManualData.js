// Complete structured data from RAJALAKSHMI ENGINEERING COLLEGE, ECE DEPT.
// ENGINEERING PRACTICES LABORATORY MANUAL — ELECTRONICS (GE23122) — Experiments 1 to 6

window.ELECTRONICS_MANUAL_DATA = {
  1: {
    id: 1,
    shortName: "Components & CRO",
    title: "EXP. 1: Study of Electronic Components, Resistor Colour Coding & CRO Signal Measurement",
    aim: "To study active & passive electronic components, decode resistor colour bands, and measure AC signal parameters (Vp-p, Vm, Vrms, Time period T, Frequency f) using a CRO / Function Generator.",
    tools: "CRO Probes (BNC), Function Generator, Component Tray",
    apparatus: [
      { sno: 1, name: "CRO / DSO", range: "0–30 MHz Dual Trace", qty: "1 No." },
      { sno: 2, name: "Function Generator", range: "0–3 MHz (Sine/Square/Tri)", qty: "1 No." },
      { sno: 3, name: "Resistors (4-Band Carbon)", range: "Assorted (100Ω – 1MΩ)", qty: "5 Nos." },
      { sno: 4, name: "Capacitor & Inductor", range: "0.1µF / 10mH", qty: "1 each" },
      { sno: 5, name: "BNC Coaxial Leads", range: "BNC to Crocodile", qty: "2 Nos." }
    ],
    theory: [
      "Active components (Transistors, Diodes, ICs) require an external DC power source to operate and can amplify or switch signals.",
      "Passive components (Resistors, Capacitors, Inductors) do not require a power supply to operate and either dissipate or store energy.",
      "4-Band Resistor Colour Code: Band 1 = 1st digit, Band 2 = 2nd digit, Band 3 = Decimal Multiplier (10^n), Band 4 = Tolerance (Gold ±5%, Silver ±10%).",
      "A Cathode Ray Oscilloscope (CRO) displays voltage vs. time on a calibrated graticule (Volts/Div vertical, Time/Div horizontal).",
      "From the CRO trace: Vp-p = Vertical Div × (Volts/Div), Vm = Vp-p / 2, Vrms = Vm / √2, T = Horizontal Div × (Time/Div), and f = 1 / T."
    ],
    procedure: [
      "Inspect the 4-band resistor on the component rack and decode its nominal resistance and tolerance using the colour code chart.",
      "Connect the Function Generator Output (+) and Ground (GND) to CRO Channel 1 (+) and Ground (GND) using BNC leads.",
      "Switch ON both the Function Generator and the CRO.",
      "Select Sine Wave on the Function Generator and set desired Frequency (e.g., 1 kHz) and Amplitude (e.g., 4 Vp-p).",
      "Adjust CRO Volts/Div and Time/Div knobs until 2 full cycles are clearly visible on the screen.",
      "Count vertical peak-to-peak divisions and horizontal divisions for one full cycle, calculate Vp-p, Vm, Vrms, T, and f, and record in the table."
    ],
    safety: [
      "Do not exceed the maximum input voltage rating of the CRO channel.",
      "Ensure both Function Generator and CRO share a common Ground (GND) reference.",
      "Keep CRO brightness/intensity moderate to avoid phosphor burn."
    ],
    viva: [
      { q: "What is the difference between active and passive components?", a: "Active components (diodes, transistors, ICs) can amplify/switch and need power to operate; passive components (R, L, C) cannot amplify and only dissipate or store energy." },
      { q: "Decode Red–Green–Red–Gold resistor.", a: "Red(2), Green(5), Red(×100) = 25 × 100 = 2500 Ω (2.5 kΩ) with ±5% tolerance." },
      { q: "How do you find Vrms from Vp-p for a sine wave?", a: "Vm = Vp-p / 2, and Vrms = Vm / √2 = Vp-p / (2√2)." },
      { q: "What are the four main sections of a CRO?", a: "Display (CRT), Vertical Controllers (Volts/Div), Horizontal Controllers (Time/Div), and Trigger section." }
    ],
    formulae: "V<sub>p-p</sub> = Div<sub>Y</sub> × (V/Div) &nbsp;|&nbsp; V<sub>m</sub> = V<sub>p-p</sub>/2 &nbsp;|&nbsp; V<sub>rms</sub> = V<sub>m</sub>/√2 &nbsp;|&nbsp; T = Div<sub>X</sub> × (Time/Div) &nbsp;|&nbsp; f = 1/T",
    tableColumns: ["S.No", "Waveform", "Vp-p (V)", "Vm (V)", "Vrms (V)", "Period T (ms)", "Freq f (Hz)", "Resistor Code"],
    wires: [
      { id: "w1", from: "fg_out", to: "cro_ch1", color: "#ef4444", label: "Func. Gen Output (+) → CRO CH1 (+)", instruction: "Connect Function Generator Signal Output (+) to CRO Channel 1 Input (+)." },
      { id: "w2", from: "fg_gnd", to: "cro_gnd", color: "#94a3b8", label: "Func. Gen GND → CRO GND", instruction: "Connect Function Generator Ground (GND) to CRO Ground reference." }
    ],
    getSchematicSVG: function () {
      return `
      <svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="190" fill="#0b1017"/>
        <rect x="24" y="34" width="130" height="110" rx="6" fill="#1e293b" stroke="#f59e0b" stroke-width="1.8"/>
        <text x="89" y="60" fill="#f59e0b" font-size="11" font-weight="bold" text-anchor="middle">FUNCTION GEN</text>
        <path d="M52,96 q12,-22 24,0 t24,0 t24,0" fill="none" stroke="#38bdf8" stroke-width="2"/>
        <text x="136" y="76" fill="#ef4444" font-size="9">OUT+</text>
        <text x="136" y="128" fill="#94a3b8" font-size="9">GND</text>
        <rect x="256" y="28" width="142" height="122" rx="6" fill="#1e293b" stroke="#22c55e" stroke-width="1.8"/>
        <text x="327" y="48" fill="#22c55e" font-size="11" font-weight="bold" text-anchor="middle">CRO / DSO</text>
        <rect x="274" y="56" width="106" height="62" rx="4" fill="#052e16" stroke="#16a34a" stroke-width="1.2"/>
        <path d="M280,87 q13,-24 26,0 t26,0 t26,0 t18,0" fill="none" stroke="#4ade80" stroke-width="2"/>
        <text x="262" y="76" fill="#ef4444" font-size="9">CH1</text>
        <text x="262" y="128" fill="#94a3b8" font-size="9">GND</text>
        <g id="svg-wires">
          <path data-wire="w1" d="M154,72 L256,72" stroke="#ef4444" stroke-width="3" fill="none"/>
          <path data-wire="w2" d="M154,124 L256,124" stroke="#94a3b8" stroke-width="3" fill="none"/>
        </g>
      </svg>`;
    }
  },

  2: {
    id: 2,
    shortName: "Multimeter Testing",
    title: "EXP. 2: Measurement of Electrical Quantities using Multimeter & Component Testing",
    aim: "To measure DC voltage, DC current, and resistance using a Digital Multimeter (DMM), and to test resistors, diodes, and capacitors.",
    tools: "Digital Multimeter Probes (Red & Black), Breadboard Jumper Wires",
    apparatus: [
      { sno: 1, name: "Digital Multimeter (DMM)", range: "V, mA, Ω, Diode, Cap", qty: "1 No." },
      { sno: 2, name: "Resistors (10 kΩ)", range: "10 kΩ ±5%", qty: "4 Nos." },
      { sno: 3, name: "PN Junction Diode", range: "1N4007", qty: "1 No." },
      { sno: 4, name: "Electrolytic Capacitor", range: "100 µF, 25V", qty: "1 No." },
      { sno: 5, name: "Breadboard & DC Supply", range: "12V DC", qty: "1 each" }
    ],
    theory: [
      "A Digital Multimeter (DMM) combines Voltmeter, Ammeter, Ohmmeter, Diode Tester, and Capacitance Meter in one unit.",
      "The Black probe always plugs into COM (Common / Ground). The Red probe plugs into mAVΩ for V, Ω, Diode, Cap, and mA measurements (or 10A for high current).",
      "Voltage Divider: Four equal 10 kΩ resistors in series across 12V DC divide the voltage equally into steps of 3V (12V → 9V → 6V → 3V → 0V).",
      "Current Measurement: The DMM must be connected in SERIES by breaking the circuit path so current flows through the meter.",
      "Diode Testing: A good silicon diode conducts with ~0.65–0.70V drop in forward bias and shows OL (open loop) in reverse bias."
    ],
    procedure: [
      "Connect the 12V DC supply to the 4 × 10 kΩ series resistor potential divider on the breadboard.",
      "Plug Black probe to COM and Red probe to mAVΩ on the DMM.",
      "Set DMM knob to V DC and measure voltage across total supply (12V) and at divider nodes A (9V), B (6V), and C (3V).",
      "Set DMM knob to mA DC, place meter in series with the divider link, and record series current (~0.30 mA).",
      "Switch DMM to Ω (Resistance), Diode Test, and Capacitance (µF) modes to test the standalone Resistor, Diode, and Capacitor."
    ],
    safety: [
      "Never measure Resistance or Capacitance on a live energized circuit.",
      "Always switch power OFF before breaking a circuit to insert the ammeter.",
      "Discharge capacitors before testing capacitance."
    ],
    viva: [
      { q: "Why is COM always black?", a: "COM stands for Common ground reference; conventionally black is used for negative/ground." },
      { q: "How is a voltmeter connected vs an ammeter?", a: "Voltmeter is connected in parallel across the component; ammeter is connected in series by breaking the circuit path." },
      { q: "What reading indicates a healthy silicon diode in forward bias?", a: "Approximately 0.6 V to 0.7 V forward voltage drop (and OL in reverse bias)." }
    ],
    formulae: "V<sub>node</sub> = V<sub>supply</sub> × (R<sub>below</sub> / R<sub>total</sub>) &nbsp;|&nbsp; I = V<sub>supply</sub> / (4 × 10 kΩ) = 0.30 mA",
    tableColumns: ["S.No", "DMM Mode", "Test Point / Component", "Expected Value", "DMM Reading", "Condition"],
    wires: [
      { id: "w1", from: "ps_pos", to: "bb_top", color: "#ef4444", label: "+12V Supply → Divider Top", instruction: "Connect +12V DC Supply (+) to the top of the 4×10kΩ resistor chain." },
      { id: "w2", from: "ps_gnd", to: "bb_gnd", color: "#94a3b8", label: "0V Supply GND → Divider Bottom", instruction: "Connect 0V Ground (-) to the bottom of the resistor divider chain." },
      { id: "w3", from: "dmm_com", to: "probe_blk", color: "#94a3b8", label: "DMM COM → Black Probe", instruction: "Plug Black test lead into the DMM COM terminal." },
      { id: "w4", from: "dmm_v", to: "probe_red", color: "#ef4444", label: "DMM mAVΩ → Red Probe", instruction: "Plug Red test lead into the DMM mAVΩ terminal." }
    ],
    getSchematicSVG: function () {
      return `
      <svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="200" fill="#0b1017"/>
        <text x="16" y="34" fill="#ef4444" font-size="11" font-weight="bold">+12V DC</text>
        <text x="16" y="176" fill="#94a3b8" font-size="11" font-weight="bold">0V GND</text>
        <!-- 4 series resistors -->
        <rect x="110" y="36" width="22" height="24" fill="#1e293b" stroke="#f59e0b"/>
        <rect x="110" y="68" width="22" height="24" fill="#1e293b" stroke="#f59e0b"/>
        <rect x="110" y="100" width="22" height="24" fill="#1e293b" stroke="#f59e0b"/>
        <rect x="110" y="132" width="22" height="24" fill="#1e293b" stroke="#f59e0b"/>
        <text x="138" y="52" fill="#cbd5e1" font-size="9">R1 10kΩ • A (9V)</text>
        <text x="138" y="84" fill="#cbd5e1" font-size="9">R2 10kΩ • B (6V)</text>
        <text x="138" y="116" fill="#cbd5e1" font-size="9">R3 10kΩ • C (3V)</text>
        <text x="138" y="148" fill="#cbd5e1" font-size="9">R4 10kΩ</text>
        <!-- DMM -->
        <rect x="260" y="30" width="130" height="140" rx="8" fill="#1e293b" stroke="#facc15" stroke-width="2"/>
        <text x="325" y="52" fill="#facc15" font-size="11" font-weight="bold" text-anchor="middle">DIGITAL</text>
        <text x="325" y="66" fill="#facc15" font-size="11" font-weight="bold" text-anchor="middle">MULTIMETER</text>
        <rect x="278" y="74" width="94" height="32" rx="3" fill="#94a3b8"/>
        <text x="325" y="95" fill="#0f172a" font-size="13" font-weight="bold" text-anchor="middle">12.00 V</text>
        <circle cx="295" cy="145" r="7" fill="#ef4444"/><text x="295" y="162" fill="#ef4444" font-size="8" text-anchor="middle">mAVΩ</text>
        <circle cx="355" cy="145" r="7" fill="#334155"/><text x="355" y="162" fill="#94a3b8" font-size="8" text-anchor="middle">COM</text>
        <g id="svg-wires">
          <path data-wire="w1" d="M62,30 L121,30 L121,36" stroke="#ef4444" stroke-width="2.5" fill="none"/>
          <path data-wire="w2" d="M62,172 L121,172 L121,156" stroke="#94a3b8" stroke-width="2.5" fill="none"/>
          <path data-wire="w3" d="M355,145 L355,184 L230,184" stroke="#94a3b8" stroke-width="2.5" fill="none"/>
          <path data-wire="w4" d="M295,145 L295,128 L230,128" stroke="#ef4444" stroke-width="2.5" fill="none"/>
        </g>
      </svg>`;
    }
  },

  3: {
    id: 3,
    shortName: "Logic Gates",
    title: "EXP. 3: Study of Logic Gates (AND, OR, EX-OR and NOT)",
    aim: "To study basic and derived logic gates (AND, OR, NOT, EX-OR) using 74-series TTL ICs on a Digital IC Trainer Kit and verify their truth tables.",
    tools: "Digital IC Trainer Kit, Patch Cords",
    apparatus: [
      { sno: 1, name: "AND Gate IC", range: "IC 7408 (Quad 2-in)", qty: "1 No." },
      { sno: 2, name: "OR Gate IC", range: "IC 7432 (Quad 2-in)", qty: "1 No." },
      { sno: 3, name: "NOT Gate IC", range: "IC 7404 (Hex Inverter)", qty: "1 No." },
      { sno: 4, name: "EX-OR Gate IC", range: "IC 7486 (Quad 2-in)", qty: "1 No." },
      { sno: 5, name: "Digital IC Trainer Kit", range: "+5V DC, Switches, LEDs", qty: "1 No." }
    ],
    theory: [
      "Logic gates are digital circuits that make logical decisions based on binary inputs (0 = LOW / 0V, 1 = HIGH / +5V).",
      "AND Gate (IC 7408): Output Y = A · B is HIGH (1) only when both A and B are HIGH.",
      "OR Gate (IC 7432): Output Y = A + B is HIGH (1) when at least one input is HIGH.",
      "NOT Gate (IC 7404): Inverter where Output Y = A̅ is the complement of input A.",
      "EX-OR Gate (IC 7486): Output Y = A ⊕ B is HIGH (1) when inputs A and B are different."
    ],
    procedure: [
      "Insert the required 14-pin DIP IC (7408, 7432, 7404, or 7486) into the IC Trainer Kit ZIF socket.",
      "Connect +5V VCC to Pin 14 and GND to Pin 7 of the IC.",
      "Connect Input Toggle Switch A to IC Pin 1 and Input Switch B to IC Pin 2 (for NOT gate 7404, only Input A to Pin 1).",
      "Connect IC Output Pin (Pin 3 for 7408/7432/7486; Pin 2 for 7404) to the Output Indicator LED.",
      "Switch ON the Trainer Kit, apply all input combinations (00, 01, 10, 11), observe the Output LED, and verify the truth table."
    ],
    safety: [
      "Always verify Pin 14 (+5V) and Pin 7 (GND) before powering ON; reverse polarity damages TTL ICs.",
      "Align the IC notch/dot toward the left of the ZIF socket."
    ],
    viva: [
      { q: "Which gates are called universal gates?", a: "NAND (IC 7400) and NOR (IC 7402) gates are universal gates because any Boolean function can be implemented using them." },
      { q: "What are the VCC and GND pins on a 14-pin 74xx DIP IC?", a: "Pin 14 is +5V VCC and Pin 7 is GND." },
      { q: "When is an EX-OR gate output HIGH?", a: "When its two inputs are at opposite logic levels (0,1 or 1,0)." }
    ],
    formulae: "AND: Y = A·B &nbsp;|&nbsp; OR: Y = A+B &nbsp;|&nbsp; NOT: Y = A̅ &nbsp;|&nbsp; EX-OR: Y = A⊕B",
    tableColumns: ["S.No", "Gate IC", "Input A", "Input B", "Output Y"],
    wires: [
      { id: "w1", from: "tk_vcc", to: "ic_vcc", color: "#ef4444", label: "+5V VCC → IC Pin 14", instruction: "Connect +5V DC supply from Trainer Kit to IC Pin 14 (VCC)." },
      { id: "w2", from: "tk_gnd", to: "ic_gnd", color: "#94a3b8", label: "GND → IC Pin 7", instruction: "Connect Ground (GND) from Trainer Kit to IC Pin 7 (GND)." },
      { id: "w3", from: "sw_a", to: "ic_in1", color: "#38bdf8", label: "Input A → IC Input 1", instruction: "Connect Logic Input Switch A to IC Gate Input Pin 1." },
      { id: "w4", from: "sw_b", to: "ic_in2", color: "#f59e0b", label: "Input B → IC Input 2", instruction: "Connect Logic Input Switch B to IC Gate Input Pin 2." },
      { id: "w5", from: "ic_out", to: "led_y", color: "#22c55e", label: "IC Output → Output LED Y", instruction: "Connect IC Output Pin to Output Indicator LED Y." }
    ],
    getSchematicSVG: function () {
      return `
      <svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="190" fill="#0b1017"/>
        <rect x="20" y="25" width="76" height="140" rx="5" fill="#1e293b" stroke="#38bdf8"/>
        <text x="58" y="45" fill="#38bdf8" font-size="10" font-weight="bold" text-anchor="middle">INPUTS</text>
        <text x="58" y="72" fill="#ef4444" font-size="10" text-anchor="middle">+5V VCC</text>
        <text x="58" y="102" fill="#38bdf8" font-size="10" text-anchor="middle">SW A</text>
        <text x="58" y="128" fill="#f59e0b" font-size="10" text-anchor="middle">SW B</text>
        <text x="58" y="154" fill="#94a3b8" font-size="10" text-anchor="middle">GND</text>

        <rect x="155" y="40" width="110" height="110" rx="6" fill="#0f172a" stroke="#f5d061" stroke-width="2"/>
        <text x="210" y="95" fill="#f5d061" font-size="12" font-weight="bold" text-anchor="middle">74xx IC</text>
        <text x="210" y="112" fill="#cbd5e1" font-size="9" text-anchor="middle">Pin 14: VCC | Pin 7: GND</text>

        <rect x="324" y="55" width="76" height="80" rx="5" fill="#1e293b" stroke="#22c55e"/>
        <text x="362" y="80" fill="#22c55e" font-size="10" font-weight="bold" text-anchor="middle">OUTPUT</text>
        <circle cx="362" cy="106" r="12" fill="#14532d" stroke="#22c55e" stroke-width="2"/>
        <text x="362" y="110" fill="#fff" font-size="10" text-anchor="middle">Y</text>

        <g id="svg-wires">
          <path data-wire="w1" d="M96,68 L180,68 L180,40" stroke="#ef4444" stroke-width="2.5" fill="none"/>
          <path data-wire="w2" d="M96,150 L180,150" stroke="#94a3b8" stroke-width="2.5" fill="none"/>
          <path data-wire="w3" d="M96,98 L155,98" stroke="#38bdf8" stroke-width="2.5" fill="none"/>
          <path data-wire="w4" d="M96,124 L155,124" stroke="#f59e0b" stroke-width="2.5" fill="none"/>
          <path data-wire="w5" d="M265,106 L350,106" stroke="#22c55e" stroke-width="2.5" fill="none"/>
        </g>
      </svg>`;
    }
  },

  4: {
    id: 4,
    shortName: "IC 555 Clock",
    title: "EXP. 4: Generation of Clock Signal (IC 555 Timer)",
    aim: "To generate a square-wave clock signal using an IC 555 Timer in Astable Multivibrator mode and measure Ton, Toff, and frequency on a CRO.",
    tools: "Breadboard, CRO Probes, Connecting Wires",
    apparatus: [
      { sno: 1, name: "IC 555 Timer", range: "8-pin DIP", qty: "1 No." },
      { sno: 2, name: "Resistors R1, R2", range: "1 kΩ, 10 kΩ", qty: "1 each" },
      { sno: 3, name: "Capacitors C, C_bypass", range: "0.1 µF", qty: "2 Nos." },
      { sno: 4, name: "CRO", range: "0–30 MHz", qty: "1 No." },
      { sno: 5, name: "Regulated Power Supply", range: "+5V DC", qty: "1 No." }
    ],
    theory: [
      "A clock signal is a continuous digital square wave alternating between HIGH (+5V) and LOW (0V) states.",
      "In Astable mode, the IC 555 has no stable state; capacitor C charges through (R1 + R2) towards 2/3 VCC and discharges through R2 down to 1/3 VCC.",
      "Charging time (HIGH): Ton = 0.69 × (R1 + R2) × C.",
      "Discharging time (LOW): Toff = 0.69 × R2 × C.",
      "Total Period T = Ton + Toff, and Output Frequency f = 1 / T."
    ],
    procedure: [
      "Mount the IC 555 on the breadboard and connect +5V VCC to Pin 8 & Pin 4 (Reset), and Ground to Pin 1.",
      "Connect R1 between VCC and Pin 7 (Discharge), and R2 between Pin 7 and Pin 6/2 (Threshold/Trigger).",
      "Connect timing capacitor C between Pin 2/6 and GND, and bypass capacitor (0.01–0.1 µF) from Pin 5 to GND.",
      "Connect CRO Channel 1 to Pin 3 (Output) and Channel 2 to Pin 2 (Capacitor waveform).",
      "Power ON +5V supply, measure Amplitude, Ton, Toff, T, and Frequency f on the CRO."
    ],
    safety: [
      "Do not exceed +15V on IC 555; standard TTL clock uses +5V DC.",
      "Verify Pin 1 (GND) and Pin 8 (VCC) before turning on power."
    ],
    viva: [
      { q: "Why is it called Astable mode?", a: "Because the output has no permanent stable state and continuously oscillates between HIGH and LOW." },
      { q: "Which pin provides the clock output?", a: "Pin 3 of the IC 555." },
      { q: "Between which voltage levels does the timing capacitor oscillate?", a: "Between 1/3 VCC and 2/3 VCC." }
    ],
    formulae: "T<sub>on</sub> = 0.69(R<sub>1</sub>+R<sub>2</sub>)C &nbsp;|&nbsp; T<sub>off</sub> = 0.69 R<sub>2</sub>C &nbsp;|&nbsp; T = T<sub>on</sub> + T<sub>off</sub> &nbsp;|&nbsp; f = 1/T",
    tableColumns: ["S.No", "R1 (kΩ)", "R2 (kΩ)", "C (µF)", "Amp (V)", "Ton (ms)", "Toff (ms)", "T (ms)", "Freq (Hz)"],
    wires: [
      { id: "w1", from: "ps_vcc", to: "ic_p8", color: "#ef4444", label: "+5V VCC → Pin 8 & Pin 4", instruction: "Connect +5V DC supply to IC 555 Pin 8 (VCC) and Pin 4 (Reset)." },
      { id: "w2", from: "ps_gnd", to: "ic_p1", color: "#94a3b8", label: "GND → Pin 1", instruction: "Connect Ground (0V) to IC 555 Pin 1 (GND)." },
      { id: "w3", from: "ic_p7", to: "ic_p6", color: "#f59e0b", label: "R2: Pin 7 → Pin 6/2", instruction: "Connect R2 between Pin 7 (Discharge) and shorted Pin 6 & Pin 2." },
      { id: "w4", from: "ic_p3", to: "cro_ch1", color: "#22c55e", label: "Pin 3 (Out) → CRO CH1", instruction: "Connect IC 555 Output (Pin 3) to CRO Channel 1." },
      { id: "w5", from: "ic_p2", to: "cro_ch2", color: "#38bdf8", label: "Pin 2 (Cap) → CRO CH2", instruction: "Connect Timing Capacitor node (Pin 2) to CRO Channel 2." }
    ],
    getSchematicSVG: function () {
      return `
      <svg viewBox="0 0 420 195" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="195" fill="#0b1017"/>
        <text x="20" y="26" fill="#ef4444" font-size="11" font-weight="bold">+5V VCC</text>
        <text x="20" y="176" fill="#94a3b8" font-size="11" font-weight="bold">GND (0V)</text>
        <rect x="135" y="45" width="95" height="100" rx="5" fill="#1e293b" stroke="#f5d061" stroke-width="2"/>
        <text x="182" y="96" fill="#f5d061" font-size="13" font-weight="bold" text-anchor="middle">IC 555</text>
        <text x="182" y="114" fill="#cbd5e1" font-size="9" text-anchor="middle">Astable Mode</text>
        <text x="142" y="64" fill="#94a3b8" font-size="8">4,8</text>
        <text x="142" y="88" fill="#f59e0b" font-size="8">7</text>
        <text x="142" y="114" fill="#38bdf8" font-size="8">6,2</text>
        <text x="142" y="138" fill="#94a3b8" font-size="8">1</text>
        <text x="218" y="96" fill="#22c55e" font-size="8">3</text>
        <rect x="280" y="42" width="120" height="105" rx="6" fill="#052e16" stroke="#22c55e" stroke-width="1.5"/>
        <text x="340" y="60" fill="#22c55e" font-size="10" font-weight="bold" text-anchor="middle">CRO WAVEFORMS</text>
        <path d="M292,86 h18 v-14 h18 v14 h18 v-14 h18 v14 h16" fill="none" stroke="#4ade80" stroke-width="1.8"/>
        <path d="M292,126 q14,-18 22,-18 q8,18 14,18 q14,-18 22,-18 q8,18 14,18" fill="none" stroke="#38bdf8" stroke-width="1.6"/>
        <g id="svg-wires">
          <path data-wire="w1" d="M68,22 L152,22 L152,45" stroke="#ef4444" stroke-width="2.5" fill="none"/>
          <path data-wire="w2" d="M68,172 L152,172 L152,145" stroke="#94a3b8" stroke-width="2.5" fill="none"/>
          <path data-wire="w3" d="M135,85 L108,85 L108,111 L135,111" stroke="#f59e0b" stroke-width="2.5" fill="none"/>
          <path data-wire="w4" d="M230,92 L280,92" stroke="#22c55e" stroke-width="2.5" fill="none"/>
          <path data-wire="w5" d="M135,111 L108,111 L108,158 L255,158 L255,124 L280,124" stroke="#38bdf8" stroke-width="2.5" fill="none"/>
        </g>
      </svg>`;
    }
  },

  5: {
    id: 5,
    shortName: "PCB Soldering",
    title: "EXP. 5: Soldering & Desoldering Practice on General Purpose PCB",
    aim: "To practice soldering and desoldering of resistors and capacitors by assembling and disassembling a circuit on a General Purpose PCB.",
    tools: "Soldering Iron (35W), Solder Wire (60/40), Flux, Nose Plier, Side Cutter",
    apparatus: [
      { sno: 1, name: "General Purpose PCB", range: "Dotted Copper Clad", qty: "1 No." },
      { sno: 2, name: "Soldering Iron & Stand", range: "35W (60/40 Solder)", qty: "1 No." },
      { sno: 3, name: "Resistors", range: "10 kΩ", qty: "4 Nos." },
      { sno: 4, name: "Capacitors", range: "0.01 µF", qty: "2 Nos." },
      { sno: 5, name: "Flux & Cleaning Brush", range: "Rosin Flux", qty: "1 No." }
    ],
    theory: [
      "Soldering joins component leads to PCB copper pads using a low-melting alloy (60% Tin, 40% Lead, melting point ~183–190°C).",
      "Flux removes oxide films from copper pads and component leads so molten solder wets the joint cleanly.",
      "A good solder joint is smooth, shiny, concave (volcano-shaped), and free from cold-joint cracks or solder bridges.",
      "Desoldering melts the existing joint with the hot iron tip so the component can be safely extracted with tweezers/desoldering pump."
    ],
    procedure: [
      "Clean the general-purpose PCB copper pads and component leads.",
      "Heat the soldering iron and tin its tip lightly with 60/40 solder.",
      "Bend and insert R1–R4 (10 kΩ) and C1–C2 (0.01 µF) leads through the PCB holes as per the layout.",
      "Apply the hot tip and solder wire to each pad joint until a shiny fillet forms, then let it cool undisturbed.",
      "Trim excess leads and verify continuity; practice desoldering a joint when needed."
    ],
    safety: [
      "The soldering iron tip reaches ~350°C — always return it to the metal stand when idle.",
      "Work in a ventilated area and avoid inhaling rosin flux fumes.",
      "Do not touch freshly soldered joints until cooled."
    ],
    viva: [
      { q: "What is the composition of standard electronic solder?", a: "60% Tin (Sn) and 40% Lead (Pb) (or lead-free Sn-Ag-Cu)." },
      { q: "What is the purpose of flux?", a: "It cleans oxidation from metal surfaces and improves wetting/flow of molten solder." },
      { q: "What is a dry/cold solder joint?", a: "A dull, grainy, mechanically weak joint caused by insufficient heat or movement during cooling." }
    ],
    formulae: "60/40 Solder Melting Point ≈ 188 °C &nbsp;|&nbsp; Iron Power = 35 W",
    tableColumns: ["S.No", "Component", "Value", "Operation", "Joint Quality", "Continuity"],
    wires: [
      { id: "w1", from: "pcb_r1a", to: "pcb_r2a", color: "#f59e0b", label: "PCB Track: R1 ↔ R2", instruction: "Form solder bridge track connecting R1 and R2 on the copper side." },
      { id: "w2", from: "pcb_r2b", to: "pcb_c1a", color: "#38bdf8", label: "PCB Track: R2 ↔ C1", instruction: "Connect R2 output pad to Capacitor C1 pad on the PCB." },
      { id: "w3", from: "pcb_r3a", to: "pcb_r4a", color: "#f59e0b", label: "PCB Track: R3 ↔ R4", instruction: "Form solder bridge track connecting R3 and R4 on the copper side." },
      { id: "w4", from: "pcb_r4b", to: "pcb_c2a", color: "#38bdf8", label: "PCB Track: R4 ↔ C2", instruction: "Connect R4 output pad to Capacitor C2 pad on the PCB." }
    ],
    getSchematicSVG: function () {
      return `
      <svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="190" fill="#0b1017"/>
        <rect x="40" y="24" width="340" height="142" rx="8" fill="#14532d" stroke="#22c55e" stroke-width="2"/>
        <text x="210" y="46" fill="#bbf7d0" font-size="11" font-weight="bold" text-anchor="middle">GENERAL PURPOSE PCB LAYOUT</text>
        <rect x="75" y="64" width="60" height="22" rx="3" fill="#eab308" stroke="#fef08a"/>
        <text x="105" y="79" fill="#0f172a" font-size="10" font-weight="bold" text-anchor="middle">R1 10kΩ</text>
        <rect x="175" y="64" width="60" height="22" rx="3" fill="#eab308" stroke="#fef08a"/>
        <text x="205" y="79" fill="#0f172a" font-size="10" font-weight="bold" text-anchor="middle">R2 10kΩ</text>
        <rect x="280" y="64" width="52" height="22" rx="3" fill="#38bdf8" stroke="#bae6fd"/>
        <text x="306" y="79" fill="#0f172a" font-size="10" font-weight="bold" text-anchor="middle">C1 0.01µF</text>
        <rect x="75" y="114" width="60" height="22" rx="3" fill="#eab308" stroke="#fef08a"/>
        <text x="105" y="129" fill="#0f172a" font-size="10" font-weight="bold" text-anchor="middle">R3 10kΩ</text>
        <rect x="175" y="114" width="60" height="22" rx="3" fill="#eab308" stroke="#fef08a"/>
        <text x="205" y="129" fill="#0f172a" font-size="10" font-weight="bold" text-anchor="middle">R4 10kΩ</text>
        <rect x="280" y="114" width="52" height="22" rx="3" fill="#38bdf8" stroke="#bae6fd"/>
        <text x="306" y="129" fill="#0f172a" font-size="10" font-weight="bold" text-anchor="middle">C2 0.01µF</text>
        <g id="svg-wires">
          <path data-wire="w1" d="M135,75 L175,75" stroke="#f59e0b" stroke-width="3" fill="none"/>
          <path data-wire="w2" d="M235,75 L280,75" stroke="#38bdf8" stroke-width="3" fill="none"/>
          <path data-wire="w3" d="M135,125 L175,125" stroke="#f59e0b" stroke-width="3" fill="none"/>
          <path data-wire="w4" d="M235,125 L280,125" stroke="#38bdf8" stroke-width="3" fill="none"/>
        </g>
      </svg>`;
    }
  },

  6: {
    id: 6,
    shortName: "Rectifier Ripple",
    title: "EXP. 6: Measurement of Ripple Factor of Half-Wave & Full-Wave Rectifiers",
    aim: "To construct Half-Wave and Full-Wave Rectifier circuits using 1N4007 diodes and a 6-0-6V transformer, observe waveforms on a CRO, and measure Ripple Factor (γ).",
    tools: "Breadboard, CRO Probes, Connecting Wires",
    apparatus: [
      { sno: 1, name: "Step-Down Transformer", range: "230V / (6-0-6)V", qty: "1 No." },
      { sno: 2, name: "PN Junction Diodes", range: "1N4007", qty: "2 Nos." },
      { sno: 3, name: "Load Resistor RL", range: "1 kΩ", qty: "1 No." },
      { sno: 4, name: "CRO", range: "30 MHz", qty: "1 No." },
      { sno: 5, name: "Breadboard & Wires", range: "-", qty: "1 set" }
    ],
    theory: [
      "A rectifier converts alternating current (AC) into pulsating direct current (DC).",
      "Half-Wave Rectifier (HWR): Uses 1 diode (D1) and conducts only during positive half-cycles. Vdc = Vm/π, Vrms = Vm/2, Theoretical Ripple Factor γ = 1.21.",
      "Full-Wave Center-Tapped Rectifier (FWR): Uses 2 diodes (D1, D2) with a 6-0-6V transformer so current flows in the same direction through RL during both half-cycles. Vdc = 2Vm/π, Vrms = Vm/√2, Theoretical Ripple Factor γ = 0.482.",
      "Ripple Factor γ = √((Vrms / Vdc)² − 1) measures the AC ripple content in the pulsating DC output."
    ],
    procedure: [
      "Connect the 230V / (6-0-6)V center-tapped transformer secondary to Diodes D1 & D2 and Load Resistor RL (1 kΩ) on the breadboard.",
      "Select Half-Wave mode (D1 active) and connect CRO across RL to observe the pulsating DC output.",
      "Note Peak Voltage Vm and Time Period T; compute Vrms, Vdc, and Ripple Factor γ.",
      "Switch to Full-Wave mode (D1 & D2 active), observe the double-frequency full-wave output on the CRO, and compute Vrms, Vdc, and γ."
    ],
    safety: [
      "230V primary side of the transformer is high voltage — do not touch primary terminals.",
      "Verify diode cathode (silver band) orientation toward the load resistor RL."
    ],
    viva: [
      { q: "What is the theoretical ripple factor of Half-Wave vs Full-Wave rectifier?", a: "Half-Wave: γ = 1.21; Full-Wave: γ = 0.482." },
      { q: "What is the output ripple frequency for a 50Hz AC input?", a: "50 Hz for Half-Wave rectifier and 100 Hz for Full-Wave rectifier." },
      { q: "How can ripple factor be reduced?", a: "By connecting a filter (shunt capacitor or LC/π filter) across the load." }
    ],
    formulae: "HWR: V<sub>rms</sub>=V<sub>m</sub>/2, V<sub>dc</sub>=V<sub>m</sub>/π, γ=1.21 &nbsp;|&nbsp; FWR: V<sub>rms</sub>=V<sub>m</sub>/√2, V<sub>dc</sub>=2V<sub>m</sub>/π, γ=0.482",
    tableColumns: ["S.No", "Rectifier Type", "Vm (V)", "Vrms (V)", "Vdc (V)", "Ripple Factor γ", "Period T (ms)"],
    wires: [
      { id: "w1", from: "tx_a", to: "d1_a", color: "#ef4444", label: "Transformer 6V(A) → Diode D1 Anode", instruction: "Connect upper 6V secondary terminal of transformer to Diode D1 Anode." },
      { id: "w2", from: "tx_b", to: "d2_a", color: "#f59e0b", label: "Transformer 6V(B) → Diode D2 Anode", instruction: "Connect lower 6V secondary terminal to Diode D2 Anode (used in Full-Wave)." },
      { id: "w3", from: "d_cath", to: "rl_top", color: "#38bdf8", label: "Diode Cathodes → Load RL (+)", instruction: "Connect common Diode Cathodes to top of 1kΩ Load Resistor RL." },
      { id: "w4", from: "tx_ct", to: "rl_gnd", color: "#94a3b8", label: "Center-Tap (0V) → Load RL (-)", instruction: "Connect Transformer Center-Tap (0V) to bottom of Load Resistor RL." },
      { id: "w5", from: "rl_top", to: "cro_ch1", color: "#22c55e", label: "Load RL (+) → CRO CH1", instruction: "Connect CRO Channel 1 across Load Resistor RL to observe rectified waveform." }
    ],
    getSchematicSVG: function () {
      return `
      <svg viewBox="0 0 420 195" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="195" fill="#0b1017"/>
        <rect x="20" y="34" width="66" height="122" rx="4" fill="#1e293b" stroke="#f59e0b" stroke-width="1.6"/>
        <text x="53" y="92" fill="#f59e0b" font-size="10" font-weight="bold" text-anchor="middle">6-0-6V</text>
        <text x="53" y="106" fill="#cbd5e1" font-size="9" text-anchor="middle">XFMR</text>
        <text x="72" y="54" fill="#ef4444" font-size="8">6V</text>
        <text x="72" y="98" fill="#94a3b8" font-size="8">0V</text>
        <text x="72" y="142" fill="#f59e0b" font-size="8">6V</text>
        <polygon points="145,42 145,62 165,52" fill="#38bdf8"/>
        <line x1="165" y1="42" x2="165" y2="62" stroke="#fff" stroke-width="2"/>
        <text x="155" y="36" fill="#cbd5e1" font-size="9" text-anchor="middle">D1</text>
        <polygon points="145,128 145,148 165,138" fill="#38bdf8"/>
        <line x1="165" y1="128" x2="165" y2="148" stroke="#fff" stroke-width="2"/>
        <text x="155" y="122" fill="#cbd5e1" font-size="9" text-anchor="middle">D2</text>
        <rect x="228" y="82" width="18" height="44" fill="#eab308" stroke="#fef08a"/>
        <text x="256" y="108" fill="#fef08a" font-size="9">RL 1kΩ</text>
        <rect x="305" y="45" width="96" height="96" rx="5" fill="#052e16" stroke="#22c55e" stroke-width="1.5"/>
        <text x="353" y="64" fill="#22c55e" font-size="10" font-weight="bold" text-anchor="middle">CRO</text>
        <path d="M316,112 q9,-28 18,0 q9,-28 18,0 q9,-28 18,0" fill="none" stroke="#4ade80" stroke-width="1.8"/>
        <g id="svg-wires">
          <path data-wire="w1" d="M86,52 L145,52" stroke="#ef4444" stroke-width="2.5" fill="none"/>
          <path data-wire="w2" d="M86,138 L145,138" stroke="#f59e0b" stroke-width="2.5" fill="none"/>
          <path data-wire="w3" d="M165,52 L237,52 L237,82 M165,138 L205,138 L205,52" stroke="#38bdf8" stroke-width="2.5" fill="none"/>
          <path data-wire="w4" d="M86,95 L200,95 L200,152 L237,152 L237,126" stroke="#94a3b8" stroke-width="2.5" fill="none"/>
          <path data-wire="w5" d="M237,72 L305,72" stroke="#22c55e" stroke-width="2.5" fill="none"/>
        </g>
      </svg>`;
    }
  }
};
