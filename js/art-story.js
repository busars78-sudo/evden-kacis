/* Evden Kaçış V3 – hikâye çizimleri (tamamı özgün inline SVG)
   Akşam vakti ev, zarf, mektup, portreler, envanter ve gizli nesne ikonları,
   televizyondaki güvenlik kaydı, bilgisayar ekranı, gizli laboratuvar ve oda üstü katmanlar.
   js/art.js içindeki yardımcıları (shd, shell, planks, bookRow, plant, sDoor…) kullanır. */

/* ---------- ek arayüz simgeleri ---------- */
Object.assign(I,{
  book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/><path d="M9 7.5h7M9 11h5"/>',
  bag:'<path d="M5 8h14l-1 12.5H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  flask:'<path d="M9.5 3h5M10 3v6l-5 9.5A1.6 1.6 0 0 0 6.4 21h11.2a1.6 1.6 0 0 0 1.4-2.5L14 9V3"/><path d="M7.5 15.5h9"/>',
  tv:'<rect x="3" y="5" width="18" height="12" rx="2.5"/><path d="M8 20.5h8M12 17v3.5"/>',
  chip:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3.5V7M14 3.5V7M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5"/>',
  trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20.5h7M10 17h4"/>',
  music:'<path d="M9 17.5V5.5l10-2v12"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/>',
  print:'<path d="M7 9V4h10v5"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M7 14h10v6H7z"/>',
  list:'<path d="M9 7h11M9 12h11M9 17h11"/><path d="M4.5 7h.01M4.5 12h.01M4.5 17h.01"/>',
  spark:'<path d="M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8-1.8 5.2-1.8-5.2L5 10.5l5.2-1.8z"/>',
  skip:'<path d="M5 6l7 6-7 6zM13 6l7 6-7 6z"/>'
});

const MAPIC=[
 '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9 18h22v9a6 6 0 0 1-6 6H15a6 6 0 0 1-6-6z" fill="#F5AE99"/><rect x="7" y="15" width="26" height="4" rx="2" fill="#E8917A"/><path d="M15 12c0-3 3-3 3-6M22 12c0-3 3-3 3-6" stroke="#C9D0DC" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
 '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="7" y="14" width="26" height="11" rx="4" fill="#8FC1A6"/><rect x="5" y="20" width="30" height="10" rx="4" fill="#A9CDB4"/><rect x="8" y="30" width="3" height="4" fill="#B98B63"/><rect x="29" y="30" width="3" height="4" fill="#B98B63"/><rect x="11" y="17" width="8" height="6" rx="2" fill="#F5AE99"/></svg>',
 '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M12 33h16" stroke="#8597B2" stroke-width="3" stroke-linecap="round"/><path d="M20 33V20l6-6" stroke="#8597B2" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M22 9l10 6-4 6-10-6z" fill="#FFD779"/><ellipse cx="25" cy="24" rx="6" ry="2" fill="#FFE9A8"/></svg>',
 '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M12 34V15a8 8 0 0 1 16 0v19z" fill="#2F9C94"/><circle cx="24" cy="25" r="1.8" fill="#FFD779"/><path d="M8 34h24" stroke="#C9BDA3" stroke-width="2.5" stroke-linecap="round"/><circle cx="20" cy="14" r="3" fill="#BBDCF8"/></svg>'];

