import { useState, useEffect } from "react";

// ── SVG illustrations for each machine ──────────────────────────────────────
// Each returns a self-contained SVG string (viewBox 0 0 200 160)
const MachineSVGs = {
  // Puxada Alta Cross — pulley + bar overhead
  A1: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- frame vertical posts -->
    <rect x="30" y="20" width="8" height="120" rx="3" fill="#2a2a2a"/>
    <rect x="162" y="20" width="8" height="120" rx="3" fill="#2a2a2a"/>
    <!-- top crossbar -->
    <rect x="30" y="20" width="140" height="8" rx="3" fill="#2a2a2a"/>
    <!-- pulley wheel at top center -->
    <circle cx="100" cy="30" r="10" fill="none" stroke="${c}" stroke-width="2.5"/>
    <circle cx="100" cy="30" r="3" fill="${c}"/>
    <!-- cable down -->
    <line x1="100" y1="40" x2="100" y2="80" stroke="${c}" stroke-width="2" stroke-dasharray="3 2"/>
    <!-- bar -->
    <rect x="60" y="78" width="80" height="7" rx="3.5" fill="#3a3a3a"/>
    <circle cx="60" cy="81" r="6" fill="#444"/>
    <circle cx="140" cy="81" r="6" fill="#444"/>
    <!-- seat / person silhouette -->
    <ellipse cx="100" cy="125" rx="18" ry="8" fill="#1e1e1e"/>
    <circle cx="100" cy="108" r="9" fill="#2e2e2e"/>
    <line x1="85" y1="115" x2="75" y2="85" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="115" y1="115" x2="125" y2="85" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">PUXADA ALTA</text>
  </svg>`,

  // Remada Máquina — seated row
  A2: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- machine body -->
    <rect x="20" y="40" width="50" height="90" rx="6" fill="#1e1e1e"/>
    <rect x="25" y="50" width="40" height="60" rx="4" fill="#252525"/>
    <!-- weight stack -->
    <rect x="28" y="55" width="34" height="8" rx="2" fill="#333"/>
    <rect x="28" y="66" width="34" height="8" rx="2" fill="${c}44"/>
    <rect x="28" y="77" width="34" height="8" rx="2" fill="#333"/>
    <rect x="28" y="88" width="34" height="8" rx="2" fill="#333"/>
    <rect x="28" y="99" width="34" height="8" rx="2" fill="#333"/>
    <!-- cable -->
    <line x1="70" y1="70" x2="130" y2="95" stroke="${c}" stroke-width="2"/>
    <!-- handles -->
    <rect x="128" y="90" width="20" height="6" rx="3" fill="#3a3a3a"/>
    <!-- seat + chest pad -->
    <rect x="120" y="110" width="55" height="12" rx="4" fill="#2a2a2a"/>
    <rect x="105" y="75" width="15" height="40" rx="4" fill="#2a2a2a"/>
    <!-- person -->
    <circle cx="148" cy="88" r="8" fill="#2e2e2e"/>
    <line x1="148" y1="96" x2="148" y2="112" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="148" y1="100" x2="130" y2="95" stroke="#2e2e2e" stroke-width="4" stroke-linecap="round"/>
    <line x1="148" y1="100" x2="135" y2="100" stroke="#2e2e2e" stroke-width="4" stroke-linecap="round"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">REMADA MÁQUINA</text>
  </svg>`,

  // Crucifixo Inverso — pec deck rear
  A3: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- central column -->
    <rect x="88" y="25" width="24" height="110" rx="6" fill="#1e1e1e"/>
    <!-- weight stack -->
    <rect x="92" y="30" width="16" height="6" rx="2" fill="${c}55"/>
    <rect x="92" y="38" width="16" height="6" rx="2" fill="#2a2a2a"/>
    <rect x="92" y="46" width="16" height="6" rx="2" fill="#2a2a2a"/>
    <rect x="92" y="54" width="16" height="6" rx="2" fill="#2a2a2a"/>
    <!-- arms extended back -->
    <line x1="88" y1="80" x2="35" y2="65" stroke="#3a3a3a" stroke-width="5" stroke-linecap="round"/>
    <line x1="112" y1="80" x2="165" y2="65" stroke="#3a3a3a" stroke-width="5" stroke-linecap="round"/>
    <!-- handles -->
    <circle cx="35" cy="65" r="8" fill="#333"/>
    <circle cx="165" cy="65" r="8" fill="#333"/>
    <!-- pivot dots -->
    <circle cx="88" cy="80" r="5" fill="${c}"/>
    <circle cx="112" cy="80" r="5" fill="${c}"/>
    <!-- seat -->
    <rect x="80" y="115" width="40" height="12" rx="4" fill="#252525"/>
    <!-- person silhouette -->
    <circle cx="100" cy="92" r="9" fill="#2e2e2e"/>
    <line x1="85" y1="98" x2="40" y2="68" stroke="#2e2e2e" stroke-width="4" stroke-linecap="round"/>
    <line x1="115" y1="98" x2="160" y2="68" stroke="#2e2e2e" stroke-width="4" stroke-linecap="round"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">CRUCIFIXO INVERSO</text>
  </svg>`,

  // Encolhimento — shrug / barbell
  A4: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- barbell -->
    <rect x="40" y="72" width="120" height="10" rx="5" fill="#3a3a3a"/>
    <rect x="28" y="60" width="18" height="34" rx="5" fill="#2a2a2a"/>
    <rect x="154" y="60" width="18" height="34" rx="5" fill="#2a2a2a"/>
    <rect x="20" y="65" width="14" height="24" rx="4" fill="#333"/>
    <rect x="166" y="65" width="14" height="24" rx="4" fill="#333"/>
    <!-- person standing -->
    <circle cx="100" cy="58" r="12" fill="#2e2e2e"/>
    <!-- shoulders raised -->
    <line x1="88" y1="68" x2="65" y2="75" stroke="#2e2e2e" stroke-width="7" stroke-linecap="round"/>
    <line x1="112" y1="68" x2="135" y2="75" stroke="#2e2e2e" stroke-width="7" stroke-linecap="round"/>
    <line x1="100" y1="70" x2="100" y2="110" stroke="#2e2e2e" stroke-width="7" stroke-linecap="round"/>
    <!-- arms down gripping bar -->
    <line x1="88" y1="80" x2="80" y2="77" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="112" y1="80" x2="120" y2="77" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- legs -->
    <line x1="95" y1="110" x2="88" y2="138" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <line x1="105" y1="110" x2="112" y2="138" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <!-- motion arrows on shoulders -->
    <path d="M72 62 Q65 55 72 48" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
    <polygon points="68,48 76,46 74,54" fill="${c}"/>
    <path d="M128 62 Q135 55 128 48" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
    <polygon points="132,48 124,46 126,54" fill="${c}"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">ENCOLHIMENTO</text>
  </svg>`,

  // Rosca Direta Barra Cross — bicep curl cable
  A5: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- cable tower -->
    <rect x="20" y="20" width="20" height="120" rx="4" fill="#1e1e1e"/>
    <rect x="23" y="25" width="14" height="8" rx="2" fill="${c}66"/>
    <rect x="23" y="35" width="14" height="8" rx="2" fill="#2a2a2a"/>
    <rect x="23" y="45" width="14" height="8" rx="2" fill="#2a2a2a"/>
    <rect x="23" y="55" width="14" height="8" rx="2" fill="#2a2a2a"/>
    <rect x="23" y="65" width="14" height="8" rx="2" fill="#2a2a2a"/>
    <!-- pulley at bottom -->
    <circle cx="30" cy="130" r="7" fill="none" stroke="#444" stroke-width="2"/>
    <!-- cable from bottom pulley to hands -->
    <line x1="37" y1="127" x2="90" y2="95" stroke="${c}" stroke-width="2"/>
    <!-- bar handle -->
    <rect x="82" y="90" width="40" height="7" rx="3" fill="#3a3a3a"/>
    <!-- person curling -->
    <circle cx="120" cy="72" r="11" fill="#2e2e2e"/>
    <line x1="120" y1="83" x2="120" y2="115" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <!-- arms bent (curl position) -->
    <line x1="112" y1="90" x2="92" y2="94" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="128" y1="90" x2="122" y2="94" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- legs -->
    <line x1="116" y1="115" x2="110" y2="140" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="124" y1="115" x2="130" y2="140" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- curl arc -->
    <path d="M92 94 Q80 70 92 55" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 2"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">ROSCA BARRA CROSS</text>
  </svg>`,

  // Rosca Martelo — dumbbell hammer curl
  A6: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- two dumbbells -->
    <!-- left dumbbell (lowered) -->
    <rect x="48" y="95" width="30" height="8" rx="4" fill="#3a3a3a"/>
    <rect x="42" y="90" width="12" height="18" rx="3" fill="#2a2a2a"/>
    <rect x="76" y="90" width="12" height="18" rx="3" fill="#2a2a2a"/>
    <!-- right dumbbell (curled up) -->
    <rect x="122" y="68" width="30" height="8" rx="4" fill="#3a3a3a"/>
    <rect x="116" y="63" width="12" height="18" rx="3" fill="${c}66"/>
    <rect x="150" y="63" width="12" height="18" rx="3" fill="${c}66"/>
    <!-- person standing -->
    <circle cx="100" cy="55" r="12" fill="#2e2e2e"/>
    <line x1="100" y1="67" x2="100" y2="105" stroke="#2e2e2e" stroke-width="7" stroke-linecap="round"/>
    <!-- left arm down -->
    <line x1="92" y1="75" x2="63" y2="95" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- right arm bent up -->
    <line x1="108" y1="75" x2="136" y2="72" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- legs -->
    <line x1="95" y1="105" x2="88" y2="138" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <line x1="105" y1="105" x2="112" y2="138" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <!-- arc motion -->
    <path d="M63 94 Q50 72 136 70" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 2"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">ROSCA MARTELO</text>
  </svg>`,

  // Lombar Máquina — back extension machine
  A7: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- machine frame -->
    <rect x="20" y="80" width="160" height="8" rx="3" fill="#1e1e1e"/>
    <rect x="20" y="80" width="8" height="50" rx="3" fill="#1e1e1e"/>
    <rect x="172" y="80" width="8" height="50" rx="3" fill="#1e1e1e"/>
    <!-- hip pad -->
    <rect x="55" y="65" width="40" height="18" rx="6" fill="#2a2a2a"/>
    <!-- weight stack side -->
    <rect x="155" y="30" width="22" height="55" rx="4" fill="#1e1e1e"/>
    <rect x="158" y="34" width="16" height="6" rx="2" fill="${c}55"/>
    <rect x="158" y="42" width="16" height="6" rx="2" fill="#2a2a2a"/>
    <rect x="158" y="50" width="16" height="6" rx="2" fill="#2a2a2a"/>
    <rect x="158" y="58" width="16" height="6" rx="2" fill="#2a2a2a"/>
    <!-- cable -->
    <line x1="155" y1="60" x2="120" y2="75" stroke="${c}" stroke-width="2"/>
    <!-- person leaning forward then back -->
    <circle cx="80" cy="48" r="11" fill="#2e2e2e"/>
    <!-- torso angled forward -->
    <line x1="80" y1="59" x2="75" y2="82" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <!-- arms forward -->
    <line x1="78" y1="67" x2="55" y2="62" stroke="#2e2e2e" stroke-width="4" stroke-linecap="round"/>
    <line x1="72" y1="70" x2="50" y2="68" stroke="#2e2e2e" stroke-width="4" stroke-linecap="round"/>
    <!-- motion arrow -->
    <path d="M90 50 Q110 30 120 50" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
    <polygon points="116,48 124,54 120,44" fill="${c}"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">LOMBAR MÁQUINA</text>
  </svg>`,

  // Agachamento Articulado — smith machine squat
  B1: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- frame -->
    <rect x="25" y="18" width="8" height="122" rx="3" fill="#1e1e1e"/>
    <rect x="167" y="18" width="8" height="122" rx="3" fill="#1e1e1e"/>
    <rect x="25" y="18" width="150" height="8" rx="3" fill="#1e1e1e"/>
    <!-- bar on person's back -->
    <rect x="40" y="72" width="120" height="8" rx="4" fill="#3a3a3a"/>
    <rect x="30" y="63" width="14" height="26" rx="4" fill="#2a2a2a"/>
    <rect x="156" y="63" width="14" height="26" rx="4" fill="#2a2a2a"/>
    <!-- guide rails -->
    <line x1="100" y1="26" x2="100" y2="140" stroke="#333" stroke-width="1" stroke-dasharray="4 3"/>
    <!-- person squatting -->
    <circle cx="100" cy="58" r="11" fill="#2e2e2e"/>
    <line x1="100" y1="69" x2="100" y2="76" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <!-- thighs bent 90 deg -->
    <line x1="100" y1="76" x2="78" y2="100" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <line x1="100" y1="76" x2="122" y2="100" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <!-- calves -->
    <line x1="78" y1="100" x2="72" y2="130" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="122" y1="100" x2="128" y2="130" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- feet -->
    <line x1="72" y1="130" x2="60" y2="133" stroke="#2e2e2e" stroke-width="4" stroke-linecap="round"/>
    <line x1="128" y1="130" x2="140" y2="133" stroke="#2e2e2e" stroke-width="4" stroke-linecap="round"/>
    <!-- depth arrow -->
    <path d="M148 76 L148 102" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
    <polygon points="144,100 152,100 148,108" fill="${c}"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">AGACHAMENTO</text>
  </svg>`,

  // Flexora Vertical — leg curl seated
  B2: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- machine seat & back -->
    <rect x="30" y="60" width="80" height="15" rx="5" fill="#1e1e1e"/>
    <rect x="30" y="40" width="15" height="35" rx="5" fill="#1e1e1e"/>
    <!-- leg pad arm -->
    <line x1="110" y1="70" x2="140" y2="100" stroke="#2a2a2a" stroke-width="8" stroke-linecap="round"/>
    <rect x="134" y="94" width="18" height="12" rx="5" fill="#333"/>
    <!-- weight stack -->
    <rect x="155" y="30" width="22" height="70" rx="4" fill="#1e1e1e"/>
    <rect x="158" y="34" width="16" height="7" rx="2" fill="${c}55"/>
    <rect x="158" y="43" width="16" height="7" rx="2" fill="#2a2a2a"/>
    <rect x="158" y="52" width="16" height="7" rx="2" fill="#2a2a2a"/>
    <rect x="158" y="61" width="16" height="7" rx="2" fill="#2a2a2a"/>
    <!-- cable -->
    <line x1="155" y1="58" x2="140" y2="100" stroke="${c}" stroke-width="2"/>
    <!-- person seated -->
    <circle cx="68" cy="46" r="11" fill="#2e2e2e"/>
    <line x1="68" y1="57" x2="68" y2="73" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <!-- thigh horizontal -->
    <line x1="68" y1="68" x2="108" y2="68" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- lower leg bent -->
    <line x1="108" y1="68" x2="138" y2="100" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- curl arc -->
    <path d="M115 68 Q130 55 138 68" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 2"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">FLEXORA VERTICAL</text>
  </svg>`,

  // Leg Press 45 — inclined platform
  B3: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- inclined rail -->
    <line x1="25" y1="130" x2="165" y2="30" stroke="#1e1e1e" stroke-width="8" stroke-linecap="round"/>
    <line x1="35" y1="135" x2="175" y2="35" stroke="#1e1e1e" stroke-width="3"/>
    <!-- seat/back pad on incline -->
    <rect x="30" y="95" width="55" height="15" rx="5" fill="#252525" transform="rotate(-35 57 102)"/>
    <!-- platform at top -->
    <rect x="130" y="25" width="40" height="18" rx="5" fill="#2a2a2a"/>
    <!-- person reclined -->
    <circle cx="55" cy="82" r="10" fill="#2e2e2e"/>
    <!-- torso along incline -->
    <line x1="55" y1="92" x2="75" y2="115" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <!-- legs pushing up to platform -->
    <line x1="55" y1="88" x2="110" y2="50" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <line x1="60" y1="90" x2="115" y2="52" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <!-- feet on platform -->
    <line x1="110" y1="50" x2="130" y2="36" stroke="#2e2e2e" stroke-width="4" stroke-linecap="round"/>
    <line x1="115" y1="52" x2="135" y2="38" stroke="#2e2e2e" stroke-width="4" stroke-linecap="round"/>
    <!-- weight plates on platform sides -->
    <rect x="165" y="22" width="10" height="24" rx="3" fill="#333"/>
    <rect x="177" y="24" width="8" height="20" rx="2" fill="${c}55"/>
    <!-- push arrow -->
    <path d="M95 65 L115 48" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
    <polygon points="111,44 119,50 113,54" fill="${c}"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">LEG PRESS 45°</text>
  </svg>`,

  // Cadeira Abdutora — hip abductor machine
  B4: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- machine seat -->
    <rect x="65" y="80" width="70" height="15" rx="5" fill="#1e1e1e"/>
    <rect x="65" y="55" width="15" height="30" rx="4" fill="#1e1e1e"/>
    <!-- leg pads (open position) -->
    <rect x="25" y="88" width="40" height="10" rx="4" fill="#2a2a2a"/>
    <rect x="135" y="88" width="40" height="10" rx="4" fill="#2a2a2a"/>
    <!-- pivot arms -->
    <line x1="65" y1="93" x2="35" y2="93" stroke="#333" stroke-width="5" stroke-linecap="round"/>
    <line x1="135" y1="93" x2="165" y2="93" stroke="#333" stroke-width="5" stroke-linecap="round"/>
    <!-- weight stack -->
    <rect x="88" y="25" width="24" height="50" rx="4" fill="#1e1e1e"/>
    <rect x="91" y="29" width="18" height="7" rx="2" fill="${c}55"/>
    <rect x="91" y="38" width="18" height="7" rx="2" fill="#2a2a2a"/>
    <rect x="91" y="47" width="18" height="7" rx="2" fill="#2a2a2a"/>
    <!-- person seated -->
    <circle cx="100" cy="62" r="10" fill="#2e2e2e"/>
    <line x1="100" y1="72" x2="100" y2="82" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <!-- legs spread apart -->
    <line x1="100" y1="82" x2="55" y2="90" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="100" y1="82" x2="145" y2="90" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- motion arrows -->
    <path d="M42 85 L28 85" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
    <polygon points="30,81 22,85 30,89" fill="${c}"/>
    <path d="M158 85 L172 85" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
    <polygon points="170,81 178,85 170,89" fill="${c}"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">CADEIRA ABDUTORA</text>
  </svg>`,

  // Cadeira Adutora — hip adductor (legs closing)
  B5: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- machine seat -->
    <rect x="65" y="80" width="70" height="15" rx="5" fill="#1e1e1e"/>
    <rect x="65" y="55" width="15" height="30" rx="4" fill="#1e1e1e"/>
    <!-- leg pads (closed/inner position) -->
    <rect x="75" y="88" width="20" height="10" rx="4" fill="${c}55"/>
    <rect x="105" y="88" width="20" height="10" rx="4" fill="${c}55"/>
    <!-- pivot arms angled in -->
    <line x1="65" y1="93" x2="78" y2="93" stroke="${c}44" stroke-width="5" stroke-linecap="round"/>
    <line x1="135" y1="93" x2="122" y2="93" stroke="${c}44" stroke-width="5" stroke-linecap="round"/>
    <!-- outer pad positions (ghost) -->
    <rect x="28" y="88" width="36" height="10" rx="4" fill="#1a1a1a" stroke="#222" stroke-width="1"/>
    <rect x="136" y="88" width="36" height="10" rx="4" fill="#1a1a1a" stroke="#222" stroke-width="1"/>
    <!-- weight stack -->
    <rect x="88" y="25" width="24" height="50" rx="4" fill="#1e1e1e"/>
    <rect x="91" y="29" width="18" height="7" rx="2" fill="${c}55"/>
    <rect x="91" y="38" width="18" height="7" rx="2" fill="#2a2a2a"/>
    <rect x="91" y="47" width="18" height="7" rx="2" fill="#2a2a2a"/>
    <!-- person seated, legs closing -->
    <circle cx="100" cy="62" r="10" fill="#2e2e2e"/>
    <line x1="100" y1="72" x2="100" y2="82" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <line x1="100" y1="82" x2="83" y2="90" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="100" y1="82" x2="117" y2="90" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- closing arrows -->
    <path d="M58 90 L74 90" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
    <polygon points="72,86 80,90 72,94" fill="${c}"/>
    <path d="M142 90 L126 90" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
    <polygon points="128,86 120,90 128,94" fill="${c}"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">CADEIRA ADUTORA</text>
  </svg>`,

  // Panturrilha Leg Press — calf raise on horizontal press
  B6: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- horizontal machine frame -->
    <rect x="15" y="65" width="10" height="70" rx="3" fill="#1e1e1e"/>
    <rect x="15" y="65" width="160" height="10" rx="3" fill="#1e1e1e"/>
    <!-- back rest -->
    <rect x="15" y="45" width="55" height="25" rx="5" fill="#252525"/>
    <!-- platform -->
    <rect x="140" y="45" width="40" height="30" rx="5" fill="#2a2a2a"/>
    <!-- weight plates on platform -->
    <rect x="175" y="42" width="12" height="36" rx="3" fill="#333"/>
    <rect x="158" y="44" width="10" height="32" rx="3" fill="${c}44"/>
    <!-- person lying, legs extended -->
    <circle cx="38" cy="55" r="10" fill="#2e2e2e"/>
    <line x1="38" y1="65" x2="38" y2="75" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <line x1="38" y1="70" x2="140" y2="62" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <line x1="38" y1="72" x2="140" y2="66" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- feet on platform, heels raised -->
    <line x1="140" y1="58" x2="152" y2="48" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="140" y1="62" x2="152" y2="52" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- calf raise arrows -->
    <path d="M150 60 L150 45" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
    <polygon points="146,47 154,47 150,40" fill="${c}"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">PANTURRILHA LEG PRESS</text>
  </svg>`,

  // Abdominal Canivete — jack-knife crunch
  B7: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- mat -->
    <rect x="20" y="115" width="160" height="8" rx="4" fill="#1e1e1e"/>
    <!-- person flat (ghost) -->
    <circle cx="50" cy="105" r="8" fill="#1a1a1a"/>
    <line x1="50" y1="113" x2="150" y2="113" stroke="#1a1a1a" stroke-width="4" stroke-linecap="round"/>
    <!-- person crunching (V position) -->
    <!-- torso rising -->
    <circle cx="68" cy="82" r="10" fill="#2e2e2e"/>
    <line x1="68" y1="92" x2="100" y2="110" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <!-- legs rising to meet -->
    <line x1="100" y1="110" x2="130" y2="82" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <line x1="100" y1="110" x2="125" y2="80" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- arms reaching to feet -->
    <line x1="68" y1="88" x2="125" y2="80" stroke="#2e2e2e" stroke-width="4" stroke-linecap="round"/>
    <line x1="68" y1="90" x2="128" y2="84" stroke="#2e2e2e" stroke-width="3" stroke-linecap="round"/>
    <!-- V shape highlight -->
    <path d="M68 92 L100 110 L130 82" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 2"/>
    <!-- motion arrows -->
    <path d="M55 105 Q50 90 64 84" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
    <polygon points="60,85 68,80 66,88" fill="${c}"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">ABDOMINAL CANIVETE</text>
  </svg>`,

  // Alternado — alternating flutter kick
  B8: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- mat -->
    <rect x="20" y="118" width="160" height="8" rx="4" fill="#1e1e1e"/>
    <!-- person lying on back -->
    <circle cx="42" cy="108" r="10" fill="#2e2e2e"/>
    <!-- torso -->
    <line x1="42" y1="118" x2="100" y2="118" stroke="#2e2e2e" stroke-width="7" stroke-linecap="round"/>
    <!-- right arm up -->
    <line x1="48" y1="112" x2="75" y2="88" stroke="#2e2e2e" stroke-width="4" stroke-linecap="round"/>
    <!-- left arm down (still) -->
    <line x1="36" y1="112" x2="20" y2="118" stroke="#2e2e2e" stroke-width="4" stroke-linecap="round"/>
    <!-- left leg up -->
    <line x1="100" y1="118" x2="140" y2="88" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <line x1="140" y1="88" x2="158" y2="92" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- right leg down -->
    <line x1="100" y1="118" x2="145" y2="118" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <line x1="145" y1="118" x2="168" y2="116" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- alternating arrows -->
    <path d="M130 118 Q135 103 140 88" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 2"/>
    <path d="M75 88 Q80 103 85 118" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 2"/>
    <!-- core highlight -->
    <ellipse cx="100" cy="115" rx="15" ry="5" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="2 2"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">ALTERNADO</text>
  </svg>`,

  // Supino Vertical — vertical chest press machine
  C1: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- machine frame -->
    <rect x="20" y="20" width="15" height="120" rx="4" fill="#1e1e1e"/>
    <rect x="165" y="20" width="15" height="120" rx="4" fill="#1e1e1e"/>
    <!-- seat & back pad -->
    <rect x="60" y="90" width="80" height="15" rx="5" fill="#252525"/>
    <rect x="60" y="50" width="15" height="45" rx="5" fill="#252525"/>
    <!-- handles/bars -->
    <rect x="75" y="65" width="50" height="8" rx="4" fill="#3a3a3a"/>
    <!-- weight stack left -->
    <rect x="20" y="25" width="15" height="70" rx="0" fill="transparent"/>
    <rect x="22" y="28" width="11" height="7" rx="2" fill="${c}55"/>
    <rect x="22" y="37" width="11" height="7" rx="2" fill="#2a2a2a"/>
    <rect x="22" y="46" width="11" height="7" rx="2" fill="#2a2a2a"/>
    <rect x="22" y="55" width="11" height="7" rx="2" fill="#2a2a2a"/>
    <!-- cables -->
    <line x1="33" y1="45" x2="75" y2="68" stroke="${c}" stroke-width="1.5"/>
    <line x1="167" y1="45" x2="125" y2="68" stroke="${c}" stroke-width="1.5"/>
    <!-- person seated pressing up -->
    <circle cx="100" cy="58" r="10" fill="#2e2e2e"/>
    <line x1="100" y1="68" x2="100" y2="88" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <!-- arms pushing up from shoulder -->
    <line x1="92" y1="73" x2="78" y2="68" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="108" y1="73" x2="122" y2="68" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- legs -->
    <line x1="96" y1="88" x2="90" y2="110" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="104" y1="88" x2="110" y2="110" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- push arrows -->
    <path d="M100 58 L100 42" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
    <polygon points="96,44 104,44 100,36" fill="${c}"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">SUPINO VERTICAL</text>
  </svg>`,

  // Supino Inclinado Articulado
  C2: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- inclined back rest -->
    <rect x="30" y="55" width="15" height="70" rx="5" fill="#1e1e1e" transform="rotate(-20 37 90)"/>
    <!-- seat -->
    <rect x="50" y="105" width="70" height="14" rx="5" fill="#252525"/>
    <!-- machine frame -->
    <rect x="150" y="20" width="15" height="110" rx="4" fill="#1e1e1e"/>
    <!-- weight stack -->
    <rect x="153" y="24" width="9" height="7" rx="2" fill="${c}55"/>
    <rect x="153" y="33" width="9" height="7" rx="2" fill="#2a2a2a"/>
    <rect x="153" y="42" width="9" height="7" rx="2" fill="#2a2a2a"/>
    <rect x="153" y="51" width="9" height="7" rx="2" fill="#2a2a2a"/>
    <!-- articulated arms -->
    <line x1="150" y1="50" x2="110" y2="72" stroke="#333" stroke-width="5" stroke-linecap="round"/>
    <line x1="110" y1="72" x2="90" y2="65" stroke="#3a3a3a" stroke-width="5" stroke-linecap="round"/>
    <circle cx="110" cy="72" r="5" fill="${c}"/>
    <!-- handles -->
    <rect x="80" y="61" width="15" height="8" rx="4" fill="#3a3a3a"/>
    <!-- cable -->
    <line x1="150" y1="50" x2="95" y2="65" stroke="${c}" stroke-width="1.5"/>
    <!-- person inclined -->
    <circle cx="60" cy="70" r="10" fill="#2e2e2e"/>
    <line x1="60" y1="80" x2="63" y2="107" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <!-- arms pushing up-forward -->
    <line x1="60" y1="76" x2="85" y2="65" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="68" y1="74" x2="90" y2="66" stroke="#2e2e2e" stroke-width="4" stroke-linecap="round"/>
    <!-- push arrow -->
    <path d="M80 65 Q92 55 96 62" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
    <polygon points="94,57 100,64 96,68" fill="${c}"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">SUPINO INCLINADO</text>
  </svg>`,

  // Supino Reto Articulado
  C3: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- machine frame -->
    <rect x="150" y="20" width="15" height="115" rx="4" fill="#1e1e1e"/>
    <!-- weight stack -->
    <rect x="153" y="24" width="9" height="7" rx="2" fill="${c}55"/>
    <rect x="153" y="33" width="9" height="7" rx="2" fill="#2a2a2a"/>
    <rect x="153" y="42" width="9" height="7" rx="2" fill="#2a2a2a"/>
    <rect x="153" y="51" width="9" height="7" rx="2" fill="#2a2a2a"/>
    <!-- seat & back (upright) -->
    <rect x="35" y="50" width="15" height="75" rx="5" fill="#1e1e1e"/>
    <rect x="50" y="110" width="80" height="15" rx="5" fill="#252525"/>
    <!-- articulated arm horizontal -->
    <line x1="150" y1="75" x2="105" y2="75" stroke="#333" stroke-width="5" stroke-linecap="round"/>
    <circle cx="115" cy="75" r="5" fill="${c}"/>
    <!-- handles -->
    <rect x="90" y="70" width="18" height="10" rx="5" fill="#3a3a3a"/>
    <!-- cable -->
    <line x1="150" y1="72" x2="108" y2="74" stroke="${c}" stroke-width="1.5"/>
    <!-- person seated, arms forward -->
    <circle cx="68" cy="65" r="10" fill="#2e2e2e"/>
    <line x1="68" y1="75" x2="68" y2="108" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <!-- arms pushing forward at chest height -->
    <line x1="68" y1="78" x2="92" y2="75" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="68" y1="80" x2="92" y2="78" stroke="#2e2e2e" stroke-width="4" stroke-linecap="round"/>
    <!-- legs -->
    <line x1="64" y1="108" x2="58" y2="130" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="72" y1="108" x2="78" y2="130" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- push arrow -->
    <path d="M90 76 L108 75" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
    <polygon points="106,71 114,75 106,79" fill="${c}"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">SUPINO RETO ART.</text>
  </svg>`,

  // Desenvolvimento Máquina — shoulder press machine
  C4: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- frame -->
    <rect x="20" y="20" width="12" height="115" rx="4" fill="#1e1e1e"/>
    <rect x="168" y="20" width="12" height="115" rx="4" fill="#1e1e1e"/>
    <rect x="20" y="20" width="160" height="10" rx="3" fill="#1e1e1e"/>
    <!-- weight stacks -->
    <rect x="22" y="30" width="8" height="8" rx="2" fill="${c}55"/>
    <rect x="22" y="40" width="8" height="8" rx="2" fill="#2a2a2a"/>
    <rect x="22" y="50" width="8" height="8" rx="2" fill="#2a2a2a"/>
    <rect x="170" y="30" width="8" height="8" rx="2" fill="${c}55"/>
    <rect x="170" y="40" width="8" height="8" rx="2" fill="#2a2a2a"/>
    <rect x="170" y="50" width="8" height="8" rx="2" fill="#2a2a2a"/>
    <!-- handles (raised position) -->
    <rect x="55" y="42" width="25" height="8" rx="4" fill="#3a3a3a"/>
    <rect x="120" y="42" width="25" height="8" rx="4" fill="#3a3a3a"/>
    <!-- cables -->
    <line x1="32" y1="45" x2="55" y2="46" stroke="${c}" stroke-width="1.5"/>
    <line x1="168" y1="45" x2="145" y2="46" stroke="${c}" stroke-width="1.5"/>
    <!-- seat -->
    <rect x="70" y="100" width="60" height="14" rx="5" fill="#252525"/>
    <rect x="70" y="75" width="14" height="30" rx="4" fill="#252525"/>
    <!-- person pressing overhead -->
    <circle cx="100" cy="62" r="11" fill="#2e2e2e"/>
    <line x1="100" y1="73" x2="100" y2="98" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <!-- arms up pressing handles -->
    <line x1="92" y1="73" x2="68" y2="48" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="108" y1="73" x2="132" y2="48" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- legs -->
    <line x1="95" y1="98" x2="88" y2="120" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="105" y1="98" x2="112" y2="120" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- push arrows -->
    <path d="M68 48 L68 32" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
    <polygon points="64,34 72,34 68,26" fill="${c}"/>
    <path d="M132 48 L132 32" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
    <polygon points="128,34 136,34 132,26" fill="${c}"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">DESENVOLVIMENTO</text>
  </svg>`,

  // Elevação Lateral Halteres
  C5: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- dumbbell rack hint -->
    <rect x="155" y="80" width="30" height="50" rx="4" fill="#141414"/>
    <rect x="158" y="85" width="24" height="6" rx="2" fill="#1e1e1e"/>
    <rect x="158" y="93" width="24" height="6" rx="2" fill="#1e1e1e"/>
    <rect x="158" y="101" width="24" height="6" rx="2" fill="#1e1e1e"/>
    <!-- left dumbbell raised -->
    <rect x="22" y="55" width="28" height="7" rx="3.5" fill="#3a3a3a"/>
    <rect x="15" y="50" width="10" height="17" rx="3" fill="${c}66"/>
    <rect x="47" y="50" width="10" height="17" rx="3" fill="${c}66"/>
    <!-- right dumbbell raised -->
    <rect x="150" y="55" width="28" height="7" rx="3.5" fill="#3a3a3a"/>
    <rect x="143" y="50" width="10" height="17" rx="3" fill="${c}66"/>
    <rect x="175" y="50" width="10" height="17" rx="3" fill="${c}66"/>
    <!-- person standing, arms out -->
    <circle cx="100" cy="52" r="12" fill="#2e2e2e"/>
    <line x1="100" y1="64" x2="100" y2="105" stroke="#2e2e2e" stroke-width="7" stroke-linecap="round"/>
    <!-- arms raised laterally -->
    <line x1="92" y1="72" x2="52" y2="58" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="108" y1="72" x2="148" y2="58" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- legs -->
    <line x1="95" y1="105" x2="88" y2="138" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <line x1="105" y1="105" x2="112" y2="138" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <!-- lift arcs -->
    <path d="M52 75 Q42 65 52 55" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 2"/>
    <path d="M148 75 Q158 65 148 55" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 2"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">ELEVAÇÃO LATERAL</text>
  </svg>`,

  // Tríceps Francês — overhead tricep extension
  C6: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- bench -->
    <rect x="40" y="105" width="120" height="12" rx="5" fill="#1e1e1e"/>
    <rect x="55" y="117" width="10" height="15" rx="3" fill="#1e1e1e"/>
    <rect x="135" y="117" width="10" height="15" rx="3" fill="#1e1e1e"/>
    <!-- EZ bar overhead -->
    <rect x="70" y="32" width="60" height="8" rx="4" fill="#3a3a3a"/>
    <!-- plates on bar -->
    <rect x="62" y="26" width="10" height="20" rx="3" fill="#2a2a2a"/>
    <rect x="128" y="26" width="10" height="20" rx="3" fill="#2a2a2a"/>
    <!-- person lying, arms up then bent back -->
    <circle cx="80" cy="95" r="10" fill="#2e2e2e"/>
    <line x1="80" y1="105" x2="120" y2="105" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <!-- upper arms vertical (to ceiling) -->
    <line x1="90" y1="97" x2="95" y2="52" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="100" y1="97" x2="105" y2="52" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- forearms bent back (lowered) - ghost -->
    <line x1="95" y1="52" x2="88" y2="72" stroke="#1e1e1e" stroke-width="4" stroke-linecap="round"/>
    <line x1="105" y1="52" x2="112" y2="72" stroke="#1e1e1e" stroke-width="4" stroke-linecap="round"/>
    <!-- motion arc -->
    <path d="M90 70 Q80 55 90 40" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 2"/>
    <!-- elbow hinge dots -->
    <circle cx="95" cy="52" r="4" fill="${c}"/>
    <circle cx="105" cy="52" r="4" fill="${c}"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">TRÍCEPS FRANCÊS</text>
  </svg>`,

  // Tríceps Corda — rope pushdown
  C7: (c) => `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="180" height="140" rx="8" fill="#111" stroke="#222" stroke-width="1"/>
    <!-- cable tower -->
    <rect x="82" y="18" width="36" height="100" rx="5" fill="#1e1e1e"/>
    <!-- weight stack -->
    <rect x="85" y="22" width="30" height="8" rx="2" fill="${c}55"/>
    <rect x="85" y="32" width="30" height="8" rx="2" fill="#252525"/>
    <rect x="85" y="42" width="30" height="8" rx="2" fill="#252525"/>
    <rect x="85" y="52" width="30" height="8" rx="2" fill="#252525"/>
    <rect x="85" y="62" width="30" height="8" rx="2" fill="#252525"/>
    <!-- pulley at top -->
    <circle cx="100" cy="18" r="8" fill="none" stroke="#444" stroke-width="2"/>
    <circle cx="100" cy="18" r="3" fill="#555"/>
    <!-- rope coming down & splitting -->
    <line x1="100" y1="26" x2="100" y2="65" stroke="${c}" stroke-width="2.5"/>
    <!-- rope splits at bottom -->
    <line x1="100" y1="65" x2="82" y2="90" stroke="${c}" stroke-width="2.5"/>
    <line x1="100" y1="65" x2="118" y2="90" stroke="${c}" stroke-width="2.5"/>
    <!-- rope ends flared out -->
    <line x1="82" y1="90" x2="72" y2="95" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
    <line x1="118" y1="90" x2="128" y2="95" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
    <!-- person standing, arms down -->
    <circle cx="100" cy="55" r="11" fill="#2e2e2e"/>
    <line x1="100" y1="66" x2="100" y2="95" stroke="#2e2e2e" stroke-width="6" stroke-linecap="round"/>
    <!-- upper arms tucked to sides -->
    <line x1="92" y1="70" x2="88" y2="78" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="108" y1="70" x2="112" y2="78" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- forearms pushing down -->
    <line x1="88" y1="78" x2="80" y2="92" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="112" y1="78" x2="120" y2="92" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <!-- legs -->
    <line x1="96" y1="95" x2="90" y2="125" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <line x1="104" y1="95" x2="110" y2="125" stroke="#2e2e2e" stroke-width="5" stroke-linecap="round"/>
    <text x="100" y="152" text-anchor="middle" fill="#444" font-size="9" font-family="monospace">TRÍCEPS CORDA</text>
  </svg>`,
};

// Render SVG as img via data URI
function MachineImg({ exId, color, style }) {
  const fn = MachineSVGs[exId];
  if (!fn) return <div style={{ ...style, background: "#111" }} />;
  const svg = fn(color);
  const src = `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
  return <img src={src} alt={exId} style={{ ...style, display: "block" }} />;
}

