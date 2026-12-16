/* Picture library for the A2 Key practice simulator. Original drawings.
   Use a name from this list as an option in a picture question, e.g. opts:['fish','soup','pizza'].
   A time written as 6.30 is drawn automatically as a clock. */
(function(){
const S='stroke="#222" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
const svg=b=>`<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img">${b}</svg>`;
window.A2KEY_CLOCK=function(t){const [h,m]=String(t).split('.').map(Number);const cx=100,cy=75;
 const pt=(deg,r)=>[cx+r*Math.sin(deg*Math.PI/180),cy-r*Math.cos(deg*Math.PI/180)];
 let n='';for(let i=1;i<=12;i++){const [x,y]=pt(i*30,49);n+=`<text x="${x.toFixed(1)}" y="${(y+4.5).toFixed(1)}" font-size="13" font-family="Arial" text-anchor="middle" fill="#222">${i}</text>`}
 const [mx,my]=pt(m*6,43),[hx,hy]=pt((h%12)*30+m/2,28);
 return svg(`<circle cx="100" cy="75" r="66" fill="#1b5e7b" ${S}/><circle cx="100" cy="75" r="58" fill="#fffdf4" ${S}/>${n}
 <line x1="100" y1="75" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#222" stroke-width="4" stroke-linecap="round"/>
 <line x1="100" y1="75" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#222" stroke-width="2.5" stroke-linecap="round"/><circle cx="100" cy="75" r="3.5" fill="#222"/>`)};
const P={
fish:`<ellipse cx="100" cy="92" rx="88" ry="38" fill="#fff" ${S}/><ellipse cx="100" cy="92" rx="66" ry="26" fill="#f3f6f7" stroke="#bbb"/>
 <polygon points="138,88 166,70 166,106" fill="#7fb2c9" ${S}/><ellipse cx="95" cy="88" rx="47" ry="17" fill="#9fc5d8" ${S}/>
 <path d="M80 73 Q95 60 108 73" fill="#7fb2c9" ${S}/><circle cx="62" cy="85" r="2.6" fill="#222"/><path d="M74 78 Q80 88 74 98" fill="none" ${S}/>
 <circle cx="140" cy="112" r="9" fill="#f6dd5a" ${S}/><path d="M140 103 V121 M131 112 H149" stroke="#c9a800" stroke-width="1.2"/>`,
soup:`<path d="M78 40 q-8 -10 0 -20 M100 40 q-8 -10 0 -20 M122 40 q-8 -10 0 -20" fill="none" stroke="#999" stroke-width="2" stroke-linecap="round"/>
 <ellipse cx="100" cy="128" rx="70" ry="10" fill="#e9e9e9" ${S}/><path d="M38 68 H162 Q162 126 100 126 Q38 126 38 68Z" fill="#f4efe0" ${S}/>
 <ellipse cx="100" cy="68" rx="62" ry="13" fill="#d9603b" ${S}/><circle cx="85" cy="67" r="3" fill="#f6dd5a"/><circle cx="110" cy="70" r="3" fill="#6fa35a"/><circle cx="122" cy="65" r="2.5" fill="#f6dd5a"/>
 <path d="M135 66 L176 38" stroke="#888" stroke-width="5" stroke-linecap="round"/>`,
pizza:`<circle cx="100" cy="76" r="62" fill="#e7b964" ${S}/><circle cx="100" cy="76" r="52" fill="#d9523a" stroke="#222" stroke-width="1.2"/>
 <path d="M100 24 V128 M48 76 H152 M63 39 L137 113 M137 39 L63 113" stroke="#b03a26" stroke-width="1.5"/>
 <g fill="#f6dd5a"><circle cx="82" cy="56" r="7"/><circle cx="122" cy="62" r="7"/><circle cx="112" cy="100" r="7"/><circle cx="76" cy="92" r="7"/></g>
 <g fill="#4c7a3f"><circle cx="100" cy="46" r="3"/><circle cx="134" cy="84" r="3"/><circle cx="92" cy="110" r="3"/><circle cx="64" cy="72" r="3"/></g>`,
backpack:`<path d="M82 34 Q100 8 118 34" fill="none" stroke="#222" stroke-width="5" stroke-linecap="round"/>
 <path d="M52 60 Q40 95 52 128" fill="none" stroke="#2f6f8f" stroke-width="8" stroke-linecap="round"/><path d="M148 60 Q160 95 148 128" fill="none" stroke="#2f6f8f" stroke-width="8" stroke-linecap="round"/>
 <rect x="56" y="30" width="88" height="106" rx="24" fill="#4f8fb3" ${S}/><path d="M60 62 H140" ${S} fill="none"/>
 <rect x="70" y="82" width="60" height="42" rx="9" fill="#3f7a9c" ${S}/><path d="M78 96 H122" stroke="#222" stroke-width="2" stroke-dasharray="4 3"/>`,
suitcase:`<path d="M78 40 V20 H122 V40" fill="none" stroke="#222" stroke-width="5" stroke-linejoin="round"/>
 <rect x="40" y="40" width="120" height="88" rx="9" fill="#c0563f" ${S}/><path d="M70 40 V128 M130 40 V128" stroke="#8f3a29" stroke-width="5"/>
 <rect x="90" y="76" width="20" height="14" rx="2" fill="#f1d27a" ${S}/><circle cx="62" cy="136" r="7" fill="#444" ${S}/><circle cx="138" cy="136" r="7" fill="#444" ${S}/>`,
handbag:`<path d="M72 68 Q100 6 128 68" fill="none" stroke="#7a4f24" stroke-width="6" stroke-linecap="round"/>
 <path d="M52 66 H148 L162 130 H38Z" fill="#b9834a" ${S}/><path d="M52 66 H148 L152 84 H48Z" fill="#9c6a37" ${S}/><circle cx="100" cy="84" r="6" fill="#f1d27a" ${S}/>`,
milk:`<rect x="86" y="14" width="28" height="10" rx="2" fill="#1b5e7b" ${S}/><path d="M88 24 V40 Q72 52 72 66 V130 Q72 138 80 138 H120 Q128 138 128 130 V66 Q128 52 112 40 V24Z" fill="#fff" ${S}/>
 <rect x="72" y="76" width="56" height="34" fill="#cfe6f0" ${S}/><text x="100" y="99" font-size="15" font-family="Arial" font-weight="bold" text-anchor="middle" fill="#1b5e7b">MILK</text>`,
bread:`<path d="M30 122 V76 Q30 42 100 42 Q170 42 170 76 V122 Q170 128 164 128 H36 Q30 128 30 122Z" fill="#d9a55b" ${S}/>
 <path d="M30 96 Q100 84 170 96" fill="none" stroke="#b9823c" stroke-width="2"/><path d="M62 52 Q72 66 62 80 M96 46 Q106 62 96 78 M130 50 Q140 64 130 80" fill="none" stroke="#8a5a22" stroke-width="3" stroke-linecap="round"/>`,
eggs:`<ellipse cx="62" cy="74" rx="19" ry="25" fill="#f8efdc" ${S}/><ellipse cx="100" cy="74" rx="19" ry="25" fill="#f8efdc" ${S}/><ellipse cx="138" cy="74" rx="19" ry="25" fill="#f8efdc" ${S}/>
 <path d="M28 84 H172 L164 128 H36Z" fill="#cbbfa3" ${S}/><path d="M34 98 H166" stroke="#a39676" stroke-width="2"/>`
};

const S1='stroke="#222" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"';
const WOMAN={shirt:'#c0563f',legs:'#3b4a6b',hair:'#3a2a1c',skin:'#f1c9a5',long:true};
const MAN={shirt:'#4f8fb3',legs:'#5a5046',hair:'#8a5a22',skin:'#e8b890',long:false};
function head(x,y,c){return `${c.long?`<path d="M${x-10} ${y-1} Q${x-13} ${y+18} ${x-9} ${y+21} H${x+9} Q${x+13} ${y+18} ${x+10} ${y-1}Z" fill="${c.hair}"/>`:''}
 <rect x="${x-2.5}" y="${y+6}" width="5" height="6" fill="${c.skin}"/><circle cx="${x}" cy="${y}" r="8" fill="${c.skin}" ${S1}/>
 <path d="M${x-8} ${y-1} Q${x-9} ${y-10} ${x} ${y-10} Q${x+9} ${y-10} ${x+8} ${y-1} Q${x} ${y-7} ${x-8} ${y-1}Z" fill="${c.hair}"/>
 <circle cx="${x-3}" cy="${y+1}" r=".9" fill="#222"/><circle cx="${x+3}" cy="${y+1}" r=".9" fill="#222"/><path d="M${x-2.5} ${y+4} Q${x} ${y+6} ${x+2.5} ${y+4}" fill="none" stroke="#222" stroke-width=".9"/>`}
function arm(x1,y1,x2,y2,c){return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#222" stroke-width="6.4" stroke-linecap="round"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c.shirt}" stroke-width="4.4" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="2.6" fill="${c.skin}" ${S1}/>`}
/* standing figure, feet at (x,y). hl / hr = hand positions relative to the default */
function stand(x,y,c,hl,hr){hl=hl||[x-13,y-27];hr=hr||[x+13,y-27];
 return `<g><rect x="${x-7}" y="${y-27}" width="6.5" height="27" rx="2" fill="${c.legs}" ${S1}/><rect x="${x+.5}" y="${y-27}" width="6.5" height="27" rx="2" fill="${c.legs}" ${S1}/>
 <ellipse cx="${x-4.5}" cy="${y}" rx="5.5" ry="2.6" fill="#222"/><ellipse cx="${x+4.5}" cy="${y}" rx="5.5" ry="2.6" fill="#222"/>
 ${head(x,y-60,c)}<path d="M${x-9} ${y-45} Q${x-9} ${y-50} ${x-4} ${y-50} H${x+4} Q${x+9} ${y-50} ${x+9} ${y-45} V${y-25} H${x-9}Z" fill="${c.shirt}" ${S1}/>
 ${arm(x-8,y-46,hl[0],hl[1],c)}${arm(x+8,y-46,hr[0],hr[1],c)}</g>`}
/* seated figure, hips at (x,y), facing d (1 = right, -1 = left) */
function sit(x,y,c,d){return `<g><rect x="${d>0?x-2:x-20}" y="${y-5}" width="22" height="7" rx="3" fill="${c.legs}" ${S1}/><rect x="${d>0?x+14:x-20}" y="${y-3}" width="6.5" height="22" rx="2" fill="${c.legs}" ${S1}/>
 <ellipse cx="${x+d*19}" cy="${y+19}" rx="6" ry="2.6" fill="#222"/>
 ${head(x,y-36,c)}<path d="M${x-8} ${y-21} Q${x-8} ${y-26} ${x-3} ${y-26} H${x+3} Q${x+8} ${y-26} ${x+8} ${y-21} V${y} H${x-8}Z" fill="${c.shirt}" ${S1}/>
 ${arm(x+d*5,y-21,x+d*20,y-11,c)}</g>`}
const chair=(x,y,d)=>`<path d="M${x-d*10} ${y-30} V${y+20} M${x-d*10} ${y+2} H${x+d*10} V${y+20}" fill="none" stroke="#6b4423" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
const cup=(x,y)=>`<path d="M${x-4} ${y-6} h8 v3 q0 3 -4 3 q-4 0 -4 -3z" fill="#fff" ${S1}/>`;
P.station=`<rect width="200" height="150" fill="#e6f0f4"/><rect width="200" height="13" fill="#6b7a86" ${S1}/><rect x="186" y="13" width="6" height="96" fill="#8b98a3" ${S1}/>
 <path d="M172 13 V22" stroke="#222" stroke-width="1.5"/><circle cx="172" cy="31" r="9" fill="#fff" ${S1}/><path d="M172 31 V25 M172 31 H176" stroke="#222" stroke-width="1.3"/>
 <path d="M0 30 H96 Q104 30 104 38 V108 H0Z" fill="#4f8fb3" ${S1}/><path d="M0 88 H104" stroke="#f1d27a" stroke-width="5"/>
 <rect x="6" y="42" width="22" height="26" rx="3" fill="#dff1f7" ${S1}/><rect x="34" y="42" width="22" height="26" rx="3" fill="#dff1f7" ${S1}/>
 <rect x="66" y="40" width="28" height="64" rx="3" fill="#dff1f7" ${S1}/><path d="M80 40 V104" ${S1}/>
 <rect y="108" width="200" height="42" fill="#cfd4d8" ${S1}/><path d="M0 114 H200" stroke="#f6dd5a" stroke-width="3"/>
 ${stand(128,138,WOMAN,[115,112],null)}<rect x="104" y="114" width="15" height="22" rx="2" fill="#7a4f8f" ${S1}/><path d="M108 114 V109 H115 V114" fill="none" ${S1}/>
 ${stand(160,140,MAN,null,[176,95])}`;
P.cafe=`<rect width="200" height="150" fill="#f6ecd6"/><rect y="120" width="200" height="30" fill="#c9a36b" ${S1}/>
 <rect x="124" y="14" width="62" height="48" fill="#dff1f7" ${S1}/><path d="M155 14 V62 M124 38 H186" ${S1}/>
 <rect x="0" y="66" width="46" height="54" fill="#8a5a33" ${S1}/><rect x="0" y="62" width="50" height="6" fill="#6b4423" ${S1}/>
 <rect x="8" y="38" width="26" height="24" rx="2" fill="#9aa3a9" ${S1}/><rect x="14" y="44" width="14" height="8" fill="#333"/>${cup(40,62)}
 <path d="M100 0 V16" stroke="#222" stroke-width="1.5"/><path d="M88 28 L94 16 H106 L112 28Z" fill="#c0563f" ${S1}/>
 ${chair(64,106,1)}${chair(136,106,-1)}
 <rect x="97.5" y="98" width="5" height="34" fill="#6b4423" ${S1}/><ellipse cx="100" cy="134" rx="16" ry="3.5" fill="#6b4423" ${S1}/>
 ${sit(66,108,WOMAN,1)}${sit(134,108,MAN,-1)}
 <ellipse cx="100" cy="97" rx="27" ry="5.5" fill="#fff" ${S1}/>${cup(90,96)}${cup(110,96)}
 <path d="M89 86 q-2 -3 0 -6 M111 86 q-2 -3 0 -6" fill="none" stroke="#999" stroke-width="1.2"/>`;
P.cinema=`<rect width="200" height="150" fill="#dfeaf0"/><rect x="8" y="26" width="184" height="96" fill="#3a3f55" ${S1}/>
 <rect x="24" y="6" width="152" height="30" rx="3" fill="#f6dd5a" ${S1}/>
 <g fill="#fff" stroke="#222" stroke-width=".6">${[32,48,64,80,96,112,128,144,160,168].map(x=>`<circle cx="${x}" cy="11" r="2"/><circle cx="${x}" cy="31" r="2"/>`).join('')}</g>
 <text x="100" y="27" font-size="16" font-family="Arial" font-weight="bold" text-anchor="middle" letter-spacing="2" fill="#222">CINEMA</text>
 <rect x="18" y="50" width="30" height="42" fill="#f4efe0" ${S1}/><polygon points="33,58 36,66 44,66 38,71 40,79 33,74 26,79 28,71 22,66 30,66" fill="#c0563f" stroke="#222" stroke-width=".8"/>
 <rect x="152" y="50" width="30" height="42" fill="#f4efe0" ${S1}/><circle cx="167" cy="66" r="8" fill="#4f8fb3" ${S1}/><path d="M158 82 H176" ${S1}/>
 <rect x="74" y="60" width="52" height="62" fill="#c0563f" ${S1}/><path d="M100 60 V122" ${S1}/><circle cx="96" cy="92" r="1.6" fill="#f6dd5a"/><circle cx="104" cy="92" r="1.6" fill="#f6dd5a"/>
 <rect y="122" width="200" height="28" fill="#cfd4d8" ${S1}/>
 ${stand(78,142,WOMAN,null,[93,118])}<rect x="91" y="110" width="9" height="6" fill="#fff" ${S1}/>
 ${stand(124,144,MAN,[112,118],null)}<path d="M106 104 H118 L116 120 H108Z" fill="#fff" ${S1}/><path d="M110 104 L111 120 M114 104 L113 120" stroke="#c0563f" stroke-width="1.4"/>
 <g fill="#f6dd5a" stroke="#222" stroke-width=".6"><circle cx="108" cy="103" r="2.6"/><circle cx="112" cy="101" r="2.8"/><circle cx="116" cy="103" r="2.6"/></g>`;

/* --- pictures added for Practice Test 2 --- */
const flower=(x,y,c)=>[0,72,144,216,288].map(a=>`<circle cx="${(x+11*Math.sin(a*Math.PI/180)).toFixed(1)}" cy="${(y-11*Math.cos(a*Math.PI/180)).toFixed(1)}" r="8.5" fill="${c}" ${S1}/>`).join('')+`<circle cx="${x}" cy="${y}" r="6" fill="#f6dd5a" ${S1}/>`;
P.flowers=`<path d="M100 132 L68 52 M100 132 L100 40 M100 132 L132 52" stroke="#4c7a3f" stroke-width="4" stroke-linecap="round"/><path d="M84 92 q-16 -4 -18 -18 q14 2 18 18z M116 92 q16 -4 18 -18 q-14 2 -18 18z" fill="#6fa35a" ${S1}/>
 ${flower(68,48,'#e8738a')}${flower(132,48,'#b98be0')}${flower(100,36,'#f29a4a')}
 <path d="M72 96 H128 L112 140 H88Z" fill="#f1e3c0" ${S}/><path d="M86 112 q14 -9 28 0 q-14 9 -28 0z" fill="#c0563f" ${S1}/>`;
P.cake=`<ellipse cx="100" cy="126" rx="78" ry="13" fill="#fff" ${S}/><path d="M44 78 V120 Q100 136 156 120 V78Z" fill="#f4d7a1" ${S}/>
 <ellipse cx="100" cy="78" rx="56" ry="15" fill="#f2a7b5" ${S}/><path d="M44 78 q7 16 14 2 q7 18 14 3 q7 16 14 2 q7 18 14 3 q7 16 14 2 q7 18 14 3 q7 16 14 2 q7 12 14 -17" fill="#f2a7b5" ${S1}/>
 <path d="M44 100 Q100 116 156 100" fill="none" stroke="#c98d4a" stroke-width="2"/>
 ${[76,100,124].map(x=>`<rect x="${x-2.5}" y="50" width="5" height="26" fill="#7fb2c9" ${S1}/><path d="M${x} 36 q6 8 0 13 q-6 -5 0 -13z" fill="#f6dd5a" ${S1}/>`).join('')}`;
P.chocolates=`<rect x="34" y="30" width="132" height="92" rx="7" fill="#7b4a2b" ${S}/><rect x="44" y="40" width="112" height="72" rx="3" fill="#e9d2a8" ${S1}/>
 ${[62,100,138].map(x=>[60,92].map(y=>`<circle cx="${x}" cy="${y}" r="14" fill="#f4e6c8" ${S1}/><circle cx="${x}" cy="${y}" r="10.5" fill="#5a3216" ${S1}/><path d="M${x-5} ${y-3} q5 -5 10 0" fill="none" stroke="#a9744a" stroke-width="1.6" stroke-linecap="round"/>`).join('')).join('')}`;
P.bus=`<path d="M10 124 H190" stroke="#666" stroke-width="3"/><rect x="18" y="34" width="164" height="80" rx="12" fill="#d9523a" ${S}/>
 <rect x="28" y="44" width="30" height="28" rx="3" fill="#dff1f7" ${S1}/><rect x="64" y="44" width="30" height="28" rx="3" fill="#dff1f7" ${S1}/><rect x="100" y="44" width="30" height="28" rx="3" fill="#dff1f7" ${S1}/>
 <rect x="140" y="44" width="30" height="62" rx="3" fill="#dff1f7" ${S1}/><path d="M155 44 V106" ${S1}/><path d="M18 84 H136" stroke="#f1d27a" stroke-width="5"/>
 <circle cx="56" cy="116" r="12" fill="#444" ${S}/><circle cx="56" cy="116" r="4" fill="#bbb"/><circle cx="120" cy="116" r="12" fill="#444" ${S}/><circle cx="120" cy="116" r="4" fill="#bbb"/><circle cx="176" cy="96" r="4" fill="#f6dd5a" ${S1}/>`;
P.bike=`<circle cx="52" cy="98" r="30" fill="none" stroke="#222" stroke-width="4"/><circle cx="148" cy="98" r="30" fill="none" stroke="#222" stroke-width="4"/>
 <path d="M52 98 L84 54 H128 L148 98 M84 54 L100 98 H52 M100 98 L128 54" fill="none" stroke="#2f6f8f" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
 <path d="M128 54 L122 36 H138" fill="none" stroke="#222" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M72 48 H96" stroke="#222" stroke-width="7" stroke-linecap="round"/><path d="M84 54 V48" stroke="#222" stroke-width="3"/>
 <circle cx="100" cy="98" r="7" fill="#f1d27a" ${S}/><circle cx="52" cy="98" r="4" fill="#222"/><circle cx="148" cy="98" r="4" fill="#222"/>`;
P.car=`<path d="M10 118 H190" stroke="#666" stroke-width="3"/><path d="M18 106 V84 Q18 76 28 74 L52 70 L70 46 Q74 40 82 40 H124 Q132 40 137 46 L156 70 L174 76 Q182 78 182 88 V106Z" fill="#4f8fb3" ${S}/>
 <path d="M62 70 L76 50 H98 V70Z M104 50 H126 L142 70 H104Z" fill="#dff1f7" ${S1}/><path d="M100 70 V104" ${S1}/><rect x="108" y="78" width="10" height="4" rx="2" fill="#222"/>
 <circle cx="56" cy="108" r="14" fill="#444" ${S}/><circle cx="56" cy="108" r="5" fill="#bbb"/><circle cx="146" cy="108" r="14" fill="#444" ${S}/><circle cx="146" cy="108" r="5" fill="#bbb"/><rect x="172" y="84" width="9" height="7" rx="2" fill="#f6dd5a" ${S1}/>`;
const key=(x,y,r,c)=>`<g transform="rotate(${r} ${x} ${y})"><circle cx="${x}" cy="${y}" r="15" fill="${c}" ${S}/><circle cx="${x}" cy="${y-5}" r="4.5" fill="#fff" ${S1}/><path d="M${x-4} ${y+14} H${x+4} V${y+70} H${x+14} V${y+60} H${x+4} V${y+50} H${x+12} V${y+42} H${x+4}" fill="${c}" ${S}/><rect x="${x-4}" y="${y+14}" width="8" height="58" fill="${c}" ${S}/></g>`;
P.keys=`<circle cx="100" cy="34" r="20" fill="none" stroke="#777" stroke-width="5"/>${key(86,56,22,'#d8b24a')}${key(114,56,-20,'#b9c2c8')}`;
P.wallet=`<path d="M52 44 H150 V60 H52Z" fill="#9bc48f" ${S1}/><path d="M60 50 H142" stroke="#5f8a55" stroke-width="2"/>
 <rect x="34" y="52" width="132" height="76" rx="9" fill="#8a5a33" ${S}/><path d="M34 74 H166" stroke="#5f3c1f" stroke-width="2" stroke-dasharray="5 4"/>
 <path d="M118 78 H170 Q176 78 176 84 V102 Q176 108 170 108 H118 Q108 108 108 93 Q108 78 118 78Z" fill="#a06c40" ${S}/><circle cx="124" cy="93" r="6" fill="#f1d27a" ${S1}/>`;
P.umbrella=`<path d="M100 22 V118 Q100 134 86 134 Q74 134 74 122" fill="none" stroke="#222" stroke-width="5" stroke-linecap="round"/>
 <path d="M24 82 Q28 26 100 22 Q172 26 176 82 Q164 68 150 82 Q138 68 125 82 Q112 68 100 82 Q88 68 75 82 Q62 68 50 82 Q36 68 24 82Z" fill="#c0563f" ${S}/>
 <path d="M100 22 Q76 44 75 82 M100 22 Q124 44 125 82 M100 22 Q52 36 50 82 M100 22 Q148 36 150 82" fill="none" stroke="#8f3a29" stroke-width="1.5"/><path d="M100 12 V22" stroke="#222" stroke-width="4" stroke-linecap="round"/>`;

window.A2KEY_PICS={};for(const k in P)window.A2KEY_PICS[k]=svg(P[k]);
})();