/* ---------- karakterler ---------- */
const atlasFigure=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${shd(0,0,46,7)}
<rect x="-17" y="-62" width="14" height="62" rx="5" fill="#3E4C66"/><rect x="3" y="-62" width="14" height="62" rx="5" fill="#34435C"/>
<path d="M-30-66c0-34 10-56 30-56s30 22 30 56v10h-60z" fill="#F4EEDF"/><path d="M0-122c20 0 30 22 30 56v10H8z" fill="#E4DCC8"/>
<path d="M-8-118 0-104 8-118z" fill="#FFFDF7"/><path d="M-9-112 0-106 9-112 9-103 0-108-9-103z" fill="#3EC1B8"/>
<rect x="-38" y="-112" width="12" height="52" rx="6" fill="#F4EEDF"/><rect x="26" y="-112" width="12" height="52" rx="6" fill="#E4DCC8"/>
<circle cx="0" cy="-140" r="22" fill="#F1C9A5"/><path d="M-22-144c-8-6-6-20 4-22 4-10 26-12 34-2 10 2 12 14 6 22-4-10-12-14-22-14s-18 4-22 16z" fill="#C7CCD6"/>
<circle cx="-8" cy="-140" r="7" fill="#fff" fill-opacity=".5" stroke="#29364A" stroke-width="2.4"/><circle cx="9" cy="-140" r="7" fill="#fff" fill-opacity=".5" stroke="#29364A" stroke-width="2.4"/><path d="M-1-140h3" stroke="#29364A" stroke-width="2.4"/>
<path d="M-9-128c5 5 13 5 18 0" stroke="#C7CCD6" stroke-width="5" stroke-linecap="round" fill="none"/></g>`;
const oranRing=(cx,cy,r,o={})=>`<g transform="translate(${cx} ${cy})"><circle r="${r}" fill="#16233A"/><circle r="${r*.78}" fill="none" stroke="${o.off?'#5D6F8C':'#3EC1B8'}" stroke-width="${r*.12}"/><path d="M${-r*.5} ${-r*.2}A${r*.54} ${r*.54} 0 0 1 ${r*.5} ${-r*.2}" fill="none" stroke="${o.off?'#5D6F8C':'#F6A54B'}" stroke-width="${r*.12}" stroke-linecap="round"/><circle r="${r*.24}" fill="${o.off?'#5D6F8C':o.warn?'#F6A54B':'#3EC1B8'}"/></g>`;
const PORTRAIT={
  atlas:`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#D6EFEA"/><path d="M10 64c0-14 10-20 22-20s22 6 22 20z" fill="#F4EEDF"/><path d="M26 46l6 7 6-7z" fill="#fff"/><path d="M25 50l7 4 7-4v7l-7-4-7 4z" fill="#3EC1B8"/><circle cx="32" cy="29" r="15" fill="#F1C9A5"/><path d="M17 27c-6-4-4-13 3-14 3-7 19-8 24-1 7 1 9 9 4 15-3-7-8-10-15-10s-13 3-16 10z" fill="#C7CCD6"/><circle cx="26" cy="29" r="5" fill="#fff" fill-opacity=".55" stroke="#29364A" stroke-width="2"/><circle cx="38" cy="29" r="5" fill="#fff" fill-opacity=".55" stroke="#29364A" stroke-width="2"/><path d="M31 29h2" stroke="#29364A" stroke-width="2"/><path d="M25 38c4 4 10 4 14 0" stroke="#C7CCD6" stroke-width="4" stroke-linecap="round" fill="none"/></svg>`,
  oran:`<svg viewBox="0 0 64 64" aria-hidden="true">${oranRing(32,32,32)}</svg>`,
  sys:`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#16233A"/><path d="M16 26h8l10-9v30l-10-9h-8z" fill="#E9E2D2"/><path d="M40 25a10 10 0 0 1 0 14M45 19a18 18 0 0 1 0 26" stroke="#3EC1B8" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`,
  player:`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#FFE9B8"/><path d="M12 64c0-13 9-19 20-19s20 6 20 19z" fill="#2F9C94"/><circle cx="32" cy="32" r="14" fill="#F1C9A5"/><path d="M14 27c2-12 10-17 18-17s16 5 18 17z" fill="#29364A"/><rect x="12" y="25" width="40" height="6" rx="3" fill="#29364A"/><rect x="20" y="20" width="24" height="4" fill="#F2C14E"/><circle cx="27" cy="34" r="1.8" fill="#29364A"/><circle cx="37" cy="34" r="1.8" fill="#29364A"/><path d="M27 40c3 3 7 3 10 0" stroke="#29364A" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="50" cy="48" r="7" fill="#DDF0FC" stroke="#5D6F8C" stroke-width="3"/><path d="M55 53l5 5" stroke="#E2B04E" stroke-width="4" stroke-linecap="round"/></svg>`
};

