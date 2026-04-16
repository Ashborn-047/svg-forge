/* ====================================================
   SVG FORGE — ANIMATION DATA
   All animation categories and their configurations.
   ==================================================== */

const CATEGORIES = [
  {
    id:'stroke',label:'Stroke & Path',color:'#3b82f6',
    animations:[
      {
        id:'stroke-draw',tag:'Stroke',title:'Stroke Draw-On',
        desc:'The classic pen effect using stroke-dasharray and dashoffset.',
        difficulty:'beginner',
        labControls:[
          {id:'dur',label:'Duration',min:0.5,max:5,step:0.1,default:2.5,unit:'s'},
          {id:'sw',label:'Stroke Width',min:1,max:8,step:0.5,default:3,unit:'px'},
        ],
        labColors:['#3b82f6','#06b6d4','#8b5cf6','#f43f5e','#10b981','#f59e0b'],
        labDefault:'#3b82f6',
        labSVG:(p)=>`<svg viewBox="0 0 240 100" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 75 C35 20 65 15 85 45 C105 75 110 80 135 50 C160 20 175 25 195 40 C210 50 215 60 220 55"
            fill="none" stroke="${p.color}" stroke-width="${p.sw}" stroke-linecap="round"
            stroke-dasharray="600" stroke-dashoffset="600">
            <animate attributeName="stroke-dashoffset" from="600" to="0" dur="${p.dur}s" repeatCount="indefinite" fill="freeze"/>
          </path></svg>`,
        labCode:(p)=>`<path d="M20 75 C35 20 65 15 85 45 ..." fill="none"
  stroke="${p.color}" stroke-width="${p.sw}"
  stroke-dasharray="600" stroke-dashoffset="600">
  <animate attributeName="stroke-dashoffset"
    from="600" to="0" dur="${p.dur}s"
    repeatCount="indefinite"/>
</path>`,
        preview:`<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg"><path d="M20 80 C20 80 50 20 80 20 C110 20 110 80 140 80 C170 80 180 30 180 30" fill="none" stroke="#3b82f6" stroke-width="3" stroke-linecap="round" stroke-dasharray="400" stroke-dashoffset="400"><animate attributeName="stroke-dashoffset" from="400" to="0" dur="2.5s" repeatCount="indefinite" fill="freeze"/></path></svg>`,
        steps:[
          {title:'Measure total path length',body:'Every SVG path has a total length. Retrieve it with <code>path.getTotalLength()</code> — this is your magic number.',code:`const path = document.querySelector('path');
const len = path.getTotalLength(); // e.g. 350`,preview:`<svg viewBox="0 0 200 40" xmlns="http://www.w3.org/2000/svg"><path d="M20 20 C60 -10 140 50 180 20" fill="none" stroke="#3b82f6" stroke-width="3" stroke-linecap="round"/></svg>`},
          {title:'Set dasharray = path length',body:'Setting <code>stroke-dasharray</code> to the full path length creates one single dash covering the entire path.',code:`path.style.strokeDasharray = len;`,preview:`<svg viewBox="0 0 200 40" xmlns="http://www.w3.org/2000/svg"><path d="M20 20 C60 -10 140 50 180 20" fill="none" stroke="#3b82f6" stroke-width="3" stroke-linecap="round" stroke-dasharray="180"/></svg>`},
          {title:'Offset hides it completely',body:'Setting <code>stroke-dashoffset</code> to the same length shifts the dash fully off the path — making it invisible.',code:`path.style.strokeDashoffset = len; // path is now invisible`,preview:`<svg viewBox="0 0 200 40" xmlns="http://www.w3.org/2000/svg"><path d="M20 20 C60 -10 140 50 180 20" fill="none" stroke="#2a3350" stroke-width="3" stroke-linecap="round" stroke-dasharray="180" stroke-dashoffset="180"/><text x="100" y="28" text-anchor="middle" font-size="10" fill="#5c6b7d" font-family="monospace">hidden (offset = length)</text></svg>`},
          {title:'Animate offset to 0',body:'Animating <code>stroke-dashoffset</code> from <em>length → 0</em> slides the dash into view. This is the "drawing" effect.',code:`<animate attributeName="stroke-dashoffset"
  from="400" to="0"
  dur="2s" fill="freeze"
  repeatCount="indefinite"/>`,preview:`<svg viewBox="0 0 200 40" xmlns="http://www.w3.org/2000/svg"><path d="M20 20 C60 -10 140 50 180 20" fill="none" stroke="#3b82f6" stroke-width="3" stroke-linecap="round" stroke-dasharray="180" stroke-dashoffset="180"><animate attributeName="stroke-dashoffset" from="180" to="0" dur="2.5s" repeatCount="indefinite" fill="freeze"/></path></svg>`},
        ],
        tip:'Use <strong>stroke-linecap: round</strong> for a natural pen tip. Combine with <strong>ease-in-out</strong> timing for a realistic writing feel.'
      },
      {
        id:'multi-stroke',tag:'Stroke',title:'Staggered Multi-Path Draw',
        desc:'Multiple paths drawn in sequence with animation-delay cascades.',
        difficulty:'beginner',
        labControls:[
          {id:'gap',label:'Stagger Gap',min:0.1,max:1,step:0.05,default:0.35,unit:'s'},
          {id:'dur',label:'Draw Speed',min:0.3,max:2,step:0.1,default:0.8,unit:'s'},
        ],
        labColors:['#3b82f6','#06b6d4','#8b5cf6','#f43f5e','#10b981'],
        labDefault:'#3b82f6',
        labSVG:(p)=>`<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
          <g fill="none" stroke-width="3" stroke-linecap="round">
            <path d="M20 30 H180" stroke="${p.color}" stroke-dasharray="160" stroke-dashoffset="160"><animate attributeName="stroke-dashoffset" from="160" to="0" dur="${p.dur}s" begin="0s" repeatCount="indefinite" fill="freeze"/></path>
            <path d="M20 50 H150" stroke="${p.color}" stroke-dasharray="130" stroke-dashoffset="130" opacity=".75"><animate attributeName="stroke-dashoffset" from="130" to="0" dur="${p.dur}s" begin="${p.gap}s" repeatCount="indefinite" fill="freeze"/></path>
            <path d="M20 70 H120" stroke="${p.color}" stroke-dasharray="100" stroke-dashoffset="100" opacity=".5"><animate attributeName="stroke-dashoffset" from="100" to="0" dur="${p.dur}s" begin="${(p.gap*2).toFixed(2)}s" repeatCount="indefinite" fill="freeze"/></path>
          </g></svg>`,
        labCode:(p)=>`<path stroke-dasharray="160" stroke-dashoffset="160">
  <animate attributeName="stroke-dashoffset"
    from="160" to="0" dur="${p.dur}s" begin="0s"/>
</path>
<path stroke-dasharray="130" stroke-dashoffset="130">
  <animate ... begin="${p.gap}s"/>
</path>
<path stroke-dasharray="100" stroke-dashoffset="100">
  <animate ... begin="${(p.gap*2).toFixed(2)}s"/>
</path>`,
        preview:`<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#3b82f6" stroke-width="3" stroke-linecap="round"><path d="M20 30 H180" stroke-dasharray="160" stroke-dashoffset="160"><animate attributeName="stroke-dashoffset" from="160" to="0" dur="0.8s" begin="0s" repeatCount="indefinite" fill="freeze"/></path><path d="M20 50 H150" stroke-dasharray="130" stroke-dashoffset="130" opacity=".75"><animate attributeName="stroke-dashoffset" from="130" to="0" dur="0.8s" begin="0.35s" repeatCount="indefinite" fill="freeze"/></path><path d="M20 70 H120" stroke-dasharray="100" stroke-dashoffset="100" opacity=".5"><animate attributeName="stroke-dashoffset" from="100" to="0" dur="0.8s" begin="0.7s" repeatCount="indefinite" fill="freeze"/></path></g></svg>`,
        steps:[
          {title:'Calculate each path length independently',body:'Each path needs its own dasharray/offset based on its unique length. Use <code>getTotalLength()</code> for each.',code:`const paths = document.querySelectorAll('path');
paths.forEach(p => {
  const len = p.getTotalLength();
  p.style.strokeDasharray = len;
  p.style.strokeDashoffset = len;
});`},
          {title:'Apply staggered begin offsets',body:'Increment the <code>begin</code> value for each path so they animate sequentially rather than simultaneously.',code:`<!-- Path 1: starts immediately -->
<animate begin="0s" dur="0.8s"/>

<!-- Path 2: starts after 0.35s delay -->
<animate begin="0.35s" dur="0.8s"/>

<!-- Path 3: starts after 0.7s delay -->
<animate begin="0.7s" dur="0.8s"/>`},
        ],
        tip:'For icons, set the dasharray delay equal to the previous path\'s animation duration so each stroke begins <em>exactly</em> when the previous ends.'
      },
    ]
  },
  {
    id:'morph',label:'Morphing',color:'#8b5cf6',
    animations:[
      {
        id:'shape-morph',tag:'Morph',title:'Shape Morphing',
        desc:'Interpolate between two SVG path shapes using animate on the d attribute.',
        difficulty:'intermediate',
        labControls:[
          {id:'dur',label:'Morph Speed',min:0.5,max:5,step:0.2,default:3,unit:'s'},
        ],
        labColors:['#8b5cf6','#3b82f6','#f43f5e','#10b981','#f59e0b'],
        labDefault:'#8b5cf6',
        labSVG:(p)=>`<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
          <path fill="${p.color}" opacity="0.8">
            <animate attributeName="d" values="M100 20 C122 20,140 38,140 60 C140 82,122 100,100 100 C78 100,60 82,60 60 C60 38,78 20,100 20 Z;M60 20 C100 20,100 20,140 20 C140 60,140 60,140 100 C100 100,100 100,60 100 C60 60,60 60,60 20 Z;M100 20 C122 20,140 38,140 60 C140 82,122 100,100 100 C78 100,60 82,60 60 C60 38,78 20,100 20 Z" dur="${p.dur}s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1;0.4 0 0.2 1"/>
          </path></svg>`,
        labCode:(p)=>`<path fill="${p.color}">
  <animate attributeName="d"
    values="[circle path]; [square path]; [circle path]"
    dur="${p.dur}s" repeatCount="indefinite"
    calcMode="spline"
    keySplines="0.4 0 0.2 1; 0.4 0 0.2 1"/>
</path>`,
        preview:`<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><path fill="#8b5cf6" opacity="0.8"><animate attributeName="d" values="M100 20 C122 20,140 38,140 60 C140 82,122 100,100 100 C78 100,60 82,60 60 C60 38,78 20,100 20 Z;M60 20 C100 20,100 20,140 20 C140 60,140 60,140 100 C100 100,100 100,60 100 C60 60,60 60,60 20 Z;M100 20 C122 20,140 38,140 60 C140 82,122 100,100 100 C78 100,60 82,60 60 C60 38,78 20,100 20 Z" dur="3s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1;0.4 0 0.2 1"/></path></svg>`,
        steps:[
          {title:'The Golden Rule — same command count',body:'Both shapes must have the <strong>exact same number</strong> of path commands in the same order. The browser interpolates coordinates, not commands.',code:`/* ✅ Works — both have 4 C commands */
Circle: M100 20 C122 20,140 38,140 60 C140 82,...

/* ❌ Won't morph — different counts */`},
          {title:'Animate the d attribute',body:'Use SMIL <code>animate</code> on the <code>d</code> attribute. List keyframe shapes separated by semicolons.',code:`<path fill="#8b5cf6">
  <animate attributeName="d"
    values="[shape1]; [shape2]; [shape1]"
    dur="3s" repeatCount="indefinite"
    calcMode="spline"
    keySplines="0.4 0 0.2 1; 0.4 0 0.2 1"/>
</path>`},
        ],
        tip:'Convert circles to equivalent cubic bezier paths for morphing. A circle can be approximated with 4 cubic bezier curves using control points at ~0.5523 × radius offset.'
      },
      {
        id:'icon-morph',tag:'Morph',title:'Icon State Morph (☰ → ✕)',
        desc:'UI-friendly morphing between two icon states on interaction.',
        difficulty:'intermediate',
        labControls:[{id:'spd',label:'Transition Speed',min:0.1,max:1,step:0.05,default:0.35,unit:'s'}],
        labColors:['#3b82f6','#8b5cf6','#f43f5e','#10b981','#f59e0b'],
        labDefault:'#3b82f6',
        labSVG:(p)=>`<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" id="iconMorphSVG" style="cursor:pointer">
          <g transform="translate(100,60)">
            <line id="im1" x1="-28" y1="-16" x2="28" y2="-16" stroke="${p.color}" stroke-width="4" stroke-linecap="round" style="transition:transform ${p.spd}s cubic-bezier(0.4,0,0.2,1),opacity ${(p.spd*.8).toFixed(2)}s"/>
            <line id="im2" x1="-28" y1="0" x2="28" y2="0" stroke="${p.color}" stroke-width="4" stroke-linecap="round" style="transition:transform ${p.spd}s cubic-bezier(0.4,0,0.2,1),opacity ${(p.spd*.8).toFixed(2)}s"/>
            <line id="im3" x1="-28" y1="16" x2="28" y2="16" stroke="${p.color}" stroke-width="4" stroke-linecap="round" style="transition:transform ${p.spd}s cubic-bezier(0.4,0,0.2,1),opacity ${(p.spd*.8).toFixed(2)}s"/>
          </g>
          <text x="100" y="108" text-anchor="middle" font-size="9" fill="#475569" font-family="monospace">click to toggle</text></svg>`,
        labCode:(p)=>`line {
  transition: transform ${p.spd}s cubic-bezier(0.4,0,0.2,1),
              opacity ${(p.spd*.8).toFixed(2)}s;
}
.open #line1 { transform: rotate(45deg) translate(0,16px); }
.open #line2 { opacity: 0; }
.open #line3 { transform: rotate(-45deg) translate(0,-16px); }`,
        preview:`<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" id="iconMorphSVG" style="cursor:pointer"><g transform="translate(100,60)"><line id="im1" x1="-30" y1="-18" x2="30" y2="-18" stroke="#3b82f6" stroke-width="4" stroke-linecap="round"/><line id="im2" x1="-30" y1="0" x2="30" y2="0" stroke="#3b82f6" stroke-width="4" stroke-linecap="round"/><line id="im3" x1="-30" y1="18" x2="30" y2="18" stroke="#3b82f6" stroke-width="4" stroke-linecap="round"/></g><text x="100" y="108" text-anchor="middle" font-size="9" fill="#475569">click to toggle</text></svg>`,
        steps:[
          {title:'Define both icon states precisely',body:'Map exact coordinates for both states. Hamburger = 3 parallel lines. X = 2 diagonals made by rotating lines 1 & 3, hiding line 2.',code:`/* Hamburger: lines at y = -16, 0, 16 */
/* X state:
   line1 → rotate(45deg) + translate down
   line2 → opacity: 0
   line3 → rotate(-45deg) + translate up */`},
          {title:'Animate with CSS transitions',body:'Apply <code>transition</code> on transform and opacity. Toggle a class with JS to trigger the morph.',code:`line {
  transition: transform 0.35s cubic-bezier(0.4,0,0.2,1),
              opacity 0.28s;
}
.open #line1 { transform: rotate(45deg) translate(0,16px); }
.open #line2 { opacity: 0; }
.open #line3 { transform: rotate(-45deg) translate(0,-16px); }`},
          {title:'Single class toggle drives it',body:'One class toggle drives the full animation — clean and maintainable.',code:`btn.addEventListener('click', () => {
  btn.classList.toggle('open');
});`},
        ],
        tip:'This technique works for play/pause, plus/minus, search/close. Always set <strong>transform-origin: center</strong> on the SVG elements.'
      },
    ]
  },
  {
    id:'motion',label:'Motion & Movement',color:'#06b6d4',
    animations:[
      {
        id:'motion-path',tag:'Motion',title:'Motion Along a Path',
        desc:'Move an element along any SVG path using animateMotion.',
        difficulty:'beginner',
        labControls:[
          {id:'dur',label:'Speed',min:0.5,max:8,step:0.2,default:3,unit:'s'},
          {id:'r',label:'Ball Radius',min:4,max:12,step:1,default:7,unit:'px'},
        ],
        labColors:['#06b6d4','#3b82f6','#8b5cf6','#f43f5e','#10b981'],
        labDefault:'#06b6d4',
        labSVG:(p)=>`<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
          <path id="mpPath" d="M20 75 C50 15,90 15,120 50 C150 85,170 30,185 40"
            fill="none" stroke="#1e2535" stroke-width="1.5" stroke-dasharray="4,3"/>
          <circle r="${p.r}" fill="${p.color}">
            <animateMotion dur="${p.dur}s" repeatCount="indefinite" rotate="auto">
              <mpath href="#mpPath"/>
            </animateMotion>
          </circle></svg>`,
        labCode:(p)=>`<path id="track" d="M20 75 C50 15..."
  fill="none" stroke-dasharray="4,3"/>
<circle r="${p.r}" fill="${p.color}">
  <animateMotion dur="${p.dur}s"
    repeatCount="indefinite" rotate="auto">
    <mpath href="#track"/>
  </animateMotion>
</circle>`,
        preview:`<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg"><path id="mp1" d="M20 75 C50 15,90 15,120 50 C150 85,170 30,185 40" fill="none" stroke="#1e2535" stroke-width="2" stroke-dasharray="4,3"/><circle r="7" fill="#06b6d4"><animateMotion dur="3s" repeatCount="indefinite" rotate="auto"><mpath href="#mp1"/></animateMotion></circle></svg>`,
        steps:[
          {title:'Define the guide path',body:'Create a path that serves as the motion track. Use <code>fill="none"</code> and a dashed stroke for visibility, or make it invisible.',code:`<path id="track"
  d="M20 75 C50 15,90 15,120 50..."
  fill="none" stroke="#333" stroke-dasharray="4,3"/>`,preview:`<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg"><path d="M20 45 Q 100 -20 180 45" fill="none" stroke="#1e2535" stroke-width="2" stroke-dasharray="4,3"/></svg>`},
          {title:'Add animateMotion with mpath',body:'<code>animateMotion</code> inside a shape moves it along the referenced path. <code>mpath</code> links to the guide.',code:`<circle r="7" fill="#06b6d4">
  <animateMotion dur="3s"
    repeatCount="indefinite" rotate="auto">
    <mpath href="#track"/>
  </animateMotion>
</circle>`},
          {title:'rotate="auto" for direction',body:'<code>rotate="auto"</code> rotates the element to match the path\'s tangent — essential for cars, arrows, planes.',code:`<!-- rotate="auto"  → aligns with direction -->
<!-- rotate="0"     → no rotation -->
<!-- rotate="90"    → fixed 90° offset -->`},
        ],
        tip:'Use <strong>keyPoints</strong> and <strong>keyTimes</strong> on animateMotion to control speed variation — slow at curves, fast on straights.'
      },
      {
        id:'orbit',tag:'Motion',title:'Orbital / Circular Motion',
        desc:'Rotate elements around a fixed center — planetary orrery style.',
        difficulty:'beginner',
        labControls:[
          {id:'dur1',label:'Inner Orbit Speed',min:0.5,max:10,step:0.2,default:3,unit:'s'},
          {id:'dur2',label:'Outer Orbit Speed',min:1,max:15,step:0.5,default:7,unit:'s'},
        ],
        labColors:['#06b6d4','#3b82f6','#8b5cf6'],
        labDefault:'#06b6d4',
        labSVG:(p)=>`<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(100,60)">
            <circle r="10" fill="#f59e0b"/>
            <circle r="28" fill="none" stroke="#1e2535" stroke-width="1" stroke-dasharray="2,2"/>
            <circle r="48" fill="none" stroke="#1e2535" stroke-width="1" stroke-dasharray="2,2"/>
            <circle cx="28" cy="0" r="5" fill="${p.color}">
              <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${p.dur1}s" repeatCount="indefinite"/>
            </circle>
            <circle cx="48" cy="0" r="7" fill="#8b5cf6">
              <animateTransform attributeName="transform" type="rotate" from="0" to="-360" dur="${p.dur2}s" repeatCount="indefinite"/>
            </circle>
          </g></svg>`,
        labCode:(p)=>`<circle cx="28" cy="0" r="5">
  <animateTransform attributeName="transform"
    type="rotate" from="0" to="360"
    dur="${p.dur1}s" repeatCount="indefinite"/>
</circle>
<!-- outer (counter-clockwise) -->
<circle cx="48" cy="0" r="7">
  <animateTransform ... from="0" to="-360"
    dur="${p.dur2}s" repeatCount="indefinite"/>
</circle>`,
        preview:`<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><g transform="translate(100,60)"><circle r="10" fill="#f59e0b"/><circle r="28" fill="none" stroke="#1e2535" stroke-width="1" stroke-dasharray="2,2"/><circle r="48" fill="none" stroke="#1e2535" stroke-width="1" stroke-dasharray="2,2"/><circle cx="28" cy="0" r="5" fill="#06b6d4"><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="3s" repeatCount="indefinite"/></circle><circle cx="48" cy="0" r="7" fill="#8b5cf6"><animateTransform attributeName="transform" type="rotate" from="0" to="-360" dur="7s" repeatCount="indefinite"/></circle></g></svg>`,
        steps:[
          {title:'animateTransform rotate with center',body:'The three values in <code>from/to</code> are: <code>angle cx cy</code>. Setting cx/cy to the center makes the element orbit around it.',code:`<circle cx="100" cy="25" r="6">
  <animateTransform
    attributeName="transform"
    type="rotate"
    from="0 100 60"
    to="360 100 60"
    dur="4s" repeatCount="indefinite"/>
</circle>`},
          {title:'Negative direction reverses orbit',body:'Use <code>to="-360 100 60"</code> for a counter-clockwise orbit. Different speeds create a realistic solar system effect.',code:`<!-- Clockwise -->
<animateTransform from="0 100 60" to="360 100 60" dur="4s"/>
<!-- Counter-clockwise -->
<animateTransform from="0 100 60" to="-360 100 60" dur="7s"/>`},
        ],
        tip:'CSS <code>transform-origin</code> can have SVG coordinate system issues. For reliable cross-browser orbits, use SMIL\'s <code>from/to cx/cy</code> syntax.'
      },
    ]
  },
  {
    id:'filters',label:'Filters & Effects',color:'#f43f5e',
    animations:[
      {
        id:'glow-pulse',tag:'Filter',title:'Glow Pulse Effect',
        desc:'Pulsating glow using feGaussianBlur filter animation.',
        difficulty:'beginner',
        labControls:[
          {id:'dur',label:'Pulse Speed',min:0.5,max:5,step:0.2,default:2,unit:'s'},
          {id:'spread',label:'Glow Spread',min:2,max:15,step:0.5,default:6,unit:'px'},
        ],
        labColors:['#3b82f6','#8b5cf6','#f43f5e','#10b981','#f59e0b','#06b6d4'],
        labDefault:'#3b82f6',
        labSVG:(p)=>`<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glowFilt" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="2" result="blur">
                <animate attributeName="stdDeviation" values="2;${p.spread};2" dur="${p.dur}s" repeatCount="indefinite"/>
              </feGaussianBlur>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <circle cx="100" cy="60" r="22" fill="${p.color}" filter="url(#glowFilt)"/>
          <circle cx="100" cy="60" r="22" fill="none" stroke="${p.color}" stroke-width="6" opacity=".3">
            <animate attributeName="r" values="22;42;22" dur="${p.dur}s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.4;0;0.4" dur="${p.dur}s" repeatCount="indefinite"/>
          </circle></svg>`,
        labCode:(p)=>`<filter id="glow">
  <feGaussianBlur stdDeviation="2">
    <animate attributeName="stdDeviation"
      values="2;${p.spread};2" dur="${p.dur}s"
      repeatCount="indefinite"/>
  </feGaussianBlur>
  <feMerge>
    <feMergeNode/> <!-- blurred copy -->
    <feMergeNode in="SourceGraphic"/>
  </feMerge>
</filter>`,
        preview:`<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><defs><filter id="gf1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="blur"><animate attributeName="stdDeviation" values="2;8;2" dur="2s" repeatCount="indefinite"/></feGaussianBlur><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><circle cx="100" cy="60" r="22" fill="#3b82f6" filter="url(#gf1)"/><circle cx="100" cy="60" r="22" fill="none" stroke="#3b82f6" stroke-width="8" opacity=".3"><animate attributeName="r" values="22;40;22" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.4;0;0.4" dur="2s" repeatCount="indefinite"/></circle></svg>`,
        steps:[
          {title:'Define feGaussianBlur filter',body:'<code>feGaussianBlur</code> blurs the element. Combined with <code>feMerge</code> to show both the blurred glow AND the crisp shape on top.',code:`<defs>
  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="4" result="blur"/>
    <feMerge>
      <feMergeNode in="blur"/>
      <feMergeNode in="SourceGraphic"/>
    </feMerge>
  </filter>
</defs>`},
          {title:'Animate stdDeviation for pulse',body:'Animating <code>stdDeviation</code> from low to high and back creates the pulsing glow intensity.',code:`<feGaussianBlur stdDeviation="3">
  <animate attributeName="stdDeviation"
    values="2;8;2" dur="2s"
    repeatCount="indefinite"/>
</feGaussianBlur>`},
          {title:'Add expanding ripple ring',body:'A separate circle with growing radius and fading opacity creates the sonar-pulse effect.',code:`<circle r="22">
  <animate attributeName="r"
    values="22;40;22" dur="2s"
    repeatCount="indefinite"/>
  <animate attributeName="opacity"
    values="0.5;0;0.5" dur="2s"
    repeatCount="indefinite"/>
</circle>`},
        ],
        tip:'Keep the filter region large (x="-50%" y="-50%" width="200%" height="200%") or the glow clips at the bounding box edge.'
      },
      {
        id:'turbulence',tag:'Filter',title:'Turbulence / Distortion',
        desc:'feTurbulence creates organic, flowing noise distortions.',
        difficulty:'advanced',
        labControls:[
          {id:'scale',label:'Distortion Scale',min:2,max:25,step:1,default:12,unit:'px'},
          {id:'dur',label:'Ripple Speed',min:2,max:15,step:0.5,default:5,unit:'s'},
        ],
        labColors:['#3b82f6','#8b5cf6','#f43f5e','#10b981'],
        labDefault:'#3b82f6',
        labSVG:(p)=>`<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="turbFilt" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise">
                <animate attributeName="baseFrequency" values="0.01;0.025;0.01" dur="${p.dur}s" repeatCount="indefinite"/>
              </feTurbulence>
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="${p.scale}" xChannelSelector="R" yChannelSelector="G"/>
            </filter>
          </defs>
          <text x="100" y="68" text-anchor="middle" font-size="28" font-weight="bold" fill="${p.color}" filter="url(#turbFilt)" font-family="sans-serif">WAVE</text></svg>`,
        labCode:(p)=>`<filter id="turbulence">
  <feTurbulence type="fractalNoise"
    baseFrequency="0.015" numOctaves="3">
    <animate attributeName="baseFrequency"
      values="0.01;0.025;0.01"
      dur="${p.dur}s" repeatCount="indefinite"/>
  </feTurbulence>
  <feDisplacementMap in="SourceGraphic"
    in2="noise" scale="${p.scale}"/>
</filter>`,
        preview:`<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><defs><filter id="tf1" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise"><animate attributeName="baseFrequency" values="0.01;0.025;0.01" dur="5s" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="noise" scale="12" xChannelSelector="R" yChannelSelector="G"/></filter></defs><text x="100" y="68" text-anchor="middle" font-size="28" font-weight="bold" fill="#3b82f6" filter="url(#tf1)" font-family="sans-serif">WAVE</text></svg>`,
        steps:[
          {title:'Generate noise with feTurbulence',body:'<code>feTurbulence</code> generates a noise texture. <code>baseFrequency</code> controls wave scale — lower = larger waves.',code:`<feTurbulence
  type="fractalNoise"
  baseFrequency="0.015"
  numOctaves="3"
  result="noise"/>`},
          {title:'Displace pixels with feDisplacementMap',body:'<code>feDisplacementMap</code> uses the noise to offset each pixel. <code>scale</code> controls distortion intensity.',code:`<feDisplacementMap
  in="SourceGraphic"
  in2="noise"
  scale="12"
  xChannelSelector="R"
  yChannelSelector="G"/>`},
          {title:'Animate baseFrequency',body:'Slowly animating <code>baseFrequency</code> makes the distortion ripple organically over time.',code:`<feTurbulence baseFrequency="0.015">
  <animate attributeName="baseFrequency"
    values="0.01;0.03;0.01"
    dur="5s" repeatCount="indefinite"/>
</feTurbulence>`},
        ],
        tip:'Type <strong>turbulence</strong> → jagged, sharp noise. Type <strong>fractalNoise</strong> → smooth, organic. Use fractalNoise for liquid/water effects.'
      },
    ]
  },
  {
    id:'text',label:'Text Animations',color:'#10b981',
    animations:[
      {
        id:'typewriter',tag:'Text',title:'Typewriter Effect',
        desc:'Reveal text character by character using an animated clip path.',
        difficulty:'intermediate',
        labControls:[
          {id:'dur',label:'Type Speed',min:0.5,max:6,step:0.2,default:3,unit:'s'},
          {id:'sz',label:'Font Size',min:12,max:28,step:1,default:18,unit:'px'},
        ],
        labColors:['#10b981','#06b6d4','#3b82f6','#8b5cf6','#f59e0b'],
        labDefault:'#10b981',
        labSVG:(p)=>`<svg viewBox="0 0 200 80" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <clipPath id="twClip">
              <rect x="10" y="0" width="0" height="80">
                <animate attributeName="width" from="0" to="185" dur="${p.dur}s" repeatCount="indefinite" fill="freeze"/>
              </rect>
            </clipPath>
          </defs>
          <text x="10" y="${40+p.sz/3}" font-size="${p.sz}" font-weight="bold" fill="${p.color}" font-family="monospace" clip-path="url(#twClip)">Hello, World_</text></svg>`,
        labCode:(p)=>`<clipPath id="typewriter">
  <rect x="0" y="0" width="0" height="100%">
    <animate attributeName="width"
      from="0" to="300" dur="${p.dur}s"
      fill="freeze" repeatCount="indefinite"/>
  </rect>
</clipPath>
<text font-size="${p.sz}" fill="${p.color}"
  clip-path="url(#typewriter)">Hello, World_</text>`,
        preview:`<svg viewBox="0 0 200 80" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="tw1"><rect x="10" y="0" width="0" height="80"><animate attributeName="width" from="0" to="185" dur="3s" repeatCount="indefinite" fill="freeze"/></rect></clipPath></defs><text x="10" y="48" font-size="18" font-weight="bold" fill="#10b981" font-family="monospace" clip-path="url(#tw1)">Hello, World_</text></svg>`,
        steps:[
          {title:'A growing clip rectangle',body:'A rectangle that expands from 0 width to full width acts as a mask — revealing text from left to right.',code:`<defs>
  <clipPath id="typewriter">
    <rect x="0" y="0" width="0" height="100%">
      <animate attributeName="width"
        from="0" to="300"
        dur="3s" fill="freeze"/>
    </rect>
  </clipPath>
</defs>`},
          {title:'Apply clip to text element',body:'Apply the animated clip path to your text. The expanding region reveals it progressively.',code:`<text x="10" y="48" font-size="18"
  font-family="monospace" fill="#10b981"
  clip-path="url(#typewriter)">Hello, World</text>`},
          {title:'Blinking cursor trick',body:'A separately animated rect (opacity 1→0→1) creates the blinking cursor at the end of the text.',code:`<rect x="0" y="20" width="2" height="24"
  fill="#10b981">
  <animate attributeName="opacity"
    values="1;1;0;0" dur="1s"
    repeatCount="indefinite"/>
</rect>`},
        ],
        tip:'For true per-character control with variable timing, use the Web Animations API or GSAP\'s SplitText plugin — SVG clip technique works best for uniform left-to-right reveals.'
      },
      {
        id:'text-scramble',tag:'Text',title:'Text Scramble / Glitch',
        desc:'Randomize characters to create a data-decryption glitch effect.',
        difficulty:'advanced',
        labControls:[{id:'speed',label:'Scramble Speed',min:20,max:100,step:5,default:40,unit:'ms'}],
        labColors:['#10b981','#06b6d4','#3b82f6','#f59e0b','#f43f5e'],
        labDefault:'#10b981',
        labSVG:(p)=>`<svg viewBox="0 0 200 80" xmlns="http://www.w3.org/2000/svg">
          <text id="scrambleLabTxt" x="100" y="48" text-anchor="middle" font-size="18" font-weight="bold" fill="${p.color}" font-family="monospace">DECODING...</text></svg>`,
        labCode:(p)=>`const chars = 'ABCDEFabcdef0123456789!@#$';
const target = 'DECODED!';
let iter = 0;
const iv = setInterval(() => {
  el.textContent = target.split('').map((c,i) =>
    i < iter ? c
      : chars[Math.floor(Math.random()*chars.length)]
  ).join('');
  if(iter >= target.length) clearInterval(iv);
  iter += 0.3;
}, ${p.speed});`,
        preview:`<svg viewBox="0 0 200 80" xmlns="http://www.w3.org/2000/svg"><text id="scrambleTxt" x="100" y="48" text-anchor="middle" font-size="22" font-weight="bold" fill="#10b981" font-family="monospace">DECODING...</text></svg>`,
        steps:[
          {title:'Randomize with setInterval',body:'Repeatedly replace text with random characters, then gradually reveal the real text left to right by comparing iteration count.',code:`const chars = 'ABCDEFabcdef0123456789!@#$';
const target = 'DECODED!';
let iter = 0;
const iv = setInterval(() => {
  el.textContent = target.split('').map((c,i) =>
    i < iter ? c
      : chars[Math.floor(Math.random()*chars.length)]
  ).join('');
  if (iter >= target.length) clearInterval(iv);
  iter += 0.3;
}, 40);`},
          {title:'Trigger on hover or interval',body:'Call the scramble on hover for interactive delight, or on a repeating interval for ambient animation.',code:`el.addEventListener('mouseenter', () => {
  scramble(el, 'TARGET TEXT');
});
// Auto-loop:
setInterval(() => scramble(el, target), 3000);`},
        ],
        tip:'Always use a <strong>monospace font</strong> — variable-width fonts cause the text to jump in size during scrambling, breaking the illusion.'
      },
    ]
  },
  {
    id:'loaders',label:'Loaders & UI',color:'#f59e0b',
    animations:[
      {
        id:'progress-ring',tag:'Loader',title:'Circular Progress Ring',
        desc:'A smooth circular progress indicator using stroke-dasharray math.',
        difficulty:'intermediate',
        labControls:[
          {id:'pct',label:'Progress %',min:0,max:100,step:1,default:75,unit:'%'},
          {id:'sw',label:'Ring Width',min:4,max:16,step:1,default:8,unit:'px'},
        ],
        labColors:['#3b82f6','#06b6d4','#10b981','#8b5cf6','#f59e0b','#f43f5e'],
        labDefault:'#3b82f6',
        labSVG:(p)=>{
          const circ=Math.PI*2*45;
          const off=circ*(1-p.pct/100);
          return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
            <circle cx="60" cy="60" r="45" fill="none" stroke="#1a1f2e" stroke-width="${p.sw}"/>
            <circle cx="60" cy="60" r="45" fill="none" stroke="${p.color}" stroke-width="${p.sw}"
              stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"
              transform="rotate(-90 60 60)"/>
            <text x="60" y="65" text-anchor="middle" font-size="18" font-weight="bold" fill="#e2e8f0" font-family="sans-serif">${p.pct}%</text>
          </svg>`;
        },
        labCode:(p)=>{
          const circ=(Math.PI*2*45).toFixed(0);
          return `const r = 45;
const circ = 2 * Math.PI * r; // ~${circ}
const offset = circ * (1 - ${p.pct}/100);
circle.style.strokeDasharray = circ;
circle.style.strokeDashoffset = offset;
// + rotate(-90 60 60) to start at top`;
        },
        preview:`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="45" fill="none" stroke="#1a1f2e" stroke-width="8"/><circle cx="60" cy="60" r="45" fill="none" stroke="#3b82f6" stroke-width="8" stroke-linecap="round" stroke-dasharray="283" stroke-dashoffset="283" transform="rotate(-90 60 60)"><animate attributeName="stroke-dashoffset" from="283" to="0" dur="2s" repeatCount="indefinite" fill="freeze"/></circle><text x="60" y="65" text-anchor="middle" font-size="18" font-weight="bold" fill="#e2e8f0" font-family="sans-serif">100%</text></svg>`,
        steps:[
          {title:'Calculate circumference: 2πr',body:'For r=45: <code>2 × π × 45 ≈ 283</code>. This is your <code>stroke-dasharray</code> value — a single dash covering the full circle.',code:`const r = 45;
const circumference = 2 * Math.PI * r; // 283
circle.style.strokeDasharray = circumference;`},
          {title:'Rotate -90° to start at top',body:'SVG circles start at 3 o\'clock. Apply a -90° rotation around the center so progress fills from 12 o\'clock.',code:`<circle transform="rotate(-90 60 60)"
  stroke-dasharray="283"
  stroke-dashoffset="283"/>`},
          {title:'Map progress % to offset',body:'To show 75% progress: <code>offset = circumference × (1 − 0.75) = 71</code>. Lower offset = more visible stroke.',code:`function setProgress(percent) {
  const offset = circumference * (1 - percent / 100);
  circle.style.strokeDashoffset = offset;
}`},
        ],
        tip:'Add <strong>stroke-linecap="round"</strong> for a polished look. The round cap adds visual length — compensate by slightly reducing strokeDasharray.'
      },
      {
        id:'wave-loader',tag:'Loader',title:'Audio Equalizer Bars',
        desc:'Animated bars simulating an audio waveform or equalizer.',
        difficulty:'beginner',
        labControls:[
          {id:'bars',label:'Bar Count',min:3,max:10,step:1,default:6,unit:''},
          {id:'dur',label:'Cycle Speed',min:0.4,max:3,step:0.1,default:1.2,unit:'s'},
        ],
        labColors:['#f59e0b','#3b82f6','#8b5cf6','#10b981','#f43f5e','#06b6d4'],
        labDefault:'#f59e0b',
        labSVG:(p)=>{
          const total=p.bars; const bw=12; const gap=4; const totalW=total*(bw+gap)-gap; const startX=(200-totalW)/2;
          const valuesets=[['8;40;15;35;8'],['20;10;45;20;20'],['35;50;20;35;35'],['15;30;45;10;15'],['40;15;30;50;40'],['10;40;25;15;10'],['25;45;10;38;25'],['18;35;50;22;18'],['42;20;38;15;42'],['30;50;8;40;30']];
          let bars='';
          for(let i=0;i<total;i++){
            const x=startX+i*(bw+gap);
            const vs=valuesets[i%valuesets.length];
            const delay=(i*0.07).toFixed(2);
            bars+=`<rect x="${x}" width="${bw}" rx="3" fill="${p.color}"><animate attributeName="height" values="${vs}" dur="${p.dur}s" repeatCount="indefinite" begin="${delay}s"/></rect>`;
          }
          return `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg"><g transform="translate(0,55) scale(1,-1)">${bars}</g></svg>`;
        },
        labCode:(p)=>`<!-- scale(1,-1) flips so bars grow upward -->
<g transform="translate(0,55) scale(1,-1)">
  <rect x="10" width="12" rx="3">
    <animate attributeName="height"
      values="8;40;15;35;8"
      dur="${p.dur}s" repeatCount="indefinite"/>
  </rect>
  <!-- repeat with different values + begin offsets -->
</g>`,
        preview:`<svg viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg"><g transform="translate(0,55) scale(1,-1)"><rect x="10" width="12" rx="3" fill="#f59e0b"><animate attributeName="height" values="8;40;15;35;8" dur="1.2s" repeatCount="indefinite" begin="0s"/></rect><rect x="27" width="12" rx="3" fill="#f59e0b"><animate attributeName="height" values="20;10;45;20;20" dur="1.2s" repeatCount="indefinite" begin="0.15s"/></rect><rect x="44" width="12" rx="3" fill="#f59e0b"><animate attributeName="height" values="35;50;20;35;35" dur="1.2s" repeatCount="indefinite" begin="0.05s"/></rect><rect x="61" width="12" rx="3" fill="#f59e0b"><animate attributeName="height" values="15;30;45;10;15" dur="1.2s" repeatCount="indefinite" begin="0.25s"/></rect><rect x="78" width="12" rx="3" fill="#f59e0b"><animate attributeName="height" values="40;15;30;50;40" dur="1.2s" repeatCount="indefinite" begin="0.1s"/></rect><rect x="95" width="12" rx="3" fill="#f59e0b"><animate attributeName="height" values="10;40;25;15;10" dur="1.2s" repeatCount="indefinite" begin="0.3s"/></rect></g></svg>`,
        steps:[
          {title:'Invert y-axis with scale(1,-1)',body:'SVG\'s y-axis points downward. Wrapping bars in <code>scale(1,-1)</code> makes heights grow upward naturally.',code:`<g transform="translate(0,55) scale(1,-1)">
  <rect x="10" width="12" rx="3"/>
</g>`},
          {title:'Animate height with varied sequences',body:'Give each bar a unique height sequence so they appear independent. Non-uniform patterns create organic audio feel.',code:`<rect x="10" width="12">
  <animate attributeName="height"
    values="8;40;15;35;8"
    dur="1.2s" repeatCount="indefinite"/>
</rect>`},
          {title:'Non-uniform begin offsets',body:'Small <code>begin</code> delays that are NOT perfectly spaced prevent mechanical lockstep motion.',code:`<!-- Intentionally irregular: -->
<!-- 0s, 0.15s, 0.05s, 0.25s, 0.1s, 0.3s -->`},
        ],
        tip:'For a real audio visualizer, feed <strong>Web Audio API AnalyserNode</strong> frequency data into bar heights via <code>requestAnimationFrame</code> instead of fixed SMIL values.'
      },
    ]
  },
  {
    id:'logo',label:'Logo Reveal',color:'#f43f5e',
    animations:[
      {
        id:'logo-reveal',tag:'Logo Reveal',title:'Sequential Shape Logo Reveal',
        desc:'Stroke traces shapes in sequence — each fading in after the last completes.',
        difficulty:'intermediate',
        labControls:[
          {id:'total',label:'Total Cycle',min:3,max:10,step:0.5,default:5,unit:'s'},
          {id:'sw',label:'Stroke Width',min:1,max:4,step:0.5,default:2,unit:'px'},
        ],
        labColors:['#3b82f6','#f43f5e','#8b5cf6','#06b6d4','#10b981'],
        labDefault:'#3b82f6',
        labSVG:(p)=>{
          const t=p.total;
          return `<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="lrglow"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
          <g transform="translate(100,60)">
            <circle r="46" fill="none" stroke="${p.color}" stroke-width="${p.sw}" stroke-dasharray="289" stroke-dashoffset="289" filter="url(#lrglow)">
              <animate attributeName="stroke-dashoffset" from="289" to="0" dur="1.2s" begin="0s" fill="freeze" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="1;1;0.2;1" keyTimes="0;0.55;0.95;1" dur="${t}s" repeatCount="indefinite"/>
            </circle>
            <polygon points="0,-36 31,-18 31,18 0,36 -31,18 -31,-18" fill="none" stroke="#06b6d4" stroke-width="${p.sw}" stroke-dasharray="216" stroke-dashoffset="216" filter="url(#lrglow)">
              <animate attributeName="stroke-dashoffset" from="216" to="0" dur="1s" begin="1.3s" fill="freeze" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0;0;1;1;0.2;1" keyTimes="0;0.26;0.38;0.55;0.95;1" dur="${t}s" repeatCount="indefinite"/>
            </polygon>
            <polygon points="0,-20 17,10 -17,10" fill="none" stroke="#8b5cf6" stroke-width="${p.sw}" stroke-dasharray="110" stroke-dashoffset="110" filter="url(#lrglow)">
              <animate attributeName="stroke-dashoffset" from="110" to="0" dur="0.7s" begin="2.4s" fill="freeze" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0;0;1;1;0.2;1" keyTimes="0;0.48;0.58;0.7;0.95;1" dur="${t}s" repeatCount="indefinite"/>
            </polygon>
          </g></svg>`;
        },
        labCode:(p)=>`<!-- Chain animations with begin offsets -->
<circle r="46" stroke-dasharray="289" stroke-dashoffset="289">
  <animate attributeName="stroke-dashoffset"
    from="289" to="0" dur="1.2s" begin="0s"/>
</circle>
<polygon stroke-dasharray="216" stroke-dashoffset="216">
  <animate ... begin="1.3s" dur="1s"/>
</polygon>`,
        preview:`<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><defs><filter id="lglow2"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g transform="translate(100,60)"><circle r="46" fill="none" stroke="#3b82f6" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="289" stroke-dashoffset="289" filter="url(#lglow2)"><animate attributeName="stroke-dashoffset" from="289" to="0" dur="1.2s" begin="0s" fill="freeze" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0.25;1" keyTimes="0;0.55;0.95;1" dur="5s" repeatCount="indefinite"/></circle><polygon points="0,-36 31,-18 31,18 0,36 -31,18 -31,-18" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="216" stroke-dashoffset="216" filter="url(#lglow2)"><animate attributeName="stroke-dashoffset" from="216" to="0" dur="1s" begin="1.3s" fill="freeze" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0;1;1;0.25;1" keyTimes="0;0.26;0.38;0.55;0.95;1" dur="5s" repeatCount="indefinite"/></polygon><polygon points="0,-20 17,10 -17,10" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="110" stroke-dashoffset="110" filter="url(#lglow2)"><animate attributeName="stroke-dashoffset" from="110" to="0" dur="0.7s" begin="2.4s" fill="freeze" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0;1;1;0.25;1" keyTimes="0;0.48;0.58;0.7;0.95;1" dur="5s" repeatCount="indefinite"/></polygon></g></svg>`,
        steps:[
          {title:'Center all shapes on same origin',body:'Wrap all shapes in a <code>&lt;g transform="translate(cx,cy)"&gt;</code> so they all share one coordinate origin. Outermost shape first.',code:`<g transform="translate(100,60)">
  <circle r="46" fill="none" stroke="#3b82f6"/>
  <polygon points="0,-36 31,-18..."/>
  <polygon points="0,-20 17,10 -17,10"/>
</g>`},
          {title:'Calculate each shape perimeter',body:'Each shape needs <code>stroke-dasharray</code> equal to its perimeter. Circle: <code>2πr</code>. Polygon: sum all sides.',code:`/* Circle r=46 → 2 × π × 46 ≈ 289 */
circle { stroke-dasharray: 289; stroke-dashoffset: 289; }
/* Hexagon side=36 → 6 × 36 = 216 */
.hex { stroke-dasharray: 216; stroke-dashoffset: 216; }`},
          {title:'Chain with begin offsets',body:'Each shape\'s animation starts after the previous finishes. Set <code>begin</code> to the cumulative time.',code:`<animate dur="1.2s" begin="0s"/>
<animate dur="1.0s" begin="1.3s"/>
<animate dur="0.7s" begin="2.4s"/>`},
        ],
        tip:'<strong>Stagger easing</strong> per shape — ease-out for outer circle, ease-in-out for inner shapes. Mimics a pen decelerating on curves.'
      },
    ]
  },
];
