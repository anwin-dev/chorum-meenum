import payasam from '../assets/images/payasam.png';
import sambar from '../assets/images/chammanthi.png';
import rasam from '../assets/images/elisheri.png';
import curd from '../assets/images/olan.png';
import avial from '../assets/images/avilu.png';
import thoran from '../assets/images/thoran.png';
import pineapplePachadi from '../assets/images/moru-kari.png';
import upperi from '../assets/images/mambazhaPulisheri.png';
import achar from '../assets/images/pichadi.png';
import mangaAchar from '../assets/images/mangoPickle.png';
import injiCurry from '../assets/images/chemmeen-roast.png';
import meenAchar from '../assets/images/meen-kari.png';
import pappadam from '../assets/images/pappdam.png';
import meenCurry from '../assets/images/kalanji.png';
import rice from '../assets/images/rice.png';

/**
 * The exact landing order and grouping for the hero's sadya build sequence:
 *
 *  1. Top row bowls, left to right   — Payasam, Sambar, Rasam, Curd, Avial
 *  2. Right side, top to bottom      — Thoran, Pineapple Pachadi
 *  3. Center-top small, left to right — Upperi, Achar
 *  4. Left side, top to bottom       — Manga Achar, Inji Curry, Meen Achar
 *  5. Bottom left                    — Pappadam
 *  6. Bottom right                   — Meen Curry
 *  7. Center                         — Rice (last to land, largest)
 *
 * Position values are percentages relative to the horizontal leaf container.
 * Array order IS the landing order used by SadyaLeaf.jsx.
 */
export const sadyaItems = [
  // Top row
  {
    id: "payasam",
    name: "പായസം",
    image: payasam,
    top: "18%",
    left: "16%",
    width: "9%",
  },

  {
    id: "sambar",
    name: "സാമ്പാർ",
    image: sambar,
    top: "17%",
    left: "28%",
    width: "8%",
  },

  {
    id: "rasam",
    name: "രസം",
    image: rasam,
    top: "17%",
    left: "40%",
    width: "8%",
  },

  {
    id: "curd",
    name: "തൈര്",
    image: curd,
    top: "17%",
    left: "52%",
    width: "8%",
  },

  {
    id: "avial",
    name: "അവിയൽ",
    image: avial,
    top: "17%",
    left: "64%",
    width: "9%",
  },

  // second row

  {
    id: "thoran",
    name: "തോരൻ",
    image: thoran,
    top: "32%",
    left: "68%",
    width: "8%",
  },

  {
    id: "pineapple-pachadi",
    name: "പൈനാപ്പിൾ പച്ചടി",
    image: pineapplePachadi,
    top: "32%",
    left: "56%",
    width: "8%",
  },

  {
    id: "upperi",
    name: "ഉപ്പേരി",
    image: upperi,
    top: "32%",
    left: "44%",
    width: "8%",
  },

  {
    id: "achar",
    name: "അച്ചാർ",
    image: achar,
    top: "32%",
    left: "32%",
    width: "8%",
  },

  {
    id: "manga-achar",
    name: "മാങ്ങ അച്ചാർ",
    image: mangaAchar,
    top: "32%",
    left: "20%",
    width: "8%",
  },

  // Bottom row

  {
    id: "inji-curry",
    name: "ഇഞ്ചി കറി",
    image: injiCurry,
    top: "63%",
    left: "18%",
    width: "10%",
  },

  {
    id: "meen-achar",
    name: "മീൻ അച്ചാർ",
    image: meenAchar,
    top: "63%",
    left: "33%",
    width: "10%",
  },

  {
    id: "pappadam",
    name: "പപ്പടം",
    image: pappadam,
    top: "66%",
    left: "70%",
    width: "12%",
  },

  {
    id: "meen-curry",
    name: "മീൻ കറി",
    image: meenCurry,
    top: "60%",
    left: "82%",
    width: "13%",
  },

  // Rice

  {
    id: "rice",
    name: "ചോറ്",
    image: rice,
    top: "48%",
    left: "50%",
    width: "20%",
    big: true,
  },
];