/* ---------- akşam vakti ev (ana menü, eve giriş, sonlar) ---------- */
function houseArt(o={}){
  const dawn=o.time==='dawn',lit=o.lit||(dawn?[]:['ul','ll','attic']);
  const P=dawn?{s1:'#F9CDAE',s2:'#FFF1D6',cl:'#FFFFFF',clo:.9,h1:'#D6F0E3',h2:'#BCE7D5',h3:'#A9DCC6',t1:'#8FCDB3',t2:'#7DBFA4',trunk:'#B98B63',wall:'#F8CDBC',side:'#EDB9A6',roof:'#2F9C94',roofS:'#23807A',trim:'#FFFDF7',door:'#2F9C94',doorP:'#3BAAA2',fence:'#FFFDF7',rail:'#EFE7D6',path:'#FFF6E4',found:'#E6E0D2',lit:'#FFE9A8',dark:'#BBDCF8',chim:'#E8917A',box:'#E3BF8D'}
              :{s1:'#16233F',s2:'#41568A',cl:'#566A92',clo:.8,h1:'#263D5E',h2:'#22485C',h3:'#1E4651',t1:'#2D6762',t2:'#255657',trunk:'#5E4A3C',wall:'#B48B83',side:'#8F6D68',roof:'#1E4E4B',roofS:'#163B39',trim:'#E9E2D2',door:'#1B5A56',doorP:'#236B66',fence:'#C5CCD9',rail:'#A3ADBF',path:'#7F8CA3',found:'#8C93A3',lit:'#FFD779',dark:'#2E4068',chim:'#946257',box:'#75604F'};
  const cloud=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${P.cl}" opacity="${P.clo}"><ellipse rx="64" ry="20"/><circle cx="-24" cy="-10" r="24"/><circle cx="12" cy="-20" r="30"/><circle cx="42" cy="-6" r="20"/></g>`;
  const tree=(x,y,s,d)=>`<g transform="translate(${x} ${y}) scale(${s})">${shd(0,0,50,9)}<g class="sway" style="animation-delay:${d}s"><rect x="-8" y="-74" width="16" height="74" rx="4" fill="${P.trunk}"/><circle cx="0" cy="-108" r="54" fill="${P.t1}"/><circle cx="-28" cy="-88" r="34" fill="${P.t2}"/><circle cx="26" cy="-130" r="22" fill="${P.t1}"/></g></g>`;
  const bush=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-24" cy="-14" r="22" fill="${P.t2}"/><circle cx="6" cy="-22" r="28" fill="${P.t1}"/><circle cx="34" cy="-12" r="20" fill="${P.t2}"/></g>`;
  const hwin=(id,x,y,w,h)=>{const on=lit.includes(id),fl=o.flick===id,c=fl?' class="flick"':'';
    return `${on||fl?`<ellipse${c} cx="${x+w/2}" cy="${y+h/2}" rx="${w}" ry="${h*.9}" fill="url(#gGlow)"/>`:''}<rect x="${x-7}" y="${y-7}" width="${w+14}" height="${h+14}" rx="10" fill="${P.trim}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${P.dark}"/>${on||fl?`<rect${c} x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${P.lit}"/>`:''}<path d="M${x+w/2} ${y}v${h}M${x} ${y+h/2}h${w}" stroke="${P.trim}" stroke-width="6"/><rect x="${x-14}" y="${y+h+8}" width="${w+28}" height="16" rx="6" fill="${P.box}"/>`};
  const picket=x=>`<path d="M${x} 944v-60l9-10 9 10v60z" fill="${P.fence}"/>`;
  const atticOn=lit.includes('attic');
  let s=`<defs><linearGradient id="gHs${dawn?'D':'N'}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.s1}"/><stop offset="1" stop-color="${P.s2}"/></linearGradient></defs><rect width="1600" height="1000" fill="url(#gHs${dawn?'D':'N'})"/>`;
  s+=dawn?`<circle cx="330" cy="560" r="150" fill="#FFD779" opacity=".25"/><circle cx="330" cy="560" r="78" fill="#FFD779"/>`:`<circle cx="1420" cy="170" r="92" fill="#E9EEF8" opacity=".12"/><circle cx="1420" cy="170" r="46" fill="#E9EEF8"/><circle cx="1404" cy="160" r="9" fill="#CFD7E6"/><circle cx="1434" cy="186" r="6" fill="#CFD7E6"/>`;
  s+=`<g class="drift">${cloud(300,170,1.1)}${cloud(760,110,.8)}${cloud(1180,210,.95)}${cloud(1500,330,.7)}${cloud(520,330,.6)}${dawn?'':cloud(1380,150,.9)}</g>`;
  s+=`<path d="M0 640C200 560 380 600 560 580S900 520 1100 560 1400 520 1600 560V1000H0z" fill="${P.h1}"/>`+tree(240,640,.55,.6)+tree(1530,600,.6,1.4);
  s+=`<path d="M0 760C240 690 460 720 700 700S1150 660 1600 700V1000H0z" fill="${P.h2}"/><path d="M0 862C300 832 600 852 900 842S1400 832 1600 846V1000H0z" fill="${P.h3}"/>`+tree(760,880,1.2,0);
  s+=`<rect x="1226" y="292" width="42" height="96" fill="${P.chim}"/><rect x="1218" y="282" width="58" height="16" rx="5" fill="${P.trim}"/>
<polygon points="1330,474 1428,444 1428,836 1330,864" fill="${P.side}"/><rect x="888" y="474" width="442" height="390" fill="${P.wall}"/>
<rect x="888" y="664" width="442" height="12" fill="${P.trim}" opacity=".8"/>
<polygon points="1108,282 1206,254 1454,452 1360,484" fill="${P.roofS}"/><polygon points="858,484 1108,282 1360,484" fill="${P.roof}"/>
<path d="M858 484 1108 282 1360 484" stroke="${P.trim}" stroke-width="12" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
${atticOn?`<circle cx="1108" cy="410" r="70" fill="url(#gGlow)"/>`:''}<circle cx="1108" cy="410" r="34" fill="${P.trim}"/><circle cx="1108" cy="410" r="26" fill="${atticOn?P.lit:P.dark}"/><path d="M1108 384v52M1082 410h52" stroke="${P.trim}" stroke-width="5"/>`;
  s+=hwin('ul',930,530,110,100)+hwin('ur',1178,530,110,100)+hwin('ll',930,720,120,96);
  s+=`<g${o.hit?' data-hit="door" tabindex="0" role="button" aria-label="Kapı"':''} class="hdoor"><path d="M1140 864V742a60 60 0 0 1 120 0V864" stroke="${P.trim}" stroke-width="10" fill="none"/>`;
  s+=o.door==='open'?`<path d="M1150 864V742a50 50 0 0 1 100 0V864z" fill="#FFE9A8"/><polygon points="1150,864 1174,850 1174,708 1150,694" fill="${P.roofS}"/>`
    :`<path d="M1150 864V742a50 50 0 0 1 100 0V864z" fill="${P.door}"/><circle cx="1200" cy="742" r="20" fill="${lit.length?P.lit:P.dark}" stroke="${P.roofS}" stroke-width="4"/><rect x="1164" y="780" width="30" height="66" rx="5" fill="${P.doorP}"/><rect x="1206" y="780" width="30" height="66" rx="5" fill="${P.doorP}"/><circle cx="1234" cy="812" r="6" fill="#F2C14E"/>`;
  s+=`</g>`;
  if(!dawn||o.door==='open')s+=`<ellipse cx="1124" cy="760" rx="34" ry="30" fill="url(#gGlow)"/>`;
  s+=`<rect x="1116" y="748" width="16" height="22" rx="4" fill="#FFD779"/>
<rect x="880" y="856" width="458" height="16" rx="4" fill="${P.found}"/><polygon points="1338,856 1436,830 1436,842 1338,872" fill="${P.found}" opacity=".8"/>
<rect x="1136" y="868" width="128" height="12" rx="3" fill="${P.found}"/><rect x="1126" y="878" width="148" height="12" rx="3" fill="${P.found}" opacity=".85"/>
<polygon points="1150,890 1250,890 1340,1000 1060,1000" fill="${P.path}"/>`;
  if(o.door==='open')s+=`<polygon points="1150,880 1250,880 1360,1000 1040,1000" fill="url(#gLight)"/>`;
  s+=bush(930,874,1.1)+bush(1062,876,.9)+bush(1318,876,1);
  s+=`<rect x="696" y="896" width="174" height="8" rx="3" fill="${P.rail}"/><rect x="696" y="922" width="174" height="8" rx="3" fill="${P.rail}"/>`;
  for(let x=700;x<870;x+=26)s+=picket(x);
  s+=`<rect x="1356" y="896" width="250" height="8" rx="3" fill="${P.rail}"/><rect x="1356" y="922" width="250" height="8" rx="3" fill="${P.rail}"/>`;
  for(let x=1360;x<1600;x+=26)s+=picket(x);
  s+=`<rect x="1462" y="900" width="8" height="64" fill="${P.trunk}"/><rect x="1440" y="872" width="52" height="32" rx="14" fill="${dawn?'#F5AE99':'#A8695C'}"/><rect x="1486" y="860" width="5" height="22" fill="#E8705A"/>`;
  return s;
}

/* ---------- güvenlik kaydı (televizyon) ve bilgisayar ekranı ---------- */
function recArt(lv){
  let s=`<rect width="280" height="184" fill="#1B2640"/>`;
  if(lv>=2)s+=`<rect y="132" width="280" height="52" fill="#25345A"/><rect x="14" y="40" width="46" height="92" rx="3" fill="#33487A"/><path d="M14 70h46M14 100h46" stroke="#1B2640" stroke-width="3"/><circle cx="236" cy="36" r="30" fill="#FFD779" opacity=".28"/><rect x="226" y="36" width="20" height="14" rx="3" fill="#FFD779" opacity=".8"/><rect x="150" y="112" width="110" height="10" rx="3" fill="#33487A"/>`;
  if(lv>=1)s+=`<g opacity="${lv>=3?0:1}" fill="#0F1830"><circle cx="100" cy="74" r="20"/><path d="M68 150c0-34 12-52 32-52s32 18 32 52z"/></g><g fill="none" stroke="#3EC1B8" stroke-width="${lv>=4?3:2}" stroke-dasharray="6 5" opacity="${lv>=4?1:.55}"><circle cx="196" cy="70" r="18"/><path d="M168 150c0-32 10-50 28-50s28 18 28 50"/></g>`;
  if(lv>=3)s+=`<path d="M68 150c0-34 12-52 32-52s32 18 32 52z" fill="#F4EEDF"/><path d="M94 100l6 8 6-8z" fill="#3EC1B8"/><circle cx="100" cy="74" r="20" fill="#F1C9A5"/><path d="M80 70c-6-6-2-18 6-18 4-8 24-8 30 0 8 0 10 12 4 18-4-8-10-10-20-10s-16 2-20 10z" fill="#C7CCD6"/><circle cx="93" cy="75" r="6" fill="none" stroke="#29364A" stroke-width="2"/><circle cx="108" cy="75" r="6" fill="none" stroke="#29364A" stroke-width="2"/>`;
  if(lv>=4)s+=`<rect x="150" y="12" width="60" height="18" rx="4" fill="#0F1830"/><text x="180" y="25" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="10" fill="#3EC1B8">PROJE ORAN</text><circle cx="196" cy="70" r="5" fill="#F6A54B"/>`;
  if(lv>=5)s+=`<circle cx="18" cy="16" r="5" fill="#F08F78"/><text x="28" y="20" font-family="Nunito,sans-serif" font-weight="800" font-size="11" fill="#F4EEDF">KAYIT · 11.11.2026</text>`;
  let r=97+lv*31;const n=[230,170,115,70,30,0][lv];
  for(let i=0;i<n;i++){r=r*16807%2147483647;const x=r%280;r=r*16807%2147483647;const y=r%184;r=r*16807%2147483647;s+=`<rect x="${x}" y="${y}" width="${4+r%14}" height="${2+r%3}" fill="${r%3?'#C9D0DC':'#55698F'}" opacity="${(.25+(r%50)/100).toFixed(2)}"/>`}
  if(lv<5)s+=`<rect y="${40+lv*20}" width="280" height="10" fill="#fff" opacity=".12"/><rect x="8" y="158" width="118" height="20" rx="5" fill="#0F1830" opacity=".85"/><text x="14" y="172" font-family="Nunito,sans-serif" font-weight="800" font-size="11" fill="#FFD779">Bütünlük: %${lv*20}</text>`;
  return s;
}
function pcScreen(o){
  let s=`<rect width="252" height="152" fill="#18233D"/><rect width="252" height="18" fill="#263657"/><circle cx="12" cy="9" r="3" fill="#F08F78"/><circle cx="24" cy="9" r="3" fill="#FFD779"/><circle cx="36" cy="9" r="3" fill="#5FD39A"/>`;
  if(o.warn)return s+`<path d="M126 34l34 60H92z" fill="#F6A54B"/><path d="M126 54v22M126 84v3" stroke="#18233D" stroke-width="6" stroke-linecap="round"/><text x="126" y="122" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="15" fill="#F6A54B">YETKİSİZ ERİŞİM</text><text x="126" y="140" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="700" font-size="11" fill="#C9D0DC">Son yetkilendirme bekleniyor…</text>`;
  if(o.intro)return s+`<g class="blink"><path d="M86 52h30l8 10h42a6 6 0 0 1 6 6v36a6 6 0 0 1-6 6H86a6 6 0 0 1-6-6V58a6 6 0 0 1 6-6z" fill="#F2C14E"/><path d="M80 72h92v32a6 6 0 0 1-6 6H86a6 6 0 0 1-6-6z" fill="#FFD779"/></g><text x="126" y="128" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="15" fill="#F4EEDF">PROJE ORAN</text><text x="126" y="144" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="11" fill="#F08F78">ÇOK GİZLİ</text>`;
  s+=oranRing(44,62,24,{warn:o.lv>=5})+`<text x="80" y="52" font-family="Nunito,sans-serif" font-weight="800" font-size="16" fill="#F4EEDF">PROJE ORAN</text><text x="80" y="72" font-family="Nunito,sans-serif" font-weight="700" font-size="11" fill="#C9D0DC">Ev kontrol sistemi</text>`;
  for(let i=0;i<5;i++)s+=`<rect x="${20+i*43}" y="100" width="38" height="14" rx="4" fill="${i<o.lv?'#3EC1B8':'#33456C'}"/>`;
  return s+`<text x="20" y="138" font-family="Nunito,sans-serif" font-weight="800" font-size="13" fill="#FFD779">Sistem erişimi: %${o.lv*20}</text>`;
}
const screenFrame=(inner,vb,cls='')=>`<svg class="bigscreen ${cls}" viewBox="0 0 ${vb[0]+40} ${vb[1]+70}" aria-hidden="true"><rect x="4" y="4" width="${vb[0]+32}" height="${vb[1]+32}" rx="16" fill="#3E4C66"/><svg x="20" y="20" width="${vb[0]}" height="${vb[1]}" viewBox="0 0 ${vb[0]} ${vb[1]}">${inner}</svg><rect x="${vb[0]/2-10}" y="${vb[1]+36}" width="60" height="16" fill="#4E5D78"/><rect x="${vb[0]/2-50}" y="${vb[1]+50}" width="140" height="12" rx="6" fill="#5D6F8C"/></svg>`;

/* ---------- gizli laboratuvar (final) ---------- */
function labArt(open){
  let s=shell({ceil:'#FFFDF7',floor:'#ECD8B6',floorDeco:planks('#DDC39B',10),side:'#DDD4F7',wall:'#ECE6FB',base:'#CFC3EF',
    wallDeco:`<rect x="150" y="378" width="900" height="80" fill="#D6ECE7"/><rect x="150" y="372" width="900" height="8" fill="#FFFDF7"/>`});
  const shelf=(x,w,seed)=>`<rect x="${x}" y="130" width="${w}" height="340" rx="6" fill="#E3BF8D"/><rect x="${x+9}" y="139" width="${w-18}" height="322" fill="#CFA470"/>${[212,292,372,452].map((y,k)=>bookRow(x+12,x+w-10,y,seed+k*13,60)+`<rect x="${x+4}" y="${y}" width="${w-8}" height="8" fill="#E9C99B"/>`).join('')}<rect x="${x+w-9}" y="130" width="9" height="340" fill="#D2AD7B"/>`;
  if(!open)s+=shelf(380,220,5)+shelf(600,220,17)+oranRing(600,96,22,{warn:true})
    +`<rect x="548" y="228" width="104" height="92" rx="12" fill="#22304A" stroke="#E3BF8D" stroke-width="5"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${562+c*27}" y="${240+r*24}" width="21" height="17" rx="4" fill="${(r+c)%2?'#F6A54B':'#3EC1B8'}"/>`).join('')).join('')}<path d="M600 118v110" stroke="#5D6F8C" stroke-width="4"/>`;
  else{
    s+=`<defs><linearGradient id="gLab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFEDE8"/><stop offset="1" stop-color="#FFF6DD"/></linearGradient></defs>
