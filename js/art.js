/* Evden Kaçış – çizimler: simgeler, eşya sembolleri, oda sahneleri */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- icons ---------- */
const I={
  key:'<circle cx="8" cy="12" r="4.5"/><path d="M12.5 12H22M18.5 12v3.5M21.5 12v2.5"/>',
  star:'<path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 0 1 5 .9c0 1.8-2.5 2.2-2.5 3.8"/><path d="M12 17.2v.3"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/><circle cx="12" cy="12" r="6.5"/>',
  home:'<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
  lock:'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  bulb:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
  snd:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  mute:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  back:'<path d="M15 6l-6 6 6 6"/>',
  del:'<path d="M9 5h11v14H9l-6-7z"/><path d="M12 9.5l5 5M17 9.5l-5 5"/>',
  think:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5.5M12 16.2v.3"/>',
  play:'<path d="M8 5.5v13l10.5-6.5z"/>',
  redo:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4.5V9h4.5"/>',
  door:'<path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M3.5 21h17M14.5 12v.5"/>'
};
const ic=(k,c='ico')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const KEYART='<svg viewBox="0 0 60 30" aria-hidden="true"><use href="#k-gold"/></svg>';

/* ---------- sprite: gradients + object art ---------- */
const shd=(cx,cy,rx,ry)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#gSh)"/>`;
function bookRow(x0,x1,yb,seed,hMax){
  const cols=['#F5AE99','#BBDCF8','#BCE7D5','#D9CEF5','#FFD779','#7F9CC9','#E8705A','#8CC2B9'];
  let s=seed,x=x0,o='';
  while(x<x1-9){s=s*16807%2147483647;const w=9+s%6,h=hMax-s%18,c=cols[s%cols.length];
    o+=`<rect x="${x}" y="${yb-h}" width="${w}" height="${h}" rx="1.5" fill="${c}"/><rect x="${x+2}" y="${yb-h+7}" width="${w-4}" height="3" rx="1" fill="#fff" opacity=".55"/>`;x+=w+1}
  return o;
}
const SYM={
basket:[130,80,`${shd(65,75,60,6)}<path d="M22 40C22 6 108 6 108 40" fill="none" stroke="#C48E57" stroke-width="6" stroke-linecap="round"/>
<circle cx="40" cy="31" r="15" fill="#E8705A"/><circle cx="35" cy="26" r="4" fill="#fff" opacity=".45"/>
<circle cx="66" cy="25" r="16" fill="#F6A54B"/><circle cx="61" cy="20" r="4" fill="#fff" opacity=".45"/>
<circle cx="92" cy="31" r="15" fill="#E8705A"/><circle cx="87" cy="26" r="4" fill="#fff" opacity=".45"/>
<circle cx="54" cy="38" r="13" fill="#F6A54B"/><circle cx="79" cy="39" r="13" fill="#F08A4B"/>
<path d="M66 10c2-5 6-7 10-7-1 5-5 7-10 7z" fill="#5FAE8F"/><path d="M40 17v-5" stroke="#8A5A33" stroke-width="2.5" stroke-linecap="round"/><path d="M41 14c3-4 7-4 9-3-2 3-6 4-9 3z" fill="#5FAE8F"/>
<path d="M10 42h110l-10 31a6 6 0 0 1-6 4H26a6 6 0 0 1-6-4z" fill="#DDAE73"/><path d="M88 42h32l-10 31a6 6 0 0 1-6 4H84z" fill="#C9965E"/>
<path d="M16 54h98M20 65h90" stroke="#BC8650" stroke-width="2.5" opacity=".8"/><path d="M38 44v31M58 44v33M78 44v33M98 44v31" stroke="#BC8650" stroke-width="2" opacity=".5"/>
<rect x="5" y="36" width="120" height="11" rx="5.5" fill="#EBC18C"/><rect x="5" y="36" width="120" height="4" rx="2" fill="#F5D6AC"/>`],
fridge:[140,330,`${shd(70,324,66,7)}<rect x="8" y="4" width="124" height="316" rx="18" fill="#FFFDF7"/>
<path d="M110 4h4a18 18 0 0 1 18 18v280a18 18 0 0 1-18 18h-4z" fill="#ECE6D8"/>
<rect x="8" y="4" width="124" height="316" rx="18" fill="none" stroke="#DCD4C3" stroke-width="2"/>
<path d="M9 112h122" stroke="#D6CDBA" stroke-width="3"/><rect x="9" y="294" width="122" height="20" fill="#E4DDCD"/>
<rect x="22" y="40" width="7" height="54" rx="3.5" fill="#A7BDBB"/><rect x="22" y="128" width="7" height="92" rx="3.5" fill="#A7BDBB"/>
<rect x="16" y="12" width="5" height="92" rx="2.5" fill="#fff"/>
<g transform="rotate(-5 77 160)"><rect x="58" y="138" width="40" height="46" rx="3" fill="#FFF2CD"/><path d="M64 152h26M64 160h20M64 168h24" stroke="#D2B36B" stroke-width="2"/></g>
<circle cx="78" cy="137" r="5" fill="#F5AE99"/><circle cx="96" cy="56" r="8" fill="#BBDCF8"/><circle cx="66" cy="72" r="6" fill="#FFD779"/>
<path d="M66 214l4 8 9 1-6.5 6 2 9-8.5-4.5-8.5 4.5 2-9-6.5-6 9-1z" fill="#F5AE99"/>
<rect x="22" y="318" width="14" height="8" rx="2" fill="#C9C1B0"/><rect x="104" y="318" width="14" height="8" rx="2" fill="#C9C1B0"/>`],
book:[130,75,`${shd(65,71,58,5)}<path d="M13 63 65 71l52-8V18L65 26 13 18z" fill="#397F76"/>
<path d="M18 59 65 66V24L18 16z" fill="#FFFDF7"/><path d="M112 59 65 66V24l47-8z" fill="#F4EEDF"/><path d="M65 24v42" stroke="#D8CDB4" stroke-width="2"/>
<path d="M25 25l32 5M25 32l32 5M25 39l24 4" stroke="#C9BDA3" stroke-width="2" stroke-linecap="round"/>
<circle cx="38" cy="52" r="7" fill="#F5AE99"/><path d="M31 52h14" stroke="#E8705A" stroke-width="2"/>
<path d="M73 31l31-5M73 38l31-5M73 45l25-4M73 52l29-5" stroke="#C9BDA3" stroke-width="2" stroke-linecap="round"/>
<path d="M92 16v27l4-4 4 4V14z" fill="#F5AE99"/>`],
scale:[100,90,`${shd(50,86,40,4.5)}<path d="M28 86h44l-5-10H33z" fill="#E2B04E"/><path d="M58 86h14l-5-10h-9z" fill="#C9963A"/>
<rect x="47" y="22" width="6" height="56" rx="2" fill="#E2B04E"/><rect x="50" y="22" width="3" height="56" fill="#C9963A"/>
<rect x="10" y="19" width="80" height="5" rx="2.5" fill="#EBC067"/><circle cx="50" cy="17" r="5" fill="#EBC067"/>
<path d="M18 24 10 50M18 24l8 26M82 24l-8 26M82 24l8 26" stroke="#B7883A" stroke-width="1.5"/>
<path d="M10 42h7v8h-7zM19 42h7v8h-7zM14.5 35h7v7h-7z" fill="#fff" stroke="#E0D6C4"/>
<path d="M72 50c-1-8 2-13 6-15l-2-4h12l-2 4c4 2 7 7 6 15z" fill="#F4EEDF" stroke="#E0D4BC"/><path d="M78 44h10" stroke="#D2B36B" stroke-width="2"/>
<path d="M4 50h28a14 9 0 0 1-28 0z" fill="#EBC067"/><path d="M68 50h28a14 9 0 0 1-28 0z" fill="#EBC067"/>`],
oven:[140,125,`<rect width="140" height="125" rx="8" fill="#E3DCCC"/><rect x="4" y="3" width="132" height="118" rx="7" fill="#F7F3EA"/>
<rect x="4" y="3" width="132" height="22" rx="7" fill="#E9E3D5"/>
<circle cx="20" cy="14" r="5.5" fill="#FFFDF7" stroke="#B9B09E" stroke-width="2"/><circle cx="36" cy="14" r="5.5" fill="#FFFDF7" stroke="#B9B09E" stroke-width="2"/><circle cx="52" cy="14" r="5.5" fill="#FFFDF7" stroke="#B9B09E" stroke-width="2"/>
<rect x="86" y="8" width="38" height="12" rx="3" fill="#3A4A63"/><path d="M92 14h8M104 14h14" stroke="#FFD779" stroke-width="2.5" stroke-linecap="round"/>
<rect x="20" y="31" width="100" height="7" rx="3.5" fill="#B9B09E"/>
<rect x="16" y="44" width="108" height="68" rx="8" fill="#5A4B4E"/><rect x="22" y="50" width="96" height="56" rx="5" fill="url(#gOven)"/>
<path d="M26 93h88" stroke="#C97A3E" stroke-width="2.5"/>
<circle cx="44" cy="86" r="7" fill="#C98E55"/><circle cx="64" cy="86" r="7" fill="#C98E55"/><circle cx="84" cy="86" r="7" fill="#C98E55"/><circle cx="102" cy="86" r="6" fill="#B87A45"/>
<circle cx="42" cy="84" r="1.6" fill="#7A4E35"/><circle cx="66" cy="88" r="1.6" fill="#7A4E35"/><circle cx="83" cy="84" r="1.6" fill="#7A4E35"/>
<rect x="25" y="53" width="22" height="4" rx="2" fill="#fff" opacity=".4"/>
<path d="M92 35h16v30l-8-4-8 4z" fill="#F5AE99"/><path d="M92 43h16M92 49h16" stroke="#E8917A" stroke-width="2"/>`],
shelf:[140,340,`${shd(70,336,68,6)}<rect x="2" y="4" width="136" height="330" rx="6" fill="#E3BF8D"/><rect x="12" y="14" width="116" height="304" fill="#CFA470"/>
${bookRow(14,84,92,7,62)}<path d="M98 92h24l-3-20h-18z" fill="#F5AE99"/><path d="M104 72c-6-12-2-22 4-26 2 10 0 18-4 26zM112 72c2-14 10-18 14-18-2 10-8 16-14 18z" fill="#5FAE8F"/>
${bookRow(14,126,172,23,60)}${bookRow(14,88,252,41,58)}<rect x="94" y="214" width="32" height="38" rx="5" fill="#FFFDF7"/><path d="M94 226h32" stroke="#E6E0D2" stroke-width="3"/>${bookRow(14,126,316,59,48)}
<rect x="6" y="92" width="128" height="9" fill="#E9C99B"/><rect x="6" y="172" width="128" height="9" fill="#E9C99B"/><rect x="6" y="252" width="128" height="9" fill="#E9C99B"/>
<rect x="2" y="316" width="136" height="18" fill="#D9B07A"/><rect x="128" y="4" width="10" height="330" fill="#D2AD7B"/>`],
fish:[150,95,`<rect x="4" y="8" width="142" height="84" rx="8" fill="url(#gWater)"/><rect x="5" y="9" width="140" height="11" rx="6" fill="#E6F2FD"/>
<path d="M5 76c20-6 40 2 70-2s50-4 70 0v8a8 8 0 0 1-8 8H13a8 8 0 0 1-8-8z" fill="#F1DDB5"/>
<path d="M24 80c-6-14 6-22 0-38M32 80c6-12-4-20 2-32M124 80c-4-10 6-18 2-30" stroke="#5FAE8F" stroke-width="4" fill="none" stroke-linecap="round"/>
<ellipse cx="102" cy="80" rx="10" ry="5" fill="#C9BFAF"/>
<g transform="translate(66 48)"><path d="M0 0q14-12 28 0-14 12-28 0z" fill="#F08F78"/><path d="M26 0l10-8v16z" fill="#F08F78"/><circle cx="7" cy="-2" r="2" fill="#29364A"/></g>
<g transform="translate(58 30) scale(-.7 .7)"><path d="M0 0q14-12 28 0-14 12-28 0z" fill="#FFD779"/><path d="M26 0l10-8v16z" fill="#FFD779"/><circle cx="7" cy="-2" r="2.4" fill="#29364A"/></g>
<circle cx="62" cy="38" r="2.5" fill="none" stroke="#fff" stroke-width="1.4"/><circle cx="58" cy="28" r="2" fill="none" stroke="#fff" stroke-width="1.4"/>
<rect x="12" y="24" width="5" height="44" rx="2.5" fill="#fff" opacity=".45"/>
<rect x="4" y="8" width="142" height="84" rx="8" fill="none" stroke="#9BC4E8" stroke-width="3"/><rect y="2" width="150" height="9" rx="4" fill="#5D6F8C"/>`],
frame:[120,115,`<path d="M60 4 28 30M60 4l32 26" stroke="#B7A58A" stroke-width="2"/><circle cx="60" cy="4" r="3.5" fill="#B9B09E"/>
<rect x="11" y="32" width="108" height="82" rx="6" fill="#29364A" opacity=".08"/>
<rect x="6" y="26" width="108" height="84" rx="6" fill="#E2B04E"/><rect x="100" y="26" width="14" height="84" rx="5" fill="#C9963A"/>
<rect x="15" y="35" width="90" height="66" rx="3" fill="#FFFDF7"/><rect x="21" y="41" width="78" height="54" fill="#BBDCF8"/>
<circle cx="84" cy="53" r="7" fill="#FFD779"/><path d="M21 95V78c14-10 24-12 36-4 12-9 26-8 42 0v21z" fill="#8FCDB3"/><path d="M21 95v-9c20-6 40-6 78 0v9z" fill="#5FAE8F"/>
<rect x="40" y="69" width="15" height="13" fill="#F5AE99"/><path d="M37 70l10.5-9L58 70z" fill="#397F76"/>`],
tv:[160,130,`<rect x="66" y="110" width="28" height="10" fill="#4E5D78"/><rect x="48" y="118" width="64" height="8" rx="4" fill="#5D6F8C"/>
<rect x="2" y="4" width="156" height="108" rx="10" fill="#3E4C66"/><rect x="10" y="12" width="140" height="92" rx="5" fill="#E8F3FD"/>
<path d="M48 22v72M68 22v72M88 22v72M108 22v72M128 22v72M28 34h112M28 54h112M28 74h112" stroke="#D3E3F5" stroke-width="1.5"/>
<path d="M28 94H142M28 94V22" stroke="#5275CF" stroke-width="2.5"/><path d="M28 94 134 30" stroke="#397F76" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="54" cy="78.3" r="4" fill="#FFD779" stroke="#397F76" stroke-width="2"/><circle cx="81" cy="62" r="4" fill="#FFD779" stroke="#397F76" stroke-width="2"/><circle cx="107" cy="46.3" r="4" fill="#FFD779" stroke="#397F76" stroke-width="2"/>
<path d="M112 12h38v36z" fill="#fff" opacity=".3"/><circle cx="148" cy="108" r="2" fill="#BCE7D5"/>`],
car:[115,70,`${shd(58,66,52,5)}<path d="M8 52V40q0-8 8-8h14l14-16h30l14 16h8q8 0 8 8v12a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#F08F78"/>
<path d="M8 46h100v6a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#E07A62"/><path d="M46 31l9-11h12v11zM72 20h8l10 11H72z" fill="#DDF0FC"/>
<rect x="100" y="38" width="7" height="5" rx="2" fill="#FFD779"/><rect x="9" y="38" width="5" height="5" rx="2" fill="#FCE4DF"/>
<path d="M20 38h76" stroke="#F8B4A4" stroke-width="2.5" stroke-linecap="round"/>
<circle cx="30" cy="56" r="11" fill="#3E4C66"/><circle cx="30" cy="56" r="4.5" fill="#E6E0D2"/><circle cx="86" cy="56" r="11" fill="#3E4C66"/><circle cx="86" cy="56" r="4.5" fill="#E6E0D2"/>
<path d="M60 16V5" stroke="#5D6F8C" stroke-width="2"/><path d="M60 5h11l-3 3 3 3H60z" fill="#FFD779"/>`],
pc:[160,135,`${shd(80,130,72,5)}<rect x="70" y="92" width="20" height="18" fill="#5D6F8C"/><path d="M52 112h56l-4-6H56z" fill="#4E5D78"/>
<rect x="10" y="4" width="140" height="92" rx="9" fill="#3E4C66"/><rect x="17" y="11" width="126" height="76" rx="4" fill="#EEF5FD"/>
<rect x="17" y="11" width="126" height="12" rx="4" fill="#D9CEF5"/><circle cx="26" cy="17" r="2.5" fill="#F5AE99"/><circle cx="34" cy="17" r="2.5" fill="#FFD779"/><circle cx="42" cy="17" r="2.5" fill="#BCE7D5"/>
<rect x="28" y="60" width="11" height="18" rx="2" fill="#397F76"/><rect x="44" y="48" width="11" height="30" rx="2" fill="#5275CF"/><rect x="60" y="54" width="11" height="24" rx="2" fill="#FFD779"/><rect x="76" y="38" width="11" height="40" rx="2" fill="#F5AE99"/>
<path d="M24 80h70" stroke="#A9B7CF" stroke-width="1.5"/>
<rect x="98" y="32" width="38" height="8" rx="2" fill="#BCE7D5"/><rect x="98" y="44" width="38" height="8" rx="2" fill="#E3EAF5"/><rect x="98" y="56" width="38" height="8" rx="2" fill="#E3EAF5"/><rect x="98" y="68" width="38" height="8" rx="2" fill="#E3EAF5"/>
<path d="M18 133l8-14h108l8 14z" fill="#E6E0D2"/><path d="M30 126h100" stroke="#C9C1B0" stroke-width="2.5" stroke-dasharray="6 3"/><ellipse cx="152" cy="127" rx="6" ry="7.5" fill="#E6E0D2"/>`],
map:[190,140,`<path d="M10 14 66 8l60 8 58-6v126l-58 6-60-8-56 6z" fill="#29364A" opacity=".08"/>
<path d="M4 8 64 2l62 8 60-6v126l-60 6-62-8-60 6z" fill="#F6E7C8"/><path d="M64 2l62 8v126l-62-8z" fill="#EBD7AE"/>
<path d="M14 32c20-8 40 6 56-4s34 2 44 16 30 6 46 0c10 10 6 30-6 40s-34 6-46 20-40 10-58 2-34-4-40-22 8-34 4-52z" fill="#BCE7D5"/>
<ellipse cx="96" cy="66" rx="16" ry="9" fill="#BBDCF8"/>
<path d="M30 104c20-30 40-14 58-36s34-24 52-20 22-20 34-26" stroke="#E8705A" stroke-width="3" stroke-dasharray="6 5" fill="none" stroke-linecap="round"/>
<path d="M166 15l10 10M176 15l-10 10" stroke="#E8705A" stroke-width="3.5" stroke-linecap="round"/>
<g transform="translate(160 108)"><circle r="14" fill="#FFFDF7" stroke="#C9963A" stroke-width="2"/><path d="M0-11 4 0 0 11-4 0z" fill="#E8705A"/><path d="M0 0h4l-4 11-4-11z" fill="#5D6F8C"/></g>
<rect x="14" y="120" width="50" height="6" fill="#3E4C66"/><rect x="24" y="120" width="10" height="6" fill="#FFFDF7"/><rect x="44" y="120" width="10" height="6" fill="#FFFDF7"/>
<circle cx="9" cy="11" r="4" fill="#E8705A"/><circle cx="181" cy="8" r="4" fill="#397F76"/>`],
printer:[100,63,`${shd(50,53,47,4)}<rect x="26" width="48" height="18" fill="#FFFDF7" stroke="#E6E0D2"/><path d="M32 6h30M32 11h22" stroke="#C9BDA3" stroke-width="2"/>
<rect x="4" y="14" width="92" height="38" rx="8" fill="#E9E5EE"/><rect x="4" y="14" width="92" height="10" rx="6" fill="#F6F3F8"/><rect x="80" y="14" width="16" height="38" rx="6" fill="#D8D2E0"/>
<rect x="18" y="36" width="64" height="5" rx="2.5" fill="#5D6F8C"/><circle cx="72" cy="27" r="3" fill="#397F76"/><rect x="52" y="25" width="12" height="4" rx="2" fill="#C9C1D4"/>
<path d="M20 41h60l4 21H16z" fill="#FFFDF7" stroke="#E6E0D2"/><path d="M26 48h44M25 55h36" stroke="#C9BDA3" stroke-width="2"/>`],
clock:[90,90,(()=>{let t='';for(let i=0;i<12;i++)t+=`<path d="M45 ${i%3?16:15}v${i%3?4:7}" stroke="#5D6F8C" stroke-width="${i%3?2:3}" stroke-linecap="round" transform="rotate(${i*30} 45 45)"/>`;
 return `<circle cx="48" cy="48" r="40" fill="#29364A" opacity=".08"/><circle cx="45" cy="45" r="41" fill="#E2B04E"/><circle cx="45" cy="45" r="34" fill="#FFFDF7"/>${t}
<path d="M45 45V25" stroke="#29364A" stroke-width="3.5" stroke-linecap="round"/><path d="M45 45l14 8" stroke="#29364A" stroke-width="3" stroke-linecap="round"/><path d="M45 52V20" stroke="#E8705A" stroke-width="1.5"/><circle cx="45" cy="45" r="3.5" fill="#E8705A"/>
<path d="M20 30a30 30 0 0 1 18-13" stroke="#fff" stroke-width="3" fill="none" opacity=".8" stroke-linecap="round"/>`})()],
cab:[110,175,`${shd(55,171,54,5)}<rect x="20" y="2" width="22" height="16" rx="2" fill="#FFD779"/><rect x="44" y="5" width="22" height="14" rx="2" fill="#F5AE99"/><rect x="68" y="3" width="20" height="15" rx="2" fill="#BBDCF8"/>
<rect x="4" y="10" width="102" height="160" rx="8" fill="#A8D3CC"/><rect x="90" y="10" width="16" height="160" rx="6" fill="#8CC2B9"/>
${[18,68,118].map(y=>`<rect x="12" y="${y}" width="78" height="44" rx="6" fill="#C2E3DD"/><rect x="38" y="${y+8}" width="26" height="12" rx="2" fill="#FFFDF7"/><path d="M42 ${y+14}h18" stroke="#C9BDA3" stroke-width="2"/><rect x="36" y="${y+28}" width="30" height="7" rx="3.5" fill="#E2B04E"/>`).join('')}`]
};
const SKY_DEFS=`<defs>
<radialGradient id="gSh"><stop offset="0" stop-color="#29364A" stop-opacity=".24"/><stop offset=".6" stop-color="#29364A" stop-opacity=".09"/><stop offset="1" stop-color="#29364A" stop-opacity="0"/></radialGradient>
<radialGradient id="gGlow"><stop offset="0" stop-color="#FFE7A6" stop-opacity=".8"/><stop offset="1" stop-color="#FFE7A6" stop-opacity="0"/></radialGradient>
<linearGradient id="gOven" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD779"/><stop offset="1" stop-color="#F6A54B"/></linearGradient>
<linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDE7FB"/><stop offset="1" stop-color="#8DBFEA"/></linearGradient>
<linearGradient id="gSkyWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9D3F6"/><stop offset="1" stop-color="#E3F1FD"/></linearGradient>
<linearGradient id="gSunset" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE3A3"/><stop offset="1" stop-color="#F9C2A8"/></linearGradient>
<linearGradient id="gSideL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#29364A" stop-opacity=".08"/><stop offset="1" stop-color="#29364A" stop-opacity="0"/></linearGradient>
<linearGradient id="gSideR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#29364A" stop-opacity=".08"/><stop offset="1" stop-color="#29364A" stop-opacity="0"/></linearGradient>
<linearGradient id="gCeil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#29364A" stop-opacity=".05"/><stop offset="1" stop-color="#29364A" stop-opacity="0"/></linearGradient>
<linearGradient id="gWallL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="gLight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".95"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></linearGradient>
<linearGradient id="gSkyMenu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BBDCF8"/><stop offset="1" stop-color="#F0F7FD"/></linearGradient>
</defs>
<symbol id="k-gold" viewBox="0 0 60 30"><circle cx="14" cy="15" r="10" fill="none" stroke="#E2B04E" stroke-width="6"/><path d="M23 12h34v6h-5v7h-6v-7h-4v5h-6v-5H23z" fill="#E2B04E"/><path d="M8 9a9 9 0 0 1 8-3" stroke="#FBE3A0" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M26 13.5h28" stroke="#F3CF77" stroke-width="1.5"/></symbol>
<symbol id="safe" viewBox="0 0 100 100"><rect x="8" y="10" width="84" height="80" rx="12" fill="#5D6F8C"/><rect x="14" y="16" width="72" height="68" rx="8" fill="#8597B2"/><circle cx="48" cy="50" r="18" fill="#3E4C66"/><circle cx="48" cy="50" r="12" fill="#E2B04E"/><path d="M48 36v4M48 60v4M34 50h4M58 50h4" stroke="#3E4C66" stroke-width="2.5" stroke-linecap="round"/><rect x="74" y="38" width="6" height="24" rx="3" fill="#E2B04E"/><rect x="16" y="90" width="14" height="6" rx="2" fill="#3E4C66"/><rect x="70" y="90" width="14" height="6" rx="2" fill="#3E4C66"/></symbol>`;
function buildSprite(){let d=SKY_DEFS;for(const k in SYM){const[w,h,c]=SYM[k];d+=`<symbol id="o-${k}" viewBox="0 0 ${w} ${h}">${c}</symbol>`}$('sprite').innerHTML=d}
const thumb=(k,cls='')=>`<svg class="${cls}" viewBox="0 0 ${SYM[k][0]} ${SYM[k][1]}" aria-hidden="true"><use href="#o-${k}"/></svg>`;