// ── Workout data ─────────────────────────────────────────────────────────────
const workouts = {
  A: {
    label: "Treino A", sublabel: "Costas · Bíceps · Lombar", color: "#E8FF3B",
    exercises: [
      { id: "A1", name: "Puxada Alta Cross", sets: 4, reps: 12, instructions: "Puxe a barra em direção ao peito, mantendo as costas retas e os cotovelos para baixo." },
      { id: "A2", name: "Remada Máquina", sets: 3, reps: 15, instructions: "Puxe as alças em direção ao abdômen, mantendo as costas retas e os cotovelos próximos ao corpo." },
      { id: "A3", name: "Crucifixo Inverso Máquina", sets: 3, reps: 15, instructions: "Abra os braços para os lados, focando na contração da parte posterior dos ombros." },
      { id: "A4", name: "Encolhimento", sets: 3, reps: 15, instructions: "Eleve os ombros em direção às orelhas e desça lentamente." },
      { id: "A5", name: "Rosca Direta Barra Cross", sets: 4, reps: 10, instructions: "Concentre-se em flexionar os cotovelos, mantendo os braços próximos ao corpo." },
      { id: "A6", name: "Rosca Martelo", sets: 3, reps: 15, instructions: "Flexione os cotovelos com as mãos em posição neutra (palmas voltadas uma para a outra)." },
      { id: "A7", name: "Lombar Máquina", sets: 3, reps: 12, instructions: "Apoie o corpo e incline-se para frente e retorno controlado. Foque na região lombar." },
    ],
  },
  B: {
    label: "Treino B", sublabel: "Pernas · Abdômen", color: "#FF6B35",
    exercises: [
      { id: "B1", name: "Agachamento Articulado", sets: 3, reps: 15, instructions: "Agache-se com os pés na largura dos ombros, descendo o quadril até os joelhos formarem um ângulo de 90°." },
      { id: "B2", name: "Flexora Vertical", sets: 3, reps: 12, instructions: "Foque em flexionar os joelhos, contraindo os posteriores da coxa." },
      { id: "B3", name: "Leg Press 45 Graus", sets: 4, reps: 10, instructions: "Empurre a plataforma com os pés, estendendo as pernas sem travar os joelhos." },
      { id: "B4", name: "Cadeira Abdutora", sets: 4, reps: 12, instructions: "Abra as pernas contra a resistência, mantendo a postura ereta." },
      { id: "B5", name: "Cadeira Adutora", sets: 3, reps: 12, instructions: "Feche as pernas contra a resistência, mantendo a postura ereta." },
      { id: "B6", name: "Panturrilha Leg Press", sets: 4, reps: 15, instructions: "Empurre a plataforma com os pés, elevando os calcanhares e contraindo as panturrilhas." },
      { id: "B7", name: "Abdominal Canivete", sets: 3, reps: 20, instructions: "Deite-se e eleve braços e pernas em direção ao centro do corpo, contraindo o abdômen." },
      { id: "B8", name: "Alternado", sets: 3, reps: 20, instructions: "Realize o movimento alternado de pernas e braços, mantendo o abdômen contraído." },
    ],
  },
  C: {
    label: "Treino C", sublabel: "Peito · Ombros · Tríceps", color: "#00D4FF",
    exercises: [
      { id: "C1", name: "Supino Vertical", sets: 3, reps: 15, instructions: "Empurre as alças para cima, estendendo os braços acima da cabeça." },
      { id: "C2", name: "Supino Inclinado Articulado", sets: 4, reps: 12, instructions: "Empurre as alças para cima com o banco inclinado, focando na parte superior do peitoral." },
      { id: "C3", name: "Supino Reto Articulado", sets: 3, reps: 15, instructions: "Empurre as alças para frente, na altura do peito." },
      { id: "C4", name: "Desenvolvimento Máquina", sets: 4, reps: 10, instructions: "Empurre as alças para cima, trabalhando os ombros." },
      { id: "C5", name: "Elevação Lateral Halteres", sets: 3, reps: 12, instructions: "Eleve os halteres para os lados até a altura dos ombros, mantendo os braços levemente flexionados." },
      { id: "C6", name: "Tríceps Francês", sets: 3, reps: 10, instructions: "Estenda os braços acima da cabeça, abaixando o peso atrás da cabeça e retornando à posição inicial." },
      { id: "C7", name: "Tríceps Corda", sets: 3, reps: 10, instructions: "Empurre a corda para baixo, estendendo completamente os cotovelos." },
    ],
  },
};

