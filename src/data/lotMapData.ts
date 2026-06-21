// Lot map coordinate data derived from survey images
// ViewBox: 0 0 600 720

export interface LotPolygon {
  id: string;
  zone: string;
  area: number;
  points: string; // SVG polygon points
  labelX: number;
  labelY: number;
}

// Zones
export const ZONE_META: Record<string, { name: string; color: string; strokeColor: string }> = {
  Z1: { name: 'Mirador Este',   color: 'rgba(201,72,91,0.45)',   strokeColor: '#C9485B' },
  Z2: { name: 'Núcleo Central', color: 'rgba(233,196,106,0.45)', strokeColor: '#E9C46A' },
  Z3: { name: 'Ladera Sur',     color: 'rgba(142,124,195,0.45)', strokeColor: '#8E7CC3' },
  Z4: { name: 'Frente Sur',     color: 'rgba(52,160,164,0.45)',  strokeColor: '#34A0A4' },
  Z5: { name: 'Corona Norte',   color: 'rgba(45,106,79,0.45)',   strokeColor: '#2D6A4F' },
  Z6: { name: 'Acceso Oeste',   color: 'rgba(212,163,115,0.45)', strokeColor: '#D4A373' },
  Z7: { name: 'Interiores',     color: 'rgba(138,143,135,0.45)', strokeColor: '#8A8F87' },
};

// All lot polygons — coordinates approximate but internally consistent with survey map
export const LOT_POLYGONS: LotPolygon[] = [
  // ── Z4 Frente Sur (lots 1–4) — bottom strip ──────────────────────────────
  { id:'1',  zone:'Z4', area:14607, labelX:322, labelY:658,
    points:'292,635 352,635 355,680 295,682' },
  { id:'2',  zone:'Z4', area:13688, labelX:370, labelY:650,
    points:'352,635 408,630 412,673 355,680' },
  { id:'3',  zone:'Z4', area:15335, labelX:420, labelY:635,
    points:'408,630 468,622 475,665 412,673' },
  { id:'4',  zone:'Z4', area:13704, labelX:478, labelY:618,
    points:'468,622 520,610 530,648 475,665' },

  // ── Z3 Ladera Sur (10,11,14,15,20) — center-south ────────────────────────
  { id:'10', zone:'Z3', area:16869, labelX:318, labelY:590,
    points:'280,562 340,556 345,615 285,620' },
  { id:'11', zone:'Z3', area:9717,  labelX:362, labelY:590,
    points:'340,556 390,550 395,605 345,615' },
  { id:'14', zone:'Z3', area:14469, labelX:305, labelY:555,
    points:'275,528 338,522 340,556 280,562' },
  { id:'15', zone:'Z3', area:9067,  labelX:355, labelY:552,
    points:'338,522 385,518 390,550 340,556' },
  { id:'20', zone:'Z3', area:15375, labelX:288, labelY:525,
    points:'272,495 335,490 338,522 275,528' },

  // ── Z7 Interiores (12,18,23) — center, flanking protection area ──────────
  { id:'12', zone:'Z7', area:12169, labelX:427, labelY:575,
    points:'395,555 452,548 455,600 400,605' },
  { id:'18', zone:'Z7', area:10379, labelX:425, labelY:535,
    points:'392,515 448,510 452,548 395,555' },
  { id:'23', zone:'Z7', area:13830, labelX:422, labelY:495,
    points:'388,472 445,468 448,510 392,515' },

  // ── Z2 Núcleo Central (16,17,21,22,24) — center-upper ────────────────────
  { id:'16', zone:'Z2', area:14539, labelX:330, labelY:488,
    points:'298,462 355,458 358,515 302,520' },
  { id:'17', zone:'Z2', area:10911, labelX:366, labelY:490,
    points:'355,458 408,453 412,508 358,515' },
  { id:'21', zone:'Z2', area:11490, labelX:310, labelY:455,
    points:'295,428 352,424 355,458 298,462' },
  { id:'22', zone:'Z2', area:11041, labelX:364, labelY:452,
    points:'352,424 405,420 408,453 355,458' },
  { id:'24', zone:'Z2', area:13047, labelX:418, labelY:460,
    points:'405,420 458,415 462,468 408,453' },

  // ── Z1 Mirador Este (5,6,7,8,13,19) — right/east ─────────────────────────
  { id:'5',  zone:'Z1', area:20455, labelX:534, labelY:608,
    points:'520,610 585,590 588,640 530,648' },
  { id:'6',  zone:'Z1', area:20928, labelX:540, labelY:567,
    points:'518,555 582,538 585,590 520,610' },
  { id:'7',  zone:'Z1', area:17664, labelX:540, labelY:527,
    points:'515,510 578,495 582,538 518,555' },
  { id:'8',  zone:'Z1', area:16042, labelX:540, labelY:487,
    points:'512,465 575,452 578,495 515,510' },
  { id:'13', zone:'Z1', area:15619, labelX:480, labelY:527,
    points:'462,510 515,510 518,555 465,568' },
  { id:'19', zone:'Z1', area:15166, labelX:480, labelY:487,
    points:'460,468 512,465 515,510 462,510' },

  // ── Z5 Corona Norte (G,H,I,J,K,L,M,9) — upper-right arc ─────────────────
  { id:'9',  zone:'Z5', area:12820, labelX:540, labelY:447,
    points:'510,420 572,408 575,452 512,465' },
  { id:'G',  zone:'Z5', area:11496, labelX:418, labelY:420,
    points:'388,395 442,390 445,435 392,440' },
  { id:'H',  zone:'Z5', area:16631, labelX:355, labelY:408,
    points:'322,380 378,375 385,420 328,428' },
  { id:'I',  zone:'Z5', area:14012, labelX:416, labelY:382,
    points:'385,358 440,352 442,390 388,395' },
  { id:'J',  zone:'Z5', area:12541, labelX:472, labelY:370,
    points:'440,345 495,338 498,380 442,390' },
  { id:'K',  zone:'Z5', area:13805, labelX:538, labelY:365,
    points:'498,345 558,338 560,380 498,380' },
  { id:'L',  zone:'Z5', area:17459, labelX:555, labelY:402,
    points:'560,378 600,372 602,418 560,422' },
  { id:'M',  zone:'Z5', area:13625, labelX:538, labelY:412,
    points:'498,380 558,375 560,422 500,428' },

  // ── Z6 Acceso Oeste (A,B,C,D,E,F) — left/southwest arm ───────────────────
  { id:'A',  zone:'Z6', area:19679, labelX:115, labelY:595,
    points:'60,568 158,562 162,620 62,626' },
  { id:'B',  zone:'Z6', area:20505, labelX:155, labelY:548,
    points:'145,518 215,512 218,568 148,572' },
  { id:'C',  zone:'Z6', area:23729, labelX:155, labelY:498,
    points:'142,468 215,462 215,512 145,518' },
  { id:'D',  zone:'Z6', area:10665, labelX:218, labelY:490,
    points:'212,465 258,460 260,510 215,512' },
  { id:'E',  zone:'Z6', area:14278, labelX:222, labelY:455,
    points:'210,428 258,422 258,460 212,465' },
  { id:'F',  zone:'Z6', area:15549, labelX:255, labelY:432,
    points:'248,402 298,398 298,458 258,460' },
];