/* ---------- scene helpers ---------- */
const fp=(u,v)=>{const y=470+230*v,xl=150-150*v,xr=1050+150*v;return[xl+(xr-xl)*u,y]};
const pts=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
function tiles(c1,c2,cols=8,rows=5){let s='';for(let r=0;r<rows;r++){const v0=Math.pow(r/rows,1.3),v1=Math.pow((r+1)/rows,1.3);for(let c=0;c<cols;c++)s+=`<polygon points="${pts([fp(c/cols,v0),fp((c+1)/cols,v0),fp((c+1)/cols,v1),fp(c/cols,v1)])}" fill="${(r+c)%2?c2:c1}"/>`}return s}
function planks(line,n=12,rows=4){let s='';for(let i=1;i<n;i++){const a=fp(i/n,0),b=fp(i/n,1);s+=`<line x1="${a[0].toFixed(1)}" y1="${a[1]}" x2="${b[0].toFixed(1)}" y2="${b[1]}" stroke="${line}" stroke-width="2"/>`}
  for(let r=1;r<rows;r++){const v=Math.pow(r/rows,1.3);for(let i=0;i<n;i++){if((i+r)%2)continue;const a=fp(i/n,v),b=fp((i+1)/n,v);s+=`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${line}" stroke-width="1.6"/>`}}return s}