const SK = "treino_d_w3", HK = "treino_d_h3";
function load(k, fb) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; } }
function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
function today() { return new Date().toLocaleDateString("pt-BR"); }

// ── Image Modal ──────────────────────────────────────────────────────────────
function ImageModal({ ex, color, onClose }) {
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "rgba(0,0,0,0.92)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: "24px 20px",
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#0f0f0f", borderRadius: 16, overflow: "hidden",
        width: "100%", maxWidth: 340,
        border: `1px solid ${color}33`,
        animation: "popIn 0.22s cubic-bezier(0.34,1.4,0.64,1)",
      }}>
        <MachineImg exId={ex.id} color={color} style={{ width: "100%", height: 220 }} />
        <div style={{ padding: "14px 16px", borderTop: `1px solid ${color}22` }}>
          <div style={{ fontFamily: "'Bebas Neue'", fontSize: 18, color, letterSpacing: 2, marginBottom: 4 }}>{ex.name}</div>
          <div style={{ fontSize: 11, color: "#4a4a4a", lineHeight: 1.7 }}>{ex.instructions}</div>
        </div>
        <button onClick={onClose} style={{
          width: "100%", padding: "13px", textAlign: "center",
          fontSize: 10, letterSpacing: 4, color: "#383838",
          fontFamily: "'DM Mono'", borderTop: "1px solid #141414", cursor: "pointer",
        }}>FECHAR</button>
      </div>
    </div>
  );
}

