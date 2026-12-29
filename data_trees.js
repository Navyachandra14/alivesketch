/* AliveSketch — 90 Unique Pure-Graphite Pencil Trees
 * Each tree produces 4 crisp monochrome steps inside viewBox="0 0 320 240".
 * Families: oak, pine, roundFruit, palm, weeping, birch, bonsai, baobab, acacia, banyan, cypress, bareBranch
 */
(function () {
  "use strict";

  function extraSvg(extra, groundY) {
    const gy = groundY || 198;
    switch (extra) {
      case "leaves":
        return `<path class="phb" d="M 244 128 Q 254 120 258 130 Q 248 134 244 128 Z" />
                <path class="phb" d="M 232 162 Q 242 156 244 166 Q 236 168 232 162 Z" />
                <path class="pshade" d="M 222 118 Q 238 112 248 122" />`;
      case "birds":
        return `<path class="phb" d="M 228 52 Q 236 44 244 52 Q 252 44 260 52" />
                <path class="pshade" d="M 206 38 Q 212 32 218 38 Q 224 32 230 38" />`;
      case "rocks":
        return `<path class="p4b" d="M 74 ${gy} Q 84 ${gy - 18} 102 ${gy - 12} Q 110 ${gy - 6} 112 ${gy}" />
                <path class="phb" d="M 218 ${gy} Q 228 ${gy - 12} 240 ${gy}" />`;
      case "mushrooms":
        return `<path class="phb" d="M 96 ${gy} L 96 ${gy - 10} M 86 ${gy - 10} C 86 ${gy - 22}, 106 ${gy - 22}, 106 ${gy - 10} Z" />
                <path class="phb" d="M 214 ${gy} L 214 ${gy - 7} M 208 ${gy - 7} C 208 ${gy - 15}, 220 ${gy - 15}, 220 ${gy - 7} Z" />`;
      case "fence":
        return `<path class="phb" d="M 48 ${gy} L 48 ${gy - 22} M 72 ${gy} L 72 ${gy - 22} M 96 ${gy} L 96 ${gy - 22} M 42 ${gy - 16} L 104 ${gy - 16} M 42 ${gy - 8} L 104 ${gy - 8}" />`;
      case "moon":
        return `<path class="phb" d="M 254 44 C 240 48, 238 66, 252 76 C 238 78, 226 66, 228 52 C 230 40, 242 38, 254 44 Z" />
                <circle class="pdot" cx="68" cy="48" r="2" /><circle class="pdot" cx="268" cy="84" r="1.6" />`;
      case "sun":
        return `<circle class="phb" cx="248" cy="54" r="16" />
                <path class="pshade" d="M 248 28 L 248 34 M 274 54 L 268 54 M 222 54 L 228 54 M 266 36 L 262 40" />`;
      case "swing":
        return `<line class="phb" x1="204" y1="112" x2="204" y2="162" />
                <line class="phb" x1="222" y1="112" x2="222" y2="162" />
                <line class="p4b" x1="199" y1="162" x2="227" y2="162" />`;
      case "nest":
        return `<path class="p4b" d="M 188 106 Q 202 122 216 106 Z" />
                <circle class="phb" cx="198" cy="105" r="3" /><circle class="phb" cx="206" cy="105" r="3" />`;
      case "bench":
        return `<path class="phb" d="M 206 ${gy - 16} L 256 ${gy - 16} M 212 ${gy - 16} L 212 ${gy} M 250 ${gy - 16} L 250 ${gy} M 210 ${gy - 28} L 252 ${gy - 28} M 212 ${gy - 28} L 212 ${gy - 16} M 250 ${gy - 28} L 250 ${gy - 16}" />`;
      case "fruitGround":
        return `<circle class="phb" cx="104" cy="${gy - 5}" r="5.5" /><circle class="phb" cx="212" cy="${gy - 4.5}" r="5" />
                <path class="pshade" d="M 104 ${gy - 10} L 106 ${gy - 14}" />`;
      case "grass":
        return `<path class="phb" d="M 76 ${gy} Q 72 ${gy - 14} 66 ${gy - 16} M 80 ${gy} Q 84 ${gy - 16} 88 ${gy - 18} M 224 ${gy} Q 220 ${gy - 12} 216 ${gy - 16} M 228 ${gy} Q 236 ${gy - 14} 240 ${gy - 14}" />`;
      case "water":
        return `<path class="pshade" d="M 48 ${gy + 8} Q 112 ${gy + 4} 174 ${gy + 8} T 274 ${gy + 6} M 92 ${gy + 16} Q 160 ${gy + 12} 232 ${gy + 16}" />`;
      case "breeze":
        return `<path class="pshade" d="M 44 74 Q 76 66 96 76 M 222 108 Q 254 102 276 112 M 234 72 Q 258 66 278 74" />`;
      case "clouds":
        return `<path class="pshade" d="M 48 56 Q 58 42 74 48 Q 86 40 94 56 Z" />
                <path class="pshade" d="M 228 60 Q 240 48 254 54 Q 266 48 272 60 Z" />`;
      case "flowers":
        return `<path class="phb" d="M 88 ${gy} L 88 ${gy - 14}" /><circle class="phb" cx="88" cy="${gy - 16}" r="4" />
                <path class="phb" d="M 232 ${gy} L 232 ${gy - 12}" /><circle class="phb" cx="232" cy="${gy - 14}" r="3.5" />`;
      case "lantern":
        return `<line class="phb" x1="214" y1="112" x2="214" y2="128" />
                <rect class="p4b" x="208" y="128" width="12" height="16" rx="2" /><circle class="pdot" cx="214" cy="136" r="2" />`;
      case "stump":
        return `<path class="p4b" d="M 222 ${gy} L 224 ${gy - 16} L 246 ${gy - 16} L 248 ${gy}" />
                <ellipse class="phb" cx="235" cy="${gy - 16}" rx="11" ry="3.2" />`;
      case "snow":
        return `<path class="pshade" d="M 68 58 L 72 62 M 238 48 L 242 52 M 256 84 L 260 88 M 90 128 L 94 132" />
                <path class="phb" d="M 54 ${gy} Q 108 ${gy - 10} 152 ${gy - 2} Q 212 ${gy - 12} 268 ${gy}" />`;
      case "petals":
        return `<ellipse class="phb" cx="238" cy="118" rx="4.5" ry="2.2" transform="rotate(-22 238 118)" />
                <ellipse class="phb" cx="256" cy="144" rx="4" ry="2" transform="rotate(18 256 144)" />
                <ellipse class="phb" cx="92" cy="146" rx="4" ry="2" transform="rotate(-14 92 146)" />`;
      default:
        return `<path class="pshade" d="M 102 ${gy + 4} L 218 ${gy + 4}" />`;
    }
  }

  function buildTreeSvg(def) {
    const L = def.lean || 0;
    const dx = L * 22;
    const v = def.variant || 0;
    const gy = 198;
    const g = `<line class="pshade" x1="36" y1="${gy}" x2="284" y2="${gy}" />`;
    const ex = extraSvg(def.extra, gy);

    switch (def.type) {
      case "oak": {
        const tx = 160 + dx;
        const w = v === 1 ? 18 : v === 2 ? 26 : 22;
        const cr = v === 0 ? 74 : v === 1 ? 64 : v === 2 ? 84 : 70;
        const cy = v === 3 ? 88 : 96;
        return [
          `${g}<path class="p2h" d="M 160 ${gy} Q ${160 + dx * 0.3} 152 ${tx} 112" />
           <path class="p2h" d="M ${tx} 126 Q ${tx + 28} 102 ${tx + 52} 96" />
           <path class="p2h" d="M ${tx} 124 Q ${tx - 26} 104 ${tx - 50} 98" />`,
          `<path class="p4b" d="M ${160 - w - 12} ${gy} Q ${160 - w * 0.6} 178 ${160 - w * 0.5} 134 Q ${tx - 22} 114 ${tx - 48} 104" />
           <path class="p4b" d="M ${160 + w + 12} ${gy} Q ${160 + w * 0.6} 178 ${160 + w * 0.5} 138 Q ${tx + 24} 114 ${tx + 52} 102" />
           <path class="phb" d="M ${tx - 10} 122 Q ${tx + 2} 110 ${tx + 14} 118" />`,
          `<path class="p4b" d="M ${tx - cr} ${cy + 14} C ${tx - cr - 18} ${cy - 8}, ${tx - cr + 6} ${cy - 44}, ${tx - 34} ${cy - 38} C ${tx - 26} ${cy - 68}, ${tx + 18} ${cy - 70}, ${tx + 34} ${cy - 46} C ${tx + cr - 8} ${cy - 54}, ${tx + cr + 18} ${cy - 22}, ${tx + cr} ${cy + 6} C ${tx + cr - 12} ${cy + 28}, ${tx + 34} ${cy + 30}, ${tx + 12} ${cy + 20} C ${tx - 14} ${cy + 34}, ${tx - 52} ${cy + 28}, ${tx - cr} ${cy + 14} Z" />
           <path class="phb" d="M ${tx - 40} ${cy - 2} Q ${tx - 22} ${cy - 16} ${tx - 4} ${cy - 4}" />`,
          `<path class="pshade" d="M ${tx - 46} ${cy + 14} L ${tx - 36} ${cy + 24} M ${tx + 22} ${cy + 12} L ${tx + 34} ${cy + 22} M ${tx + 44} ${cy + 6} L ${tx + 54} ${cy + 16} M ${156 + dx * 0.2} 152 L ${154 + dx * 0.2} 172" />${ex}`
        ];
      }
      case "pine": {
        const tx = 160 + dx * 0.7;
        const h1 = v === 0 ? 34 : v === 1 ? 26 : 42;
        const tw = v === 2 ? 84 : v === 3 ? 62 : 74;
        const tiers = v === 1 ? 4 : 3;
        let guide = `${g}<line class="p2h" x1="160" y1="${gy}" x2="${tx}" y2="${h1}" />`;
        let boughs = "";
        let shade = "";
        for (let i = 0; i < tiers; i++) {
          const yTop = h1 + i * (tiers === 4 ? 30 : 38);
          const yBot = yTop + (tiers === 4 ? 42 : 54);
          const half = tw * (0.48 + i * 0.28);
          const cx = 160 + (tx - 160) * (1 - (i + 0.5) / tiers);
          guide += `<polygon class="p2h" points="${cx},${yTop} ${cx - half},${yBot} ${cx + half},${yBot}" />`;
          boughs += `<path class="p4b" d="M ${cx} ${yTop} Q ${cx - half * 0.45} ${yTop + (yBot - yTop) * 0.58} ${cx - half} ${yBot} Q ${cx - half * 0.4} ${yBot + 8} ${cx} ${yBot - 2} Q ${cx + half * 0.4} ${yBot + 8} ${cx + half} ${yBot} Q ${cx + half * 0.45} ${yTop + (yBot - yTop) * 0.58} ${cx} ${yTop} Z" />`;
          shade += `<path class="pshade" d="M ${cx + 8} ${yTop + 18} L ${cx + half * 0.65} ${yBot - 4} M ${cx + 14} ${yTop + 30} L ${cx + half * 0.85} ${yBot - 2}" />`;
        }
        return [
          guide,
          boughs,
          `<path class="p4b" d="M 150 ${gy - 22} L 148 ${gy} M 170 ${gy - 22} L 172 ${gy}" /><path class="phb" d="M 88 ${gy} Q 160 ${gy - 10} 232 ${gy}" />`,
          `${shade}${ex}`
        ];
      }
      case "roundFruit": {
        const tx = 160 + dx * 0.6;
        const r = v === 1 ? 48 : v === 2 ? 60 : 54;
        const cy = 94;
        const dots = v === 3
          ? `<circle class="phb" cx="${tx - 24}" cy="${cy - 8}" r="4.5" /><circle class="phb" cx="${tx + 18}" cy="${cy - 20}" r="4" /><circle class="phb" cx="${tx + 28}" cy="${cy + 10}" r="4.5" /><circle class="phb" cx="${tx - 8}" cy="${cy + 20}" r="4" /><circle class="phb" cx="${tx - 32}" cy="${cy + 16}" r="3.5" /><circle class="phb" cx="${tx + 6}" cy="${cy + 2}" r="4" />`
          : `<circle class="phb" cx="${tx - 26}" cy="${cy - 6}" r="6.5" /><circle class="phb" cx="${tx + 14}" cy="${cy - 22}" r="6" /><circle class="phb" cx="${tx + 30}" cy="${cy + 8}" r="6.5" /><circle class="phb" cx="${tx - 6}" cy="${cy + 18}" r="6" /><path class="phb" d="M ${tx - 26} ${cy - 13} L ${tx - 24} ${cy - 17} M ${tx + 14} ${cy - 28} L ${tx + 16} ${cy - 32}" />`;
        return [
          `${g}<path class="p2h" d="M 148 ${gy} Q ${150 + dx * 0.2} 152 ${tx - 10} 122" /><path class="p2h" d="M 172 ${gy} Q ${170 + dx * 0.2} 152 ${tx + 10} 122" /><circle class="p2h" cx="${tx}" cy="${cy}" r="${r}" />`,
          `<path class="p4b" d="M 124 ${gy} Q 146 184 ${tx - 12} 138 M 196 ${gy} Q 174 184 ${tx + 12} 138" />
           <path class="p4b" d="M ${tx - r + 10} ${cy + 34} C ${tx - r - 12} ${cy + 20}, ${tx - r - 10} ${cy - 16}, ${tx - 28} ${cy - 36} C ${tx - 18} ${cy - r - 8}, ${tx + 22} ${cy - r - 6}, ${tx + 32} ${cy - 32} C ${tx + r + 12} ${cy - 18}, ${tx + r + 10} ${cy + 22}, ${tx + r - 8} ${cy + 34} C ${tx + 18} ${cy + r - 4}, ${tx - 18} ${cy + r - 2}, ${tx - r + 10} ${cy + 34} Z" />`,
          dots,
          `<path class="pshade" d="M ${tx + 20} ${cy + 28} L ${tx + 38} ${cy + 36} M ${tx + 6} ${cy + 34} L ${tx + 24} ${cy + 40} M ${tx - 4} 156 L ${tx - 4} 174 M ${tx + 8} 172 L ${tx + 8} 188" />${ex}`
        ];
      }
      case "palm": {
        const leanDir = L < 0 ? -1 : 1;
        const bx = 160 - leanDir * 36;
        const hx = bx + leanDir * (64 + v * 8);
        const hy = v === 1 ? 66 : 74;
        const extraPalm = v === 2
          ? `<path class="p4b" d="M ${bx - 22} ${gy} Q ${bx - 42} 142 ${bx - 54} 102" /><path class="p4b" d="M ${bx - 54} 102 Q ${bx - 88} 92 ${bx - 108} 118 M ${bx - 54} 102 Q ${bx - 32} 76 ${bx - 12} 92 M ${bx - 54} 102 Q ${bx - 70} 72 ${bx - 92} 78" />`
          : "";
        return [
          `${g}<path class="p2h" d="M ${bx} ${gy} Q ${bx + leanDir * 24} 134 ${hx} ${hy}" />`,
          `<path class="p4b" d="M ${bx - 12} ${gy} Q ${bx + leanDir * 16} 134 ${hx - 5} ${hy}" />
           <path class="p4b" d="M ${bx + 12} ${gy} Q ${bx + leanDir * 32} 134 ${hx + 5} ${hy}" />
           <path class="phb" d="M ${bx - 6} 178 L ${bx + 12} 178 M ${bx + leanDir * 4} 154 L ${bx + leanDir * 18} 156 M ${bx + leanDir * 18} 130 L ${bx + leanDir * 30} 132 M ${hx - 14} 104 L ${hx - 2} 106" />`,
          `<path class="p4b" d="M ${hx} ${hy} Q ${hx - 58} ${hy - 26} ${hx - 104} ${hy + 12}" />
           <path class="p4b" d="M ${hx} ${hy} Q ${hx - 34} ${hy - 44} ${hx - 74} ${hy - 32}" />
           <path class="p4b" d="M ${hx} ${hy} Q ${hx + 30} ${hy - 40} ${hx + 72} ${hy - 24}" />
           <path class="p4b" d="M ${hx} ${hy} Q ${hx + 54} ${hy - 8} ${hx + 84} ${hy + 34}" />
           <path class="p4b" d="M ${hx} ${hy} Q ${hx - 32} ${hy + 22} ${hx - 58} ${hy + 50}" />${extraPalm}`,
          `<circle class="phb" cx="${hx - 7}" cy="${hy + 11}" r="5.5" /><circle class="phb" cx="${hx + 6}" cy="${hy + 11}" r="5" />
           <path class="pshade" d="M ${hx - 62} ${hy - 2} L ${hx - 68} ${hy + 14} M ${hx - 40} ${hy - 12} L ${hx - 44} ${hy + 4} M ${hx + 28} ${hy - 20} L ${hx + 24} ${hy - 4} M ${hx + 50} ${hy - 14} L ${hx + 48} ${hy + 2} M ${hx + 48} ${hy + 12} L ${hx + 42} ${hy + 28}" />${ex}`
        ];
      }
      case "weeping": {
        const tx = 160 + dx * 0.5;
        const w = v === 1 ? 88 : 74;
        return [
          `${g}<path class="p2h" d="M 152 ${gy} Q ${158 + dx * 0.2} 148 ${tx} 98" />
           <path class="p2h" d="M ${tx - w} 112 C ${tx - w + 12} 36, ${tx + w - 12} 36, ${tx + w} 112" />`,
          `<path class="p4b" d="M 134 ${gy} Q 150 176 152 128 Q ${tx - 20} 100 ${tx - 48} 96" />
           <path class="p4b" d="M 180 ${gy} Q 168 176 168 128 Q ${tx + 20} 100 ${tx + 48} 96" />
           <path class="p4b" d="M ${tx - w + 8} 96 C ${tx - w + 24} 40, ${tx + w - 24} 40, ${tx + w - 8} 96" />`,
          `<path class="p4b" d="M ${tx - w + 6} 98 Q ${tx - w - 10} 140 ${tx - w - 8} ${gy - 18}" />
           <path class="p4b" d="M ${tx - w + 26} 88 Q ${tx - w + 10} 134 ${tx - w + 10} ${gy - 14}" />
           <path class="p4b" d="M ${tx - w + 46} 80 Q ${tx - w + 36} 122 ${tx - w + 34} ${gy - 24}" />
           <path class="p4b" d="M ${tx + w - 46} 80 Q ${tx + w - 36} 122 ${tx + w - 34} ${gy - 22}" />
           <path class="p4b" d="M ${tx + w - 26} 88 Q ${tx + w - 12} 134 ${tx + w - 12} ${gy - 12}" />
           <path class="p4b" d="M ${tx + w - 6} 98 Q ${tx + w + 8} 140 ${tx + w + 6} ${gy - 20}" />`,
          `<path class="pshade" d="M ${tx - w + 16} 94 Q ${tx - w} 134 ${tx - w + 2} ${gy - 28} M ${tx + w - 16} 94 Q ${tx + w - 2} 134 ${tx + w - 2} ${gy - 28}" />${ex}`
        ];
      }
      case "birch": {
        const count = v === 0 ? 2 : v === 1 ? 3 : 1;
        const xs = count === 1 ? [160 + dx] : count === 2 ? [126, 210] : [98, 162, 224];
        let p2 = g, p4 = "", leaves = "", bark = "";
        xs.forEach((x, i) => {
          const w = i === 0 ? 11 : i === 1 ? 8.5 : 7;
          const top = 34 + i * 14;
          p2 += `<line class="p2h" x1="${x - w}" y1="${gy}" x2="${x - w + 2}" y2="${top}" /><line class="p2h" x1="${x + w}" y1="${gy}" x2="${x + w - 2}" y2="${top}" />`;
          p4 += `<path class="p4b" d="M ${x - w - 3} ${gy} Q ${x - w} ${gy - 18} ${x - w + 2} ${top} M ${x + w + 3} ${gy} Q ${x + w} ${gy - 18} ${x + w - 2} ${top}" />`;
          p4 += `<path class="phb" d="M ${x - w + 2} ${top + 68} L ${x - 28 - i * 4} ${top + 42} M ${x + w - 2} ${top + 52} L ${x + 30} ${top + 28}" />`;
          leaves += `<ellipse class="phb" cx="${x - 32 - i * 4}" cy="${top + 38}" rx="9" ry="5" transform="rotate(-24 ${x - 32 - i * 4} ${top + 38})" /><ellipse class="phb" cx="${x + 32}" cy="${top + 26}" rx="9" ry="5" transform="rotate(18 ${x + 32} ${top + 26})" />`;
          bark += `<path class="p4b" d="M ${x - w + 2} ${top + 28} L ${x} ${top + 28} M ${x - 1} ${top + 58} L ${x + w - 2} ${top + 58} M ${x - w + 2} ${top + 92} L ${x + 2} ${top + 92} M ${x} ${top + 124} L ${x + w - 2} ${top + 124}" />`;
        });
        return [p2, p4, leaves, `${bark}${ex}`];
      }
      case "bonsai": {
        const dir = L < 0 ? -1 : 1;
        const mid = 160;
        return [
          `${g}<path class="p2h" d="M ${mid} ${gy - 8} C ${mid - dir * 48} 152, ${mid + dir * 48} 116, ${mid - dir * 10} 64" />`,
          `<path class="p4b" d="M ${mid - 18} ${gy - 10} C ${mid - dir * 48} 152, ${mid + dir * 22} 116, ${mid - dir * 14} 68" />
           <path class="p4b" d="M ${mid + 14} ${gy - 10} C ${mid - dir * 18} 152, ${mid + dir * 56} 120, ${mid - dir * 2} 66" />
           <path class="p4b" d="M ${mid - dir * 18} 128 Q ${mid - dir * 64} 118 ${mid - dir * 82} 114 M ${mid + dir * 12} 110 Q ${mid + dir * 46} 100 ${mid + dir * 68} 98" />`,
          `<path class="p4b" d="M ${mid - dir * 110} 114 C ${mid - dir * 110} 92, ${mid - dir * 62} 84, ${mid - dir * 46} 106 L ${mid - dir * 46} 114 Z" />
           <path class="p4b" d="M ${mid + dir * 32} 98 C ${mid + dir * 38} 78, ${mid + dir * 86} 72, ${mid + dir * 98} 92 L ${mid + dir * 98} 98 Z" />
           <path class="p4b" d="M ${mid - dir * 44} 66 C ${mid - dir * 40} 38, ${mid + dir * 24} 32, ${mid + dir * 36} 58 L ${mid + dir * 36} 66 Z" />`,
          `<path class="pshade" d="M ${mid - dir * 102} 112 L ${mid - dir * 52} 112 M ${mid + dir * 40} 96 L ${mid + dir * 90} 96 M ${mid - dir * 34} 64 L ${mid + dir * 28} 64 M ${mid - 16} 146 L ${mid - 6} 152" />${ex}`
        ];
      }
      case "baobab": {
        const bw = v === 1 ? 46 : 36;
        return [
          `${g}<path class="p2h" d="M ${160 - bw} ${gy} C ${160 - bw - 8} 154, ${160 - 24} 116, ${160 - 20} 86 L ${160 + 20} 86 C ${160 + 24} 116, ${160 + bw + 8} 154, ${160 + bw} ${gy}" />`,
          `<path class="p4b" d="M ${160 - bw - 10} ${gy} C ${160 - bw - 8} 152, ${160 - 24} 118, ${160 - 20} 84 L ${160 - 66} 62 M ${160 + bw + 10} ${gy} C ${160 + bw + 8} 152, ${160 + 24} 118, ${160 + 20} 84 L ${160 + 68} 60" />
           <path class="p4b" d="M ${160 - 10} 86 L ${160 - 22} 54 M ${160 + 8} 86 L ${160 + 20} 52" />`,
          `<path class="p4b" d="M 74 68 C 72 48, 122 40, 142 54 C 158 36, 198 38, 206 54 C 234 44, 256 58, 248 70 L 74 68 Z" />`,
          `<path class="pshade" d="M ${160 + 14} 104 L ${160 + 24} 138 M ${160 + 22} 146 L ${160 + 32} 184 M 84 66 L 238 66" />
           <ellipse class="phb" cx="152" cy="148" rx="6" ry="9" />${ex}`
        ];
      }
      case "acacia": {
        const tx = 160 + dx * 0.8;
        const cw = v === 1 ? 104 : 88;
        const twin = v === 2
          ? `<path class="p4b" d="M ${tx - 58} 112 C ${tx - 60} 96, ${tx - 16} 92, ${tx - 4} 110 Z" />`
          : "";
        return [
          `${g}<path class="p2h" d="M 160 ${gy} L ${tx} 118 M ${tx} 122 L ${tx - 54} 84 M ${tx} 122 L ${tx + 54} 84" />`,
          `<path class="p4b" d="M 148 ${gy} Q 156 164 ${tx - 6} 122 L ${tx - 58} 84 M 172 ${gy} Q 164 164 ${tx + 6} 122 L ${tx + 60} 84" />
           <path class="phb" d="M ${tx - 2} 120 L ${tx - 14} 80 M ${tx + 4} 120 L ${tx + 22} 80" />`,
          `<path class="p4b" d="M ${tx - cw} 86 C ${tx - cw} 58, ${tx - 22} 50, ${tx} 66 C ${tx + 26} 50, ${tx + cw} 58, ${tx + cw} 86 Z" />${twin}`,
          `<path class="pshade" d="M ${tx - cw + 12} 84 L ${tx + cw - 12} 84 M ${tx - 24} 78 L ${tx + 24} 78" />${ex}`
        ];
      }
      case "banyan": {
        const cw = 96;
        return [
          `${g}<path class="p2h" d="M 136 ${gy} L 146 108 M 184 ${gy} L 174 108" />
           <path class="p2h" d="M ${160 - cw} 102 C ${160 - cw} 36, ${160 + cw} 36, ${160 + cw} 102 Z" />`,
          `<path class="p4b" d="M 128 ${gy} Q 144 166 144 108 M 192 ${gy} Q 176 166 176 108" />
           <path class="p4b" d="M 60 104 C 48 64, 108 32, 160 44 C 212 32, 272 64, 260 104 C 242 122, 198 124, 160 112 C 122 124, 78 122, 60 104 Z" />`,
          `<path class="p4b" d="M 88 112 Q 84 156 86 ${gy} M 112 116 Q 116 158 114 ${gy} M 208 116 Q 204 158 206 ${gy} M 234 112 Q 238 156 234 ${gy}" />`,
          `<path class="pshade" d="M 96 108 L 224 108 M 156 132 L 156 172 M 166 144 L 166 184" />${ex}`
        ];
      }
      case "cypress": {
        const count = v === 1 ? 2 : v === 2 ? 3 : 1;
        const xs = count === 1 ? [160 + dx] : count === 2 ? [136, 196] : [112, 162, 212];
        let p2 = g, p4 = "", sh = "";
        xs.forEach((x, i) => {
          const rx = i === 0 ? 22 : i === 1 ? 18 : 16;
          const top = 34 + i * 16;
          p2 += `<ellipse class="p2h" cx="${x}" cy="${(top + 178) / 2}" rx="${rx}" ry="${(178 - top) / 2}" />`;
          p4 += `<path class="p4b" d="M ${x - 6} ${gy} L ${x - 5} 174 M ${x + 6} ${gy} L ${x + 5} 174" />
                 <path class="p4b" d="M ${x} ${top} C ${x - rx - 8} ${top + 56}, ${x - rx - 6} 152, ${x - 10} 176 L ${x + 10} 176 C ${x + rx + 6} 152, ${x + rx + 8} ${top + 56}, ${x} ${top} Z" />`;
          sh += `<path class="pshade" d="M ${x + 4} ${top + 32} L ${x + rx - 2} ${top + 58} M ${x + 4} ${top + 68} L ${x + rx} ${top + 96} M ${x + 4} ${top + 108} L ${x + rx - 4} ${top + 132}" />`;
        });
        return [p2, p4, `<path class="phb" d="M 64 ${gy} Q 160 ${gy - 12} 256 ${gy}" />`, `${sh}${ex}`];
      }
      case "bareBranch":
      default: {
        const tx = 160 + dx;
        return [
          `${g}<path class="p2h" d="M 160 ${gy} Q ${158 + dx * 0.4} 148 ${tx} 98" />`,
          `<path class="p4b" d="M 134 ${gy} Q 150 166 150 120 L ${tx - 58} 76 M 186 ${gy} Q 170 166 170 120 L ${tx + 60} 74" />
           <path class="p4b" d="M ${tx - 6} 122 L ${tx - 4} 58 M ${tx + 4} 122 L ${tx + 8} 60" />`,
          `<path class="phb" d="M ${tx - 32} 96 L ${tx - 48} 62 M ${tx - 46} 84 L ${tx - 78} 76 M ${tx + 34} 96 L ${tx + 54} 56 M ${tx + 46} 82 L ${tx + 82} 72 M ${tx - 4} 78 L ${tx - 24} 42 M ${tx + 6} 82 L ${tx + 26} 44 M ${tx - 22} 54 L ${tx - 10} 36" />`,
          `<circle class="phb" cx="${160 + dx * 0.2}" cy="156" r="5" /><path class="pshade" d="M ${154} 174 L ${154} 190 M ${166} 144 L ${166} 162" />${ex}`
        ];
      }
    }
  }

  const TREES_RAW = [
    ["Wind-Bent Oak", "Y", "oak", 0.9, 0, "leaves", "Tilt the Y slightly right so the whole oak feels pushed by the breeze."],
    ["Alpine Pine", "△△", "pine", 0, 0, "snow", "Curve triangle bottoms inward like soft smiles—straight edges look stiff."],
    ["Orchard Apple Tree", "11 O", "roundFruit", 0, 0, "fruitGround", "Drop one or two apples near the roots to tie the tree to the ground."],
    ["Breezy Coconut Palm", "J", "palm", 1, 0, "birds", "Start every frond from one central dot so the canopy bursts cleanly."],
    ["Weeping Willow", "Y ︵", "weeping", 0, 0, "water", "Draw hanging willow ribbons smoothly downward in one relaxed sweep."],
    ["Autumn Birch Pair", "11 11", "birch", 0, 0, "leaves", "Draw the back birch thinner and higher up the hill for easy depth."],
    ["Hilltop Bonsai", "S", "bonsai", 1, 0, "rocks", "Keep bonsai leaf pads flat underneath and softly rounded on top."],
    ["Savanna Baobab", "U ︵", "baobab", 0, 0, "birds", "Exaggerate the bottle-thick trunk to make the flat crown feel soaring."],
    ["Flat-Top Acacia", "T ︵", "acacia", 0, 0, "sun", "Spread the Y wide and cap it with one sleek horizontal cloud shelf."],
    ["Temple Banyan", "M ︵", "banyan", 0, 0, "rocks", "Echo straight aerial drop roots down to anchor the sprawling canopy."],
    ["Tuscan Cypress", "0", "cypress", 0, 0, "grass", "Hatch only the right edge of the flame shape to imply warm sunlight."],
    ["Winter Bare Oak", "Y y", "bareBranch", -0.6, 0, "moon", "Split each thick Y branch into two thinner v forks all the way out."],
    ["Meadow Spreading Oak", "Y", "oak", -0.2, 2, "bench", "Widen the horizontal canopy past the roots for a grand shade tree."],
    ["Tall Mountain Spruce", "△△△", "pine", 0, 1, "rocks", "Four stacked tiers turn a simple pine into a towering mountain giant."],
    ["Cherry Blossom Tree", "11 O", "roundFruit", 0.5, 3, "petals", "Scatter tiny floating oval petals around the trunk to show spring wind."],
    ["Double Leaning Palms", "J J", "palm", 1, 2, "water", "Pair a tall palm with a shorter tilted buddy for balanced rhythm."],
    ["Lakeside Willow", "Y ︵", "weeping", -0.7, 1, "birds", "Vary curtain lengths so the drooping edge breathes naturally."],
    ["Lone Meadow Birch", "11", "birch", 0.4, 2, "flowers", "Irregular dark horizontal dashes instantly signal bright birch bark."],
    ["Cliff Cascade Bonsai", "S", "bonsai", -1, 0, "breeze", "Lean the winding S sharply left against the breezy cliff ridge."],
    ["Giant Bottle Baobab", "U", "baobab", 0, 1, "grass", "Add a tiny dark hollow knot halfway up for ancient character."],
    ["Twin-Tier Acacia", "Y ︵", "acacia", 0.6, 2, "sun", "Place a secondary smaller canopy pad underneath to break symmetry."],
    ["Archway Banyan", "M", "banyan", 0, 0, "lantern", "Hanging a tiny lantern from one wide limb turns the tree into a scene."],
    ["Twin Cypress Pair", "0 0", "cypress", 0, 1, "fence", "Pair tall and shorter slender flames beside a rustic timber fence."],
    ["Misty Bare Maple", "Y y", "bareBranch", 0.5, 0, "clouds", "Lightly taper twigs to razor-fine pencil tips—avoid blunt ends."],
    ["Swing Oak Tree", "Y", "oak", 0.3, 1, "swing", "Two straight vertical ropes and a plank add instant childhood warmth."],
    ["Wide Forest Cedar", "△△", "pine", 0, 2, "mushrooms", "Broad horizontal tiers feel older and heavier than narrow spruces."],
    ["Pear Orchard Tree", "11 O", "roundFruit", -0.4, 1, "fence", "Tuck a neat low fence behind the roots to frame the orchard."],
    ["Island Date Palm", "J", "palm", -1, 1, "clouds", "Leaning the palm left shakes up your muscle memory and balance."],
    ["Quiet Moss Willow", "Y ︵", "weeping", 0.4, 0, "rocks", "Nestle dark stones along the waterline to ground the hanging ribbons."],
    ["Three Birch Grove", "11 11", "birch", 0, 1, "mushrooms", "Odd numbers (three trunks!) always compose better than even pairs."],
    ["Formal Upright Bonsai", "S", "bonsai", -0.3, 0, "stump", "Even a gentle subtle S feels alive compared to a ruler-straight trunk."],
    ["Sunrise Baobab", "U", "baobab", 0, 0, "sun", "Pair a round low sun beside the thick bottle silhouette."],
    ["Windswept Acacia", "T ︵", "acacia", 1, 1, "breeze", "Tilt the entire flat tabletop crown subtly downwind."],
    ["Old Garden Banyan", "M", "banyan", 0, 0, "bench", "A quiet bench tucked between drop roots invites the viewer to rest."],
    ["Three Tuscan Cypress", "0 0", "cypress", 0, 2, "birds", "Step three narrow teardrop silhouettes down a gentle hill."],
    ["Owl-Hollow Snag", "Y y", "bareBranch", -0.8, 0, "birds", "A small oval knot hole gives bare winter branches immediate life."],
    ["Nesting Oak Tree", "Y", "oak", -0.5, 0, "nest", "Add a tiny bowl nest right in a crooked branch fork."],
    ["Narrow Alpine Pine", "△△", "pine", 0, 3, "moon", "Slim vertical pines stand sharp and serene against a crescent moon."],
    ["Orange Citrus Tree", "11 O", "roundFruit", 0.2, 2, "fruitGround", "Alternate small fruit clusters inside and near the outer edge."],
    ["Curved Shore Palm", "J", "palm", 0.8, 0, "sun", "Draw crisp horizontal ring notches climbing the full trunk."],
    ["Breezy Willow Arch", "Y ︵", "weeping", 1, 1, "leaves", "Sweep all dangling strands right together when the wind rises."],
    ["Silver Birch Sapling", "11", "birch", -0.6, 2, "grass", "Keep a young sapling slender with only 3–4 airy floating leaves."],
    ["Moonlight Bonsai", "S", "bonsai", 1, 0, "moon", "Stark S-curves look dramatic under a quiet night crescent."],
    ["Hollow Giant Baobab", "U", "baobab", 0, 1, "rocks", "Ground massive wide trunks with boulders hugging both flanks."],
    ["Distant Dusk Acacia", "T", "acacia", -0.8, 0, "moon", "Wide negative space under the flat canopy creates horizon calm."],
    ["Riverside Banyan", "M", "banyan", 0, 0, "water", "Break straight roots into horizontal ripple lines at the water edge."],
    ["Hilltop Cypress Sentinel", "0", "cypress", 0.5, 0, "clouds", "A tiny tilt keeps tall flame trees feeling organic and wind-kissed."],
    ["Frosty Bare Elm", "Y y", "bareBranch", 0.2, 0, "snow", "Dot tiny snowflakes and curved snow caps along the ground line."],
    ["Lantern Oak Branch", "Y", "oak", 0.6, 3, "lantern", "A single dark square lantern pops against open white paper."],
    ["Snowy Twin-Tier Pine", "△△", "pine", -0.5, 1, "snow", "Leave upper bough triangles crisp white to read like resting snow."],
    ["Plum Blossom Tree", "11 O", "roundFruit", -0.6, 3, "petals", "Use lighter 2H/HB ovals for airy flower tufts rather than heavy ink."],
    ["Oasis Breeze Palm", "J", "palm", -0.7, 0, "rocks", "Tuck rounded stones at the base to anchor the sandy curve."],
    ["Shaded Meadow Willow", "Y ︵", "weeping", -0.2, 0, "flowers", "Soft meadow flowers balance the tall falling curtain lines."],
    ["Birch Trail Pair", "11 11", "birch", 0, 0, "bench", "Add a tiny wooden bench nestled calmly between the twin birches."],
    ["Sturdy Ridge Bonsai", "S", "bonsai", -0.9, 0, "grass", "Let wind-bent grass blades echo the direction of the flat pads."],
    ["Ancient Baobab Silhouette", "U", "baobab", 0, 1, "clouds", "Keep sky clouds light so the bottle silhouette owns the frame."],
    ["Lone Plain Acacia", "T", "acacia", 0.2, 0, "grass", "Long quiet horizontal strokes sell vast open grasslands."],
    ["Shrine Banyan Roots", "M", "banyan", 0, 0, "flowers", "Drop small petals between the sturdy curtain-like roots."],
    ["Sunlit Cypress Pair", "0 0", "cypress", 0, 1, "sun", "Place the bright round sun peeking just behind the taller tree."],
    ["Twilight Bare Willow", "Y y", "bareBranch", -0.9, 0, "breeze", "Sweeping air lines turn leafless branches into dramatic autumn stories."],
    ["Old Hilltop Oak", "Y", "oak", -1, 2, "rocks", "A broad windswept lean gives old oaks heroic character."],
    ["Stout Forest Spruce", "△△", "pine", 0.4, 0, "stump", "Pair a tall sturdy pine beside a short ringed tree stump."],
    ["Mango Canopy Tree", "11 O", "roundFruit", 0.8, 0, "birds", "Lean the round orchard crown lightly toward the bright open sky."],
    ["Sunset Twin Palms", "J J", "palm", -1, 2, "sun", "Drop a low setting sun right between two opposite-leaning palms."],
    ["Calm Canal Willow", "Y ︵", "weeping", 0.2, 1, "water", "Light horizontal hatch marks mirror the canopy across the water."],
    ["Autumn Shedding Birch", "11 11", "birch", 0, 0, "petals", "Scatter falling oval leaves diagonally down between the trunks."],
    ["Floating Cloud Bonsai", "S", "bonsai", 0.7, 0, "birds", "Tiny V-birds make a miniature bonsai read like a giant cliff tree."],
    ["Savanna Dusk Baobab", "U", "baobab", 0, 0, "moon", "High contrast vertical trunk lines anchor the tranquil night sky."],
    ["Breeze-Bent Acacia", "T ︵", "acacia", -1, 1, "breeze", "Stretch the left pad subtly longer to show constant plain wind."],
    ["Storybook Banyan", "M", "banyan", 0, 0, "swing", "A quiet rope swing beneath wide banyan limbs feels timeless."],
    ["Three-Tree Ridge Cypress", "0 0", "cypress", 0, 2, "rocks", "Anchor the base of the three narrow flames with rounded stones."],
    ["Crooked Witch Elm", "Y y", "bareBranch", 1, 0, "moon", "Bend main limbs in sharp zigzags for dramatic storybook silhouettes."],
    ["Woodland Mushroom Oak", "Y", "oak", 0.1, 1, "mushrooms", "Cluster tiny toadstools between wide flaring roots."],
    ["Ridge-Line Pine", "△△", "pine", -0.7, 2, "breeze", "Lean tall triangle tiers subtly with mountain ridge gusts."],
    ["Olive Grove Tree", "11 O", "roundFruit", -0.3, 1, "rocks", "Wider oval canopies feel calm and Mediterranean."],
    ["Tropical Bay Palm", "J", "palm", 0.6, 1, "water", "Add wavy low tide strokes below the curved beach bank."],
    ["Quiet Rain Willow", "Y ︵", "weeping", -0.5, 0, "water", "Keep weeping strokes rhythmic and evenly spaced like light drizzle."],
    ["Frost Birch Trio", "11 11", "birch", 0, 1, "snow", "Simple snowy ground curves make white birch trunks sing."],
    ["Garden Pedestal Bonsai", "S", "bonsai", -0.4, 0, "lantern", "A tiny stone lantern completes the tranquil sculpted silhouette."],
    ["Twin-Root Baobab", "U", "baobab", 0, 1, "birds", "Dot two tiny soaring birds high above the wide horizontal crown."],
    ["Tall Savanna Acacia", "T", "acacia", 0.4, 2, "clouds", "Stacked flat clouds echo the quiet horizontal lines of the acacia."],
    ["Hanging Lantern Banyan", "M", "banyan", 0, 0, "lantern", "Use pure 4B contrast around the small lantern for instant focus."],
    ["Single Tall Cypress", "0", "cypress", -0.4, 0, "flowers", "Tiny ground blossoms soften the strict vertical flame silhouette."],
    ["Bare Orchard Branch", "Y y", "bareBranch", 0.6, 0, "fence", "A low timber rail fence anchors crisp winter branch geometry."],
    ["Grand Meadow Oak", "Y", "oak", 0.4, 2, "flowers", "Broad layered cloud bumps give the illusion of thousands of leaves."],
    ["Misty Valley Pine", "△△△", "pine", 0.2, 1, "clouds", "Light mist clouds behind the lower tiers create effortless depth."],
    ["Spring Blossom Apple", "11 O", "roundFruit", 0.6, 3, "swing", "A simple plank swing beneath blossoms feels warm and welcoming."],
    ["Calm Lagoon Palm", "J", "palm", -0.9, 0, "birds", "Pair graceful leaning palm arcs with distant twin sea-birds."],
    ["Whispering Dusk Willow", "Y ︵", "weeping", 0.8, 1, "moon", "Let moonlit willow strands sweep softly across quiet water."],
    ["Centennial Oak Sanctuary", "Y", "oak", 0, 2, "lantern", "Celebrate Day 90 with a proud rooted oak glowing with a calm lantern."]
  ];

  const LABELS = [
    ["Simple shape guide", "2H Light"],
    ["Trunk & structure", "HB Outline"],
    ["Foliage & silhouette", "4B Crisp"],
    ["Shade & setting", "Graphite Shade"]
  ];

  window.ALIVE_TREES = TREES_RAW.map((row, idx) => {
    const [title, symbol, type, lean, variant, extra, tip] = row;
    const svgs = buildTreeSvg({ type, lean, variant, extra });
    return {
      idx: idx + 1,
      category: "Tree",
      title,
      symbol,
      recipe: [symbol, `${type} form`, extra],
      tip,
      steps: svgs.map((svg, s) => ({
        label: LABELS[s][0],
        weight: LABELS[s][1],
        text: s === 0
          ? `Lightly sketch the ${symbol} base guide inside your frame.`
          : s === 1
          ? `Outline the trunk, main branches, and primary taper.`
          : s === 2
          ? `Build out the lively outer silhouette and signature details.`
          : tip,
        svg
      }))
    };
  });
})();
