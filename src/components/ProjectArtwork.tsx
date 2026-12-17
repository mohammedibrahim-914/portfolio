export function ProjectArtwork({ name }: { name: string }) {
  if (name === "EcoBite") return (
    <svg className="project-art eco-art" viewBox="0 0 520 300" role="img" aria-label="Illustration of the EcoBite smart cafeteria dashboard">
      <defs><linearGradient id="ecoFill" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#193d4a"/><stop offset="1" stopColor="#102435"/></linearGradient></defs>
      <rect x="64" y="42" width="392" height="216" rx="18" fill="url(#ecoFill)" stroke="#4c8290" strokeOpacity=".5"/>
      <rect x="84" y="62" width="352" height="31" rx="8" fill="#071623"/><circle cx="101" cy="77" r="4" fill="#e3b85a"/><path d="M115 77h73" stroke="#69808b" strokeWidth="4" strokeLinecap="round"/><rect x="84" y="108" width="115" height="125" rx="11" fill="#102c38" stroke="#ffffff" strokeOpacity=".08"/>
      <circle cx="141" cy="159" r="29" fill="#173e45" stroke="#d3ad58" strokeWidth="2"/><path d="M128 162c8-18 21-17 28-4-7 15-18 20-28 4Z" fill="#92b779"/><path d="M142 157c0-10 5-16 13-18" fill="none" stroke="#c6d98c" strokeWidth="2"/><path d="M106 204h70" stroke="#ffffff" strokeOpacity=".4" strokeWidth="5" strokeLinecap="round"/><path d="M112 217h55" stroke="#ffffff" strokeOpacity=".16" strokeWidth="4" strokeLinecap="round"/>
      <rect x="214" y="108" width="222" height="77" rx="11" fill="#102c38" stroke="#ffffff" strokeOpacity=".08"/><path d="M232 161l28-21 27 10 30-27 29 18 35-23 35 20" fill="none" stroke="#e3b85a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><path d="M232 168h184" stroke="#ffffff" strokeOpacity=".1"/>
      <rect x="214" y="198" width="102" height="35" rx="8" fill="#c94d43"/><path d="M230 216h32m13 0h23" stroke="#ffe4b0" strokeOpacity=".85" strokeWidth="4" strokeLinecap="round"/><rect x="328" y="198" width="108" height="35" rx="8" fill="#153644"/><path d="M344 216h77" stroke="#b6cdcc" strokeOpacity=".65" strokeWidth="4" strokeLinecap="round"/>
    </svg>
  );
  if (name === "DecentraMart") return (
    <svg className="project-art ledger-art" viewBox="0 0 520 300" role="img" aria-label="Illustration of a decentralized marketplace and verified ledger">
      <defs><linearGradient id="coin" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#ffe2a0"/><stop offset="1" stopColor="#b8792f"/></linearGradient></defs>
      <path d="M119 80h188l61 55v116H119z" fill="#10223a" stroke="#7191b4" strokeOpacity=".45"/><path d="M307 80v56h61" fill="#182e49" stroke="#7191b4" strokeOpacity=".45"/><rect x="141" y="105" width="111" height="91" rx="10" fill="#152e4b"/><path d="m166 168 30-37 31 37Z" fill="#ad4950"/><path d="M157 183h84" stroke="#f1c76c" strokeWidth="3" strokeLinecap="round"/><circle cx="197" cy="153" r="48" fill="none" stroke="#e3b85a" strokeOpacity=".14" strokeWidth="1"/>
      <circle cx="332" cy="100" r="43" fill="url(#coin)"/><circle cx="332" cy="100" r="34" fill="none" stroke="#fff0c6" strokeOpacity=".5"/><path d="M342 85c-4-7-19-8-22 1-5 14 25 10 21 24-3 11-19 12-27 4m15-35v44" fill="none" stroke="#5d4228" strokeWidth="4" strokeLinecap="round"/>
      <g fill="#10243a" stroke="#e3b85a" strokeWidth="2"><rect x="83" y="209" width="73" height="47" rx="10"/><rect x="225" y="209" width="73" height="47" rx="10"/><rect x="367" y="209" width="73" height="47" rx="10"/></g><g fill="#e3b85a"><circle cx="119" cy="232" r="5"/><circle cx="261" cy="232" r="5"/><circle cx="403" cy="232" r="5"/></g><path d="M156 232h69m73 0h69" stroke="#e3b85a" strokeOpacity=".7" strokeDasharray="4 5"/><path d="m251 227 9 5-9 5m133-10 9 5-9 5" fill="none" stroke="#e3b85a" strokeWidth="2"/>
    </svg>
  );
  if (name === "CreatorGrid") return (
    <svg className="project-art creator-art" viewBox="0 0 520 300" role="img" aria-label="Illustration of creator profiles connected to campaign analytics">
      <rect x="68" y="52" width="384" height="198" rx="19" fill="#142139" stroke="#54719a" strokeOpacity=".55"/><rect x="88" y="72" width="344" height="30" rx="8" fill="#0c1729"/><circle cx="104" cy="87" r="4" fill="#c9514c"/><path d="M119 87h75" stroke="#8595ac" strokeWidth="4" strokeLinecap="round"/><rect x="88" y="116" width="115" height="111" rx="11" fill="#1b2c48"/><circle cx="145" cy="153" r="21" fill="#c78768"/><path d="M112 207c4-21 17-32 33-32s29 11 33 32" fill="#8b4c52"/><path d="M108 219h73" stroke="#e3b85a" strokeOpacity=".75" strokeWidth="3" strokeLinecap="round"/><rect x="218" y="116" width="214" height="50" rx="11" fill="#1b2c48"/><circle cx="244" cy="141" r="12" fill="#d6a750"/><path d="M266 136h126" stroke="#e1e7f1" strokeOpacity=".7" strokeWidth="4" strokeLinecap="round"/><path d="M266 149h91" stroke="#e1e7f1" strokeOpacity=".25" strokeWidth="4" strokeLinecap="round"/>
      <rect x="218" y="179" width="214" height="48" rx="11" fill="#1b2c48"/><path d="M238 212v-12m24 12v-22m24 22v-16m24 16v-29m24 29v-14m24 14v-23m24 23v-19" stroke="#c94d43" strokeWidth="8" strokeLinecap="round"/><path d="M232 190c33 5 52-10 79-3s40 4 69-7" fill="none" stroke="#e3b85a" strokeWidth="2" strokeDasharray="3 5"/>
      <circle cx="398" cy="66" r="16" fill="#c94d43"/><path d="m391 66 5 5 10-11" fill="none" stroke="#fff4dc" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
  return (
    <svg className="project-art flow-art" viewBox="0 0 520 300" role="img" aria-label="Illustration of connected workflow automation nodes">
      <path d="M127 151h87m92 0h87M260 86v65m0 0v65" fill="none" stroke="#e3b85a" strokeOpacity=".62" strokeWidth="2" strokeDasharray="5 6"/><path d="m205 145 9 6-9 6m94-12 9 6-9 6m-51-63 6 8 6-8m-12 116 6-8 6 8" fill="none" stroke="#e3b85a" strokeWidth="2"/>
      <g fill="#12243c" stroke="#7184a5" strokeOpacity=".72"><rect x="68" y="118" width="91" height="67" rx="14"/><rect x="214" y="47" width="92" height="67" rx="14"/><rect x="361" y="118" width="91" height="67" rx="14"/><rect x="214" y="189" width="92" height="67" rx="14"/></g>
      <circle cx="94" cy="143" r="7" fill="#c94d43"/><path d="M111 141h32m-32 12h23" stroke="#e8edf7" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round"/><path d="M238 75h44m-44 12h30" stroke="#e8edf7" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round"/><path d="M390 141h34m-34 12h23" stroke="#e8edf7" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round"/><path d="M239 218h40m-40 12h27" stroke="#e8edf7" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="260" cy="151" r="26" fill="#193960" stroke="#e3b85a" strokeWidth="2"/><path d="M250 151h20m-10-10v20" stroke="#f3d78e" strokeWidth="2.5" strokeLinecap="round"/><circle cx="260" cy="151" r="43" fill="none" stroke="#c94d43" strokeOpacity=".38" strokeDasharray="2 7"/>
    </svg>
  );
}