// ── Exercise Card ────────────────────────────────────────────────────────────
function ExerciseCard({ ex, color, idx, weight, onChange }) {
  const [modal, setModal] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      {modal && <ImageModal ex={ex} color={color} onClose={() => setModal(false)} />}
      <div style={{
        background: "#0d0d0d",
        border: `1px solid ${weight ? color + "44" : "#181818"}`,
        borderRadius: 12, marginBottom: 10, overflow: "hidden",
        transition: "border-color 0.3s",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 12px" }}>
          {/* Number */}
          <div style={{ fontFamily: "'Bebas Neue'", fontSize: 18, color: "#202020", minWidth: 22, flexShrink: 0 }}>
            {idx + 1}
          </div>

          {/* SVG thumb — tap → modal */}
          <button onClick={() => setModal(true)} style={{
            width: 50, height: 50, borderRadius: 9, overflow: "hidden", flexShrink: 0,
            border: `1px solid #222`, cursor: "pointer", background: "#111", padding: 0,
            position: "relative",
          }}>
            <MachineImg exId={ex.id} color={color} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{
              position: "absolute", inset: 0,
              background: "rgba(0,0,0,0.25)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 15,
            }}>🔍</div>
          </button>

          {/* Name — tap → expand instructions */}
          <button onClick={() => setExpanded(p => !p)} style={{
            flex: 1, textAlign: "left", cursor: "pointer", minWidth: 0,
          }}>
            <div style={{
              fontSize: 12, color: "#e0e0e0", fontFamily: "'DM Mono'", fontWeight: 500,
              lineHeight: 1.3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
            }}>{ex.name}</div>
            <div style={{ fontSize: 9, color: "#333", marginTop: 3, letterSpacing: 1 }}>
              {ex.sets} séries · {ex.reps} reps {expanded ? "▲" : "▼"}
            </div>
          </button>

          {/* Weight input */}
          <div style={{ flexShrink: 0, textAlign: "center" }}>
            <div style={{ fontSize: 7, color: "#2e2e2e", letterSpacing: 2, marginBottom: 3 }}>KG</div>
            <input
              type="number" inputMode="decimal" min={0} step={0.5}
              value={weight} onChange={e => onChange(e.target.value)}
              placeholder="—"
              style={{
                width: 64, height: 40, textAlign: "center",
                background: weight ? "#141414" : "#080808",
                border: `1.5px solid ${weight ? color + "88" : "#1e1e1e"}`,
                borderRadius: 8, color: weight ? color : "#252525",
                fontSize: 18, fontFamily: "'DM Mono'", fontWeight: 500,
                transition: "all 0.25s",
              }}
            />
          </div>
        </div>

        {/* Instructions expansion */}
        {expanded && (
          <div style={{
            padding: "10px 12px 14px 84px", fontSize: 11, color: "#484848",
            lineHeight: 1.8, borderTop: "1px solid #131313",
            animation: "fadeIn 0.2s ease",
          }}>
            {ex.instructions}
          </div>
        )}
      </div>
    </>
  );
}

