/* AliveSketch — 90 Unique Pure-Graphite Animals & People
 * Built strictly from simple shapes & numbers inside viewBox="0 0 320 240".
 * Alternating daily across Animals (60) and People (30) with zero repetition.
 */
(function () {
  "use strict";

  function livingExtra(extra) {
    switch (extra) {
      case "ripples":
        return `<path class="pshade" d="M 62 178 Q 112 172 162 178 T 258 176 M 102 192 Q 160 188 222 192" />`;
      case "twig":
        return `<path class="p4b" d="M 38 174 Q 152 156 280 166" /><path class="phb" d="M 232 160 Q 246 142 260 148 Q 248 164 232 160 Z" />`;
      case "grass":
        return `<path class="pshade" d="M 52 196 L 268 196" /><path class="phb" d="M 74 196 Q 70 182 64 180 M 78 196 Q 82 180 86 178 M 234 196 Q 230 182 226 180" />`;
      case "moon":
        return `<path class="phb" d="M 254 42 C 240 46, 238 64, 252 74 C 238 76, 226 64, 228 50 C 230 38, 242 36, 254 42 Z" />`;
      case "sun":
        return `<circle class="phb" cx="256" cy="52" r="14" /><path class="pshade" d="M 256 30 L 256 34 M 278 52 L 274 52" />`;
      case "speed":
        return `<path class="pshade" d="M 34 94 L 86 94 M 26 124 L 78 124 M 44 152 L 74 152" />`;
      case "hearts":
        return `<path class="pshade" d="M 226 68 Q 232 60 238 68 Q 244 60 250 68 Q 238 80 226 68 Z" />`;
      case "flowers":
        return `<path class="phb" d="M 64 196 L 64 176" /><circle class="phb" cx="64" cy="173" r="4.5" /><path class="phb" d="M 252 196 L 252 180" /><circle class="phb" cx="252" cy="177" r="4" />`;
      case "rain":
        return `<path class="pshade" d="M 52 28 L 36 66 M 86 24 L 70 60 M 244 26 L 228 66 M 270 58 L 254 96" />`;
      case "bubbles":
        return `<circle class="phb" cx="222" cy="68" r="5" /><circle class="phb" cx="236" cy="50" r="3.5" /><circle class="phb" cx="242" cy="36" r="2.2" />`;
      case "clouds":
        return `<path class="pshade" d="M 48 52 Q 60 38 74 44 Q 86 38 94 52 Z" /><path class="pshade" d="M 226 56 Q 238 44 252 50 Q 262 44 270 56 Z" />`;
      case "stars":
        return `<circle class="pdot" cx="56" cy="52" r="2.2" /><circle class="pdot" cx="252" cy="46" r="2.4" /><circle class="pdot" cx="234" cy="84" r="1.8" />`;
      case "notes":
        return `<path class="phb" d="M 232 62 L 232 42 L 246 38 L 246 58" /><circle class="pdot" cx="229" cy="62" r="3" /><circle class="pdot" cx="243" cy="58" r="3" />`;
      case "leaves":
        return `<path class="phb" d="M 238 88 Q 248 80 252 90 Q 242 94 238 88 Z" /><path class="phb" d="M 56 112 Q 66 106 70 116 Q 60 118 56 112 Z" />`;
      case "ground":
      default:
        return `<path class="pshade" d="M 58 198 L 262 198 M 96 204 L 224 204" />`;
    }
  }

  function buildLivingSvg(def) {
    const v = def.variant || 0;
    const ex = livingExtra(def.extra);

    switch (def.type) {
      case "swan2":
        return [
          `<path class="p2h" d="M 106 86 C 110 42, 168 40, 166 80 C 164 114, 108 136, 102 164 L 222 164" />`,
          `<path class="p4b" d="M 106 86 C 110 42, 168 40, 166 80 C 164 114, 108 136, 102 164 L 222 164" />
           <path class="phb" d="M 116 82 C 118 54, 152 52, 150 82 C 148 112, 118 132, 118 156" />
           <path class="p4b" d="M 106 80 L 82 88 L 106 94" /><circle class="pdot" cx="122" cy="70" r="3" />`,
          `<path class="p4b" d="M 118 154 C 124 126, 168 112, 224 128 L 248 116 L 236 144 C 232 156, 226 162, 220 164" />
           <path class="phb" d="M 144 150 C 156 126, 194 124, 218 140 C 194 156, 162 158, 144 150 Z" />`,
          `<path class="pshade" d="M 126 158 L 208 158" />${ex}`
        ];
      case "duck2":
        return [
          `<path class="p2h" d="M 112 100 C 114 64, 158 62, 158 94 C 158 118, 122 136, 114 160 L 216 160" />`,
          `<path class="p4b" d="M 112 100 C 114 64, 158 62, 158 94 C 158 118, 122 136, 114 160 L 216 160" />
           <path class="p4b" d="M 112 92 Q 86 96 86 104 Q 100 112 116 106" /><circle class="pdot" cx="128" cy="86" r="3" />`,
          `<path class="p4b" d="M 148 132 C 176 122, 212 128, 226 118 L 236 112 L 228 142 C 224 152, 220 158, 216 160" />
           <path class="phb" d="M 150 148 C 162 132, 192 132, 212 146 C 194 156, 166 156, 150 148 Z" />`,
          `<path class="p4b" d="M 134 68 Q 140 54 148 64 M 142 68 Q 150 58 156 68" />${ex}`
        ];
      case "bird3":
        return [
          `<path class="p2h" d="M 148 64 C 186 48, 206 78, 174 96 C 208 106, 202 152, 146 150" />`,
          `<path class="p4b" d="M 148 64 C 186 48, 206 78, 174 96 C 208 106, 202 152, 146 150" />
           <path class="p4b" d="M 148 64 C 118 76, 108 118, 146 150" />
           <path class="p4b" d="M 192 66 L 214 60 L 194 78" /><circle class="pdot" cx="176" cy="70" r="3" />`,
          `<path class="p4b" d="M 122 128 L 76 118 L 82 136 L 128 140" />
           <path class="phb" d="M 124 108 C 144 96, 168 104, 170 120 C 150 132, 128 126, 124 108 Z" />
           <path class="phb" d="M 152 148 L 150 162 M 168 148 L 166 160" />`,
          `<path class="pshade" d="M 136 116 L 158 116 M 142 142 L 176 142" />${ex}`
        ];
      case "butterfly3":
        return [
          `<path class="p2h" d="M 160 66 L 160 176" />
           <path class="p2h" d="M 160 94 C 218 42, 248 94, 176 122 C 232 136, 212 192, 160 156" />
           <path class="p2h" d="M 160 94 C 102 42, 72 94, 144 122 C 88 136, 108 192, 160 156" />`,
          `<ellipse class="p4b" cx="160" cy="122" rx="8" ry="44" /><circle class="pdot" cx="160" cy="70" r="7" />
           <path class="phb" d="M 156 64 Q 144 42 132 46 M 164 64 Q 176 42 188 46" />`,
          `<path class="p4b" d="M 164 94 C 218 42, 248 94, 176 122 C 232 136, 212 192, 164 156" />
           <path class="p4b" d="M 156 94 C 102 42, 72 94, 144 122 C 88 136, 108 192, 156 156" />`,
          `<circle class="phb" cx="204" cy="90" r="10" /><circle class="phb" cx="116" cy="90" r="10" />
           <circle class="phb" cx="192" cy="148" r="7" /><circle class="phb" cx="128" cy="148" r="7" />${ex}`
        ];
      case "squirrel5":
        return [
          `<line class="pshade" x1="48" y1="194" x2="272" y2="194" />
           <path class="p2h" d="M 148 80 L 184 74 C 152 100, 144 128, 178 136 C 210 144, 206 190, 156 190" />`,
          `<path class="p4b" d="M 160 80 C 178 72, 206 82, 208 98 C 204 112, 182 114, 176 116" />
           <path class="p4b" d="M 168 78 L 166 58 L 180 72" /><circle class="pdot" cx="192" cy="92" r="3" />
           <path class="p4b" d="M 176 116 C 156 130, 152 162, 156 190 L 198 190 C 214 176, 212 138, 188 122" />`,
          `<path class="p4b" d="M 156 184 C 98 182, 68 138, 84 94 C 98 54, 144 60, 140 100 C 138 126, 114 126, 120 148 C 126 168, 146 170, 156 170" />
           <path class="p4b" d="M 198 124 L 216 128 L 214 140" /><circle class="phb" cx="222" cy="134" r="6" />`,
          `<path class="pshade" d="M 96 106 L 106 94 M 92 128 L 104 118 M 102 154 L 116 146" />${ex}`
        ];
      case "cat6":
        return [
          `<path class="p2h" d="M 164 68 C 96 68, 72 130, 102 172 C 138 202, 224 192, 232 146 C 238 106, 178 96, 146 128" />`,
          `<path class="p4b" d="M 164 68 C 96 68, 72 130, 102 172 C 138 202, 224 192, 232 146 C 238 106, 178 96, 146 128" />
           <path class="p4b" d="M 146 128 C 128 144, 134 176, 166 176 C 194 176, 206 156, 198 136" />
           <path class="p4b" d="M 146 128 L 146 108 L 160 120 M 176 118 L 188 104 L 194 124" />`,
          `<path class="phb" d="M 152 148 Q 158 154 164 148 M 176 146 Q 182 152 188 146" /><circle class="pdot" cx="170" cy="158" r="2.2" />
           <path class="phb" d="M 152 162 L 136 164 M 188 160 L 204 162" /><path class="p4b" d="M 102 172 C 118 184, 146 190, 168 182" />`,
          `<path class="pshade" d="M 116 86 L 122 102 M 136 74 L 140 90 M 156 72 L 158 88" />${ex}`
        ];
      case "dog6":
        return [
          `<line class="pshade" x1="42" y1="196" x2="278" y2="196" />
           <path class="p2h" d="M 162 88 C 102 108, 92 184, 152 194 C 204 198, 212 144, 168 138" />`,
          `<path class="p4b" d="M 156 60 C 178 48, 206 58, 216 74 L 228 82 C 228 96, 208 100, 192 98" />
           <circle class="pdot" cx="226" cy="80" r="3.2" /><circle class="pdot" cx="196" cy="72" r="2.6" />
           <path class="p4b" d="M 166 64 C 150 70, 146 98, 160 106 C 176 108, 180 84, 174 68" />`,
          `<path class="p4b" d="M 192 98 C 194 134, 196 164, 194 194 L 210 194" />
           <path class="p4b" d="M 156 104 C 118 118, 108 164, 128 194 L 182 194" />
           <path class="p4b" d="M 134 156 C 152 146, 174 162, 166 194" /><path class="p4b" d="M 116 172 Q 86 154 78 126" />`,
          `<path class="phb" d="M 156 104 Q 178 110 194 102" />
           <path class="pshade" d="M 68 124 Q 70 112 78 106 M 88 122 Q 94 112 96 104" />${ex}`
        ];
      case "mouse6":
        return [
          `<line class="pshade" x1="48" y1="184" x2="272" y2="184" />
           <path class="p2h" d="M 194 146 C 186 92, 114 96, 108 150 C 106 184, 192 186, 206 164" />`,
          `<path class="p4b" d="M 110 176 C 108 122, 166 110, 206 144 C 218 154, 224 166, 224 176 Z" />
           <circle class="p4b" cx="176" cy="118" r="16" /><circle class="phb" cx="152" cy="122" r="12" />`,
          `<circle class="pdot" cx="198" cy="150" r="2.6" /><circle class="pdot" cx="224" cy="172" r="3" />
           <path class="p4b" d="M 108 164 C 66 162, 54 128, 76 116 C 92 108, 92 128, 78 134" />`,
          `<path class="phb" d="M 226 166 L 246 158 M 228 172 L 248 174" />${ex}`
        ];
      case "bunny8":
        return [
          `<ellipse class="p2h" cx="176" cy="90" rx="26" ry="24" /><ellipse class="p2h" cx="150" cy="148" rx="44" ry="40" />`,
          `<path class="p4b" d="M 164 68 C 156 26, 134 22, 138 56 L 154 78" />
           <path class="p4b" d="M 178 66 C 186 24, 210 26, 198 62 L 188 76" />
           <path class="p4b" d="M 172 68 C 198 68, 212 94, 192 110 C 176 116, 152 108, 152 90" />
           <circle class="pdot" cx="188" cy="86" r="3" />`,
          `<path class="p4b" d="M 152 108 C 110 112, 98 158, 120 186 L 202 186 C 214 186, 212 172, 194 172" />
           <path class="p4b" d="M 184 112 C 196 136, 198 164, 194 172" />
           <path class="p4b" d="M 106 164 C 86 156, 84 180, 108 180" />`,
          `<path class="pshade" d="M 146 42 L 154 66 M 210 98 L 228 96 M 210 102 L 226 106" />${ex}`
        ];
      case "owl8":
        return [
          `<circle class="p2h" cx="160" cy="84" r="30" /><ellipse class="p2h" cx="160" cy="142" rx="38" ry="42" />`,
          `<path class="p4b" d="M 130 68 L 122 44 L 146 58 Q 160 52 174 58 L 198 44 L 190 68" />
           <circle class="p4b" cx="144" cy="82" r="13" /><circle class="p4b" cx="176" cy="82" r="13" />
           <circle class="pdot" cx="144" cy="82" r="4.5" /><circle class="pdot" cx="176" cy="82" r="4.5" />
           <polygon class="p4b" points="160,86 154,98 160,104 166,98" />`,
          `<path class="p4b" d="M 126 108 C 110 134, 114 166, 130 176" />
           <path class="p4b" d="M 194 108 C 210 134, 206 166, 190 176" />
           <path class="p4b" d="M 128 108 Q 138 144 128 176 M 192 108 Q 182 144 192 176" />
           <path class="p4b" d="M 60 184 Q 160 176 260 184" />`,
          `<path class="pshade" d="M 146 124 Q 152 132 158 124 M 162 124 Q 168 132 174 124 M 142 144 Q 150 152 158 144 M 162 144 Q 170 152 178 144" />${ex}`
        ];
      case "penguin8":
        return [
          `<circle class="p2h" cx="160" cy="74" r="26" /><ellipse class="p2h" cx="160" cy="144" rx="40" ry="48" />`,
          `<path class="p4b" d="M 134 74 C 134 40, 186 40, 186 74 C 198 98, 206 144, 192 186 L 128 186 C 114 144, 122 98, 134 74 Z" />
           <circle class="pdot" cx="150" cy="68" r="3" /><circle class="pdot" cx="170" cy="68" r="3" />
           <polygon class="p4b" points="160,72 152,82 168,82" />`,
          `<path class="phb" d="M 160 94 C 136 94, 130 136, 136 178 L 184 178 C 190 136, 184 94, 160 94 Z" />
           <path class="p4b" d="M 126 112 Q 96 132 104 152 Q 118 146 128 134" />
           <path class="p4b" d="M 194 112 Q 224 132 216 152 Q 202 146 192 134" />
           <path class="p4b" d="M 134 186 L 116 194 L 146 194 M 186 186 L 204 194 L 174 194" />`,
          `<path class="pshade" d="M 126 124 L 132 124 M 122 144 L 132 144 M 188 124 L 194 124 M 188 144 L 198 144" />${ex}`
        ];
      case "turtleO":
        return [
          `<path class="p2h" d="M 78 164 C 78 96, 224 96, 224 164 Z" />`,
          `<path class="p4b" d="M 78 164 C 78 96, 224 96, 224 164 Z" />
           <path class="p4b" d="M 222 156 C 242 146, 260 128, 250 112 C 236 102, 220 116, 214 136" />
           <circle class="pdot" cx="242" cy="122" r="2.6" />`,
          `<path class="p4b" d="M 80 162 L 64 156 L 78 168" />
           <path class="p4b" d="M 102 164 L 94 188 L 122 188 L 124 164" />
           <path class="p4b" d="M 184 164 L 190 188 L 218 188 L 212 164" />`,
          `<polygon class="phb" points="150,114 124,132 132,152 168,152 176,132" />
           <path class="pshade" d="M 124 132 L 94 136 M 176 132 L 208 136 M 150 114 L 150 96" />${ex}`
        ];
      case "fishArc":
        return [
          `<path class="p2h" d="M 74 162 Q 160 32 246 162" />`,
          `<path class="p4b" d="M 114 106 C 138 62, 188 62, 210 106 C 186 92, 140 92, 114 106 Z" />
           <path class="p4b" d="M 116 104 L 88 96 L 98 118 L 84 128 L 116 112" />`,
          `<path class="p4b" d="M 148 72 Q 156 50 172 70 M 172 94 Q 166 110 156 106" />
           <circle class="pdot" cx="192" cy="88" r="3.2" />`,
          `<path class="phb" d="M 56 162 Q 66 138 60 124 M 76 162 Q 88 144 98 134" />
           <circle class="pdot" cx="54" cy="118" r="2.5" /><circle class="pdot" cx="104" cy="128" r="2.2" />${ex}`
        ];
      case "whaleU":
        return [
          `<path class="p2h" d="M 56 156 C 56 88, 198 76, 224 138 L 266 128 L 258 164 Z" />`,
          `<path class="p4b" d="M 56 156 C 56 88, 198 76, 224 138 L 262 118 L 256 144 L 274 162 L 222 162 C 194 172, 92 176, 56 156 Z" />
           <circle class="pdot" cx="102" cy="134" r="3" />`,
          `<path class="phb" d="M 68 158 Q 112 146 162 166" />
           <path class="p4b" d="M 142 152 Q 154 174 176 164" />
           <path class="p4b" d="M 118 96 Q 108 62 92 64 M 126 96 Q 138 60 154 64" />`,
          `<path class="pshade" d="M 88 156 L 138 156 M 106 162 L 146 162" />${ex}`
        ];
      case "giraffe7":
        return [
          `<line class="pshade" x1="48" y1="202" x2="272" y2="202" />
           <path class="p2h" d="M 164 136 L 194 56 L 226 56" />
           <ellipse class="p2h" cx="144" cy="144" rx="34" ry="18" />`,
          `<path class="p4b" d="M 162 128 L 192 50 L 214 50 C 232 52, 232 68, 212 68 L 198 66 L 178 142" />
           <circle class="pdot" cx="208" cy="58" r="2.6" />
           <path class="p4b" d="M 198 50 L 196 36 M 204 50 L 208 38" />`,
          `<path class="p4b" d="M 162 128 C 128 124, 108 134, 114 152 L 178 148" />
           <path class="p4b" d="M 118 150 L 116 202 M 130 150 L 134 202 M 162 150 L 160 202 M 174 150 L 178 202" />
           <path class="p4b" d="M 114 142 Q 96 154 94 170" />`,
          `<circle class="phb" cx="136" cy="138" r="5" /><circle class="phb" cx="156" cy="140" r="4.5" />
           <circle class="phb" cx="182" cy="96" r="4" /><circle class="phb" cx="192" cy="76" r="3.5" />${ex}`
        ];
      case "elephant6":
        return [
          `<line class="pshade" x1="42" y1="196" x2="278" y2="196" />
           <path class="p2h" d="M 178 112 C 166 56, 76 74, 82 146 L 206 146 C 228 116, 224 176, 246 164" />`,
          `<path class="p4b" d="M 86 148 C 82 88, 168 78, 198 92 C 216 102, 220 128, 222 156 C 224 172, 246 168, 242 152" />
           <path class="phb" d="M 172 96 C 148 92, 140 132, 164 138 C 180 140, 186 112, 178 100" />
           <circle class="pdot" cx="198" cy="108" r="2.8" />`,
          `<path class="p4b" d="M 96 148 L 96 196 L 118 196 L 118 158 L 168 158 L 168 196 L 190 196 L 190 156" />
           <path class="p4b" d="M 86 134 L 68 154" />`,
          `<path class="pshade" d="M 102 184 L 112 184 M 174 184 L 184 184 M 114 114 L 136 114" />${ex}`
        ];
      case "snail6":
        return [
          `<line class="pshade" x1="42" y1="184" x2="278" y2="184" />
           <circle class="p2h" cx="136" cy="128" r="46" />`,
          `<path class="p4b" d="M 136 128 m -4,0 a 8,8 0 1,0 16,0 a 16,16 0 1,0 -32,0 a 26,26 0 1,0 52,0 a 36,36 0 1,0 -72,0 a 46,46 0 1,0 92,0" />`,
          `<path class="p4b" d="M 78 178 Q 146 186 224 180 C 242 178, 250 152, 232 142 C 216 136, 206 164, 180 168" />
           <path class="p4b" d="M 234 142 L 246 114 M 242 148 L 256 122" />
           <circle class="pdot" cx="246" cy="112" r="3" /><circle class="pdot" cx="256" cy="120" r="3" />`,
          `<path class="pshade" d="M 102 188 L 198 188 M 62 184 L 74 184" />${ex}`
        ];
      case "walkerO":
        return [
          `<path class="p2h" d="M 172 38 Q 162 114 134 198" /><ellipse class="p2h" cx="172" cy="52" rx="14" ry="16" />`,
          `<circle class="p4b" cx="172" cy="52" r="14" /><path class="p4b" d="M 162 72 C 148 84, 144 108, 152 128 C 164 128, 174 112, 172 78 Z" />`,
          `<path class="p4b" d="M 160 128 L 190 162 L 198 196 L 212 196 M 150 128 L 126 164 L 108 192 L 98 188" />`,
          `<path class="p4b" d="M 166 84 L 198 108 L 210 130 M 152 86 L 124 114 L 112 134" />${ex}`
        ];
      case "sprinterSlash":
        return [
          `<path class="p2h" d="M 68 188 Q 144 128 214 54" />`,
          `<circle class="p4b" cx="206" cy="58" r="14" /><path class="p4b" d="M 192 70 C 176 78, 154 98, 142 120 C 154 128, 174 114, 194 84 Z" />`,
          `<path class="p4b" d="M 148 122 L 204 132 L 190 182 L 204 186 M 142 122 L 96 154 L 62 184 L 54 176" />`,
          `<path class="p4b" d="M 182 86 L 206 108 L 234 94 M 176 88 L 132 104 L 108 82" />${ex}`
        ];
      case "umbrellaDome":
        return [
          `<path class="p2h" d="M 86 98 C 102 44, 206 42, 224 94 Z" /><line class="p2h" x1="156" y1="44" x2="150" y2="196" />`,
          `<path class="p4b" d="M 86 98 C 102 44, 206 42, 224 94 Q 202 82 182 96 Q 160 82 136 98 Q 112 84 86 98 Z" /><line class="p4b" x1="156" y1="44" x2="156" y2="108" />`,
          `<path class="p4b" d="M 136 104 L 114 162 L 178 162 L 160 104 M 136 162 L 122 196 L 106 196 M 156 162 L 170 196 L 186 196" />`,
          `<ellipse class="pshade" cx="84" cy="202" rx="28" ry="5" /><ellipse class="pshade" cx="222" cy="202" rx="34" ry="6" />${ex}`
        ];
      case "leaperX":
        return [
          `<path class="p2h" d="M 86 58 Q 160 116 228 168 M 232 58 Q 160 114 92 168" />`,
          `<circle class="p4b" cx="160" cy="54" r="14" /><path class="p4b" d="M 154 70 C 146 92, 146 112, 152 126 L 170 124 C 174 108, 174 88, 168 70 Z" />`,
          `<path class="p4b" d="M 154 80 L 116 58 L 94 36 M 168 80 L 204 58 L 226 36 M 152 126 L 116 144 L 96 168 M 168 126 L 204 142 L 224 166" />`,
          `<ellipse class="pshade" cx="160" cy="206" rx="46" ry="5" />${ex}`
        ];
      case "reader4":
        return [
          `<path class="p2h" d="M 98 112 L 106 154 L 222 154 M 134 74 Q 124 114 134 144 L 182 146 L 188 194" />`,
          `<rect class="p4b" x="86" y="114" width="144" height="14" rx="1" /><rect class="p4b" x="86" y="132" width="144" height="12" rx="1" />
           <line class="p4b" x1="82" y1="152" x2="236" y2="152" /><path class="p4b" d="M 98 152 L 98 196 M 218 152 L 218 196" />`,
          `<circle class="p4b" cx="146" cy="72" r="14" /><path class="p4b" d="M 138 86 Q 120 118 128 148 L 180 148 L 186 196 L 200 196" />
           <path class="p4b" d="M 142 104 L 166 118 L 184 114 M 178 106 L 194 114 L 212 104 L 196 96 Z" />`,
          `<line class="phb" x1="194" y1="114" x2="196" y2="96" />${ex}`
        ];
      case "fishermanC":
        return [
          `<line class="p2h" x1="28" y1="156" x2="146" y2="156" /><path class="p2h" d="M 112 72 Q 94 114 114 148 M 134 128 Q 198 92 252 62" />`,
          `<path class="p4b" d="M 28 156 L 146 156 L 146 168 L 28 168 M 56 168 L 56 198 M 126 168 L 126 198" />
           <circle class="p4b" cx="112" cy="76" r="12" /><path class="p4b" d="M 92 70 Q 112 64 134 72" />`,
          `<path class="p4b" d="M 106 90 Q 98 122 114 148 L 142 152 L 152 184 M 116 106 L 144 126 M 132 132 Q 196 92 254 54" />
           <line class="phb" x1="254" y1="54" x2="254" y2="188" /><circle class="pdot" cx="254" cy="188" r="2.6" />`,
          `<ellipse class="pshade" cx="254" cy="190" rx="16" ry="4" /><ellipse class="pshade" cx="254" cy="192" rx="30" ry="6" />${ex}`
        ];
      case "dancerS":
        return [
          `<path class="p2h" d="M 124 38 C 166 56, 178 100, 148 142 C 132 166, 152 188, 162 204" />`,
          `<circle class="p4b" cx="164" cy="54" r="13" /><path class="p4b" d="M 160 68 Q 148 92 152 114 L 168 114 Q 174 92 168 70" />`,
          `<path class="p4b" d="M 150 114 L 106 154 Q 134 148 158 160 Q 186 146 218 152 L 170 114 M 152 156 L 154 202 L 164 204 M 168 156 L 194 176 L 184 198" />`,
          `<path class="p4b" d="M 158 78 Q 124 62 96 42 M 170 78 Q 204 82 232 62" />
           <path class="pshade" d="M 94 166 Q 160 182 224 164" />${ex}`
        ];
      case "kiteRunner":
        return [
          `<path class="p2h" d="M 28 196 Q 116 168 292 198 M 98 128 Q 154 102 212 52" />`,
          `<polygon class="p4b" points="218,24 244,54 212,82 190,52" /><line class="phb" x1="218" y1="24" x2="212" y2="82" /><line class="phb" x1="190" y1="52" x2="244" y2="54" />
           <path class="p4b" d="M 212 82 Q 238 94 228 114 Q 220 130 250 136" />`,
          `<circle class="p4b" cx="84" cy="108" r="12" /><path class="p4b" d="M 80 120 Q 72 138 66 152 L 94 166 L 106 188 M 66 152 L 46 168 L 36 184 M 78 128 L 98 128 M 78 128 L 54 138" />`,
          `<path class="phb" d="M 98 128 Q 154 102 212 52" />${ex}`
        ];
      case "yogaTree":
        return [
          `<line class="p2h" x1="160" y1="36" x2="160" y2="198" />`,
          `<circle class="p4b" cx="160" cy="60" r="13" /><path class="p4b" d="M 154 74 L 152 126 L 168 126 L 166 74 Z" />`,
          `<path class="p4b" d="M 156 126 L 156 198 L 166 198 M 166 126 L 194 146 L 162 162 M 154 84 L 130 56 L 158 34 M 166 84 L 190 56 L 162 34" />`,
          `<path class="pshade" d="M 122 200 L 198 200" />${ex}`
        ];
      case "lanternWalk":
      default:
        return [
          `<path class="p2h" d="M 148 42 Q 140 118 118 196" /><circle class="p2h" cx="148" cy="54" r="13" />`,
          `<circle class="p4b" cx="148" cy="54" r="13" /><path class="p4b" d="M 140 68 L 122 152 L 164 152 L 156 68" />`,
          `<path class="p4b" d="M 134 152 L 122 196 L 110 196 M 152 152 L 164 196 L 176 196 M 152 84 L 194 98" />
           <line class="phb" x1="194" y1="98" x2="194" y2="112" /><rect class="p4b" x="184" y="112" width="20" height="24" rx="2" /><circle class="pdot" cx="194" cy="124" r="3" />`,
          `<circle class="pshade" cx="194" cy="124" r="22" /><circle class="pshade" cx="194" cy="124" r="36" />${ex}`
        ];
    }
  }

  const LIVING_RAW = [
    ["Graceful Swan", "Animal", "2", "swan2", "ripples", "Keep your wrist relaxed on the 2—the neck curve sets the mood."],
    ["Lively Walking Person", "Person", "O /", "walkerO", "ground", "Swing the opposite arm forward with the lead leg."],
    ["Songbird on Twig", "Animal", "3", "bird3", "twig", "Tilt the 3 slightly back so the bird looks up to chirp."],
    ["Sleepy Curled Cat", "Animal", "6", "cat6", "ground", "Tuck the nose near the tail—closed curves feel cozy."],
    ["Leaning Sprinter", "Person", "∠ O", "sprinterSlash", "speed", "Tilt sharply forward so the runner looks truly fast."],
    ["Sitting Bunny", "Animal", "8", "bunny8", "grass", "Tilt one ear slightly back for playful curiosity."],
    ["Rainy Umbrella Walk", "Person", "◠ 1", "umbrellaDome", "rain", "Angle the umbrella slightly toward the slanted rain lines."],
    ["Wise Perched Owl", "Animal", "8 V", "owl8", "moon", "Repeat tiny curved U-shapes for soft chest feathers."],
    ["Fluffy Squirrel", "Animal", "5", "squirrel5", "grass", "Make the curling S-tail almost as large as the body."],
    ["Joyful Leaping Star", "Person", "X O", "leaperX", "clouds", "Leave clear white space above the shadow to sell height."],
    ["Happy Sitting Dog", "Animal", "6 O", "dog6", "ground", "Two quick ticks beside the raised tail make it wag!"],
    ["Bench Reader", "Person", "4 L", "reader4", "grass", "Bow the head toward the open V-book for natural focus."],
    ["Cheeky Pond Duck", "Animal", "2", "duck2", "ripples", "Shorten yesterday's swan 2 for a compact bouncing duck."],
    ["Swallowtail Butterfly", "Animal", "3 3", "butterfly3", "flowers", "Mirror two lively 3's around one thin center body line."],
    ["Calm Fisherman", "Person", "C J", "fishermanC", "ripples", "One flexing curve tells the whole story of tension."],
    ["Tuxedo Penguin", "Animal", "8", "penguin8", "snow", "Simple oval belly inside an 8 gives instant charm."],
    ["Walking Turtle", "Animal", "◠", "turtleO", "grass", "Draw one bold dome shell first, then add stubby legs."],
    ["Twirling Dancer", "Person", "S △", "dancerS", "notes", "Flare the triangle skirt wide to capture spinning motion."],
    ["Jumping Fish Leap", "Animal", "︵", "fishArc", "ripples", "Bend the fish right along the curved jump parabola."],
    ["Spouting Whale", "Animal", "U", "whaleU", "bubbles", "Two curving spout plumes give instant joy and scale."],
    ["Kite Flyer on Ridge", "Person", "◇ /", "kiteRunner", "clouds", "Sag the kite string gently downward to show real height."],
    ["Tall Giraffe", "Animal", "7", "giraffe7", "sun", "Keep the body tiny so the soaring neck steals the show."],
    ["Gentle Elephant", "Animal", "6", "elephant6", "grass", "Curl the trunk softly like a relaxed question mark."],
    ["Morning Yoga Tree", "Person", "1 △", "yogaTree", "sun", "One straight central axis grounds a balanced pose."],
    ["Spiral Garden Snail", "Animal", "6", "snail6", "leaves", "Loosen the spiral smoothly outward from the center dot."],
    ["Shy Little Mouse", "Animal", "6", "mouse6", "ground", "Big round ears and a curling tail tell the story instantly."],
    ["Dusk Lantern Walker", "Person", "O □", "lanternWalk", "stars", "Faint concentric circles make a plain pencil lantern glow."],
    ["Moonlit Swan", "Animal", "2", "swan2", "moon", "A crescent moon turns calm lake ripples into night."],
    ["Hasty Morning Walker", "Person", "O /", "walkerO", "speed", "Add soft speed lines to turn a stroll into a brisk stride."],
    ["Singing Garden Bird", "Animal", "3", "bird3", "notes", "Floating music notes beside the beak make it sing."],
    ["Kitten Under Stars", "Animal", "6", "cat6", "stars", "Keep tabby marks sparse so the curled shape stays readable."],
    ["Sunny Track Sprinter", "Person", "∠ O", "sprinterSlash", "sun", "Keep elbows bent tightly like pumping pistons."],
    ["Meadow Flower Bunny", "Animal", "8", "bunny8", "flowers", "A couple blossoms ground the plump sitting 8 silhouette."],
    ["Windy Umbrella Stroll", "Person", "◠ 1", "umbrellaDome", "leaves", "Swapping rain for leaves creates an autumn storm mood."],
    ["Forest Night Owl", "Animal", "8 V", "owl8", "stars", "Big crisp pupils give owls instant wide-awake expression."],
    ["Acorn Autumn Squirrel", "Animal", "5", "squirrel5", "leaves", "Scatter two drifting autumn leaves beside the fluffy tail."],
    ["Starry Night Leaper", "Person", "X O", "leaperX", "moon", "Leaping toward a crescent moon feels pure storybook magic."],
    ["Meadow Pup", "Animal", "6 O", "dog6", "flowers", "Soft collar arc adds instant lovable pet personality."],
    ["Quiet Reading Hour", "Person", "4 L", "reader4", "leaves", "Drifting leaves turn a bench reader into an autumn afternoon."],
    ["Morning Creek Duck", "Animal", "2", "duck2", "sun", "Pair cheerful head tufts with wide calm water wakes."],
    ["Meadow Monarch", "Animal", "3 3", "butterfly3", "clouds", "Big rounded upper wings feel lighter than sharp tips."],
    ["Sunrise Angler", "Person", "C J", "fishermanC", "sun", "Place the bright round sun across the wide open lake."],
    ["Waddling Snow Penguin", "Animal", "8", "penguin8", "clouds", "Tilted flipper wings lend playful waddling rhythm."],
    ["Pondside Turtle", "Animal", "◠", "turtleO", "ripples", "Ripple ovals turn a land turtle into a calm swimmer."],
    ["Joyful Ribbon Dancer", "Person", "S △", "dancerS", "flowers", "Curving arms complete the continuous sweeping letter S."],
    ["Splashy River Fish", "Animal", "︵", "fishArc", "bubbles", "Floating circles sell water energy in pure monochrome."],
    ["Ocean Breeze Whale", "Animal", "U", "whaleU", "clouds", "Long low curves make giant whales feel peaceful and gentle."],
    ["Breezy Ridge Kite", "Person", "◇ /", "kiteRunner", "birds", "Two little V-birds accentuate the breezy open sky."],
    ["Plain-View Giraffe", "Animal", "7", "giraffe7", "grass", "Keep four stick-thin legs crisp and tall beneath the spots."],
    ["Savanna Elephant", "Animal", "6", "elephant6", "sun", "Keep the back arch smooth and heavy with sturdy flat feet."],
    ["Calm Tree-Pose Stretch", "Person", "1 △", "yogaTree", "clouds", "Soft clouds frame tranquil upright symmetry."],
    ["Rainy Leaf Snail", "Animal", "6", "snail6", "rain", "Snails love gentle slanted rain streaks!"],
    ["Barn-Corner Mouse", "Animal", "6", "mouse6", "hearts", "Keep whiskers razor-thin and lightly flicked outward."],
    ["Twilight Guide", "Person", "O □", "lanternWalk", "moon", "Balance the dark cloak against open moonlit paper."],
    ["Serene Lake Swan", "Animal", "2", "swan2", "clouds", "Repeat long horizontal wakes fading smaller behind."],
    ["Evening Park Stroller", "Person", "O /", "walkerO", "moon", "One tilted curve stays unmistakably human under moonlight."],
    ["Blossom Perch Bird", "Animal", "3", "bird3", "flowers", "Pair plump round bird contours with crisp leaf silhouettes."],
    ["Sunbeam Sleeping Cat", "Animal", "6", "cat6", "sun", "A cozy morning sun warms the curled sleeping spiral."],
    ["Chilly Sprint", "Person", "∠ O", "sprinterSlash", "clouds", "Drive the front knee high for maximum sprint energy."],
    ["Moonlit Meadow Bunny", "Animal", "8", "bunny8", "moon", "Asymmetric ears create instant alert moonlight silhouettes."],
    ["Dusk Drizzle Walk", "Person", "◠ 1", "umbrellaDome", "moon", "Keep the dome dark and crisp against open rainy air."],
    ["Singing Wise Owl", "Animal", "8 V", "owl8", "notes", "A hooting owl makes night scenes charming and playful."],
    ["Spring Park Squirrel", "Animal", "5", "squirrel5", "flowers", "A little tilted head shows instant alertness."],
    ["Cloud-Touch Leaper", "Person", "X O", "leaperX", "sun", "Throw arms wide symmetrically for triumphant celebration."],
    ["Cheerful Tail-Wag Dog", "Animal", "6 O", "dog6", "hearts", "A floating pencil heart doubles the friendly pup energy."],
    ["Sunny Bench Reader", "Person", "4 L", "reader4", "sun", "Keep horizontal bench slats crisp for architectural contrast."],
    ["Twilight Duck Glide", "Animal", "2", "duck2", "moon", "Calm horizontal ripples anchor quiet dusk water."],
    ["Dancing Butterfly", "Animal", "3 3", "butterfly3", "sun", "Vary inner wing circle sizes for delicate natural rhythm."],
    ["Starlight Fisherman", "Person", "C J", "fishermanC", "stars", "Night stars turn a simple lake dock magical."],
    ["Playful Ice Penguin", "Animal", "8", "penguin8", "stars", "Round head + pear belly = timeless penguin proportions."],
    ["Happy Garden Turtle", "Animal", "◠", "turtleO", "flowers", "Keep shell hexagon tiles slightly curved over the dome."],
    ["Autumn Waltz Dancer", "Person", "S △", "dancerS", "leaves", "Twirling leaves amplify every spinning curve."],
    ["Silver Trout Leap", "Animal", "︵", "fishArc", "sun", "Keep splash droplets small and varied around the arc."],
    ["Starry Sea Whale", "Animal", "U", "whaleU", "stars", "Vast gentle shapes look grand under minimal night stars."],
    ["Sunny Meadow Kite", "Person", "◇ /", "kiteRunner", "sun", "Point the runner's gaze right up toward the kite diamond."],
    ["Curious Spot Giraffe", "Animal", "7", "giraffe7", "clouds", "Tiny ossicones on top nail the silhouette immediately."],
    ["Breezy Parade Elephant", "Animal", "6", "elephant6", "birds", "Two flying birds make the heavy elephant look huge."],
    ["Morning Breeze Yoga", "Person", "1 △", "yogaTree", "leaves", "Gentle breeze leaves echo peaceful outdoor balance."],
    ["Morning Dew Snail", "Animal", "6", "snail6", "flowers", "Dot the two tall eyestalks with crisp tiny graphite spheres."],
    ["Quiet Field Mouse", "Animal", "6", "mouse6", "grass", "Tiny grass blades show just how miniature the mouse is."],
    ["Foggy Night Lantern", "Person", "O □", "lanternWalk", "clouds", "Wide light halos around the lantern create instant depth."],
    ["Dawn Reflection Swan", "Animal", "2", "swan2", "sun", "Keep the upper 2 smooth and unhurried for serene elegance."],
    ["Windy Walk Home", "Person", "O /", "walkerO", "leaves", "Drifting leaves sell autumn movement effortlessly."],
    ["Morning Chirp Finch", "Animal", "3", "bird3", "sun", "Simple teardrop wings need only one clean curved line."],
    ["Cozy Hearth Cat", "Animal", "6", "cat6", "hearts", "Even two tiny whiskers finish a sleeping face beautifully."],
    ["Victory Lap Runner", "Person", "∠ O", "sprinterSlash", "clouds", "Let the back heel trail far behind for dynamic punch."],
    ["Breezy Hill Bunny", "Animal", "8", "bunny8", "clouds", "Soft puffy tail mirrors sky clouds above."],
    ["Quiet Harbor Walk", "Person", "◠ 1", "umbrellaDome", "clouds", "Clean umbrella scallops add charm to a simple dome."],
    ["Quiet Barn Owl", "Animal", "8 V", "owl8", "clouds", "Round staring circles capture owl personality in 2 seconds."],
    ["Day 90 Grand Dancer", "Person", "S △", "dancerS", "stars", "Celebrate completing 90 days with a joyful starlit twirl!"]
  ];

  const LABELS = [
    ["Number / shape guide", "2H Light"],
    ["Main outline", "HB Outline"],
    ["Character & limbs", "4B Crisp"],
    ["Shade & mood", "Graphite Shade"]
  ];

  window.ALIVE_LIVING = LIVING_RAW.map((row, idx) => {
    const [title, category, symbol, type, extra, tip] = row;
    const svgs = buildLivingSvg({ type, extra });
    return {
      idx: idx + 1,
      category,
      title,
      symbol,
      recipe: [symbol, category, extra],
      tip,
      steps: svgs.map((svg, s) => ({
        label: LABELS[s][0],
        weight: LABELS[s][1],
        text: s === 0
          ? `Lightly write the ${symbol} base shape or number.`
          : s === 1
          ? `Build the clean main contour right over the guide.`
          : s === 2
          ? `Add expressive limbs, features, and motion lines.`
          : tip,
        svg
      }))
    };
  });
})();