<rect x="592" y="122" width="176" height="348" rx="8" fill="#B79A6F"/><rect x="602" y="132" width="156" height="338" fill="url(#gLab)"/>
<rect x="622" y="160" width="46" height="60" rx="6" fill="#fff" opacity=".6"/><path d="M632 176h26M632 190h18M632 204h22" stroke="#3EC1B8" stroke-width="3"/><circle cx="724" cy="186" r="16" fill="none" stroke="#3EC1B8" stroke-width="4"/>
<polygon points="602,470 758,470 860,700 500,700" fill="url(#gLight)"/>`+atlasFigure(680,468,1.05)+shelf(372,220,5)+shelf(768,220,17)+oranRing(600,90,20,{off:true});
  }
  return s+plant(1110,672,1.05,'#D9CEF5','#C4B6EE')+plant(120,672,.95,'#FFD779','#E9BE5A');
}

/* ---------- sahne görselleri (StoryManager → {art:'id'}) ---------- */
const bigKey=n=>`<svg class="artsvg" viewBox="0 0 320 200" aria-hidden="true"><circle cx="160" cy="100" r="96" fill="url(#gGlow)"/><g class="spin"><use href="#k-gold" x="60" y="50" width="200" height="100"/></g><circle cx="238" cy="60" r="24" fill="#2F9C94"/><text x="238" y="70" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="600" font-size="28" fill="#fff">${n}</text><path d="M60 46l4 12 12 4-12 4-4 12-4-12-12-4 12-4zM262 138l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#FFD779"/></svg>`;
const photoFront=`<svg viewBox="0 0 320 240" aria-hidden="true"><rect width="320" height="240" rx="8" fill="#FFFDF7"/><rect x="14" y="14" width="292" height="182" fill="#E7D3AC"/><rect x="14" y="140" width="292" height="56" fill="#CDB788"/><path d="M170 140V84l46-34 46 34v56z" fill="#D9BF93"/><rect x="204" y="100" width="24" height="40" fill="#B79A6F"/>${atlasFigure(104,186,.78)}<g fill="#22304A"><circle cx="230" cy="92" r="18"/><path d="M202 190c0-44 10-72 28-72s28 28 28 72z"/></g><g fill="none" stroke="#3EC1B8" stroke-width="2.5" stroke-dasharray="6 5"><circle cx="230" cy="92" r="23"/><path d="M196 192c0-48 12-80 34-80s34 32 34 80"/></g><rect x="14" y="14" width="292" height="182" fill="#C9A45C" opacity=".22"/><text x="160" y="224" text-anchor="middle" font-family="Caveat,'Segoe Script',cursive" font-size="22" fill="#536079">Laboratuvar açılışı</text></svg>`;
const STORY_ART={
  night:c=>`<div class="art-dark"></div>`,
  envelope:c=>`<svg class="artsvg" viewBox="0 0 420 280"><g data-hit="envelope" tabindex="0" role="button" aria-label="Zarf" class="bob"><ellipse cx="210" cy="252" rx="150" ry="12" fill="#000" opacity=".25"/><rect x="50" y="60" width="320" height="190" rx="12" fill="#F1E6CC"/><path d="M50 72 210 176 370 72" fill="none" stroke="#D8C8A2" stroke-width="4"/><path d="M50 250l120-96M370 250 250 154" stroke="#E3D5B3" stroke-width="3"/><path d="M62 60h296L210 162z" fill="#E8DAB8"/><circle cx="210" cy="160" r="24" fill="#2F9C94"/><text x="210" y="170" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="600" font-size="28" fill="#fff">A</text><rect x="312" y="74" width="40" height="46" rx="3" fill="#F5AE99"/><path d="M320 108l12-22 12 22z" fill="#fff" opacity=".7"/><text x="210" y="226" text-anchor="middle" font-family="Caveat,'Segoe Script',cursive" font-size="${c.name.length>12?26:34}" fill="#29364A">${esc(c.name)}</text></g></svg>`,
  letter:c=>`<div class="paper unfold" id="paper"><div class="hand" id="letterBody" aria-live="polite"></div></div>`,
  house:c=>`<svg class="artsvg cover" viewBox="0 0 1600 1000" preserveAspectRatio="xMaxYMax slice">${houseArt({hit:true,flick:'ur'})}</svg>`,
  'house-open':c=>`<svg class="artsvg cover" viewBox="0 0 1600 1000" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${houseArt({door:'open',flick:'ur'})}</svg>`,
  hall:c=>`<svg class="artsvg" viewBox="0 0 1200 700" aria-hidden="true">${sDoor()}<rect width="1200" height="700" fill="#16233F" opacity=".28"/>${oranRing(1016,92,20,{warn:true})}</svg>`,
  note:c=>`<svg class="artsvg" viewBox="0 0 320 200" aria-hidden="true"><g transform="rotate(-3 160 100)"><rect x="60" y="24" width="200" height="156" rx="6" fill="#FFF7DD"/><rect x="60" y="24" width="200" height="156" rx="6" fill="none" stroke="#E6D9B0" stroke-width="2"/><path d="M84 62h152M84 86h152M84 110h120M84 134h140" stroke="#D2B36B" stroke-width="3" stroke-linecap="round"/><path d="M226 16v34a10 10 0 0 1-20 0V22" fill="none" stroke="#8597B2" stroke-width="4" stroke-linecap="round"/><text x="238" y="166" text-anchor="end" font-family="Caveat,'Segoe Script',cursive" font-size="24" fill="#536079">Atlas</text></g></svg>`,
  key1:c=>bigKey(1),key2:c=>bigKey(2),key3:c=>bigKey(3),
  photo:c=>`<div class="flip" data-hit="photo" tabindex="0" role="button" aria-label="Eski fotoğraf"><div class="flip-in" id="flipIn"><div class="flip-f">${photoFront}</div><div class="flip-b"><p class="hand">Ben bu evde<br>yalnız değildim...</p></div></div></div>`,
  tv0:c=>screenFrame(recArt(0),[280,184],'static'),
  tv5:c=>screenFrame(recArt(5),[280,184]),
  pc0:c=>`<div data-hit="card" tabindex="0" role="button" aria-label="Bilgisayar ekranı">${screenFrame(pcScreen({intro:true}),[252,152])}</div>`,
  pc1:c=>screenFrame(pcScreen({lv:0}),[252,152]),
  pcwarn:c=>screenFrame(pcScreen({warn:true}),[252,152]),
  'house-a':c=>`<svg class="artsvg cover" viewBox="0 0 1600 1000" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${houseArt({lit:['attic']})}</svg>`,
  lab0:c=>`<svg class="artsvg" viewBox="0 0 1200 700" aria-hidden="true">${labArt(false)}</svg>`,
  lab1:c=>`<svg class="artsvg" viewBox="0 0 1200 700" aria-hidden="true">${labArt(true)}</svg>`,
  'house-dawn':c=>`<svg class="artsvg cover" viewBox="0 0 1600 1000" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${houseArt({time:'dawn'})}</svg>`
};

/* ---------- envanter ikonları (48×48) ---------- */
const keyIcon=n=>`<use href="#k-gold" x="3" y="13" width="42" height="21"/><circle cx="37" cy="12" r="8.5" fill="#2F9C94"/><text x="37" y="16" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="600" font-size="12" fill="#fff">${n}</text>`;
const ITEM_ART={
  letter:'<rect x="5" y="11" width="38" height="27" rx="4" fill="#F1E6CC"/><path d="M6 13l18 13 18-13" fill="none" stroke="#D2C19A" stroke-width="2.5"/><circle cx="24" cy="27" r="5.5" fill="#2F9C94"/>',
  rustykey:'<circle cx="13" cy="24" r="8" fill="none" stroke="#B5713F" stroke-width="5"/><path d="M20 21.5h24v5h-4v6h-5v-6h-3v4h-5v-4h-7z" fill="#B5713F"/><circle cx="34" cy="24" r="1.6" fill="#8A5230"/><circle cx="9" cy="19" r="1.6" fill="#8A5230"/>',
  recipe:'<rect x="9" y="5" width="30" height="38" rx="4" fill="#FFF7DD" stroke="#E6D9B0" stroke-width="2"/><path d="M21 12h6M22 12v7l-6 12a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-12v-7" fill="none" stroke="#2F9C94" stroke-width="2.5" stroke-linejoin="round"/><path d="M18.5 28h11l2 4.5a1 1 0 0 1-1 1.5h-13a1 1 0 0 1-1-1.5z" fill="#3EC1B8"/>',
  photo:'<rect x="6" y="7" width="36" height="34" rx="3" fill="#FFFDF7" stroke="#D9D0BC" stroke-width="2"/><rect x="10" y="11" width="28" height="20" fill="#E7D3AC"/><circle cx="19" cy="19" r="4" fill="#F1C9A5"/><path d="M13 31c0-6 3-8 6-8s6 2 6 8z" fill="#F4EEDF"/><circle cx="30" cy="19" r="4" fill="#22304A"/><path d="M24 31c0-6 3-8 6-8s6 2 6 8z" fill="#22304A"/>',
  key1:keyIcon(1),key2:keyIcon(2),key3:keyIcon(3),
  recording:'<rect x="5" y="10" width="38" height="28" rx="5" fill="#34435C"/><rect x="10" y="15" width="28" height="18" rx="2" fill="#1B2640"/><circle cx="19" cy="24" r="4" fill="none" stroke="#3EC1B8" stroke-width="2.5"/><path d="M27 21v6l6-3z" fill="#FFD779"/><circle cx="39" cy="14" r="2.5" fill="#F08F78"/>',
  card:'<rect x="5" y="11" width="38" height="26" rx="5" fill="#2F9C94"/><rect x="10" y="17" width="10" height="8" rx="2" fill="#F2C14E"/><path d="M10 30h20M34 18h4M34 23h4" stroke="#D6EFEA" stroke-width="2.5" stroke-linecap="round"/>',
  map:'<path d="M5 12l12-4 14 4 12-4v28l-12 4-14-4-12 4z" fill="#F6E7C8"/><path d="M17 8l14 4v28l-14-4z" fill="#EBD7AE"/><path d="M10 32c6-10 12-4 18-12" stroke="#E8705A" stroke-width="2.5" stroke-dasharray="4 3" fill="none"/><path d="M33 14l6 6M39 14l-6 6" stroke="#E8705A" stroke-width="3" stroke-linecap="round"/>',
  research:'<path d="M5 13a3 3 0 0 1 3-3h11l4 5h17a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="#F2C14E"/><path d="M5 20h38v17a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="#FFD779"/><circle cx="24" cy="30" r="6.5" fill="#16233A"/><circle cx="24" cy="30" r="4" fill="none" stroke="#3EC1B8" stroke-width="2"/>'
};
const itemSvg=(id,cls='')=>`<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true">${ITEM_ART[id]}</svg>`;