function shell(t){
  return `<rect width="1200" height="700" fill="${t.ceil}"/>
<polygon points="150,470 1050,470 1200,700 0,700" fill="${t.floor}"/>${t.floorDeco||''}
<polygon points="0,0 150,60 150,470 0,700" fill="${t.side}"/><polygon points="1200,0 1050,60 1050,470 1200,700" fill="${t.side}"/>
<polygon points="0,0 150,60 150,470 0,700" fill="url(#gSideL)"/><polygon points="1200,0 1050,60 1050,470 1200,700" fill="url(#gSideR)"/>
<polygon points="0,0 1200,0 1050,60 150,60" fill="${t.ceil}"/><polygon points="0,0 1200,0 1050,60 150,60" fill="url(#gCeil)"/>
<rect x="150" y="60" width="900" height="410" fill="${t.wall}"/><rect x="150" y="60" width="900" height="240" fill="url(#gWallL)"/>${t.wallDeco||''}
<rect x="150" y="456" width="900" height="14" fill="${t.base}"/><polygon points="0,682 150,456 150,470 0,700" fill="${t.base}"/><polygon points="1200,682 1050,456 1050,470 1200,700" fill="${t.base}"/>
<path d="M150 60V470M1050 60V470M150 470H1050M150 60H1050" stroke="#29364A" stroke-opacity=".07" stroke-width="2"/>`;
}
let wid=0;
const cloudsIn=(x,y,w,h)=>`<ellipse cx="${x+w*.32}" cy="${y+h*.28}" rx="${w*.17}" ry="${h*.055}" fill="#fff"/><ellipse cx="${x+w*.4}" cy="${y+h*.24}" rx="${w*.1}" ry="${h*.06}" fill="#fff"/><ellipse cx="${x+w*.74}" cy="${y+h*.5}" rx="${w*.12}" ry="${h*.035}" fill="#fff" opacity=".85"/><path d="M${x} ${y+h*.82}q${w*.25} ${-h*.12} ${w*.5} ${-h*.04}t${w*.6} ${-h*.02}V${y+h}H${x}z" fill="#BCE7D5"/><circle cx="${x+w*.8}" cy="${y+h*.74}" r="${w*.07}" fill="#8FCDB3"/>`;
const sunset=(x,y,w,h)=>`<circle cx="${x+w*.62}" cy="${y+h*.6}" r="${w*.15}" fill="#FFF1C6"/><ellipse cx="${x+w*.3}" cy="${y+h*.3}" rx="${w*.16}" ry="${h*.04}" fill="#FCE4DF"/><path d="M${x} ${y+h*.78}q${w*.3} ${-h*.14} ${w*.55} ${-h*.03}t${w*.6} 0V${y+h}H${x}z" fill="#C9B8EE"/><path d="M${x} ${y+h*.88}q${w*.4} ${-h*.1} ${w*.8} 0t${w*.4} 0V${y+h}H${x}z" fill="#A8D3CC"/>`;
function win(x,y,w,h,o={}){const id='cw'+(++wid);
  return `<rect x="${x+6}" y="${y+8}" width="${w}" height="${h}" rx="10" fill="#29364A" opacity=".06"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#FFFDF7"/>
<clipPath id="${id}"><rect x="${x+10}" y="${y+10}" width="${w-20}" height="${h-20}" rx="5"/></clipPath>
<g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${o.sky||'url(#gSkyWin)'}"/>${(o.view||cloudsIn)(x+10,y+10,w-20,h-20)}</g>
<path d="M${x+w/2} ${y+10}V${y+h-10}M${x+10} ${y+h*.45}H${x+w-10}" stroke="#FFFDF7" stroke-width="7"/><path d="M${x+w-11} ${y+11}v${h-22}" stroke="#E4DDCD" stroke-width="3"/>
<rect x="${x-12}" y="${y+h-4}" width="${w+24}" height="14" rx="4" fill="#EFE7D6"/><rect x="${x-12}" y="${y+h-4}" width="${w+24}" height="5" rx="2.5" fill="#FFFDF7"/>`}
const herb=(x,y,c,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3-13c-8-10-6-20 0-24 4 8 4 16 0 24zM4-13c2-12 10-16 16-16-2 8-8 14-16 16zM-4-13c-10-2-16 0-20 6 8 2 14 0 20-6z" fill="#5FAE8F"/><path d="M-11-14h22l-3 14h-16z" fill="${c}"/></g>`;
const jar=(x,y,lid,fill)=>`<rect x="${x}" y="${y-30}" width="24" height="30" rx="5" fill="#EEF7FB" stroke="#CFE3EE" stroke-width="2"/><rect x="${x+3}" y="${y-18}" width="18" height="15" rx="3" fill="${fill}"/><rect x="${x-1}" y="${y-35}" width="26" height="8" rx="3" fill="${lid}"/>`;
const plant=(x,y,s=1,pot='#F5AE99',potD='#E8917A')=>`<g transform="translate(${x} ${y}) scale(${s})">${shd(0,0,44,7)}
<path d="M-10-50c-30-20-40-60-30-80 20 10 34 40 30 80z" fill="#7DBFA4"/><path d="M8-50c10-36 34-56 52-58-2 26-22 50-52 58z" fill="#5FAE8F"/>
<path d="M0-48c-4-40 6-76 18-92 10 24 4 60-18 92z" fill="#8FCDB3"/><path d="M-4-46c-20-6-40-2-54 10 18 8 40 6 54-10z" fill="#5FAE8F"/>
<path d="M-26-46h52l-7 46h-38z" fill="${pot}"/><path d="M6-46h20l-7 46H6z" fill="${potD}"/><rect x="-30" y="-52" width="60" height="10" rx="5" fill="${pot}"/></g>`;
const pendant=(x,len)=>`<path d="M${x} 0V${len}" stroke="#5D6F8C" stroke-width="2.5"/><ellipse cx="${x}" cy="${len+48}" rx="80" ry="34" fill="url(#gGlow)"/><path d="M${x-34} ${len+30}c0-20 14-30 34-30s34 10 34 30z" fill="#FFD779"/><path d="M${x} ${len}c20 0 34 10 34 30h-14c0-14-8-26-20-30z" fill="#ECC25E"/><ellipse cx="${x}" cy="${len+31}" rx="12" ry="5" fill="#FFF6DA"/>`;
const counterTop=(x0,x1,y)=>`<polygon points="${x0+6},${y} ${x1-6},${y} ${x1},${y+12} ${x0},${y+12}" fill="#F0D3A8"/><rect x="${x0}" y="${y+12}" width="${x1-x0}" height="9" rx="2" fill="#D9B07A"/>`;

/* ---------- rooms (scenes) ---------- */
function sKitchen(){
  let s=shell({ceil:'#FFFDF7',floor:'#F4ECDD',floorDeco:tiles('#F8F1E4','#DDF1E6'),side:'#C5EBDA',wall:'#D6F0E4',base:'#A9DCC6'});
  s+=`<rect x="360" y="226" width="530" height="96" fill="#EAF7F0"/>`;
  for(let x=390;x<890;x+=30)s+=`<path d="M${x} 226v96" stroke="#CFE9DC" stroke-width="1.5"/>`;
  for(let y=249;y<322;y+=23)s+=`<path d="M360 ${y}h530" stroke="#CFE9DC" stroke-width="1.5"/>`;
  s+=win(180,100,170,190)+herb(212,287,'#F5AE99')+herb(265,287,'#FFD779')+herb(318,287,'#D9CEF5');
  s+=`<rect x="488" y="190" width="134" height="9" rx="3" fill="#E3BF8D"/><path d="M500 199l8 14M610 199l-8 14" stroke="#C99D6A" stroke-width="4" stroke-linecap="round"/>`;
  s+=jar(498,190,'#F5AE99','#F08A4B')+jar(530,190,'#FFD779','#F4E3B5')+jar(562,190,'#BCE7D5','#E8705A')+herb(604,191,'#F5AE99',.85);
  s+=`<rect x="648" y="206" width="240" height="12" fill="#29364A" opacity=".06"/><rect x="645" y="78" width="240" height="130" rx="8" fill="#FFFDF7"/>`;
  for(let i=0;i<3;i++){const x=653+i*77;s+=`<rect x="${x}" y="86" width="70" height="112" rx="6" fill="none" stroke="#E6DFCF" stroke-width="2.5"/><circle cx="${i===1?x+12:x+58}" cy="184" r="5" fill="#F5AE99"/>`}
  s+=`<rect x="645" y="198" width="240" height="10" rx="3" fill="#ECE6D8"/>`+pendant(445,118);
  s+=`<rect x="368" y="336" width="520" height="122" fill="#FFFDF7"/>`;
  [[376,128],[512,120],[786,94]].forEach(([x,w])=>{s+=`<rect x="${x}" y="346" width="${w}" height="102" rx="6" fill="none" stroke="#E6DFCF" stroke-width="2.5"/><rect x="${x+w/2-14}" y="356" width="28" height="6" rx="3" fill="#E2B04E"/>`});
  s+=`<rect x="368" y="456" width="520" height="14" fill="#E9E1D0"/>`+counterTop(356,900,318);
  s+=`<path d="M570 284l-6-28M578 284v-34M588 284l6-26" stroke="#9AA6B8" stroke-width="3" stroke-linecap="round"/><ellipse cx="578" cy="248" rx="5" ry="7" fill="#9AA6B8"/><rect x="562" y="284" width="32" height="36" rx="7" fill="#F5AE99"/><rect x="562" y="284" width="32" height="8" rx="4" fill="#F8C4B3"/>`;
  s+=`<rect x="606" y="252" width="32" height="68" rx="12" fill="#E3BF8D"/><circle cx="622" cy="264" r="4" fill="#C99D6A"/>`;
  s+=`<ellipse cx="240" cy="640" rx="160" ry="30" fill="#FCE4DF"/><ellipse cx="240" cy="640" rx="140" ry="24" fill="none" stroke="#F5AE99" stroke-width="3" stroke-dasharray="10 8"/>`;
  s+=shd(240,630,96,12)+`<ellipse cx="240" cy="628" rx="44" ry="9" fill="#C99D6A"/><rect x="230" y="548" width="20" height="80" fill="#D9B07A"/><ellipse cx="240" cy="543" rx="102" ry="25" fill="#D9B07A"/><ellipse cx="240" cy="535" rx="102" ry="25" fill="#F0D3A8"/>`;
  s+=shd(394,650,42,7)+`<path d="M374 562l-10 86M414 562l10 86M382 604h24" stroke="#C99D6A" stroke-width="6" stroke-linecap="round"/><ellipse cx="394" cy="563" rx="36" ry="10" fill="#E8917A"/><ellipse cx="394" cy="557" rx="36" ry="10" fill="#F5AE99"/>`;
  s+=plant(72,668,1,'#FFD779','#E9BE5A');
  s+=`<path d="M1126 0v116" stroke="#C9BDA3" stroke-width="2"/><path d="M1104 118c-6 30-2 60 4 80M1146 118c8 26 6 50 0 70" stroke="#7DBFA4" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M1100 116h52l-6 30h-40z" fill="#F5AE99"/><ellipse cx="1110" cy="170" rx="8" ry="5" fill="#8FCDB3"/><ellipse cx="1146" cy="160" rx="8" ry="5" fill="#8FCDB3"/>`;
  return s;
}
function sLiving(){
  let s=shell({ceil:'#FFFDF7',floor:'#EED9BA',floorDeco:planks('#E0C59D'),side:'#C8E2FA',wall:'#DEECFB',base:'#C3DAF1',
    wallDeco:`<rect x="150" y="372" width="900" height="86" fill="#CFE3F8"/><rect x="150" y="366" width="900" height="8" fill="#FFFDF7"/>${Array.from({length:11},(_,i)=>`<path d="M${195+i*80} 384v62" stroke="#BCD5EF" stroke-width="2"/>`).join('')}`});
  s+=`<rect x="296" y="80" width="258" height="6" rx="3" fill="#E2B04E"/><circle cx="296" cy="83" r="6" fill="#E2B04E"/><circle cx="554" cy="83" r="6" fill="#E2B04E"/>`;
  s+=win(325,92,200,186);
  const cur=x=>`<path d="M${x} 86h46v250c-8 5-15 5-23 0s-15-5-23 0z" fill="#F7BFA0"/><path d="M${x+12} 92v236M${x+28} 92v238" stroke="#EFA27F" stroke-width="2" opacity=".7"/>`;
  s+=cur(298)+cur(506);
  s+=`<polygon points="333,385 505,385 509,393 329,393" fill="#F0D3A8"/><rect x="331" y="393" width="176" height="69" fill="#E3BF8D"/><rect x="341" y="402" width="74" height="50" rx="4" fill="none" stroke="#D2AD7B" stroke-width="2.5"/><rect x="423" y="402" width="74" height="50" rx="4" fill="none" stroke="#D2AD7B" stroke-width="2.5"/><circle cx="405" cy="427" r="3.5" fill="#E2B04E"/><circle cx="433" cy="427" r="3.5" fill="#E2B04E"/><rect x="338" y="462" width="8" height="8" fill="#C99D6A"/><rect x="492" y="462" width="8" height="8" fill="#C99D6A"/>`;
  s+=shd(702,470,170,10)+`<rect x="580" y="456" width="10" height="14" fill="#C99D6A"/><rect x="815" y="456" width="10" height="14" fill="#C99D6A"/>
<rect x="572" y="318" width="262" height="96" rx="24" fill="#A9CDB4"/><rect x="588" y="332" width="112" height="72" rx="18" fill="#B9D8C3"/><rect x="706" y="332" width="112" height="72" rx="18" fill="#B9D8C3"/>
<rect x="566" y="398" width="274" height="40" rx="14" fill="#9CC4A9"/><rect x="566" y="398" width="274" height="10" rx="5" fill="#B4D4BE"/><rect x="566" y="430" width="274" height="30" rx="10" fill="#86AE93"/>
<rect x="552" y="362" width="40" height="94" rx="18" fill="#A0C6AC"/><rect x="814" y="362" width="40" height="94" rx="18" fill="#93BBA0"/>
<rect x="600" y="360" width="48" height="42" rx="12" fill="#F5AE99" transform="rotate(-8 624 381)"/><rect x="762" y="362" width="46" height="40" rx="12" fill="#FFD779" transform="rotate(7 785 382)"/>`;
  s+=`<polygon points="864,393 1044,393 1048,401 860,401" fill="#F0D3A8"/><rect x="862" y="401" width="184" height="58" fill="#E3BF8D"/>${[870,930,990].map(x=>`<rect x="${x}" y="409" width="50" height="40" rx="4" fill="none" stroke="#D2AD7B" stroke-width="2.5"/><rect x="${x+17}" y="426" width="16" height="4" rx="2" fill="#E2B04E"/>`).join('')}<rect x="868" y="459" width="8" height="11" fill="#C99D6A"/><rect x="1032" y="459" width="8" height="11" fill="#C99D6A"/>`;
  s+=shd(108,654,44,8)+`<ellipse cx="108" cy="650" rx="28" ry="7" fill="#5D6F8C"/><path d="M108 648V400" stroke="#5D6F8C" stroke-width="5"/><ellipse cx="108" cy="440" rx="66" ry="46" fill="url(#gGlow)"/><path d="M76 350h64l14 58H62z" fill="#FFD779"/><path d="M108 350h32l14 58h-46z" fill="#F0C45C"/>`;
  s+=`<polygon points="330,512 880,512 952,642 258,642" fill="#F7C6A8"/><polygon points="352,522 860,522 922,632 290,632" fill="none" stroke="#FFFDF7" stroke-width="4"/>${[0,1,2,3,4,5].map(k=>{const cx=392+k*84;return `<polygon points="${cx},562 ${cx+20},577 ${cx},592 ${cx-20},577" fill="#A9CDB4"/>`}).join('')}`;
  s+=shd(595,616,160,12)+`<rect x="470" y="568" width="10" height="44" fill="#C99D6A"/><rect x="712" y="568" width="10" height="44" fill="#C99D6A"/><polygon points="472,536 718,536 734,556 456,556" fill="#F0D3A8"/><rect x="456" y="556" width="278" height="14" rx="3" fill="#D9B07A"/>`;
  s+=`<rect x="512" y="516" width="20" height="22" rx="4" fill="#BBDCF8"/><path d="M532 522c8 0 8 10 0 10" stroke="#BBDCF8" stroke-width="4" fill="none"/><rect x="630" y="527" width="56" height="9" rx="2" fill="#D9CEF5"/><rect x="636" y="518" width="48" height="9" rx="2" fill="#F5AE99"/>`;
  s+=plant(1112,672,1.05,'#BBDCF8','#9EC8EE');
  return s;
}
function sStudy(){
  let s=shell({ceil:'#FFFDF7',floor:'#ECD8B6',floorDeco:planks('#DDC39B',10),side:'#DDD4F7',wall:'#ECE6FB',base:'#CFC3EF',
    wallDeco:`<rect x="150" y="378" width="900" height="80" fill="#D6ECE7"/><rect x="150" y="372" width="900" height="8" fill="#FFFDF7"/>`});
  s+=win(165,92,155,185,{sky:'url(#gSunset)',view:sunset})+herb(290,274,'#D9CEF5');
  s+=`<rect x="470" y="98" width="142" height="104" rx="8" fill="#C99D6A"/><rect x="477" y="105" width="128" height="90" rx="4" fill="#EACB9E"/>
<rect x="486" y="114" width="34" height="30" rx="2" fill="#FFF2CD" transform="rotate(-6 503 129)"/><rect x="528" y="110" width="36" height="34" rx="2" fill="#DCF5E6" transform="rotate(4 546 127)"/><rect x="570" y="120" width="28" height="28" rx="2" fill="#FCE4DF" transform="rotate(-3 584 134)"/>
<rect x="500" y="152" width="44" height="34" fill="#fff" transform="rotate(3 522 169)"/><rect x="504" y="156" width="36" height="22" fill="#BBDCF8" transform="rotate(3 522 167)"/>
<path d="M503 116 546 112 584 122 560 160" stroke="#E8705A" stroke-width="1.8" fill="none"/><circle cx="503" cy="116" r="4" fill="#E8705A"/><circle cx="546" cy="112" r="4" fill="#397F76"/><circle cx="584" cy="122" r="4" fill="#E8705A"/><circle cx="560" cy="160" r="4" fill="#397F76"/>
<text x="584" y="143" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="600" fill="#E8705A">?</text>`;
  s+=`<polygon points="420,500 800,500 850,632 370,632" fill="#D6ECE7"/><polygon points="438,510 782,510 826,622 394,622" fill="none" stroke="#D9CEF5" stroke-width="5"/>`;
  s+=shd(628,472,210,10)+`<rect x="456" y="368" width="14" height="96" fill="#D9B07A"/><rect x="700" y="368" width="100" height="96" fill="#E3BF8D"/><rect x="708" y="378" width="84" height="38" rx="4" fill="none" stroke="#D2AD7B" stroke-width="2.5"/><rect x="708" y="422" width="84" height="38" rx="4" fill="none" stroke="#D2AD7B" stroke-width="2.5"/><rect x="738" y="394" width="24" height="5" rx="2.5" fill="#E2B04E"/><rect x="738" y="438" width="24" height="5" rx="2.5" fill="#E2B04E"/>`+counterTop(446,808,350);
  s+=`<ellipse cx="478" cy="344" rx="44" ry="11" fill="url(#gGlow)"/><ellipse cx="466" cy="349" rx="16" ry="4" fill="#5D6F8C"/><path d="M466 347 458 300 486 270" stroke="#5D6F8C" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><polygon points="478,262 508,250 522,274 492,286" fill="#FFD779"/><polygon points="493,256 508,250 522,274 507,280" fill="#F0C45C"/>`;
  s+=`<path d="M704 324l-4-16M710 324v-18M716 324l4-14" stroke="#F5AE99" stroke-width="3" stroke-linecap="round"/><rect x="700" y="324" width="20" height="26" rx="4" fill="#D9CEF5"/><rect x="736" y="338" width="50" height="12" rx="2" fill="#FFFDF7" transform="rotate(-4 761 344)"/>`;
  s+=shd(600,540,64,8)+`<path d="M600 512 562 532M600 512l38 20M600 512v24" stroke="#5D6F8C" stroke-width="6" stroke-linecap="round"/><circle cx="562" cy="535" r="5" fill="#3E4C66"/><circle cx="638" cy="535" r="5" fill="#3E4C66"/><circle cx="600" cy="539" r="5" fill="#3E4C66"/><rect x="595" y="470" width="10" height="44" fill="#5D6F8C"/><rect x="545" y="450" width="110" height="24" rx="10" fill="#7DB5AC"/><rect x="555" y="378" width="90" height="82" rx="20" fill="#8CC2B9"/><rect x="568" y="388" width="64" height="8" rx="4" fill="#A8D3CC"/>`;
  s+=`<polygon points="828,384 938,384 942,392 824,392" fill="#F0D3A8"/><rect x="826" y="392" width="114" height="70" fill="#C5E4DE"/><rect x="836" y="400" width="94" height="54" rx="4" fill="none" stroke="#A8D3CC" stroke-width="2.5"/><circle cx="918" cy="427" r="4" fill="#E2B04E"/><rect x="832" y="462" width="8" height="8" fill="#C99D6A"/><rect x="926" y="462" width="8" height="8" fill="#C99D6A"/>`;
  s+=`<rect x="955" y="196" width="90" height="274" rx="5" fill="#E3BF8D"/><rect x="963" y="204" width="74" height="258" fill="#CFA470"/>${bookRow(965,1035,266,11,56)}${bookRow(965,1035,336,29,58)}${bookRow(965,1035,406,47,56)}${bookRow(965,1035,462,71,50)}${[266,336,406].map(y=>`<rect x="957" y="${y}" width="86" height="7" fill="#E9C99B"/>`).join('')}<rect x="1037" y="196" width="8" height="274" fill="#D2AD7B"/>`;
  s+=`<path d="M1000 196v-10" stroke="#C99D6A" stroke-width="4"/><ellipse cx="1000" cy="196" rx="18" ry="4" fill="#C99D6A"/><circle cx="1000" cy="164" r="20" fill="#BBDCF8"/><path d="M988 152c6 2 8 8 4 12s2 10 8 10M1006 148c4 4 2 8 8 10" stroke="#8FCDB3" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M978 164a22 22 0 0 0 40 8" stroke="#E2B04E" stroke-width="3" fill="none"/>`;
  s+=shd(105,674,76,9)+`<rect x="45" y="604" width="120" height="66" rx="8" fill="#C99D6A"/><path d="M40 612v-16a22 22 0 0 1 22-22h86a22 22 0 0 1 22 22v16z" fill="#D9B07A"/><rect x="66" y="574" width="12" height="96" fill="#E2B04E"/><rect x="132" y="574" width="12" height="96" fill="#E2B04E"/><rect x="96" y="598" width="18" height="22" rx="4" fill="#E2B04E"/><circle cx="105" cy="606" r="3" fill="#3E4C66"/><path d="M105 608v6" stroke="#3E4C66" stroke-width="2.5"/>`;
  s+=plant(1118,672,1,'#D9CEF5','#C4B6EE');
  return s;
}
function sDoor(){
  let s=shell({ceil:'#FFFDF7',floor:'#EED9BA',floorDeco:planks('#E0C59D'),side:'#F8E9CF',wall:'#FFF3DF',base:'#EED8B4',
    wallDeco:`<rect x="150" y="372" width="900" height="86" fill="#F7E4C4"/><rect x="150" y="366" width="900" height="8" fill="#FFFDF7"/>`});
  [430,770].forEach(x=>{s+=`<ellipse cx="${x}" cy="236" rx="50" ry="44" fill="url(#gGlow)"/><rect x="${x-4}" y="228" width="8" height="26" rx="3" fill="#E2B04E"/><path d="M${x-16} 228h32l-6-24h-20z" fill="#FFD779"/>`});
  s+=`<rect x="200" y="250" width="150" height="10" rx="5" fill="#E3BF8D"/><circle cx="232" cy="266" r="5" fill="#C99D6A"/><circle cx="318" cy="266" r="5" fill="#C99D6A"/><path d="M226 266c-8 30-6 60 4 80h16c-4-30-6-56-10-80z" fill="#F5AE99"/><path d="M314 266c-10 20-14 48-10 70l26-4c-2-24-8-48-16-66z" fill="#BBDCF8"/>`;
  s+=shd(276,470,100,8)+`<rect x="196" y="412" width="164" height="14" rx="4" fill="#E3BF8D"/><rect x="202" y="398" width="152" height="16" rx="8" fill="#BCE7D5"/><rect x="206" y="426" width="10" height="44" fill="#C99D6A"/><rect x="340" y="426" width="10" height="44" fill="#C99D6A"/>`;
  s+=`<path d="M482 470V222a118 118 0 0 1 236 0V470z" fill="#E3BF8D"/><path d="M482 470V222a118 118 0 0 1 236 0" fill="none" stroke="#D2AD7B" stroke-width="4"/>
<clipPath id="dclip"><path d="M502 470V222a98 98 0 0 1 196 0V470z"/></clipPath>
<g clip-path="url(#dclip)"><rect x="500" y="100" width="200" height="372" fill="url(#gSkyWin)"/><circle cx="652" cy="196" r="26" fill="#FFF1C6"/><path d="M500 360q60-30 110-10t100-10V472H500z" fill="#BCE7D5"/><path d="M500 410q80-20 200 0V472H500z" fill="#8FCDB3"/><polygon points="562,472 640,472 612,384 600,384" fill="#FFF6E4"/><rect x="528" y="322" width="8" height="40" fill="#B98B63"/><circle cx="532" cy="312" r="22" fill="#7DBFA4"/><circle cx="672" cy="432" r="5" fill="#F5AE99"/><circle cx="530" cy="444" r="5" fill="#FFD779"/><circle cx="684" cy="452" r="5" fill="#D9CEF5"/></g>
<polygon class="door-light" points="502,470 698,470 860,700 340,700" fill="url(#gLight)"/>
<rect x="508" y="466" width="184" height="4" rx="2" fill="#FFE9A8"/><ellipse cx="600" cy="482" rx="130" ry="14" fill="url(#gGlow)"/>
<g class="door-leaf"><path d="M502 470V222a98 98 0 0 1 196 0V470z" fill="#397F76"/><path d="M502 470V222a98 98 0 0 1 196 0V470z" fill="none" stroke="#2C665E" stroke-width="4"/>
<circle cx="600" cy="210" r="34" fill="url(#gSkyWin)" stroke="#2C665E" stroke-width="5"/><path d="M600 176v68M566 210h68" stroke="#2C665E" stroke-width="4"/>
<rect x="522" y="380" width="70" height="78" rx="8" fill="#44897F"/><rect x="608" y="380" width="70" height="78" rx="8" fill="#44897F"/>
${[0,1,2].map(k=>{const x=548+k*52;return `<g class="kslot" id="ks${k}"><rect x="${x-15}" y="300" width="30" height="44" rx="9" fill="#E2B04E"/><rect x="${x-15}" y="300" width="30" height="6" rx="3" fill="#F3CF77"/><circle cx="${x}" cy="318" r="5.5" fill="#29364A"/><path d="M${x-3} 320h6l2 14h-10z" fill="#29364A"/><g class="kin"><use href="#k-gold" x="${x-26}" y="${309}" width="52" height="26" transform="rotate(90 ${x} 322)"/></g></g>`}).join('')}
<circle cx="680" cy="404" r="8" fill="#E2B04E"/><circle cx="678" cy="402" r="3" fill="#F3CF77"/></g>`;
  s+=`<rect x="546" y="64" width="108" height="36" rx="10" fill="#FFFDF7" stroke="#E3BF8D" stroke-width="3"/><text x="600" y="89" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="20" fill="#397F76">ÇIKIŞ</text>`;
  s+=`<polygon points="520,476 680,476 702,504 498,504" fill="#F5AE99"/><path d="M514 484h172M508 494h184" stroke="#F8C4B3" stroke-width="3"/>`;
  s+=plant(424,470,.95)+plant(776,470,.95,'#BBDCF8','#9EC8EE')+plant(1110,672,1.05,'#FFD779','#E9BE5A');
  return s;
}
const DOORBOX={x:482,y:104,w:236,h:366};

/* ---------- menu / result landscape ---------- */
function land(open){
  const cloud=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff"><ellipse cx="0" cy="0" rx="64" ry="20"/><circle cx="-24" cy="-10" r="24"/><circle cx="12" cy="-20" r="30"/><circle cx="42" cy="-6" r="20"/></g>`;
  const tree=(x,y,s,c1='#8FCDB3',c2='#7DBFA4')=>`<g transform="translate(${x} ${y}) scale(${s})">${shd(0,0,50,9)}<rect x="-8" y="-74" width="16" height="74" rx="4" fill="#B98B63"/><circle cx="0" cy="-108" r="54" fill="${c1}"/><circle cx="-28" cy="-88" r="34" fill="${c2}"/><circle cx="26" cy="-130" r="22" fill="#A9DCC6"/></g>`;
  const bush=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-24" cy="-14" r="22" fill="#7DBFA4"/><circle cx="6" cy="-22" r="28" fill="#8FCDB3"/><circle cx="34" cy="-12" r="20" fill="#7DBFA4"/><circle cx="-6" cy="-30" r="5" fill="#F5AE99"/><circle cx="20" cy="-22" r="5" fill="#FFD779"/><circle cx="-26" cy="-22" r="4.5" fill="#D9CEF5"/></g>`;
  const hwin=(x,y,w,h)=>`<rect x="${x-7}" y="${y-7}" width="${w+14}" height="${h+14}" rx="10" fill="#FFFDF7"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="url(#gSkyWin)"/><path d="M${x} ${y}h${w*.26}c-6 ${h*.4}-2 ${h*.7} 0 ${h}H${x}z" fill="#F7BFA0"/><path d="M${x+w} ${y}h${-w*.26}c6 ${h*.4} 2 ${h*.7} 0 ${h}H${x+w}z" fill="#F7BFA0"/><path d="M${x+w/2} ${y}v${h}M${x} ${y+h/2}h${w}" stroke="#FFFDF7" stroke-width="6"/><path d="M${x-4} ${y+h+4}c10-14 30-14 40-4M${x+w*.5} ${y+h+2}c10-12 30-12 40 0" stroke="#5FAE8F" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="${x+6}" cy="${y+h+4}" r="9" fill="#F5AE99"/><circle cx="${x+w*.35}" cy="${y+h}" r="9" fill="#FFD779"/><circle cx="${x+w*.65}" cy="${y+h+2}" r="9" fill="#D9CEF5"/><circle cx="${x+w-6}" cy="${y+h}" r="9" fill="#F5AE99"/><rect x="${x-14}" y="${y+h+8}" width="${w+28}" height="18" rx="6" fill="#E3BF8D"/>`;
  const picket=x=>`<path d="M${x} 944v-60l9-10 9 10v60z" fill="#FFFDF7"/>`;
  let s=`<rect width="1600" height="1000" fill="url(#gSkyMenu)"/><circle cx="1420" cy="170" r="104" fill="#FFD779" opacity=".22"/><circle cx="1420" cy="170" r="56" fill="#FFD779"/>`;
  s+=cloud(300,170,1.1)+cloud(760,110,.8)+cloud(1160,200,.95)+cloud(1520,330,.7)+cloud(520,330,.6);
  s+=`<path d="M0 640C200 560 380 600 560 580S900 520 1100 560 1400 520 1600 560V1000H0z" fill="#D6F0E3"/>`;
  s+=tree(240,640,.55,'#A9DCC6','#9BD2BA')+tree(1530,600,.6,'#A9DCC6','#9BD2BA');
  s+=`<path d="M0 760C240 690 460 720 700 700S1150 660 1600 700V1000H0z" fill="#BCE7D5"/><path d="M0 862C300 832 600 852 900 842S1400 832 1600 846V1000H0z" fill="#A9DCC6"/>`;
  s+=tree(760,880,1.2);
  s+=`<rect x="1226" y="292" width="42" height="96" fill="#E8917A"/><rect x="1218" y="282" width="58" height="16" rx="5" fill="#FFFDF7"/>
<polygon points="1330,474 1428,444 1428,836 1330,864" fill="#EDB9A6"/><rect x="888" y="474" width="442" height="390" fill="#F8CDBC"/>
<rect x="888" y="664" width="442" height="12" fill="#FFFDF7" opacity=".85"/><polygon points="1330,664 1428,636 1428,648 1330,676" fill="#FFFDF7" opacity=".6"/>
<polygon points="1108,282 1206,254 1454,452 1360,484" fill="#2C665E"/><polygon points="858,484 1108,282 1360,484" fill="#397F76"/>
<path d="M858 484 1108 282 1360 484" stroke="#FFFDF7" stroke-width="12" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1108" cy="410" r="34" fill="#FFFDF7"/><circle cx="1108" cy="410" r="26" fill="#FFE9A8"/><path d="M1108 384v52M1082 410h52" stroke="#FFFDF7" stroke-width="5"/>`;
  s+=hwin(930,530,110,100)+hwin(1178,530,110,100)+hwin(930,720,120,96);
  s+=`<path d="M1140 864V742a60 60 0 0 1 120 0V864" stroke="#FFFDF7" stroke-width="10" fill="none"/>`;
  s+=open?`<path d="M1150 864V742a50 50 0 0 1 100 0V864z" fill="#FFE9A8"/><polygon points="1150,864 1174,850 1174,708 1150,694" fill="#2C665E"/><polygon points="1150,880 1250,880 1360,1000 1040,1000" fill="url(#gLight)"/>`
    :`<path d="M1150 864V742a50 50 0 0 1 100 0V864z" fill="#397F76"/><circle cx="1200" cy="742" r="20" fill="url(#gSkyWin)" stroke="#2C665E" stroke-width="4"/><rect x="1164" y="780" width="30" height="66" rx="5" fill="#44897F"/><rect x="1206" y="780" width="30" height="66" rx="5" fill="#44897F"/><circle cx="1234" cy="812" r="6" fill="#FFD779"/>`;
  s+=`<ellipse cx="1124" cy="760" rx="32" ry="28" fill="url(#gGlow)"/><rect x="1116" y="748" width="16" height="22" rx="4" fill="#FFD779"/>
<rect x="880" y="856" width="458" height="16" rx="4" fill="#E6E0D2"/><polygon points="1338,856 1436,830 1436,842 1338,872" fill="#D8D0BF"/>
<rect x="1136" y="868" width="128" height="12" rx="3" fill="#ECE6D8"/><rect x="1126" y="878" width="148" height="12" rx="3" fill="#E6E0D2"/>`;
  if(!open)s+=`<polygon points="1150,890 1250,890 1340,1000 1060,1000" fill="#FFF6E4"/>`;
  s+=bush(930,874,1.1)+bush(1062,876,.9)+bush(1318,876,1);
  s+=`<rect x="696" y="896" width="174" height="8" rx="3" fill="#EFE7D6"/><rect x="696" y="922" width="174" height="8" rx="3" fill="#EFE7D6"/>`;
  for(let x=700;x<870;x+=26)s+=picket(x);
  s+=`<rect x="1356" y="896" width="250" height="8" rx="3" fill="#EFE7D6"/><rect x="1356" y="922" width="250" height="8" rx="3" fill="#EFE7D6"/>`;
  for(let x=1360;x<1600;x+=26)s+=picket(x);
  s+=`<rect x="1462" y="900" width="8" height="64" fill="#B98B63"/><rect x="1440" y="872" width="52" height="32" rx="14" fill="#F5AE99"/><rect x="1486" y="860" width="5" height="22" fill="#E8705A"/>`;
  s+=shd(640,972,90,10)+`<g transform="translate(620 930) rotate(-35)"><rect x="40" y="-10" width="92" height="20" rx="10" fill="#E2B04E"/><circle r="46" fill="#DDF0FC" opacity=".9"/><circle r="46" fill="none" stroke="#5D6F8C" stroke-width="12"/><path d="M-26-14a30 30 0 0 1 18-16" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
  s+=`<use href="#k-gold" x="1250" y="940" width="110" height="55" transform="rotate(-12 1305 967)"/>`;
  [[560,980,'#F5AE99'],[980,960,'#FFD779'],[1010,985,'#D9CEF5'],[1540,980,'#F5AE99'],[1400,975,'#FFD779'],[860,975,'#D9CEF5']].forEach(([x,y,c])=>{s+=`<path d="M${x} ${y}v-16" stroke="#5FAE8F" stroke-width="3"/><circle cx="${x}" cy="${y-18}" r="7" fill="${c}"/>`});
  return s;
}

