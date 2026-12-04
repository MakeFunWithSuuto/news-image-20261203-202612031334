// Light, newspaper-style equirectangular world map with numbered pins for the illustrated
// stories and small dots for the briefs of Thursday 3 December 2026.

const WIDTH = 360;
const HEIGHT = 146;

// Simple equirectangular projection with trimmed Antarctic margin (lat -56 to +78)
function project(lon, lat) {
  const x = ((lon + 180) / 360) * WIDTH;
  const y = ((78 - lat) / (78 - (-56))) * HEIGHT;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function polyPath(coords) {
  return coords
    .map(([lon, lat], i) => {
      const [x, y] = project(lon, lat);
      return `${i === 0 ? 'M' : 'L'}${x},${y}`;
    })
    .join(' ') + ' Z';
}

// Clean simplified cartographic landmass polygons (lon, lat)
const LANDMASSES = [
  // North America
  [[-166,65],[-152,70],[-130,69],[-96,68],[-78,62],[-64,56],[-54,47],[-66,44],[-76,35],[-81,25],[-84,30],[-97,26],[-96,19],[-88,16],[-83,9],[-79,9],[-84,12],[-92,15],[-106,20],[-114,31],[-124,40],[-124,49],[-138,59],[-154,58],[-165,60]],
  // Greenland
  [[-52,60],[-42,60],[-20,71],[-26,77],[-54,77],[-62,69]],
  // Cuba / Hispaniola
  [[-84,22],[-75,20],[-74,21],[-82,23]],
  // South America
  [[-78,9],[-68,12],[-52,4],[-35,-6],[-38,-16],[-44,-23],[-54,-34],[-65,-42],[-68,-54],[-74,-52],[-72,-35],[-71,-18],[-81,-5],[-79,2]],
  // Europe (mainland)
  [[-9,37],[-9,43],[-2,43],[-4,48],[2,51],[8,54],[10,58],[18,55],[24,57],[28,60],[30,70],[42,68],[58,68],[58,52],[46,46],[38,45],[29,41],[23,37],[16,40],[12,45],[5,43],[0,39],[-5,36]],
  // Scandinavia peninsula
  [[5,59],[10,64],[18,69],[28,70],[24,62],[18,59],[11,58]],
  // UK & Ireland
  [[-6,50],[1,51],[1,54],[-2,58],[-6,58],[-5,53]],
  [[-10,52],[-6,52],[-6,55],[-10,54]],
  // Africa
  [[-17,15],[-13,28],[-6,35],[10,37],[12,33],[25,32],[32,31],[43,12],[51,11],[41,-2],[40,-15],[34,-25],[26,-34],[18,-34],[14,-22],[12,-6],[9,4],[2,6],[-8,5],[-15,11]],
  // Madagascar
  [[44,-25],[49,-13],[50,-18],[46,-25]],
  // Middle East & Asia
  [[27,41],[42,42],[48,40],[56,37],[64,40],[58,52],[58,68],[86,73],[118,73],[142,72],[170,66],[162,56],[142,54],[136,44],[129,35],[122,40],[122,31],[118,24],[109,20],[109,12],[103,1],[99,14],[90,22],[80,10],[77,8],[72,20],[66,25],[57,25],[59,22],[52,16],[44,13],[36,28],[35,34],[27,37]],
  // Japan
  [[130,31],[136,34],[141,38],[144,44],[140,42],[136,36],[131,34]],
  // Taiwan & Philippines
  [[120,22],[122,25],[121,25],[120,23]],
  [[120,18],[126,12],[125,6],[121,12]],
  // Indonesia (Sumatra / Java / Borneo / Sulawesi)
  [[96,5],[105,-6],[104,-7],[95,3]],
  [[106,-6],[115,-8],[114,-9],[106,-7]],
  [[109,1],[117,6],[118,-3],[111,-3]],
  // Australia
  [[114,-22],[124,-15],[136,-12],[143,-11],[153,-26],[150,-37],[140,-38],[132,-32],[122,-34],[115,-34]],
  // New Zealand
  [[167,-46],[174,-41],[178,-37],[174,-35],[172,-41],[168,-45]]
];

// pins: [{ n, lon, lat, color, numbered }]; numbered pins get a label, the rest a dot.
export function renderWorldMap(pins) {
  const placed = [];
  const laid = pins.map((p) => {
    let [x, y] = project(p.lon, p.lat);
    for (const q of placed) {
      const d = Math.hypot(x - q.x, y - q.y);
      const min = p.numbered && q.numbered ? 11 : 6;
      if (d < min) {
        const a = p.n * 2.399963;
        x += Math.cos(a) * (min - d + 1.5);
        y += Math.sin(a) * (min - d + 1.5);
      }
    }
    x = Math.max(74, Math.min(336, x));
    y = Math.max(20, Math.min(116, y));
    placed.push({ x, y, numbered: p.numbered });
    return { ...p, x: x.toFixed(1), y: y.toFixed(1) };
  });
  const dots = laid.filter((p) => !p.numbered)
    .map((p) => `<circle cx="${p.x}" cy="${p.y}" r="2" fill="${p.color}" stroke="#fff" stroke-width="0.5"/>`).join('');
  const numbered = laid.filter((p) => p.numbered)
    .map((p) => `<g transform="translate(${p.x} ${p.y})"><circle r="6.2" fill="${p.color}" stroke="#fff" stroke-width="1"/>
      <text y="2.9" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="8.4" fill="#fff">${p.n}</text></g>`).join('');
  return `<svg viewBox="66 12 278 112" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <rect width="${WIDTH}" height="${HEIGHT}" fill="#e4edf2"/>
    <g fill="#d3c9b0" stroke="#b3a88d" stroke-width="0.6" stroke-linejoin="round">
      ${LANDMASSES.map((c) => `<path d="${polyPath(c)}"/>`).join('')}
    </g>
    ${dots}${numbered}
  </svg>`;
}