/* ---------- gizli nesne çizimleri (kendi kutusunun koordinatlarında) ---------- */
const HIDDEN_ART={
  'g-not':'<path d="M4 20l26-12 12 14-26 12z" fill="#FFF2CD" stroke="#E2C77A" stroke-width="1.5"/><path d="M14 20l14-6M18 25l14-6" stroke="#C9A64E" stroke-width="1.5"/>',
  'g-parca':'<rect x="2" y="34" width="72" height="5" fill="#29364A" opacity=".12"/><path d="M40 12l5-10 15 3-3 8z" fill="#EAD9B8" stroke="#C9B58A" stroke-width="1.2"/><rect y="10" width="76" height="25" rx="4" fill="#FFFDF7" stroke="#D9D0BC" stroke-width="2"/><rect x="28" y="20" width="20" height="5" rx="2.5" fill="#E2B04E"/>',
  'g-gazete':'<g transform="rotate(-8 50 22)"><rect x="34" y="12" width="46" height="17" rx="1.5" fill="#F3EEE2" stroke="#CFC6B2" stroke-width="1.2"/><path d="M38 17h22M38 21h36M38 25h30" stroke="#9AA1AF" stroke-width="1.6"/></g>',
  'g-rozet':'<circle cx="25" cy="22" r="11" fill="#E2B04E" stroke="#C9963A" stroke-width="2"/><circle cx="25" cy="22" r="5" fill="#3EC1B8"/><path d="M19 12a9 9 0 0 1 6-2" stroke="#FBE3A0" stroke-width="2" fill="none" stroke-linecap="round"/>',
  'g-cizim':'<g transform="rotate(-24 30 30)"><rect x="22" y="2" width="15" height="56" rx="7.5" fill="#8DBFEA" stroke="#5E97C9" stroke-width="1.5"/><ellipse cx="29.5" cy="6" rx="6.5" ry="3" fill="#DDEFFB"/><path d="M24 22h11M24 34h11" stroke="#fff" stroke-width="1.5" opacity=".7"/></g>',
  'g-usb':'<ellipse cx="27" cy="29" rx="18" ry="3" fill="#29364A" opacity=".12"/><rect x="12" y="17" width="22" height="10" rx="3" fill="#2F9C94"/><rect x="34" y="19" width="9" height="6" rx="1" fill="#C9D0DC"/><circle cx="18" cy="22" r="1.6" fill="#D6EFEA"/>'
};
const hiddenSvg=(h,cls='')=>`<svg class="${cls}" viewBox="-6 -6 ${h.w+12} ${h.h+12}" aria-hidden="true">${HIDDEN_ART[h.id]}</svg>`;