// Flight zone paths shown as animated dashed strokes when zone is selected
// Each path is an SVG polyline/path data string
export const ZONE_FLIGHT_PATHS: Record<string, string> = {
  Z1: 'M 540,608 L 540,568 L 540,527 L 540,487 L 480,527 L 480,487',
  Z2: 'M 330,488 L 366,490 L 310,455 L 364,452 L 418,460',
  Z3: 'M 318,590 L 362,590 L 305,555 L 355,552 L 288,525',
  Z4: 'M 322,658 L 370,650 L 420,635 L 478,618',
  Z5: 'M 540,447 L 418,420 L 355,408 L 416,382 L 472,370 L 538,365 L 555,402 L 538,412',
  Z6: 'M 115,595 L 155,548 L 155,498 L 218,490 L 222,455 L 255,432',
  Z7: 'M 427,575 L 425,535 L 422,495',
};

// Protection area polygon — the heart of the brand
export const PROTECTION_AREA_POINTS =
  '248,400 298,395 338,390 378,373 388,392 390,440 392,515 388,470 358,510 322,520 298,530 280,560 272,590 264,625 230,640 165,645 148,575 215,510 245,465 245,420';

// Unregistered northern strip
export const UNREGISTERED_POINTS =
  '322,375 390,350 440,338 498,330 558,330 600,368 600,378 558,338 498,338 440,346 390,358 328,378 298,382 260,385 248,400 245,420 245,395 260,378';

// Road path along top
export const PUBLIC_ROAD_POINTS = '60,300 120,268 200,250 290,238 380,235 460,240 540,248 600,260';