// ── Chart ────────────────────────────────────────────────────────────────────
function MiniChart({ points, color }) {
  if (points.length < 2) return null;
  const W = 500, H = 130, pad = 20;
  const maxW = Math.max(...points.map(p => p.weight));
  const minW = Math.min(...points.map(p => p.weight));
  const range = maxW - minW || 1;
  const coords = points.map((p, i) => ({
    x: pad + (i / (points.length - 1)) * (W - pad * 2),
    y: (H - pad) - ((p.weight - minW) / range) * (H - pad * 2),
  }));
  const path = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ");
  const area = `${path} L ${coords[coords.length - 1].x} ${H} L ${coords[0].x} ${H} Z`;
  const gid = "g" + color.replace("#", "");
  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.2} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gid})`} />
      <path d={path} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {coords.map((c, i) => <circle key={i} cx={c.x} cy={c.y} r={4} fill={color} />)}
    </svg>
  );
}

// ── History Page ─────────────────────────────────────────────────────────────
function HistoryPage({ history, allExercises, getExerciseHistory }) {
  const [selId, setSelId] = useState(allExercises[0]?.id || "");
  const wKey = selId[0];
  const color = workouts[wKey]?.color || "#E8FF3B";
  const points = getExerciseHistory(selId);
  const ex = allExercises.find(e => e.id === selId);
  const maxW = points.length ? Math.max(...points.map(p => p.weight)) : 0;
  const lastW = points.length ? points[points.length - 1].weight : 0;
  const delta = points.length >= 2 ? +(lastW - points[0].weight).toFixed(1) : null;

  return (
    <div className="fade-in" style={{ padding: "22px 14px 80px", maxWidth: 600, margin: "0 auto" }}>
      <div style={{ fontFamily: "'Bebas Neue'", fontSize: 32, letterSpacing: 3 }}>PROGRESSÃO</div>
      <div style={{ fontSize: 8, color: "#333", letterSpacing: 4, marginBottom: 22 }}>HISTÓRICO DE PESOS</div>

      {Object.keys(workouts).map(wk => (
        <div key={wk} style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 11, fontFamily: "'Bebas Neue'", color: workouts[wk].color, letterSpacing: 3, marginBottom: 6 }}>
            {workouts[wk].label}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            {workouts[wk].exercises.map(e => {
              const active = selId === e.id;
              return (
                <button key={e.id} onClick={() => setSelId(e.id)} style={{
                  padding: "5px 11px", fontSize: 10, fontFamily: "'DM Mono'",
                  borderRadius: 20, cursor: "pointer", transition: "all 0.18s",
                  background: active ? workouts[wk].color : "#0e0e0e",
                  color: active ? "#0a0a0a" : "#444",
                  border: `1px solid ${active ? workouts[wk].color : "#1a1a1a"}`,
                  fontWeight: active ? "500" : "300",
                }}>
                  {e.name}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {ex && (
        <div style={{ marginTop: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
            <div style={{ width: 44, height: 44, borderRadius: 8, overflow: "hidden", border: `1px solid ${color}44`, flexShrink: 0 }}>
              <MachineImg exId={ex.id} color={color} style={{ width: "100%", height: "100%" }} />
            </div>
            <div>
              <div style={{ fontFamily: "'Bebas Neue'", fontSize: 20, color, letterSpacing: 2, lineHeight: 1 }}>{ex.name}</div>
              <div style={{ fontSize: 8, color: "#333", letterSpacing: 3 }}>{ex.sets} SÉRIES · {ex.reps} REPS</div>
            </div>
          </div>

          {points.length === 0 ? (
            <div style={{ padding: "44px 0", textAlign: "center", color: "#1e1e1e", fontSize: 10, letterSpacing: 3 }}>
              SEM DADOS — SALVE UMA SESSÃO
            </div>
          ) : (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 12 }}>
                {[
                  { label: "Máximo", val: `${maxW}kg`, c: color },
                  { label: "Último", val: `${lastW}kg`, c: color },
                  { label: "Evolução", val: delta !== null ? `${delta >= 0 ? "+" : ""}${delta}kg` : "—", c: delta > 0 ? "#4ade80" : delta < 0 ? "#f87171" : color },
                ].map((s, i) => (
                  <div key={i} style={{ background: "#0d0d0d", border: "1px solid #141414", borderRadius: 8, padding: "10px 12px" }}>
                    <div style={{ fontSize: 7, color: "#333", letterSpacing: 2, marginBottom: 3 }}>{s.label}</div>
                    <div style={{ fontFamily: "'Bebas Neue'", fontSize: 22, color: s.c }}>{s.val}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: "#0d0d0d", border: "1px solid #141414", borderRadius: 10, padding: "14px 12px", marginBottom: 12 }}>
                <div style={{ height: 110 }}><MiniChart points={points} color={color} /></div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, gap: 4, overflowX: "auto" }}>
                  {points.map((p, i) => (
                    <div key={i} style={{ textAlign: "center", minWidth: 44, flex: 1 }}>
                      <div style={{ fontFamily: "'Bebas Neue'", fontSize: 14, color }}>{p.weight}</div>
                      <div style={{ fontSize: 7, color: "#2a2a2a" }}>{p.date}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {history.length > 0 && (
        <div style={{ marginTop: 30 }}>
          <div style={{ fontSize: 8, letterSpacing: 4, color: "#252525", marginBottom: 10 }}>TODAS AS SESSÕES</div>
          {history.map((session, i) => (
            <div key={i} style={{ background: "#0d0d0d", border: "1px solid #131313", borderRadius: 8, padding: "11px 12px", marginBottom: 7 }}>
              <div style={{ fontFamily: "'Bebas Neue'", fontSize: 12, letterSpacing: 3, color: "#444", marginBottom: 8 }}>{session.date}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {session.entries.map((e, j) => {
                  const c = workouts[e.id[0]]?.color || "#f0f0f0";
                  return (
                    <div key={j} style={{ padding: "3px 9px", borderRadius: 4, fontSize: 10, color: "#555", border: `1px solid ${c}22`, background: `${c}08` }}>
                      <span style={{ color: c }}>{e.weight}kg</span> {e.name}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("A");
  const [page, setPage] = useState("treinos");
  const [weights, setWeights] = useState(() => load(SK, {}));
  const [history, setHistory] = useState(() => load(HK, []));
  const [saved, setSaved] = useState(false);

  useEffect(() => { save(SK, weights); }, [weights]);
  useEffect(() => { save(HK, history); }, [history]);

  const current = workouts[tab];

  function handleWeight(id, val) { setWeights(p => ({ ...p, [id]: val })); }

  function handleSave() {
    const entries = [];
    Object.keys(workouts).forEach(k =>
      workouts[k].exercises.forEach(ex => {
        const w = weights[ex.id];
        if (w && w !== "") entries.push({ treino: k, id: ex.id, name: ex.name, weight: w });
      })
    );
    if (!entries.length) return;
    setHistory(p => [{ date: today(), timestamp: Date.now(), entries }, ...p]);
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  }

  const allExercises = Object.values(workouts).flatMap(w => w.exercises);
  function getExerciseHistory(exId) {
    return [...history].reverse().reduce((acc, s) => {
      const e = s.entries.find(e => e.id === exId);
      if (e) acc.push({ date: s.date, weight: parseFloat(e.weight) || 0 });
      return acc;
    }, []);
  }

  return (
    <div style={{ fontFamily: "'DM Mono', monospace", minHeight: "100vh", background: "#0a0a0a", color: "#f0f0f0" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Bebas+Neue&display=swap" rel="stylesheet" />
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { overscroll-behavior-y: none; -webkit-tap-highlight-color: transparent; }
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
        input[type=number] { -moz-appearance: textfield; }
        input:focus { outline: none; }
        button { cursor: pointer; border: none; background: none; font-family: inherit; color: inherit; }
        .fade-in { animation: fadeIn 0.22s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes popIn { from { opacity: 0; transform: scale(0.88); } to { opacity: 1; transform: scale(1); } }
        ::-webkit-scrollbar { width: 3px; height: 3px; }
        ::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 2px; }
      `}</style>

      {/* HEADER */}
      <header style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "#0a0a0a", borderBottom: "1px solid #131313",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 14px", height: 54,
      }}>
        <div>
          <div style={{ fontFamily: "'Bebas Neue'", fontSize: 17, letterSpacing: 3, lineHeight: 1.1 }}>JOÃO DANIEL</div>
          <div style={{ fontSize: 7, letterSpacing: 3, color: "#333" }}>TRAINING LOG</div>
        </div>
        <nav style={{ display: "flex", background: "#0e0e0e", borderRadius: 8, padding: 3, border: "1px solid #171717", gap: 2 }}>
          {[["treinos", "💪", "Treinos"], ["historico", "📈", "Histórico"]].map(([p, icon, label]) => (
            <button key={p} onClick={() => setPage(p)} style={{
              padding: "7px 12px", fontSize: 10, borderRadius: 6, letterSpacing: 1,
              background: page === p ? "#1e1e1e" : "transparent",
              color: page === p ? "#f0f0f0" : "#3a3a3a",
              transition: "all 0.18s", display: "flex", alignItems: "center", gap: 5,
            }}>
              <span style={{ fontSize: 13 }}>{icon}</span>
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </header>

      {page === "treinos" ? (
        <div className="fade-in">
          {/* TABS */}
          <div style={{ display: "flex", borderBottom: "1px solid #131313" }}>
            {Object.keys(workouts).map(key => {
              const w = workouts[key];
              const active = tab === key;
              return (
                <button key={key} onClick={() => setTab(key)} style={{
                  flex: 1, padding: "13px 4px", fontFamily: "'Bebas Neue'",
                  fontSize: 16, letterSpacing: 2, textAlign: "center",
                  color: active ? w.color : "#222",
                  borderBottom: `2px solid ${active ? w.color : "transparent"}`,
                  transition: "all 0.2s",
                }}>
                  {w.label}
                </button>
              );
            })}
          </div>

          {/* EXERCISES */}
          <div key={tab} className="fade-in" style={{ padding: "18px 14px 120px", maxWidth: 600, margin: "0 auto" }}>
            <div style={{ marginBottom: 16, display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontFamily: "'Bebas Neue'", fontSize: 36, color: current.color, lineHeight: 1 }}>{current.label}</div>
                <div style={{ fontSize: 9, color: "#333", letterSpacing: 2, marginTop: 2 }}>{current.sublabel}</div>
              </div>
              <div style={{ fontSize: 9, color: "#222", letterSpacing: 2 }}>{current.exercises.length} EX.</div>
            </div>
            <div style={{ fontSize: 9, color: "#252525", marginBottom: 12, display: "flex", alignItems: "center", gap: 5 }}>
              <span>🔍</span> Toque na miniatura para ver a máquina
            </div>

            {current.exercises.map((ex, idx) => (
              <ExerciseCard key={ex.id} ex={ex} color={current.color} idx={idx}
                weight={weights[ex.id] || ""} onChange={val => handleWeight(ex.id, val)} />
            ))}
          </div>

          {/* SAVE BUTTON */}
          <div style={{
            position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 50,
            padding: "10px 14px 18px",
            background: "linear-gradient(to top, #0a0a0a 60%, transparent)",
          }}>
            <button onClick={handleSave} style={{
              width: "100%", maxWidth: 600, display: "block", margin: "0 auto",
              padding: "15px", fontFamily: "'Bebas Neue'", fontSize: 14, letterSpacing: 4,
              borderRadius: 12, transition: "all 0.3s",
              background: saved ? current.color : "transparent",
              color: saved ? "#0a0a0a" : current.color,
              border: `1.5px solid ${current.color}`,
            }}>
              {saved ? "✓  SESSÃO SALVA!" : "SALVAR SESSÃO"}
            </button>
          </div>
        </div>
      ) : (
        <HistoryPage history={history} allExercises={allExercises} getExerciseHistory={getExerciseHistory} />
      )}
    </div>
  );
}