/* ---------- oda üstü katman: sensör, kilitler, gizli nesneler, canlı ekranlar ----------
   st: {level, door, solved[5], found[ids], tvOn, pcIntro, tense} */
const lockArt=(x,y,open)=>`<g transform="translate(${x} ${y})"><rect y="9" width="20" height="17" rx="4" fill="#34435C" stroke="#FFFDF7" stroke-width="1.5"/><path d="${open?'M5 9V5a5 5 0 0 1 10 0':'M5 9V6a5 5 0 0 1 10 0v3'}" fill="none" stroke="#8597B2" stroke-width="3" stroke-linecap="round"/><circle cx="10" cy="17.5" r="3.5" fill="${open?'#5FD39A':'#F08F78'}"/></g>`;
const ORAN_SPOT={x:992,y:66,w:48,h:48};
function sceneOverlay(st){
  let s='';
  if(st.tense)s+=`<rect width="1200" height="700" fill="#2E5AAC" opacity=".07"/>`;
  s+=`<path d="M1016 60v10" stroke="#5D6F8C" stroke-width="4"/>`+oranRing(1016,90,19,{warn:st.tense});
  if(st.door)return s;
  const R=ROOMS[st.level];
  HIDDEN.filter(h=>h.room===st.level).forEach(h=>{s+=`<g transform="translate(${h.x} ${h.y})">${HIDDEN_ART[h.id]}${st.found.includes(h.id)?`<path d="M${h.w-8} 0l2.4 6 6 2.4-6 2.4-2.4 6-2.4-6-6-2.4 6-2.4z" fill="#F2C14E" stroke="#fff" stroke-width="1"/>`:''}</g>`});
  if(st.level===1)s+=`<svg x="882" y="277" width="140" height="92" viewBox="0 0 280 184" class="${st.tvOn?'':'tvoff'}">${st.tvOn?recArt(st.solved.filter(Boolean).length):'<rect width="280" height="184" fill="#1B2640"/>'}</svg>`;
  if(st.level===2)s+=`<svg x="537" y="231" width="126" height="76" viewBox="0 0 252 152">${pcScreen({intro:st.pcIntro,lv:st.solved.filter(Boolean).length})}</svg>`;
  R.items.forEach((it,i)=>{const w=SYM[it.k][0],h=SYM[it.k][1];s+=lockArt(it.x+w-22,it.y+h-30,st.solved[i])});
  return s;
}
