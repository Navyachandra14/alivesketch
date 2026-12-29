/* AliveSketch — 90 Unique Pure-Graphite Pencil Houses
 * Each house produces 4 crisp monochrome steps inside viewBox="0 0 320 240".
 * Families: cottage, lighthouse, mushroom, logCabin, windmill, hobbit, boathouse,
 *           treehouse, tower, aframe, dome, barn
 */
(function () {
  "use strict";

  function houseExtra(extra, gy) {
    const y = gy || 192;
    switch (extra) {
      case "smoke":
        return `<path class="pshade" d="M 206 48 Q 222 32 208 22 Q 226 12 248 16" />`;
      case "path":
        return `<path class="p4b" d="M 122 ${y} Q 106 ${y + 14} 84 ${y + 26} M 148 ${y} Q 138 ${y + 14} 132 ${y + 26}" />
                <ellipse class="phb" cx="122" cy="${y + 11}" rx="7" ry="2.2" />`;
      case "fence":
        return `<path class="phb" d="M 38 ${y} L 38 ${y - 20} M 54 ${y} L 54 ${y - 20} M 70 ${y} L 70 ${y - 20} M 32 ${y - 14} L 76 ${y - 14} M 32 ${y - 6} L 76 ${y - 6}" />`;
      case "bush":
        return `<path class="p4b" d="M 46 ${y} C 48 ${y - 22}, 78 ${y - 24}, 84 ${y} M 232 ${y} C 238 ${y - 20}, 266 ${y - 22}, 270 ${y}" />`;
      case "pines":
        return `<path class="phb" d="M 46 ${y} L 58 ${y - 42} L 70 ${y} M 248 ${y} L 260 ${y - 38} L 272 ${y}" />`;
      case "moon":
        return `<path class="phb" d="M 64 42 C 50 46, 48 64, 62 74 C 48 76, 36 64, 38 50 C 40 38, 52 36, 64 42 Z" />
                <circle class="pdot" cx="256" cy="44" r="2" /><circle class="pdot" cx="272" cy="70" r="1.6" />`;
      case "sun":
        return `<circle class="phb" cx="62" cy="52" r="16" />
                <path class="pshade" d="M 62 28 L 62 33 M 86 52 L 80 52 M 38 52 L 44 52" />`;
      case "clouds":
        return `<path class="pshade" d="M 44 52 Q 56 38 72 44 Q 84 38 92 52 Z" />
                <path class="pshade" d="M 232 48 Q 244 36 258 42 Q 270 36 278 48 Z" />`;
      case "birds":
        return `<path class="phb" d="M 52 54 Q 60 46 68 54 Q 76 46 84 54" />
                <path class="pshade" d="M 244 62 Q 250 56 256 62 Q 262 56 268 62" />`;
      case "waves":
        return `<path class="phb" d="M 32 ${y + 10} Q 78 ${y} 122 ${y + 10} T 212 ${y + 10} T 288 ${y + 8}" />
                <path class="pshade" d="M 62 ${y + 20} Q 132 ${y + 14} 202 ${y + 20}" />`;
      case "lantern":
        return `<line class="phb" x1="252" y1="${y}" x2="252" y2="${y - 44}" />
                <line class="phb" x1="242" y1="${y - 44}" x2="262" y2="${y - 44}" />
                <rect class="p4b" x="247" y="${y - 38}" width="10" height="12" rx="1" />`;
      case "wood":
        return `<circle class="phb" cx="62" cy="${y - 6}" r="5" /><circle class="phb" cx="72" cy="${y - 6}" r="5" /><circle class="phb" cx="67" cy="${y - 14}" r="5" />`;
      case "snow":
        return `<path class="pshade" d="M 54 44 L 58 48 M 94 34 L 98 38 M 248 44 L 252 48 M 266 84 L 270 88" />
                <path class="phb" d="M 36 ${y} Q 100 ${y - 8} 160 ${y - 2} Q 220 ${y - 10} 284 ${y}" />`;
      case "flowers":
        return `<path class="phb" d="M 58 ${y} L 58 ${y - 14}" /><circle class="phb" cx="58" cy="${y - 16}" r="4" />
                <path class="phb" d="M 254 ${y} L 254 ${y - 12}" /><circle class="phb" cx="254" cy="${y - 14}" r="3.5" />`;
      case "well":
        return `<rect class="phb" x="242" y="${y - 16}" width="26" height="16" />
                <path class="phb" d="M 244 ${y - 16} L 244 ${y - 36} L 266 ${y - 36} L 266 ${y - 16} M 238 ${y - 36} L 255 ${y - 48} L 272 ${y - 36}" />`;
      default:
        return `<path class="pshade" d="M 62 ${y + 6} L 258 ${y + 6}" />`;
    }
  }

  function buildHouseSvg(def) {
    const v = def.variant || 0;
    const gy = 192;
    const g = `<line class="pshade" x1="32" y1="${gy}" x2="288" y2="${gy}" />`;
    const ex = houseExtra(def.extra, gy);

    switch (def.type) {
      case "cottage": {
        const w = v === 1 ? 104 : v === 2 ? 148 : 126;
        const x = 160 - w / 2;
        const roofPeak = v === 1 ? 48 : v === 2 ? 68 : 56;
        const chimX = v % 2 === 0 ? x + w - 34 : x + 16;
        const door = v === 2
          ? `<rect class="p4b" x="${x + 26}" y="150" width="28" height="42" />`
          : `<path class="p4b" d="M ${x + 24} ${gy} L ${x + 24} 152 C ${x + 24} 138, ${x + 52} 138, ${x + 52} 152 L ${x + 52} ${gy}" />`;
        return [
          `${g}<rect class="p2h" x="${x}" y="112" width="${w}" height="80" /><polygon class="p2h" points="${x - 16},112 160,${roofPeak} ${x + w + 16},112" />`,
          `<path class="p4b" d="M ${x - 18} 114 L 160 ${roofPeak - 2} L ${x + w + 18} 114 L ${x + w} 114 L ${x + w} ${gy} L ${x} ${gy} L ${x} 114 Z" />
           <polyline class="p4b" points="${chimX},${roofPeak + 24} ${chimX},46 ${chimX + 20},46 ${chimX + 20},${roofPeak + 38}" />`,
          `${door}<circle class="pdot" cx="${x + 46}" cy="170" r="2.2" />
           <rect class="p4b" x="${x + w - 50}" y="132" width="28" height="26" />
           <line class="phb" x1="${x + w - 36}" y1="132" x2="${x + w - 36}" y2="158" /><line class="phb" x1="${x + w - 50}" y1="145" x2="${x + w - 22}" y2="145" />`,
          `<path class="pshade" d="M ${x + 8} 118 L ${x + w - 8} 118 M 118 86 L 202 86 M 136 72 L 184 72" />${ex}`
        ];
      }
      case "lighthouse": {
        const lean = v === 1 ? 10 : v === 2 ? -10 : 0;
        const sideKeep = v === 2
          ? `<rect class="p4b" x="190" y="148" width="46" height="32" /><polygon class="p4b" points="184,148 213,128 242,148" />`
          : "";
        return [
          `<path class="p2h" d="M 48 196 Q 160 162 272 196" />
           <polygon class="p2h" points="128,176 ${142 + lean},68 ${178 + lean},68 192,176" />
           <rect class="p2h" x="${138 + lean}" y="48" width="44" height="20" />`,
          `<path class="p4b" d="M 128 176 L ${142 + lean} 68 L ${178 + lean} 68 L 192 176" />
           <path class="p4b" d="M ${134 + lean} 68 L ${186 + lean} 68" />
           <rect class="p4b" x="${140 + lean}" y="48" width="40" height="20" />
           <path class="p4b" d="M ${134 + lean} 48 Q ${160 + lean} 22 ${186 + lean} 48 Z" />
           <circle class="phb" cx="${160 + lean}" cy="58" r="5" />`,
          `<line class="p4b" x1="${138 + lean * 0.7}" y1="98" x2="${182 + lean * 0.7}" y2="98" />
           <line class="p4b" x1="${134 + lean * 0.4}" y1="132" x2="${186 + lean * 0.4}" y2="132" />
           <path class="p4b" d="M 152 176 L 152 156 C 152 150, 168 150, 168 156 L 168 176" />
           <path class="p4b" d="M 44 196 Q 112 168 148 176 Q 190 166 276 194" />${sideKeep}`,
          `<path class="pshade" d="M ${138 + lean * 0.6} 106 L ${182 + lean * 0.6} 106 M ${136 + lean * 0.5} 116 L ${184 + lean * 0.5} 116 M ${184 + lean} 54 L 268 32 M ${184 + lean} 62 L 274 74" />${ex}`
        ];
      }
      case "mushroom": {
        const capW = v === 1 ? 74 : v === 2 ? 96 : 86;
        const capY = v === 1 ? 116 : 126;
        const second = v === 2
          ? `<path class="p4b" d="M 224 ${gy} L 228 164 M 204 164 C 204 134, 256 134, 256 164 Z" />`
          : "";
        return [
          `${g}<path class="p2h" d="M ${160 - capW} ${capY} C ${160 - capW} 40, ${160 + capW} 40, ${160 + capW} ${capY} Q 160 ${capY + 18} ${160 - capW} ${capY} Z" />
           <path class="p2h" d="M 122 ${capY + 6} Q 112 166 108 ${gy} L 212 ${gy} Q 208 166 198 ${capY + 6}" />`,
          `<path class="p4b" d="M ${160 - capW} ${capY} C ${160 - capW} 40, ${160 + capW} 40, ${160 + capW} ${capY} Q 160 ${capY + 20} ${160 - capW} ${capY} Z" />
           <path class="p4b" d="M 122 ${capY + 8} Q 112 166 108 ${gy} L 212 ${gy} Q 208 166 198 ${capY + 8}" />`,
          `<path class="p4b" d="M 140 ${gy} L 140 158 C 140 142, 180 142, 180 158 L 180 ${gy}" />
           <circle class="pdot" cx="172" cy="174" r="2.2" />
           <circle class="p4b" cx="160" cy="${capY - 18}" r="10" />
           <ellipse class="phb" cx="122" cy="${capY - 40}" rx="14" ry="9" />
           <ellipse class="phb" cx="186" cy="${capY - 48}" rx="15" ry="10" />
           <ellipse class="phb" cx="216" cy="${capY - 18}" rx="8" ry="6" />${second}`,
          `<path class="pshade" d="M 96 ${capY + 2} L 116 ${capY - 6} M 224 ${capY + 2} L 204 ${capY - 6} M 188 148 L 200 148 M 186 164 L 202 164" />${ex}`
        ];
      }
      case "logCabin": {
        const w = v === 1 ? 128 : 154;
        const x = 160 - w / 2;
        const chim = v === 2 ? x + 16 : x + w - 28;
        return [
          `${g}<rect class="p2h" x="${x}" y="114" width="${w}" height="78" /><polygon class="p2h" points="${x - 18},114 160,64 ${x + w + 18},114" />`,
          `<path class="p4b" d="M ${x - 20} 116 L 160 62 L ${x + w + 20} 116 L ${x + w} 116 L ${x + w} ${gy} L ${x} ${gy} L ${x} 116 Z" />
           <path class="phb" d="M ${x} 130 L ${x + w} 130 M ${x} 146 L ${x + w} 146 M ${x} 162 L ${x + w} 162 M ${x} 178 L ${x + w} 178" />
           <path class="p4b" d="M ${x} 124 L ${x - 7} 124 M ${x} 140 L ${x - 7} 140 M ${x} 156 L ${x - 7} 156 M ${x + w} 124 L ${x + w + 7} 124 M ${x + w} 140 L ${x + w + 7} 140 M ${x + w} 156 L ${x + w + 7} 156" />`,
          `<rect class="p4b" x="${x + 28}" y="144" width="32" height="48" />
           <line class="phb" x1="${x + 44}" y1="144" x2="${x + 44}" y2="192" />
           <rect class="p4b" x="${x + w - 58}" y="136" width="30" height="26" />
           <line class="phb" x1="${x + w - 43}" y1="136" x2="${x + w - 43}" y2="162" />
           <polyline class="p4b" points="${chim},86 ${chim},50 ${chim + 22},50 ${chim + 22},98" />`,
          `<path class="pshade" d="M ${x + 18} 96 L ${x + w - 18} 96 M ${x + 42} 80 L ${x + w - 42} 80" />${ex}`
        ];
      }
      case "windmill": {
        const rot = v === 1 ? 15 : 45;
        const rad = (rot * Math.PI) / 180;
        const cx = 160, cy = 92, R = 64;
        let blades = "", sails = "";
        for (let i = 0; i < 4; i++) {
          const a = rad + (i * Math.PI) / 2;
          const x2 = cx + Math.cos(a) * R;
          const y2 = cy + Math.sin(a) * R;
          const nx = -Math.sin(a) * 14;
          const ny = Math.cos(a) * 14;
          const sx = cx + Math.cos(a) * 16;
          const sy = cy + Math.sin(a) * 16;
          blades += `<line class="p4b" x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" />`;
          sails += `<path class="phb" d="M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${(x2 + nx).toFixed(1)} ${(y2 + ny).toFixed(1)} L ${(sx + nx).toFixed(1)} ${(sy + ny).toFixed(1)} Z" />`;
        }
        return [
          `<path class="p2h" d="M 30 198 Q 160 148 290 198" /><path class="p2h" d="M 130 174 L 146 82 L 174 82 L 190 174" />`,
          `<path class="p4b" d="M 128 174 L 144 82 Q 160 66 176 82 L 192 174" />
           <path class="p4b" d="M 150 174 L 150 148 C 150 142, 170 142, 170 148 L 170 174" />
           <circle class="pdot" cx="160" cy="92" r="5" />
           <path class="p4b" d="M 28 198 Q 160 148 292 198" />`,
          `${blades}${sails}`,
          `<path class="pshade" d="M 122 22 A 76 76 0 0 1 198 22 M 232 68 A 76 76 0 0 1 228 134" />${ex}`
        ];
      }
      case "hobbit": {
        const doorR = v === 1 ? 30 : 36;
        return [
          `<path class="p2h" d="M 28 ${gy} C 48 64, 272 64, 292 ${gy}" /><circle class="p2h" cx="160" cy="154" r="${doorR}" />`,
          `<circle class="p4b" cx="160" cy="154" r="${doorR}" /><circle class="phb" cx="160" cy="154" r="${doorR - 7}" />
           <line class="phb" x1="148" y1="${154 - doorR + 8}" x2="148" y2="${154 + doorR - 8}" />
           <line class="phb" x1="172" y1="${154 - doorR + 8}" x2="172" y2="${154 + doorR - 8}" />
           <circle class="pdot" cx="160" cy="154" r="3" />`,
          `<circle class="p4b" cx="96" cy="152" r="14" /><line class="phb" x1="96" y1="138" x2="96" y2="166" /><line class="phb" x1="82" y1="152" x2="110" y2="152" />
           <circle class="p4b" cx="224" cy="152" r="14" /><line class="phb" x1="224" y1="138" x2="224" y2="166" /><line class="phb" x1="210" y1="152" x2="238" y2="152" />
           <path class="p4b" d="M 32 ${gy} C 52 72, 268 72, 288 ${gy}" />
           <polyline class="p4b" points="190,104 190,72 210,72 210,112" />`,
          `<path class="pshade" d="M 118 112 Q 160 98 202 112" />${ex}`
        ];
      }
      case "boathouse": {
        const boatX = v === 1 ? 48 : 186;
        return [
          `<line class="p2h" x1="28" y1="168" x2="292" y2="168" /><rect class="p2h" x="98" y="96" width="124" height="54" /><polygon class="p2h" points="82,96 160,48 238,96" />`,
          `<path class="p4b" d="M 78 98 L 160 46 L 242 98 L 222 98 L 222 150 L 98 150 L 98 98 Z" />
           <path class="p4b" d="M 116 150 L 116 116 L 164 116 L 164 150" /><rect class="p4b" x="180" y="114" width="24" height="22" />
           <line class="p4b" x1="106" y1="150" x2="106" y2="180" /><line class="p4b" x1="160" y1="150" x2="160" y2="180" /><line class="p4b" x1="214" y1="150" x2="214" y2="180" />`,
          `<path class="p4b" d="M ${boatX} 184 L ${boatX + 78} 178 L ${boatX + 64} 198 Q ${boatX + 30} 202 ${boatX + 8} 196 Z" />
           <line class="p4b" x1="28" y1="168" x2="292" y2="168" />`,
          `<path class="pshade" d="M 98 186 L 114 186 M 152 188 L 168 188 M ${boatX + 16} 206 L ${boatX + 62} 206" />${ex}`
        ];
      }
      case "treehouse": {
        const ladX = v === 1 ? 174 : 134;
        return [
          `${g}<path class="p2h" d="M 142 ${gy} L 146 132 L 98 92 M 178 ${gy} L 174 132 L 224 92" /><rect class="p2h" x="118" y="82" width="84" height="52" />`,
          `<path class="p4b" d="M 104 86 L 160 48 L 216 86 L 200 86 L 200 134 L 120 134 L 120 86 Z" />
           <rect class="p4b" x="148" y="96" width="24" height="24" /><line class="phb" x1="160" y1="96" x2="160" y2="120" />
           <line class="p4b" x1="114" y1="134" x2="206" y2="134" />
           <path class="phb" d="M ${ladX} 134 Q ${ladX - 6} 164 ${ladX - 4} ${gy} M ${ladX + 20} 134 Q ${ladX + 14} 164 ${ladX + 16} ${gy}" />
           <path class="phb" d="M ${ladX - 2} 148 L ${ladX + 18} 148 M ${ladX - 4} 164 L ${ladX + 16} 164 M ${ladX - 4} 180 L ${ladX + 16} 180" />`,
          `<path class="p4b" d="M 118 ${gy} Q 138 176 140 134 M 202 ${gy} Q 182 176 180 134" />
           <path class="p4b" d="M 118 112 Q 90 110 78 96 C 58 76, 78 44, 110 48 C 122 24, 198 22, 212 46 C 246 42, 264 78, 240 98 C 228 110, 214 112, 200 112" />`,
          `<path class="pshade" d="M 164 148 L 164 166 M 172 170 L 172 186" />${ex}`
        ];
      }
      case "tower": {
        if (v === 1) {
          // Tiered pagoda tower
          return [
            `${g}<rect class="p2h" x="122" y="138" width="76" height="54" /><rect class="p2h" x="134" y="92" width="52" height="46" /><polygon class="p2h" points="160,36 126,92 194,92" />`,
            `<path class="p4b" d="M 102 140 Q 160 120 218 140 L 198 140 L 198 ${gy} L 122 ${gy} L 122 140 Z" />
             <path class="p4b" d="M 114 96 Q 160 76 206 96 L 186 96 L 186 132 L 134 132 L 134 96 Z" />
             <path class="p4b" d="M 160 32 Q 144 62 124 80 L 196 80 Q 176 62 160 32 Z" />`,
            `<path class="p4b" d="M 148 ${gy} L 148 164 C 148 156, 172 156, 172 164 L 172 ${gy}" />
             <rect class="p4b" x="150" y="106" width="20" height="18" />
             <line class="p4b" x1="160" y1="32" x2="160" y2="18" />`,
            `<path class="pshade" d="M 128 148 L 192 148 M 140 102 L 180 102" />${ex}`
          ];
        }
        // Wizard / castle spire
        const battlements = v === 2
          ? `<path class="p4b" d="M 118 82 L 118 66 L 134 66 L 134 82 L 152 82 L 152 66 L 168 66 L 168 82 L 186 82 L 186 66 L 202 66 L 202 82" />`
          : `<polygon class="p4b" points="108,86 160,26 212,86" /><line class="p4b" x1="160" y1="26" x2="160" y2="16" /><path class="phb" d="M 160 16 L 178 22 L 160 26" />`;
        return [
          `${g}<rect class="p2h" x="122" y="84" width="76" height="108" />`,
          `<rect class="p4b" x="122" y="84" width="76" height="108" />${battlements}`,
          `<path class="p4b" d="M 144 ${gy} L 144 156 C 144 142, 176 142, 176 156 L 176 ${gy}" />
           <rect class="p4b" x="148" y="104" width="24" height="28" rx="12" />
           <line class="phb" x1="160" y1="104" x2="160" y2="132" />`,
          `<path class="pshade" d="M 126 102 L 140 102 M 180 120 L 194 120 M 126 140 L 140 140 M 180 162 L 194 162" />${ex}`
        ];
      }
      case "aframe": {
        const half = v === 1 ? 74 : 88;
        return [
          `${g}<polygon class="p2h" points="160,42 ${160 - half},${gy} ${160 + half},${gy}" />`,
          `<polygon class="p4b" points="160,40 ${160 - half},${gy} ${160 + half},${gy}" />
           <line class="p4b" x1="160" y1="40" x2="${160 - half - 10}" y2="${gy + 4}" />
           <line class="p4b" x1="160" y1="40" x2="${160 + half + 10}" y2="${gy + 4}" />`,
          `<polygon class="p4b" points="160,68 122,146 198,146" />
           <line class="phb" x1="160" y1="68" x2="160" y2="146" />
           <line class="phb" x1="138" y1="114" x2="182" y2="114" />
           <rect class="p4b" x="146" y="156" width="28" height="36" />`,
          `<path class="pshade" d="M 118 148 L 202 148 M 102 170 L 138 170 M 182 170 L 218 170" />${ex}`
        ];
      }
      case "dome": {
        if (v === 1) {
          // Igloo with snow blocks
          return [
            `${g}<path class="p2h" d="M 68 ${gy} C 68 78, 252 78, 252 ${gy} Z" />`,
            `<path class="p4b" d="M 68 ${gy} C 68 78, 252 78, 252 ${gy} Z" />
             <path class="p4b" d="M 196 ${gy} L 196 156 C 196 138, 238 138, 238 156 L 238 ${gy}" />
             <path class="p4b" d="M 204 ${gy} L 204 162 C 204 148, 230 148, 230 162 L 230 ${gy}" />`,
            `<path class="phb" d="M 96 122 Q 160 112 224 122 M 78 148 Q 140 142 198 148 M 72 172 Q 134 168 196 172" />`,
            `<path class="pshade" d="M 124 102 L 124 120 M 160 98 L 160 118 M 192 104 L 192 120 M 106 122 L 106 146 M 146 120 L 146 144 M 126 148 L 126 170 M 166 146 L 166 170" />${ex}`
          ];
        }
        // Yurt / beehive adobe dome
        return [
          `${g}<rect class="p2h" x="88" y="132" width="144" height="60" /><path class="p2h" d="M 78 132 Q 160 76 242 132 Z" />`,
          `<rect class="p4b" x="88" y="132" width="144" height="60" />
           <path class="p4b" d="M 78 132 Q 160 76 242 132 Z" />
           <ellipse class="p4b" cx="160" cy="100" rx="22" ry="7" />`,
          `<rect class="p4b" x="142" y="148" width="36" height="44" rx="2" />
           <line class="phb" x1="160" y1="148" x2="160" y2="192" />
           <circle class="p4b" cx="114" cy="158" r="9" /><circle class="p4b" cx="206" cy="158" r="9" />`,
          `<path class="pshade" d="M 96 132 L 144 104 M 224 132 L 176 104 M 98 176 L 136 176 M 184 176 L 222 176" />${ex}`
        ];
      }
      case "barn":
      default: {
        // Gambrel classic barn + silo!
        return [
          `${g}<path class="p2h" d="M 76 ${gy} L 76 124 L 96 86 L 154 64 L 212 86 L 232 124 L 232 ${gy} Z" />
           <rect class="p2h" x="232" y="96" width="36" height="96" />`,
          `<path class="p4b" d="M 76 ${gy} L 76 124 L 96 86 L 154 64 L 212 86 L 232 124 L 232 ${gy} Z" />
           <path class="p4b" d="M 68 126 L 94 84 L 154 60 L 214 84 L 240 126" />
           <rect class="p4b" x="232" y="98" width="34" height="94" />
           <path class="p4b" d="M 232 98 Q 249 74 266 98 Z" />`,
          `<rect class="p4b" x="122" y="136" width="64" height="56" />
           <line class="phb" x1="122" y1="136" x2="186" y2="192" /><line class="phb" x1="186" y1="136" x2="122" y2="192" />
           <rect class="p4b" x="142" y="98" width="24" height="22" />`,
          `<path class="pshade" d="M 88 142 L 114 142 M 88 158 L 114 158 M 194 142 L 222 142 M 194 158 L 222 158 M 234 128 L 264 128 M 234 156 L 264 156" />${ex}`
        ];
      }
    }
  }

  const HOUSES_RAW = [
    ["Village Gable Cottage", "△□", "cottage", 0, "smoke", "Add a slight roof overhang past the walls for warm shadow."],
    ["Coastal Lighthouse", "⏢ O", "lighthouse", 0, "waves", "Taper tower walls inward so the lighthouse looks tall and steady."],
    ["Mushroom Fairy House", "◠ 11", "mushroom", 0, "flowers", "Shrink cap spots slightly near the rim so the dome feels round."],
    ["Woodland Log Cabin", "▭ △", "logCabin", 0, "smoke", "Small protruding log ends at the corners sell stacked timber."],
    ["Hilltop Windmill", "A X", "windmill", 0, "clouds", "Tilt sails like an X rather than a + for breezy rotation."],
    ["Round-Door Hobbit Home", "◠ O", "hobbit", 0, "path", "Keep every window and door rounded to echo the rolling mound."],
    ["Stilt River Boathouse", "△ ≈", "boathouse", 0, "waves", "Echo stilt lines straight down as wiggly water reflections."],
    ["Oak Branch Treehouse", "Y □", "treehouse", 0, "birds", "Draw the tree fork first so the cabin sits honestly inside it."],
    ["Wizard Spire Tower", "□ ▲", "tower", 0, "moon", "A tall narrow triangle spire creates instant storybook drama."],
    ["Alpine A-Frame Chalet", "Big △", "aframe", 0, "pines", "A giant centered triangular window fills the steep gable with light."],
    ["Arctic Snow Igloo", "◠", "dome", 1, "snow", "Curve every horizontal snow-block line gently with the dome."],
    ["Redwood Silo Barn", "⌂ □", "barn", 0, "fence", "Crossed X braces immediately make double doors look like a barn."],
    ["Thatched Country Home", "△□", "cottage", 1, "bush", "Soft curved eaves feel cozy beside rounded garden bushes."],
    ["Cliffside Beacon", "⏢ O", "lighthouse", 1, "birds", "Give the lighthouse a tiny lean on jagged coastal rock."],
    ["Twin Toadstool Homes", "◠ 11", "mushroom", 2, "grass", "Add a smaller companion mushroom for family warmth."],
    ["Snowy Timber Cabin", "▭ △", "logCabin", 1, "snow", "Leave the cabin roof white to suggest a fresh blanket of snow."],
    ["Dutch Breeze Mill", "A X", "windmill", 1, "birds", "Changing the blade angle shifts the motion feel immediately."],
    ["Sunny Burrow House", "◠ O", "hobbit", 1, "sun", "Pair a round sun with the round front door for visual harmony."],
    ["Canal Boathouse", "△ ≈", "boathouse", 1, "clouds", "Move the moored rowboat left to change the scene's balance."],
    ["Rope-Ladder Hideout", "Y □", "treehouse", 1, "clouds", "Let the rope ladder bend softly as if swaying in the wind."],
    ["Tiered Pagoda House", "△ △", "tower", 1, "clouds", "Curl each pagoda eave tip gently upward like calm smiles."],
    ["Snow Peak Chalet", "Big △", "aframe", 1, "snow", "Tiny snowflakes floating around the steep A-roof add mood."],
    ["Nomadic Round Yurt", "▭ ◠", "dome", 0, "smoke", "Top the gentle dome with a circular smoke ring opening."],
    ["Meadow Farm Barn", "⌂ □", "barn", 1, "clouds", "Pair a rounded silo cylinder beside the crisp barn angles."],
    ["Long Farmhouse Cottage", "△□", "cottage", 2, "well", "Add a little stone wishing well beside a wide country cottage."],
    ["Keeper's Lighthouse", "⏢ O", "lighthouse", 2, "clouds", "Attach a tiny keeper's cottage to give the tower human scale."],
    ["Tall Forest Mushroom", "◠ 11", "mushroom", 1, "bush", "Narrower taller caps feel graceful and fairy-tale mystical."],
    ["Pioneer Creek Cabin", "▭ △", "logCabin", 2, "wood", "Stack three tiny circles beside the cabin for chopped firewood."],
    ["Old Stone Mill", "A X", "windmill", 0, "fence", "A short wooden rail fence grounds the curved hilltop slope."],
    ["Lantern Hill Burrow", "◠ O", "hobbit", 0, "lantern", "A tiny dark post lantern adds warm twilight storytelling."],
    ["Quiet Lake Boathouse", "△ ≈", "boathouse", 0, "birds", "Light horizon strokes keep distant lake water serene."],
    ["Cloud-Top Treehouse", "Y □", "treehouse", 0, "sun", "Place a cheerful morning sun peeking right past the leaves."],
    ["Castle Watchtower", "□", "tower", 2, "birds", "Square battlements instantly read as medieval stone walls."],
    ["Misty Valley A-Frame", "Big △", "aframe", 0, "clouds", "Frame the sharp A-frame silhouette with soft sky clouds."],
    ["Moonlit Igloo Camp", "◠", "dome", 1, "moon", "A crescent moon turns a simple dome into an Arctic night scene."],
    ["Sunset Silo Farm", "⌂ □", "barn", 0, "sun", "Let the low round sun warm the open meadow behind the barn."],
    ["Stone Chimney Cottage", "△□", "cottage", 0, "path", "S-curved stepping stones pull the eye directly to the front door."],
    ["Stormy Sea Beacon", "⏢ O", "lighthouse", 0, "moon", "Sweep light rays straight outward across the night sky."],
    ["Garden Fairy Cap", "◠ 11", "mushroom", 0, "moon", "Keep the stem softly shaded underneath the broad rim."],
    ["Firewood Log Cabin", "▭ △", "logCabin", 0, "wood", "Repeating horizontal log lines makes timber walls effortless."],
    ["Ridge-Line Windmill", "A X", "windmill", 1, "sun", "Balance the tilted blades against a quiet low hilltop sun."],
    ["Wildflower Hobbit Hole", "◠ O", "hobbit", 0, "flowers", "Dot simple blossoms right beside the round doorway."],
    ["Mooring Boathouse", "△ ≈", "boathouse", 1, "waves", "Layer two wavy horizontal strokes underneath the hull."],
    ["Moonlight Treehouse", "Y □", "treehouse", 0, "moon", "Night skies make cozy attic windows feel warmly lit inside."],
    ["Bell Spire Tower", "□ ▲", "tower", 0, "smoke", "Keep stone wall hatch marks short and irregular for texture."],
    ["Pine Ridge Chalet", "Big △", "aframe", 1, "pines", "Flank the giant triangle cabin with tiny echo pine triangles."],
    ["Desert Adobe Dome", "▭ ◠", "dome", 0, "sun", "Thick rounded adobe shapes stay super simple and serene."],
    ["Autumn Meadow Barn", "⌂ □", "barn", 0, "bush", "Soft round bushes contrast crisply with straight gambrel roofs."],
    ["Picket Fence Cottage", "△□", "cottage", 1, "fence", "A picket fence instantly tells a warm neighborhood story."],
    ["Twin-Wave Lighthouse", "⏢ O", "lighthouse", 1, "sun", "Offset the sun to avoid competing with the bright lantern circle."],
    ["Shaded Toadstool Den", "◠ 11", "mushroom", 1, "smoke", "Add a tiny bent chimney pipe right out of the spotted cap."],
    ["Backwoods Hunter Cabin", "▭ △", "logCabin", 1, "pines", "Pointy evergreen triangles echo the cabin's pitched gable."],
    ["Breezy Meadow Mill", "A X", "windmill", 0, "flowers", "Keep the hill arc low so the giant spinning sails dominate."],
    ["Wishing-Well Burrow", "◠ O", "hobbit", 1, "well", "Tiny stone wells look adorable beside rounded hill doors."],
    ["Sunset Pier Boathouse", "△ ≈", "boathouse", 0, "sun", "Calm water turns sunset drawings effortlessly peaceful."],
    ["Forest Canopy Cabin", "Y □", "treehouse", 1, "birds", "Two flying birds lend instant altitude to the high hideout."],
    ["Quiet Temple Pagoda", "△ △", "tower", 1, "moon", "Upturned eaves look dramatic silhouetted against a crescent moon."],
    ["Lantern A-Frame Cabin", "Big △", "aframe", 0, "lantern", "A small path lantern invites visitors up to the tall cabin."],
    ["Steppe Yurt Home", "▭ ◠", "dome", 0, "clouds", "Wide flat skies complement low cozy yurt silhouettes."],
    ["Wellside Farm Barn", "⌂ □", "barn", 0, "well", "Pair a sturdy well beside the round silo for classic farm life."],
    ["Flowerbox Cottage", "△□", "cottage", 2, "flowers", "Wider cottages feel grounded beside simple garden stems."],
    ["Harbor Light Tower", "⏢ O", "lighthouse", 2, "waves", "Crisp horizontal stripes give instant classic harbor identity."],
    ["Dewy Meadow Mushroom", "◠ 11", "mushroom", 2, "clouds", "Two different cap heights create playful fairy-village rhythm."],
    ["Lakeside Log Cabin", "▭ △", "logCabin", 2, "waves", "Wavy foreground lines turn a forest cabin into a lake retreat."],
    ["Golden Hour Mill", "A X", "windmill", 1, "smoke", "Thin drifting chimney lines show life inside the mill."],
    ["Mossy Hill Burrow", "◠ O", "hobbit", 0, "bush", "Soft garden shrubs blend the curved hill smoothly into grass."],
    ["Foggy Marsh Boathouse", "△ ≈", "boathouse", 1, "clouds", "Soft cloud lines keep the stilt house airy and tranquil."],
    ["Breezy Oak Treehouse", "Y □", "treehouse", 0, "flowers", "Ground the massive roots with tiny meadow blossoms."],
    ["Old Keep Watchtower", "□", "tower", 2, "fence", "A short wooden palisade grounds the tall castle stonework."],
    ["Timber-Deck Chalet", "Big △", "aframe", 1, "wood", "Stacked logs hint at a warm fireplace glowing inside."],
    ["Starlight Snow Igloo", "◠", "dome", 1, "clouds", "Keep sky textures delicate so the bright white igloo pops."],
    ["Quiet Hilltop Barn", "⌂ □", "barn", 0, "birds", "Two little gliding birds complete the pastoral meadow feel."],
    ["Lantern Gable Cottage", "△□", "cottage", 0, "lantern", "A tiny dusk post lantern instantly adds cozy atmosphere."],
    ["Foggy Cliff Beacon", "⏢ O", "lighthouse", 0, "clouds", "Short straight beam ticks keep the night beacon clean."],
    ["Pebble-Path Mushroom", "◠ 11", "mushroom", 0, "path", "Curving garden pebbles draw the eye straight to the little door."],
    ["Night Watch Cabin", "▭ △", "logCabin", 0, "moon", "Moonlight and rising smoke make cabins feel timeless."],
    ["Tall Hill Windmill", "A X", "windmill", 0, "pines", "Tiny hillside pines emphasize the windmill's towering scale."],
    ["Twin-Window Burrow", "◠ O", "hobbit", 1, "fence", "Curved rustic fences complement circular burrow geometry."],
    ["Reed-Bank Boathouse", "△ ≈", "boathouse", 0, "lantern", "Hanging a lantern by the boat bay creates warm contrast."],
    ["Garden Branch House", "Y □", "treehouse", 1, "path", "Lead the viewer gently toward the dangling rope ladder."],
    ["Mountain Pagoda Spire", "△ △", "tower", 1, "birds", "Echo soaring V-birds beside upturned pagoda eaves."],
    ["Sunny Timber A-Frame", "Big △", "aframe", 0, "sun", "Keep roof diagonals crisp and straight for clean architecture."],
    ["Breezy Desert Dome", "▭ ◠", "dome", 0, "birds", "Minimal lines let smooth curved walls feel calm and sculptural."],
    ["Morning Mist Barn", "⌂ □", "barn", 0, "path", "A soft gravel lane invites the eye straight up to the X doors."],
    ["Cloudy Ridge Cottage", "△□", "cottage", 1, "clouds", "Gentle roof hatches give weight without heavy ink."],
    ["Rocky Point Beacon", "⏢ O", "lighthouse", 1, "waves", "Ground the cliff base with long calm horizontal waves."],
    ["Storybook Cap House", "◠ 11", "mushroom", 2, "well", "A tiny stone well turns twin mushrooms into a miniature village."],
    ["Meadow Clearing Cabin", "▭ △", "logCabin", 1, "flowers", "A couple meadow blooms soften bold timber geometry."],
    ["Night Breeze Windmill", "A X", "windmill", 1, "moon", "Tilted blades against a crescent moon look cinematic."],
    ["Grand Lantern Sanctuary", "△□", "cottage", 2, "smoke", "Finish Day 90 with a welcoming wide cottage sending smoke skyward."]
  ];

  const LABELS = [
    ["Basic shape guide", "2H Light"],
    ["Walls & roofline", "HB Outline"],
    ["Doors & details", "4B Crisp"],
    ["Shade & setting", "Graphite Shade"]
  ];

  window.ALIVE_HOUSES = HOUSES_RAW.map((row, idx) => {
    const [title, symbol, type, variant, extra, tip] = row;
    const svgs = buildHouseSvg({ type, variant, extra });
    return {
      idx: idx + 1,
      category: "House",
      title,
      symbol,
      recipe: [symbol, type, extra],
      tip,
      steps: svgs.map((svg, s) => ({
        label: LABELS[s][0],
        weight: LABELS[s][1],
        text: s === 0
          ? `Lightly block out the ${symbol} proportions in pencil.`
          : s === 1
          ? `Firm up the roofline, walls, and main structure.`
          : s === 2
          ? `Add doors, windows, and signature architectural details.`
          : tip,
        svg
      }))
    };
  });
})();
