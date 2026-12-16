// Each drawing uses a 64-unit field. The second layer highlights the distinguishing feature.
(function () {
  "use strict";
  const disk = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const dots = (r, ...points) => points.map(([x, y]) => disk(x, y, r)).join("");
  const cell = "M7 31Q9 11 24 9T53 19Q64 40 46 52T13 48Q5 42 7 31Z";
  const rod = "M12 36L36 12A11 11 0 0 1 52 28L28 52A11 11 0 0 1 12 36Z";
  const shell = "M32 5L56 19V45L32 59 8 45V19Z";
  const eyes = dots(1.5, [22, 30], [42, 30]);
  const art = {
    // Mycology. The contrasting layer marks the feature to compare.
    membrane: ["M4 16H60M4 46H60", Array.from({length: 7}, (_, i) =>
      disk(8+i*8, 21, 3) + disk(8+i*8, 41, 3) + `M${8+i*8} 24v5m0 4v5`).join("")],
    yeast: [disk(26, 36, 18) + disk(48, 17, 10), disk(25, 34, 6)],
    bud: [disk(26, 35, 20), disk(49, 16, 10)],
    hypha: ["M7 50L39 18 39 5H51V24L18 59Z", "M16 42L26 51M28 30L38 39M39 16H51"],
    fork: ["M26 59V34L5 13 14 5 32 23 50 5 59 13 38 34V59Z", "M26 42H38M16 24L24 15M41 15L48 24"],
    brush: ["M32 59V34M18 24L32 37 46 24M18 25L11 17M18 25L24 17M46 25L40 17M46 25L53 17",
      [11,24,40,53].map(x=>dots(3,[x,8],[x,15])).join("")],
    sac: [disk(32,24,19)+"M29 43V60H35V43", dots(3,[32,14],[23,20],[40,19],[31,24],[24,31],[39,31])],
    pseudo: ["M15 42C0 57 18 66 25 49Q31 39 24 36Q11 32 23 20Q35 12 34 27Q32 36 24 36M34 22C46 36 60 6 49 6Q32 7 34 22Z", dots(3,[18,50],[26,27],[44,14])],
    capsule: [disk(32,32,27)+disk(32,32,16),disk(32,32,12)+disk(39,23,5)],
    nose: ["M21 6Q23 28 9 41Q3 55 24 52Q32 61 40 52Q61 55 55 41Q41 28 43 6", dots(5,[20,43],[44,43])],
    head: [disk(32,28,10)+"M29 38V60H35V38",
      Array.from({length:11},(_,i)=>{const a=i*.49-.88;return [15,22].map(r=>disk(32+r*Math.sin(a),28-r*Math.cos(a),3)).join("")}).join("")],
    grain: ["M32 60V8M16 50V6M48 50V6","M32 55Q15 51 16 38Q30 37 32 55Q49 51 48 38Q34 37 32 55M32 37Q15 33 16 20Q30 19 32 37Q49 33 48 20Q34 19 32 37M32 20Q20 10 32 4Q44 10 32 20Z"],
    hair: ["M7 41H57V56H7Z","M25 50Q35 32 18 6Q40 22 34 52Z"],
    spindle: ["M5 55Q13 15 58 7Q47 51 5 55Z","M13 35L27 50M21 25L38 43M32 17L47 34M43 12L53 22"],
    tube: ["M8 44L44 8Q60 4 56 20L20 56Q4 60 8 44Z","M16 36L28 48M26 26L38 38M36 16L48 28"],
    outside: ["M21 4H43V60H21Z", [12,25,38,51].map(y=>dots(5,[15,y],[49,y])).join("")],
    inside: ["M21 4H43V60H21Z", [12,25,38,51].map(y=>dots(5,[27,y],[37,y])).join("")],
    peanut: ["M23 25C0 60 61 67 43 29C60 3 7 1 23 25Z","M23 25L43 29"],
    tiny: [cell,dots(4,[20,23],[30,19],[43,23],[41,35],[22,39],[32,44])],
    wide: ["M28 14A21 21 0 1 0 47 32A14 14 0 1 0 28 14Z","M28 14L47 32"],
    wheel: [disk(32,32,14),Array.from({length:8},(_,i)=>disk(32+20*Math.sin(i*Math.PI/4),32+20*Math.cos(i*Math.PI/4),6)).join("")],
    sphere: [disk(32,32,26),dots(4,[32,15],[19,22],[44,22],[32,28],[16,34],[47,34],[25,40],[38,40],[32,50])],
    polyp: ["M25 4V17C-9 25 15 63 32 57C59 63 66 23 39 17V4",dots(3,[32,24],[22,31],[41,31],[19,41],[32,37],[44,43],[31,49])],
    broad: ["M20 59V35L4 18 19 5 32 21 47 5 60 19 43 36V59Z","M20 50H43"],
    roots: [disk(32,15,11)+"M32 26V42M4 42H60","M32 42L14 56M32 42V59M32 42L50 56"],
    offset: [disk(32,15,11)+"M32 26V42M4 42H60","M14 42L6 55M14 42L22 55M50 42L42 55M50 42L58 55"],
    placenta: ["M6 18Q32 6 58 18V33Q32 21 6 33Z","M7 38Q14 28 19 41T31 41T43 41T56 41M32 42V58"],
    kidney: ["M31 8C-2 3 2 64 28 54Q41 50 31 38C20 25 48 23 31 8Z","M29 31Q55 29 48 58M28 30L53 19M28 33L55 32"],
    trace: ["M6 57H58","M6 54Q12 -43 19 54Q23 -16 31 54Q37 -38 45 54Q50 -25 58 54"],
    unfolded: ["M5 35Q14 4 25 33T44 33T59 32",dots(3,[12,20],[23,28],[35,47],[47,25])],
    cigar: ["M15 49Q1 45 19 23T49 13Q63 20 43 44T15 49Z",disk(31,31,6)],
    sheet: ["M8 8H56V56H8Z","M16 19H27V23H16ZM36 35H48V39H36Z"],
    // Molecular diagrams.
    blocks: ["M4 22H60V42H4ZM18 22V42M32 22V42M46 22V42","M18 22H32V42H18Z"],
    mixed: ["M4 22H60V42H4ZM18 22V42M46 22V42","M18 22H46V42H18Z"],
    ring: [disk(32,32,23),"M32 9A23 23 0 0 1 55 32L48 32A16 16 0 0 0 32 16Z"],
    rna: ["M5 35Q14 4 25 33T44 33T59 32","M13 19V8M24 30L31 22M34 48V58M47 25L54 29"],
    protein: ["M6 28C14 6 45 1 37 24S7 60 8 40S57 33 52 49S24 50 29 33S55 12 58 25",dots(4,[10,20],[36,24],[15,48],[39,30],[50,50])],
    bands: ["M8 5H56V59H8ZM24 6V58M40 6V58","M11 14H21V18H11ZM11 27H21V31H11ZM11 46H21V50H11ZM27 27H37V31H27ZM43 46H53V50H43Z"],
    match: ["M6 19H58M6 45H58","M10 19V45M21 19V45M32 19V45M43 19V45M54 19V45"],
    curve: ["M6 6V56H60M6 31H59","M7 50C46 50 17 9 57 9"],
    glow: [disk(32,32,14),"M32 3V12M32 52V61M3 32H12M52 32H61M11 11L18 18M46 46L53 53M11 53L18 46M46 18L53 11"+disk(32,32,6)],
    gap: ["M6 19H58M6 45H58","M10 19V45M21 19V45M32 19V26M32 38V45M43 19V45M54 19V45"],
    stack: ["M7 17L32 5 57 17 32 29ZM7 32L32 44 57 32","M7 46L32 58 57 46"],
    paper: ["M12 5H40L52 17V59H12ZM40 5V17H52","M20 25H44M20 35H44M20 45H37"],
    pen: ["M8 56L11 42 47 6 58 17 22 53ZM11 42L22 53","M39 14L50 25M9 57H56"],
    // Immune cells, specific binding, receptors and visible reactions.
    engulf: ["M53 13C31-6 5 12 6 34S34 68 55 48Q30 55 28 32T53 13Z",disk(46,30,10)+disk(17,32,6)],
    clone: [dots(12,[32,17],[17,44],[47,44]),dots(5,[32,17],[17,44],[47,44])],
    bursa: ["M20 5V16Q-2 53 32 59Q66 53 44 16V5","M18 23Q9 42 25 51M46 23Q55 42 39 51M32 18V52"],
    thymus: ["M29 13C18-9 0 52 19 56Q33 56 29 13ZM35 13C46-9 64 52 45 56Q31 56 35 13Z",dots(3,[21,26],[43,26],[20,42],[44,42])],
    node: ["M19 21C24 2 57 9 53 32S17 63 13 46Q9 36 20 34Q29 28 19 21ZM5 21L22 27M51 9L45 16M43 50L48 59",dots(5,[34,21],[42,32],[31,43])],
    clock: [disk(32,32,26),"M32 12V32L46 40"],
    talk: [dots(12,[15,42],[49,21]),dots(3,[14,18],[23,14],[32,21],[32,43],[43,49],[52,44])],
    repeat: ["M5 40H59V52H5Z", [10,21,32,43,54].map(x=>disk(x,22,5)+`M${x} 27V40`).join("")],
    bcr: ["M5 45H59M5 52H59M13 8L32 28 51 8M32 28V57","M24 35V59M40 35V59"],
    broken: ["M36 7A25 25 0 1 0 42 55L29 42 42 30 26 20Z","M46 10L58 21 46 24ZM51 40L59 45 49 53Z"],
    fab: ["M11 9L29 31V56H35V31L53 9M18 6L32 23 46 6","M7 12L22 29 32 23 42 29 57 12 46 4 32 21 18 4Z"],
    fc: ["M11 9L29 31V56H35V31L53 9M18 6L32 23 46 6","M26 32H38V58H26Z"],
    pentamer: [Array.from({length:5},(_,i)=>{
      const pt=(x,y)=>[32+x*Math.cos(i*2*Math.PI/5)-y*Math.sin(i*2*Math.PI/5),32+x*Math.sin(i*2*Math.PI/5)+y*Math.cos(i*2*Math.PI/5)].join(" ");
      return "M"+pt(0,-6)+"L"+pt(0,-18)+"L"+pt(-9,-27)+"M"+pt(0,-18)+"L"+pt(9,-27);
    }).join(""),disk(32,32,6)],
    dimer: ["M5 20L16 32 5 44M16 32H48M59 20L48 32 59 44",disk(32,32,5)],
    mast: [disk(32,32,24),dots(4,[23,19],[38,19],[15,31],[31,30],[46,32],[24,43],[39,44])],
    mhc1: ["M6 51H58M10 14V28H44V14H54V37H26V57H16V37H10Z"+disk(43,44,6),"M16 21H38V27H16Z"],
    mhc2: ["M5 51H59M8 14V37H17V57H24V37H30V29H16V14ZM56 14V37H47V57H40V37H34V29H48V14Z","M13 22H51V27H13Z"],
    cd8: [disk(32,32,26),disk(32,23,8)+disk(32,41,10)],
    cd4: [disk(32,32,26),"M36 49V15L18 37H45"],
    tcr: ["M5 48H59M17 6H29V39H17ZM35 6H47V39H35ZM23 39V57M41 39V57","M11 28V56M53 28V56"],
    loop: ["M32 32C0-6 0 70 32 32S64 70 32 32Z","M32 32C-7-18-7 82 32 32S71 82 32 32Z"],
    pore: ["M3 24H23V42H3ZM41 24H61V42H41Z","M18 16H26V49H18ZM38 16H46V49H38Z"],
    worm: ["M8 55C-1 15 46 53 25 28S54-2 55 19","M14 55C6 23 56 54 31 24S49 10 49 19"],
    mat: [disk(32,32,26),disk(32,32,20)],
    button: [disk(32,32,26),disk(32,32,6)],
    fused: ["M6 40Q32 6 58 40",dots(4,[16,16],[48,16],[32,48])],
    cross: ["M6 24L53 42M11 42L58 24",dots(4,[16,16],[48,16],[32,48])],
    spur: ["M6 40Q32 6 58 40M32 23L56 20",dots(4,[16,16],[48,12],[32,48])],
    sandwich: ["M10 58H54M32 58V48L18 36M32 48L46 36M32 5V14L18 26M32 14L46 26",disk(32,31,13)],

    person: [disk(32, 17, 11), "M10 56Q10 32 32 32T54 56Z"],
    diamond: ["M7 17Q32 7 57 17V50Q32 40 7 50Z", "M11 28L20 19 29 28 20 37ZM32 30L42 20 52 30 42 40Z"],
    lens: [disk(26, 26, 19) + "M40 40L55 55", "M16 26A10 10 0 0 1 26 16M21 33L31 23" + disk(34, 32, 2)],
    flask: [
      "M22 31V18C22 7 37 5 41 16S49 28 56 17M30 31V18C30 15 32 14 34 19S48 42 61 23M22 31C-4 57 13 58 26 58S56 57 30 31",
      "M14 42Q20 39 26 42T38 42Q51 57 26 57T14 42Z",
    ],
    shield: ["M32 6L54 14Q57 46 32 58Q7 46 10 14Z", "M20 31L29 40 45 23"],
    link: ["M25 24L36 13A11 11 0 0 1 52 29L40 41M39 40L28 51A11 11 0 0 1 12 35L24 23", "M22 42L42 22"],
    tree: ["M32 18V30M11 40V30H53V40M32 30V40", disk(32, 12, 6) + dots(6, [11, 47], [32, 47], [53, 47])],
    dots: [dots(7, [13, 23], [36, 13], [48, 44], [22, 50]), dots(6, [29, 31], [52, 24], [10, 39])],
    pair: [disk(32, 32, 26), dots(7, [22, 32], [42, 32])],
    scale: ["M6 20H58V44H6Z", "M14 20V32M23 20V27M32 20V32M41 20V27M50 20V32"],
    rod: [rod, "M18 41L41 18M23 46L46 23"],
    wall: ["M7 12H57V41H7ZM7 22H57M7 32H57M19 12V22M44 12V22M32 22V32M19 32V41M44 32V41", "M7 48H57M7 54H57"],
    dna: ["M15 6C15 25 49 36 49 58M49 6C49 25 15 36 15 58", "M17 11H47M22 20H42M22 44H42M17 53H47"],
    gut: [
      "M22 56V49Q8 49 8 39V18Q8 9 17 9H47Q56 9 56 18V41Q56 50 45 50H32V56",
      "M18 37V22Q18 18 24 18H42Q50 18 46 26H29Q23 26 25 33H42Q49 33 45 41H28",
    ],
    leaf: ["M14 49Q-1 16 53 8Q57 61 14 49Z", "M7 57L42 22M23 41V30M30 34H41"],
    net: [
      "M10 17L34 9 55 26 44 53 16 49ZM10 17L44 53M16 49L55 26M34 9L29 37",
      dots(5, [10, 17], [34, 9], [55, 26], [44, 53], [16, 49], [29, 37]),
    ],
    burst: [
      "M24 10A24 24 0 1 0 54 41L40 38 48 28 30 30 36 18 23 24Z",
      dots(3, [44, 10], [54, 20], [54, 32], [19, 37], [30, 47]),
    ],
    blood: ["M6 33C6 9 58 9 58 33S6 58 6 33Z", "M16 30C20 19 44 19 48 30Q32 42 16 30Z"],
    phage: [
      "M32 5L46 13V28L32 36 18 28V13ZM32 36V46M15 56L22 46H42L49 56M32 46V58",
      "M25 17L38 23 27 26 36 14",
    ],
    split: ["M8 13L23 25M41 39L56 51M8 51L23 39M41 25L56 13", "M35 8L27 30H37L29 56"],
    target: [disk(30, 34, 23) + disk(30, 34, 13), "M30 34L55 9M44 10L55 9 54 20"],
    out: ["M38 10A23 23 0 1 0 38 54", "M26 32H58M48 22L58 32 48 42"],
    cluster: [dots(7, [24, 15], [40, 16], [15, 29], [47, 31], [24, 44], [39, 47]), disk(31, 30, 8)],
    chain: [dots(6, [10, 44], [32, 34], [54, 20]), dots(6, [22, 42], [42, 25])],
    udder: [
      "M8 9Q5 42 32 42T56 9M16 39V51Q19 59 23 51V42M40 42V51Q44 59 48 51V39",
      "M32 40Q25 33 32 17M10 18Q21 25 26 13",
    ],
    lung: [
      "M27 17Q15 15 8 39T27 47ZM37 17Q49 15 56 39T37 47Z",
      "M32 6V25L18 39M32 25L46 39M23 34L16 32M41 34L48 32",
    ],
    rings: [disk(32, 32, 25) + disk(32, 32, 17), disk(32, 32, 9)],
    brain: [
      "M32 12Q24 2 17 15Q7 16 10 27Q1 38 13 44Q15 58 25 54L32 50Q46 61 51 45Q64 40 55 28Q58 13 47 15Q41 2 32 12Z",
      "M32 12V50M10 27Q21 24 21 34M23 20L32 26M13 44Q18 39 23 44M54 28Q44 27 44 35M32 40Q44 35 48 46",
    ],
    skin: [
      "M6 26Q15 30 22 24T40 25T58 26V52H6ZM6 36Q15 40 23 35T41 36T58 37",
      "M19 25Q25 5 35 13T46 28M15 43H22M34 45H44",
    ],
    heart: ["M32 55C-22 20 22 -4 32 21C42 -4 86 20 32 55Z", "M12 31H23L28 23 35 41 40 31H52"],
    spore: [rod, disk(39, 25, 8)],
    bird: [
      "M10 56Q19 45 15 30Q12 12 33 14T49 35L42 39Q33 43 44 56M20 15Q14 4 24 9Q31 0 34 10Q47 4 41 15",
      "M46 24L59 32 45 35Z" + disk(34, 25, 2),
    ],
    muscle: [
      "M5 42Q16 41 20 29T46 12L55 7 59 19Q49 23 46 34T19 49L9 55Z",
      "M21 40L39 22M29 41L44 26M18 33L35 19",
    ],
    bone: [
      "M10 38Q2 48 13 51Q16 62 26 54L28 46 46 28Q60 26 56 16L49 13Q46 2 36 10L35 18 18 35Z",
      "M24 39L40 23",
    ],
    drop: ["M32 5Q12 30 12 38A20 20 0 0 0 52 38Q52 30 32 5Z", "M21 38Q21 46 29 48"],
    ear: [
      "M40 45Q53 33 51 20C49 1 12 2 12 25Q12 33 19 37Q24 41 23 49C22 61 39 61 40 45Z",
      "M21 24C21 9 46 14 40 29Q29 32 32 42M22 21Q31 21 31 28",
    ],
    mouth: ["M5 29Q21 12 32 19Q43 12 59 29Q32 63 5 29ZM6 29Q32 35 58 29", "M20 33V45Q32 66 44 45V33ZM32 34V43"],
    cow: [
      "M14 23Q11 12 32 15Q53 12 50 23L45 48H19ZM14 22L4 16Q2 30 15 30M50 22L60 16Q62 30 49 30M17 17Q8 12 11 5L23 15M47 17Q56 12 53 5L41 15",
      eyes + "M15 48Q15 39 32 39T49 48T32 57T15 48Z" + dots(2, [24, 48], [40, 48]),
    ],
    sheep: [
      "M15 23Q32 8 49 23Q48 49 32 56Q16 49 15 23ZM15 23Q0 25 6 36L16 30M49 23Q64 25 58 36L48 30",
      "M14 24Q5 13 19 13Q20 4 30 9Q41 2 44 13Q58 12 50 24Q39 29 31 23Q22 29 14 24Z" +
        eyes +
        "M27 44L32 48 37 44",
    ],
    pig: [
      disk(32, 34, 23) + "M11 23L6 7 22 13M53 23L58 7 42 13",
      eyes + "M19 43Q19 34 32 34T45 43T32 52T19 43Z" + dots(1.5, [27, 43], [37, 43]),
    ],
    wave: ["M6 31Q12 7 19 31T32 31T45 31T58 31", "M6 39Q12 15 19 39T32 39T45 39T58 39"],
    eye: ["M4 32Q32 1 60 32Q32 63 4 32Z", disk(32, 32, 13) + disk(32, 32, 5)],
    hoof: [
      "M13 7L17 26 7 48Q17 56 28 51L32 30 36 51Q47 56 57 48L47 26 51 7",
      "M17 26Q32 20 47 26M11 41L27 44M37 44L53 41",
    ],
    cell: [cell, disk(30, 31, 12) + disk(33, 28, 3)],
    capsid: [shell, "M8 19L44 25 32 59 20 25 56 19M8 45L20 25 32 5 44 25 56 45M8 45H56"],
    moon: ["M38 7A25 25 0 1 0 57 40A22 22 0 0 1 38 7Z", "M43 13H55L43 26H55"],
    whole: [
      "M10 45L18 23 16 5 28 15 42 10 48 17 47 35 55 54H37L31 36 23 53Q10 61 10 45Z",
      "M43 12Q56 16 55 36L48 31M13 39L26 44" + disk(26, 25, 2) + disk(17, 47, 1),
    ],
    paw: [dots(6, [10, 29], [23, 15], [41, 15], [54, 29]), "M17 44Q32 15 47 44Q54 61 32 53Q10 61 17 44Z"],
    virus: [
      disk(32, 32, 20) +
        Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI) / 6;
          return `M${32 + 20 * Math.cos(a)} ${32 + 20 * Math.sin(a)}l${8 * Math.cos(a)} ${8 * Math.sin(a)}`;
        }).join(""),
      disk(32, 32, 14) + "M24 32Q28 20 32 32T40 32",
    ],
    liver: ["M7 45Q4 9 29 14L55 18Q64 31 38 37L24 48Q8 59 7 45Z", "M34 16Q37 29 30 40M15 32Q16 22 24 22"],
    antibody: ["M10 10L28 34V56H36V34L54 10M20 7L32 23 44 7", "M6 14L19 4M45 4L58 14"],
  };

  // Project the models onto an offline canvas, with no WebGL or network dependency.
  const { sin, cos, PI, abs, sqrt, floor, min, max } = Math;
  const tau = 2 * PI;
  const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
  const clamp = (v) => max(0, min(1, v));
  const smooth = (v) => clamp(v) ** 2 * (3 - 2 * clamp(v));
  const noise = (i) => abs(sin(i * 93.72 + 9.2) * 7919) % 1;
  const mesh = (() => {
    const q = (1 + sqrt(5)) / 2;
    const vertices = [];
    for (const a of [-1, 1]) for (const b of [-q, q]) vertices.push([0, a, b], [b, 0, a], [a, b, 0]);
    const near = (a, b) => Math.hypot(...a.map((x, i) => x - b[i])) < 2.01;
    const faces = [];
    vertices.forEach((a, i) =>
      vertices.forEach((b, j) => {
        if (j <= i || !near(a, b)) return;
        vertices.forEach((c, k) => {
          if (k > j && near(b, c) && near(a, c)) faces.push([i, j, k]);
        });
      }),
    );
    return { vertices, faces };
  })();

  function createRenderer(canvas) {
    const g = canvas.getContext("2d");

    const [a, b, c, d, e, ink, bg] = ["aqua", "sky", "gold", "pink", "lilac", "ink", "sheet"].map((k) => {
      const node = canvas.parentNode;
      node.style.color = "var(--" + k + ")";
      const v = getComputedStyle(node).color;
      node.style.removeProperty("color");
      return v;
    });
    const colors = [a, b, c, d, e];
    const paths = {};
    const save = (fn) => {
      g.save();
      fn();
      g.restore();
    };
    const at = (x, y, r, fn) =>
      save(() => {
        g.translate(x, y);
        g.rotate(r);
        fn();
      });
    const fade = (v, fn) =>
      save(() => {
        g.globalAlpha *= clamp(v);
        fn();
      });
    const path = (pts, col, w = 2, fill = null) => {
      g.beginPath();
      pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      if (fill) {
        g.fillStyle = fill;
        g.fill();
      }
      if (col) {
        g.strokeStyle = col;
        g.lineWidth = w;
        g.stroke();
      }
    };
    const dot = (x, y, r, col, stroke, w = 2, ry = r) => {
      g.beginPath();
      g.ellipse(x, y, r, ry, 0, 0, tau);
      if (col) {
        g.fillStyle = col;
        g.fill();
      }
      if (stroke) {
        g.strokeStyle = stroke;
        g.lineWidth = w;
        g.stroke();
      }
    };
    const grad = (x, y, r, stops) => {
      const gr = g.createRadialGradient(x - r * 0.24, y - r * 0.32, 0, x, y, r);
      stops.forEach(([p, col]) => gr.addColorStop(p, col));
      return gr;
    };
    const bead = (x, y, r, col) =>
      dot(
        x,
        y,
        r,
        grad(x, y, r, [
          [0, bg],
          [0.3, col],
          [0.8, col],
          [1, ink],
        ]),
      );
    const cloud = (x, y, r, col, v = 0.25) =>
      fade(v, () =>
        dot(
          x,
          y,
          r,
          grad(x, y, r, [
            [0, col],
            [1, "transparent"],
          ]),
        ),
      );
    const pill = (x, y, w, h, col, line) => {
      g.beginPath();
      g.roundRect(x, y, w, h, h / 2);
      if (col) {
        g.fillStyle = col;
        g.fill();
      }
      if (line) {
        g.strokeStyle = line;
        g.lineWidth = 2;
        g.stroke();
      }
    };
    function label(s, x, y, col = ink, size = 22) {
      g.font = "650 " + size + "px system-ui";
      g.textAlign = "center";
      g.textBaseline = "middle";
      const width = min(598, g.measureText(s).width + 24);
      x = max(width / 2 + 5, min(635 - width / 2, x));
      fade(0.92, () => pill(x - width / 2, y - 18, width, 36, bg));
      g.fillStyle = col;
      g.fillText(s, x, y, width - 18);
    }
    function glyph(key, x, y, size, color = a) {
      const parts = (paths[key] ??= art[key].slice(0, 2).map((p) => new Path2D(p)));
      at(x, y, 0, () => {
        g.scale(size / 64, size / 64);
        g.translate(-32, -32);
        parts.forEach((part, i) => {
          g.strokeStyle = g.fillStyle = i ? c : color;
          g.lineWidth = 2.1;
          fade(i ? 0.33 : 0.18, () => g.fill(part, "evenodd"));
          g.stroke(part);
        });
      });
    }
    // p is progress within one 12-second scene. All geometry can be rewound.
    let t, p, angle, tilt, topic, expanded;
    function orbit(x, y, r, col) {
      fade(0.45, () => dot(x, y, r, null, col, 1.4));
      save(() => {
        g.setLineDash([4, 12]);
        g.lineDashOffset = -t * 17;
        dot(x, y, r + 8, null, col, 1.8);
      });
    }
    function strand(x, y, len, amp, col, phase = 0, w = 4) {
      path(
        seq(65, (i) => [x + (len * i) / 64, y + sin(i * 0.34 + t * 2 + phase) * amp]),
        col,
        w,
      );
    }
    const rotate = ([x, y, z]) => {
      const h = x * cos(angle) - z * sin(angle),
        j = x * sin(angle) + z * cos(angle);
      return [h, y * cos(tilt) - j * sin(tilt), j * cos(tilt) + y * sin(tilt)];
    };
    // Each annotation has a target in scene coordinates and a readable, fixed
    // button in the margin. Canvas labels are also preserved in pinned snapshots.
    let notes = [],
      selected = -1,
      sceneScale = 1;
    const slots = [
      [98, 123],
      [542, 268],
      [98, 304],
    ];
    function note(name, detail, x, y, box = slots[notes.length]) {
      notes.push({ name, detail, x, y, box });
    }
    function annotate(lens) {
      const strokes = [a, c, e];
      notes.forEach(({ name, x, y, box: [bx, by, width = 182] }, i) => {
        const color = strokes[i],
          active = i === selected;
        let tx = 320 + (x - 320) * sceneScale,
          ty = 210 + (y - 180) * sceneScale;
        if (lens && Math.hypot(tx - lens[0], ty - lens[1]) < 42) {
          tx = tx * 2 - lens[0];
          ty = ty * 2 - lens[1];
        }
        const lines = name.split("|");
        const height = lines.length > 1 ? 67 : 48;
        const dx = tx - bx,
          dy = ty - by;
        const factor = min(1, width / 2 / abs(dx || 0.01), height / 2 / abs(dy || 0.01));
        const edge = [bx + dx * factor, by + dy * factor];
        const line = [edge, [tx, ty]];
        path(line, bg, active ? 8 : 6);
        path(line, color, active ? 4 : 2.5);
        dot(tx, ty, active ? 9 : 6, bg, color, 3);
        dot(tx, ty, 2.5, color);
        if (active) dot(tx, ty, 16, null, color, 2);
      });
      notes.forEach(({ name, box: [x, y, w = 182] }, i) => {
        const color = strokes[i],
          active = i === selected;
        const lines = name.split("|"),
          height = lines.length > 1 ? 67 : 48;
        g.beginPath();
        g.roundRect(x - w / 2, y - height / 2, w, height, 13);
        g.fillStyle = active ? color : bg;
        g.fill();
        g.strokeStyle = color;
        g.lineWidth = 2;
        g.stroke();
        g.fillStyle = active ? bg : ink;
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.font = "650 24px system-ui";
        lines.forEach((line, j) => g.fillText(line, x, y + (j - (lines.length - 1) / 2) * 27, w - 12));
      });
    }

    function modelLabels(k, targets) {
      // Pick a visible point on the named layer facing its own label.
      function target(key, name, description) {
        const [bx, by] = slots[notes.length];
        const score = ([x, y, z]) => ((x - 320) * (bx - 320)) / 190 + ((y - 163) * (by - 210)) / 120 + z * 0.75;
        const [x, y] = targets[key].reduce((best, v) => (score(v) > score(best) ? v : best));
        note(name, description, x, y);
      }
      const dna = () =>
        target(
          "core",
          "DNA",
          "The gold coil represents genetic information in the nucleoid. There is no membrane around it.",
        );
      const protein = () =>
        target(
          "ribosome",
          "Ribosomes",
          "The small violet dots represent ribosomes. They read messenger RNA to build proteins.",
        );
      const shell = () =>
        target(
          "face",
          "Capsid face",
          "A triangle represents one of 20 faces of the protein shell. Many protein subunits form the shell.",
        );
      switch (k) {
        case "capsule":
          target(
            "outer",
            "Capsule",
            "The outer blue halo surrounds the cell wall. A capsule can make engulfment by immune cells harder.",
          );
          target(
            "surface",
            "Cell wall",
            "The firmer layer beneath the capsule supports the cell and helps it keep its shape.",
          );
          dna();
          break;
        case "negative":
          target(
            "outer",
            "Outer|membrane",
            "This extra membrane contains lipopolysaccharide (LPS). Its lipid A portion accounts for endotoxin activity.",
          );
          target(
            "wall",
            "Thin wall",
            "A thin layer of peptidoglycan lies between two membranes. Compare it with the thicker Gram-positive wall.",
          );
          target(
            "surface",
            "Inner|membrane",
            "This boundary controls exchange between the cytoplasm and its surroundings.",
          );
          break;
        case "wall":
          target(
            "wall",
            "Thick wall",
            "Violet beads represent the peptidoglycan mesh. It resists internal pressure and supports cell shape.",
          );
          target(
            "surface",
            "Membrane",
            "The membrane underneath the wall regulates what enters and leaves the cell.",
          );
          dna();
          break;
        case "waxy":
          target(
            "outer",
            "Waxy layer",
            "Mycolic acids in the lipid-rich envelope help explain why these bacteria retain the acid-fast stain.",
          );
          target(
            "wall",
            "Cell wall",
            "Peptidoglycan provides a supporting framework beneath the lipid-rich exterior.",
          );
          break;
        case "nucleoid":
          dna();
          protein();
          target(
            "surface",
            "Cell boundary",
            "The envelope surrounds the cytoplasm. Notice that the DNA has no separate nuclear envelope.",
          );
          break;
        case "spore":
          target(
            "spore",
            "Endospore",
            "The gold body is a dormant survival form. A single spore can later give rise to one vegetative cell.",
          );
          target(
            "surface",
            "Mother cell",
            "The spore develops inside this cell. Spore formation does not multiply the population.",
          );
          break;
        case "ico":
        case "adeno":
          shell();
          if (k === "adeno")
            target(
              "fibre",
              "Fibre",
              "Fibres project from capsid vertices. They help the virus attach to a host cell.",
            );
          else
            target(
              "vertex",
              "Vertex",
              "Five faces meet at a corner. The intact icosahedron has 12 such corners. Expand separates the faces for viewing.",
            );
          break;
        case "helix":
          target(
            "strand",
            "Protein coat",
            "Repeating protein units follow the RNA in a spiral. The coil describes the nucleocapsid, not the outer shape of every virion.",
          );
          target(
            "inside",
            "RNA",
            "The small gold beads follow the same helical path. They represent RNA packaged by the proteins.",
          );
          break;
        case "dna":
        case "plasmid":
          target("strand", "DNA strand", "The chain carries genetic information in the order of its bases.");
          target(
            "second",
            "Partner|strand",
            "The second strand has a complementary sequence. Each strand can serve as a template.",
          );
          if (k === "dna")
            target(
              "pair",
              "Base pair",
              "Each rung represents two complementary bases connecting the strands. A pairs with T and G pairs with C.",
            );
          break;
        case "rna":
        case "circle":
          target(
            "strand",
            k === "rna" ? "RNA strand" : "DNA loop",
            k === "rna"
              ? "Follow the single chain from end to end. Its sequence carries the genetic message. The coil here is schematic."
              : "Follow the strand until it returns to its starting point. This genome is circular and single-stranded.",
          );
          break;
        case "brick":
        case "bullet":
          target(
            "surface",
            "Outer shape",
            k === "brick"
              ? "The boxy outer contour is a clue to poxvirus architecture. Internal structures are simplified."
              : "The rounded end and flat base give the classic rhabdovirus silhouette.",
          );
          target(
            "core",
            k === "brick" ? "DNA core" : "RNA coil",
            k === "brick"
              ? "The central coil represents DNA within the complex core."
              : "RNA and its associated proteins form a helical nucleocapsid inside the envelope.",
          );
          break;
        case "flu":
        case "two":
          note(
            k === "flu" ? "8 segments" : "2 segments",
            k === "flu"
              ? "Each wavy line is a separate RNA segment. Count eight. Segmentation is the basis of reassortment."
              : "Each pair of lines represents one double-stranded RNA segment. There are two segments.",
            k === "flu" ? 257 : 299,
            149,
          );
          if (k === "flu")
            target(
              "spike",
              "Surface|proteins",
              "HA and NA project from the envelope. HA helps binding and NA helps release. The studs are schematic.",
            );
          else
            note(
              "Capsid",
              "A protein shell protects both segments. This particle lacks a lipid envelope.",
              420,
              209,
            );
          break;
        case "envelope":
          target("spike", "Spike", "These proteins project outward. Some recognise a receptor on a host cell.");
          note(
            "Envelope",
            "A lipid membrane surrounds the particle and supports its surface proteins.",
            418,
            213,
          );
          break;
        case "wheel":
          note(
            "Spokes",
            "The radial pattern gives rotavirus its wheel-like appearance. These lines illustrate the appearance, not genome segments.",
            276,
            163,
          );
          note(
            "Outer rim",
            "The rim represents the outer protein shell of this non-enveloped virus.",
            421,
            206,
          );
          break;
      }
    }

    function scopeLabels(k, zoom) {
      const item = (i, name, why, offset = 0) => {
        const angle = i * 2.4;
        note(
          name,
          why,
          320 + zoom * (cos(angle) * sqrt(i) * 30 + sin(t + i) * 3 + offset * cos(angle + t * 0.027)),
          166 + zoom * (sin(angle) * sqrt(i) * 30 + cos(t + i) * 3 + offset * sin(angle + t * 0.027)),
        );
      };
      switch (k) {
        case "coccusWall":
          note(
            "Thick wall",
            "The violet band represents the mesh of peptidoglycan around a Gram-positive cell.",
            246,
            121,
          );
          note(
            "Membrane",
            "The membrane lies just inside the wall. It regulates what crosses the cell boundary.",
            373,
            205,
          );
          break;
        case "mixed":
          item(12, "Coccus", "The round outline is a sphere. One spherical bacterium is a coccus.");
          item(8, "Rod", "A rod is longer than it is wide. The length and shape are separate clues.");
          item(4, "Spiral", "Look for several bends along the same cell. These waves show a spiral outline.");
          break;
        case "zoom":
          item(
            0,
            "Same cell",
            "Follow this rod as it fills more of the field. Magnification changes apparent size, not actual size.",
          );
          note(
            "Field edge",
            "The circle stays the same size. Fewer neighbours fit inside it as magnification increases.",
            457,
            182,
          );
          break;
        case "resolve":
          note(
            "Point 1",
            "At first, the blurred edges merge. Scrub ahead until you can tell the points apart.",
            285,
            166,
          );
          note(
            "Point 2",
            "The distance between the points stays fixed. Improved resolution makes both visible.",
            355,
            166,
          );
          break;
        case "measure":
          note(
            "Cell length",
            "Follow the two ends of the rod down to the scale. They span eight small divisions.",
            248,
            148,
          );
          note(
            "Scale",
            "The marks represent divisions. Their length in micrometres depends on calibration.",
            392,
            216,
          );
          break;
        case "divide": {
          const x = 30 + 37 * smooth(p);
          note(
            p < 0.5 ? "Parent" : "Daughter 1",
            "One parent separates into two daughters. Scrub back to see the starting population.",
            320 - x,
            166,
          );
          note(
            p < 0.5 ? "Division site" : "Daughter 2",
            "The middle narrows and separates. Two cells now occupy the field where one began.",
            p < 0.5 ? 320 : 320 + x,
            166,
          );
          break;
        }
        case "zone":
          note("Disc", "The central disc marks the centre of the clear region.", 320, 166);
          note(
            "Zone edge",
            "The boundary is where visible growth resumes. The line spans the diameter, not the radius.",
            405,
            166,
          );
          break;
        case "granuloma":
          note(
            "Macrophages",
            "The surrounding immune cells cluster around persistent material.",
            320 + cos(12) * 72,
            166 + sin(12) * 72,
          );
          note(
            "Centre",
            "The centre represents material surrounded by inflammatory cells. The pattern alone does not identify a cause.",
            320,
            166,
          );
          break;
        case "plaque":
          note("Clear focus", "The growing gap represents local cell damage in a cell layer.", 320, 166);
          note("Cell layer", "The surrounding cells show how much of the layer remains intact.", 410, 226);
          break;
        case "count":
        case "viable":
          note(
            k === "viable" ? "8 viable" : "Top row",
            "Five cells are shown in the upper row. Include them in the total.",
            230,
            137.5,
          );
          note(
            k === "viable" ? "2 nonviable" : "Bottom row",
            k === "viable"
              ? "Two cells are classified as nonviable. Eight out of ten remain viable, or 80%. Colours are illustrative."
              : "The lower row contributes another five. This is a count, not yet a concentration.",
            410,
            194.5,
          );
          break;
        case "cluster":
        case "chain": {
          const pt = (i) =>
            k === "chain"
              ? [320 + 100 * sin(i * 0.242 - 2.3), 166 + i * 10 - 98]
              : [320 + sqrt(i) * 22 * cos(i * 2.4 + t * 0.06), 166 + sqrt(i) * 22 * sin(i * 2.4 + t * 0.06)];
          note(
            "One coccus",
            "Each purple sphere represents one round cell. Follow how its neighbours are arranged.",
            ...pt(k === "chain" ? 4 : 9),
          );
          note(
            k === "chain" ? "Chain" : "Cluster",
            k === "chain"
              ? "The cells stay linked in a line, like beads on a string."
              : "The cells lie in several directions, giving a bunch rather than a single line.",
            ...pt(k === "chain" ? 15 : 0),
          );
          break;
        }
        case "sheet":
          note("Nucleus", "Each violet centre represents the nucleus of a cell.", 297, 126);
          note("Cell outline", "The adjoining outlines show how much surface is covered by cells.", 366, 179);
          break;
        case "branch":
          note(
            "Branch point",
            "One filament forks into two. A branching shape can occur in bacteria as well as fungi.",
            320 + 52 * cos(t * 0.045),
            166 + 52 * sin(t * 0.045),
          );
          note(
            "Filaments",
            "Trace the connected lines. These are parts of a network, not separate round cells.",
            320,
            166,
          );
          break;
        case "gram":
        case "purple":
        case "pink":
          item(
            9,
            k === "pink" ? "Pink coccus" : "Purple coccus",
            "Colour shows the Gram reaction. The round outline independently tells you this is a coccus.",
          );
          item(
            8,
            k === "purple" ? "Purple rod" : "Pink rod",
            "A rod is elongated. Rods and cocci can each be Gram-positive or Gram-negative.",
          );
          break;
        case "mixedAcid":
          item(12, "Pink rod", "The primary colour remains visible in an acid-fast rod.");
          item(
            8,
            "Blue material",
            "Contrasting material makes the pink rods easier to see. Colour alone cannot establish species.",
          );
          break;
        case "spore":
          item(
            9,
            "Endospore",
            "The small gold oval is inside the rod, unlike a halo surrounding the whole cell.",
            7,
          );
          item(8, "Parent rod", "The elongated cell surrounds the spore.", -9);
          break;
        case "negative":
          item(9, "Clear cell", "The pale rim traces the outline. The cell itself is not filled with dye.");
          note(
            "Background",
            "Material around the cell carries the contrast. Look at the space between cells.",
            320,
            144,
          );
          break;
        default: {
          const [name, why] = {
            rods: ["Rod", "The long axis exceeds the width. This tells you about shape, not species."],
            acid: [
              "Pink rod",
              "The retained primary colour makes the rod stand out against contrasting material.",
            ],
            blue: ["Blue stain", "Blue represents the contrasting material in this example."],
            free: ["Free spore", "A separate spore lacks the surrounding outline of a parent rod."],
            single: ["One cell", "The whole elongated outline belongs to one bacterium."],
            dark: ["Bright rim", "Scattered light makes the cell stand out from the dark field."],
            glow: ["Signal", "Fluorescent material gives off light. The surrounding field remains dark."],
            spiral: ["Spiral", "Follow the bends along one continuous cell."],
            curved: ["Curved rod", "A single bend gives the rod its comma-like appearance."],
            club: ["Clubbed tip", "One end is wider than the shaft. Compare the two ends."],
            gull: ["Wing shape", "Two opposing curves produce the gull-wing outline."],
            short: ["Short rod", "The length is only slightly greater than the width."],
            fibres: ["Spindle cell", "The narrow, elongated shape resembles a spindle."],
            variable: ["Cell outline", "Compare the sizes and outlines. Appearance can vary within one group."],
          }[k];
          item(k === "single" ? 0 : 9, name, why, k === "club" ? -20 : 0);
        }
      }
    }

    function cellLabels(k) {
      const f = smooth(p),
        r = 115 + (k === "osmosis" ? sin(p * tau) * 32 : 0);
      const nucleus = () =>
        note(
          "Nucleus",
          "The large violet body is the host cell nucleus. It contains the cell’s own genetic material.",
          284,
          177,
        );
      const boundary = () =>
        note(
          "Membrane",
          "The outer line separates the cell from its surroundings. Trace it to tell what lies inside.",
          317 + r,
          168,
        );
      switch (k) {
        case "attach":
        case "barrier": {
          const virus = topic[1] === "Tropism";
          note(
            virus ? "Virus" : "Bacterium",
            k === "attach"
              ? "Watch the particle reach the cell surface. Attachment means contact, not necessarily entry."
              : "The moving rod represents a bacterium crossing a tissue boundary in this simplified example.",
            315,
            57 + f * (virus ? 67 : k === "attach" ? 74 : 177),
          );
          note(
            "Cilia",
            "These hair-like projections move mucus along an airway surface and help clear trapped particles.",
            438,
            163,
          );
          note(
            "Host cell",
            "The row of cells forms a protective lining. Each violet centre is a nucleus.",
            125,
            255,
          );
          break;
        }
        case "growth":
        case "fusion": {
          const h = k === "fusion" ? 1 - f : f;
          note(
            "Nucleus",
            k === "fusion"
              ? "Track both violet nuclei. They remain distinct even when the two cells merge."
              : "The two daughter nuclei separate as the cell divides.",
            317 - (38 + h * 62),
            168,
          );
          note(
            h < 0.5 ? "One cell" : "Two cells",
            k === "fusion"
              ? "Two outer membranes merge. The shared space around multiple nuclei is the key feature of a syncytium."
              : "Watch the boundary separate. Each daughter cell ends up with its own nucleus.",
            h < 0.5 ? 429 : 317 + 55 + h * 46 + 76,
            168,
          );
          break;
        }
        case "regress":
          note(
            "Papilloma",
            "The raised tissue gradually flattens. Its changing height represents regression of the growth.",
            300,
            148 + f * 77 - 50 * sin((5 * PI) / 11) * (1 - f),
          );
          break;
        case "round":
          note(
            "Cell edge",
            "The long outline becomes round. Follow the same cell as its outline changes.",
            205,
            167 + sin(1) * 38 - 87 + 48 * f,
          );
          note(
            "Nucleus",
            "The purple centre marks the same cell while its outer shape changes.",
            435,
            167 + sin(3) * 38,
          );
          break;
        case "lysis":
          note(
            "Broken edge",
            "The turquoise fragments once formed a continuous membrane. Loss of that boundary is lysis.",
            317 + cos((20 * tau) / 34) * (115 + f * noise(20) * 113),
            168 + sin((20 * tau) / 34) * (115 + f * noise(20) * 65),
          );
          note(
            "Contents",
            "Material that was contained inside the cell now spreads beyond its original boundary.",
            317 + cos(7) * (46 + f * 145),
            168 + sin(7) * (42 + f * 102),
          );
          break;
        case "entry":
          note(
            "Virion",
            "Follow the particle from outside the cell to the boundary and then inside. The path is schematic.",
            78 + f * 162,
            130,
          );
          boundary();
          nucleus();
          break;
        case "open":
          note(
            "Genome",
            "The gold strand becomes accessible as the surrounding capsid comes apart.",
            296,
            116 + sin(t * 2) * 13,
          );
          boundary();
          nucleus();
          break;
        case "make":
        case "assemble":
        case "exit": {
          const whole = k === "exit" || (k === "assemble" && f >= 0.5);
          if (whole) {
            note(
              "New virion",
              k === "exit"
                ? "Follow the complete particle across the outer boundary. It now carries its genome inside a coat."
                : "The separate components are now packaged together into particles.",
              356 + (k === "exit" ? 135 * f : 0),
              102,
            );
            boundary();
          } else {
            note(
              "Genome",
              "The gold waves represent copies of the viral genetic instructions.",
              338,
              102 + sin(t * 2) * 6,
            );
            note(
              "Protein",
              "Each small turquoise bead represents a protein component. Together with the genome these form new particles.",
              380,
              102,
            );
          }
          nucleus();
          break;
        }
        case "nucleus":
        case "nuclearBody":
        case "sleep":
          nucleus();
          if (k === "nuclearBody")
            note(
              "Inclusion",
              "The small bodies are inside the nucleus. Their location is part of the clue.",
              284,
              179,
            );
          else if (k === "nucleus" || topic[1] === "Latency")
            note(
              k === "nucleus" ? "Viral RNA" : "Viral DNA",
              k === "nucleus"
                ? "The gold strand marks viral RNA inside the nucleus. Most RNA viruses use the cytoplasm."
                : "The genome persists in the nucleus even when new particles are not being released.",
              302,
              178,
            );
          else boundary();
          break;
        case "eb":
        case "rb":
        case "inclusion":
          nucleus();
          note(
            k === "eb"
              ? "Elementary|body"
              : k === "rb"
                ? "Reticulate|body"
                : topic[1] === "E. canis"
                  ? "Morula"
                  : "Inclusion",
            k === "eb"
              ? "The small, compact form travels between host cells."
              : k === "rb"
                ? "The larger form divides inside the host cell. Scrub to see the number increase."
                : topic[1] === "E. canis"
                  ? "A cluster within a monocyte is called a morula. It is separate from the host nucleus."
                  : "The clustered material sits in the cytoplasm here. Other inclusions can occur in the nucleus.",
            359,
            157,
          );
          break;
        case "holes":
          note(
            "Vacuole",
            "The dark spaces illustrate the vacuoles that give affected tissue its sponge-like appearance.",
            359,
            157,
          );
          break;
        case "ice":
          nucleus();
          note(
            "Ice crystal",
            "The pointed shapes represent ice crystals that can disrupt delicate cell boundaries.",
            409,
            168,
          );
          break;
        case "osmosis":
          nucleus();
          note(
            "Cell volume",
            "Watch the outline expand as water enters and shrink as water leaves. The size changes are exaggerated.",
            317 + r,
            168,
          );
          break;
        default:
          nucleus();
          boundary();
      }
    }

    function bloodLabels(k) {
      const f = smooth(p);
      if (["mat", "button", "plain"].includes(k)) {
        const radius = k === "button" ? 11 - 8 * f : 11;
        const position = (i) => [320 + sqrt(i) * radius * cos(i * 2.4), 160 + sqrt(i) * radius * sin(i * 2.4)];
        note(
          "Red cell",
          "Each pink oval represents a red blood cell. Look at how the cells are arranged together.",
          ...position(64),
        );
        if (k !== "plain")
          note(
            k === "button" ? "Button" : "Lattice",
            k === "button"
              ? "Unlinked cells settle together into a compact spot."
              : "Links between cells keep them spread out across the field.",
            ...position(29),
          );
        return;
      }
      const ref = seq(22, (i) => ({
        i,
        x: ((noise(i) * 670 + t * 33) % 695) - 26,
        y: 126 + noise(i + 60) * 108,
      }))
        .filter((v) => k !== "loss" || v.i >= 17 * f)
        .sort((u, v) => abs(u.x - 190) - abs(v.x - 190))[0];
      note(
        "Red cell",
        k === "loss"
          ? "Watch the number of circulating red cells fall. Less oxygen can be carried."
          : "The pink discs are red blood cells moving through a vessel.",
        ref.x,
        ref.y,
        [147, 34],
      );
      if (["rod", "virus", "dots"].includes(k)) {
        const i = seq(10, (i) => i).sort(
          (u, v) => abs(((u * 79 + t * 40) % 650) - 470) - abs(((v * 79 + t * 40) % 650) - 470),
        )[0];
        const [name, why] = {
          rod: ["Bacterium", "Rods moving among blood cells illustrate bacteraemia."],
          virus: ["Virus", "Virus particles in circulating blood illustrate viraemia."],
          dots: [
            "Toxin",
            "The small yellow dots represent toxins. The bacteria that made them need not be in the blood.",
          ],
        }[k];
        note(name, why, (i * 79 + t * 40) % 650, 128 + noise(i) * 114, [486, 319]);
      } else if (k === "inside")
        note(
          "Inclusion",
          "The violet dot is inside a red cell, near its edge.",
          ref.x + 17 * cos(ref.i + t * 0.4),
          ref.y + 17 * sin(ref.i + t * 0.4),
          [452, 318],
        );
      else if (k === "leak")
        note(
          "Fluid",
          "Blue dots leaving the vessel represent leakage into surrounding tissue. This fluid produces swelling.",
          333,
          269,
          [502, 314],
        );
      else if (k === "whiteLoss")
        note(
          "White cell",
          "Watch the white cells decline while red cells remain in view. This fall is leukopenia.",
          (77 * 7 + t * 26) % 640,
          142 + sin(7) * 33,
          [492, 314],
        );
      else
        note(
          "Vessel wall",
          "The rows of cells form the vessel lining. Blood flows in the space between them.",
          340,
          86,
          [449, 38],
        );
    }

    function geneLabels(k) {
      const f = smooth(p);
      if (k === "swap") {
        note(
          "Segment",
          "Each wavy line is one complete segment. Colour tracks the parent it came from.",
          237,
          106 + f * 137,
          [156, 34],
        );
        note(
          "Other parent",
          "Watch two whole segments trade places. No segment is cut in this diagram.",
          402,
          243 - f * 137,
          [477, 315],
        );
      } else if (k === "coat") {
        note(
          "Coat",
          "The colour of the outside proteins changes. This can temporarily change the particle’s properties.",
          320 + 80 * cos(t * 0.16),
          175 + 80 * sin(t * 0.16),
        );
        note("Genome", "The strand inside retains the same genetic instructions.", 320, 175);
      } else if (k === "fold") {
        note(
          "Protein",
          "Trace the same chain as its folds change. The shape changes without a change in its amino acid sequence.",
          256,
          159 + sin(50 * 0.32) * (38 + 22 * f) + f * 29 * cos(50 * 0.76),
          [140, 47],
        );
      } else if (k === "reverse") {
        note(
          "RNA",
          "The upper strand provides the template for reverse transcription.",
          144,
          87 + sin(t * 2) * 22,
        );
        note(
          "DNA copy",
          "The paired strands represent the DNA product. Scrub forward to see it appear.",
          499,
          216 + sin(64 * 0.34 + t * 2) * 22,
        );
      } else {
        const y = (i) =>
          157 +
          sin(i * 0.76 + t * 0.34) * 27 +
          (k === "cross" ? (i > 8 ? f : 0) * 117 - 53 : k === "break" && i > 8 ? f * 71 : 0);
        note(
          k === "drift" ? "Small change" : "Sequence",
          k === "drift"
            ? "The yellow positions represent changes accumulating along the same sequence."
            : "Follow one continuous row of beads. Each bead represents a position along the molecule.",
          235,
          y(5),
          [170, 35],
        );
        note(
          k === "break" ? "Fragment" : k === "cross" ? "New section" : "Same chain",
          k === "break"
            ? "The separated piece illustrates loss of molecular integrity."
            : k === "cross"
              ? "Only a section switches origin. Compare this with exchange of entire genome segments."
              : "Most positions stay the same. Only scattered sites change colour.",
          438,
          y(12),
          [464, 312],
        );
      }
    }

    function immuneLabels(k) {
      const f = smooth(p);
      if (k === "loss") {
        note("Lymphocytes", "Fading cells represent the loss of immune cells.", 112, 70, [129, 35]);
        note(
          "Defences",
          "The shield represents immune protection. Fewer functional lymphocytes can weaken it.",
          477,
          166,
          [482, 304],
        );
        return;
      }
      const n = k === "complex" ? 5 : k === "bridge" ? 2 : 1;
      const x = 320 - (n - 1) * 51.5,
        y = 182 + sin(t) * 6;
      note(
        k === "block" ? "Virion" : "Antigen",
        k === "block"
          ? "The particle carries exposed sites that antibodies can cover."
          : "The gold sphere represents a molecule recognised by an antibody.",
        x,
        y,
        [163, 302],
      );
      if (k !== "antigen")
        note(
          "Antibody",
          n > 1
            ? "Follow the two arms of the Y. Each can bind an antigen, joining separate molecules into a larger complex."
            : k === "block"
              ? "The Y-shaped antibody covers a binding site. This can interfere with attachment."
              : "The tips of the Y recognise specific sites on an antigen. Binding alone does not prove neutralisation.",
          x + (n > 1 ? 51 : 0),
          y - (n > 1 ? 26 : 75) - 55 * (1 - f),
          [478, 106],
        );
    }

    function eggLabels(k) {
      const parts = {
        shell: [
          "Shell",
          "The outermost layer protects the contents and permits gases to pass through pores.",
          171,
          169,
        ],
        membrane: [
          "Membranes",
          "The thin boundary inside the shell represents the membranes. Different membranes have different functions.",
          181,
          169,
        ],
        fluid: [
          "Amniotic|fluid",
          "The blue space around the embryo contains cushioning fluid. The amnion is the surrounding membrane.",
          234,
          119,
        ],
        embryo: [
          "Embryo",
          "The curled body is the developing bird. It contains several types of living tissue.",
          313,
          127,
        ],
        yolk: ["Yolk", "The lower round mass stores nutrients for the embryo.", 285, 245],
      };
      note(...parts[k]);
      note(...parts[k === "yolk" ? "embryo" : "yolk"]);
    }
    function model(key) {
      const X = 320,
        Y = 163;
      cloud(X, Y, 228, b, 0.36);
      fade(0.2, () => dot(X, Y, 245, null, b, 1, 88));
      const parts = [];
      // Reuse the very same perspective projection as the moving geometry.
      const targets = {};
      function mark(id, [x, y, z]) {
        (targets[id] ??= []).push([X + (x * 730) / (730 - z), Y + (y * 730) / (730 - z), z]);
      }
      function point(v, r, color) {
        const [x, y, z] = rotate(v),
          f = 730 / (730 - z);
        parts.push([z, () => fade(0.7 + z / 370, () => bead(X + x * f, Y + y * f, r * f, color))]);
      }
      function link3(u, v, color, w) {
        const pts = [u, v].map(rotate);
        const z = (pts[0][2] + pts[1][2]) / 2;
        parts.push([
          z,
          () =>
            fade(0.77 + z / 400, () =>
              path(
                pts.map(([x, y, h]) => [X + (x * 730) / (730 - h), Y + (y * 730) / (730 - h)]),
                color,
                w,
              ),
            ),
        ]);
      }
      const ico = ["ico", "adeno"].includes(key);
      if (ico) {
        const verts = mesh.vertices.map((v) => v.map((n) => n * 69));
        const projected = verts.map(rotate);
        mesh.faces.forEach((face) => {
          const centre = face.reduce((s, i) => s.map((x, j) => x + projected[i][j] / 3), [0, 0, 0]);
          const vs = face.map((i) => projected[i].map((v, j) => (expanded ? v * 0.8 + centre[j] * 0.51 : v)));
          const z = vs.reduce((n, v) => n + v[2], 0) / 3;
          mark(
            "face",
            vs.reduce((mid, v) => mid.map((s, j) => s + v[j] / 3), [0, 0, 0]),
          );
          mark("vertex", vs[0]);
          const light = vs.reduce((n, v) => n - v[1] - v[0], 0) / 800;
          const pts = vs.map(([x, y, h]) => [X + (x * 730) / (730 - h), Y + (y * 730) / (730 - h)]);
          parts.push([
            z,
            () => {
              path(pts, null, 0, bg);
              fade(0.33 + light + z / 350, () => path([...pts, pts[0]], ink, 2.2, z > 45 ? a : b));
              fade(0.38, () => path([...pts, pts[0]], ink, 1.4));
              const mid = pts.reduce(([x, y], [u, v]) => [x + u / 3, y + v / 3], [0, 0]);
              fade(0.26, () =>
                path(
                  [...pts, pts[0]].map(([x, y]) => [(mid[0] + x) / 2, (mid[1] + y) / 2]),
                  ink,
                  1.7,
                ),
              );
            },
          ]);
        });
        if (key === "adeno")
          verts.forEach((v) => {
            const end = v.map((n) => n * 1.19);
            mark("fibre", rotate(end));
            link3(v, end, c, 3);
            point(end, 6, c);
          });
      } else if (["helix", "rna", "dna", "circle", "plasmid"].includes(key)) {
        const ring = key === "circle" || key === "plasmid";
        const helix = key === "helix";
        let prev, prev2;
        seq(111, (i) => {
          const h = (i / 110) * tau;
          const line = (phase) =>
            ring
              ? [103 * cos(h), 103 * sin(h), 18 * sin(h * 3 + t) + phase * 4]
              : [
                  cos(h * 3.5 + phase) * (expanded ? 88 : 52),
                  245 * (i / 110 - 0.5),
                  sin(h * 3.5 + phase) * (expanded ? 88 : 52),
                ];
          const v = line(0),
            u = line(PI);
          mark("strand", rotate(v));
          mark("second", rotate(u));
          if (i % 4 === 0) mark("pair", rotate(v.map((n, j) => (n + u[j]) / 2)));
          if (helix) mark("inside", rotate(v.map((n, j) => (j === 1 ? n : n * 0.74))));
          if (prev) link3(prev, v, a, helix ? 6 : 5);
          point(v, helix ? 11 : 4.5, a);
          if (["dna", "plasmid"].includes(key)) {
            if (prev2) link3(prev2, u, e, 5);
            if (i % 4 === 0) link3(v, u, colors[i % 5], 3.5);
          }
          if (helix)
            point(
              v.map((n, j) => (j === 1 ? n : n * 0.74)),
              4,
              c,
            );
          prev = v;
          prev2 = u;
        });
      } else if (
        ["capsule", "wall", "nucleoid", "spore", "negative", "waxy", "brick", "bullet"].includes(key)
      ) {
        // Translucent concentric surfaces allow the internal landmark to remain visible.
        const brick = key === "brick",
          bullet = key === "bullet",
          bacterial = !brick && !bullet;
        const len = brick ? 100 : bullet ? 83 : 96,
          radius = brick ? 78 : bullet ? 64 : 61;
        const axis = ([x, y, z]) => [x * cos(0.31) - y * sin(0.31), x * sin(0.31) + y * cos(0.31), z];
        const surface = (r, col, alpha) => {
          const v = (i, j) => {
            const u = (i / 24) * tau,
              theta = ((j - 5) * PI) / 10;
            let x = (j <= 5 ? -len : len) + r * sin(theta);
            let rad = r * cos(theta);
            if (j === 6) {
              x = len;
              rad = r;
            }
            if (j > 6) {
              x = len + r * sin(theta - PI / 10);
              rad = r * cos(theta - PI / 10);
            }
            if (brick || (bullet && j <= 5)) {
              x = j <= 5 ? -len : len;
              rad = j === 0 || j === 11 ? 0 : r;
            }
            const shape = (n) => (brick ? Math.sign(n) * Math.pow(abs(n), 0.38) : n);
            if (expanded) rad += r > radius ? 48 : 22;
            return rotate(axis([x, rad * shape(cos(u)), rad * shape(sin(u))]));
          };
          seq(24, (i) =>
            seq(11, (j) => {
              if (expanded && i < 10) return;
              const vs = [v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1)];
              mark(r > radius ? "outer" : "surface", vs[0]);
              const z = vs.reduce((s, v) => s + v[2] / 4, 0);
              const pts = vs.map(([x, y, h]) => [X + (x * 730) / (730 - h), Y + (y * 730) / (730 - h)]);
              parts.push([
                z,
                () =>
                  fade(alpha * (0.75 + 0.25 * sin((i * tau) / 24)), () =>
                    path([...pts, pts[0]], col, 1.25, col),
                  ),
              ]);
            }),
          );
        };
        surface(radius, bacterial ? a : e, 0.27);
        if (["capsule", "negative", "waxy"].includes(key)) surface(radius + 17, b, 0.16);
        if (key === "wall" || key === "negative" || key === "waxy") {
          seq(15, (i) =>
            seq(20, (j) => {
              const u = (j * tau) / 20;
              mark("wall", rotate(axis([(i - 7) * 12, cos(u) * 64, sin(u) * 64])));
              point(
                axis([(i - 7) * 12, cos(u) * 64, sin(u) * 64]),
                key === "wall" ? 5 : 3,
                key === "waxy" ? c : e,
              );
            }),
          );
        }
        if (key === "spore") {
          point(axis([54, 0, 0]), 44, c);
          mark("spore", rotate(axis([54, 0, 0])));
        } else {
          let prev;
          seq(130, (i) => {
            const u = i * 0.32;
            const v = axis([(i - 65) * 1.55, cos(u) * (brick ? 22 + 12 * cos(i * 0.052) : 30), sin(u) * 30]);
            if (prev) link3(prev, v, c, 4);
            mark("core", rotate(v));
            prev = v;
          });
          if (bacterial)
            seq(62, (i) => {
              const beadPos = axis([noise(i) * 190 - 95, noise(i + 100) * 72 - 36, noise(i + 200) * 68 - 34]);
              mark("ribosome", rotate(beadPos));
              point(beadPos, 3.5, e);
            });
        }
      } else {
        // Protein studs on a spherical surface, with a cutaway for genome segments.
        const n = key === "two" ? 2 : key === "flu" ? 8 : 0;
        dot(
          X,
          Y,
          110,
          grad(X, Y, 110, [
            [0, b],
            [0.8, bg],
            [1, a],
          ]),
          a,
        );
        seq(120, (i) => {
          const y = 1 - (i + 0.5) / 60,
            r = sqrt(1 - y * y);
          const v = [r * cos(i * 2.4), y, r * sin(i * 2.4)];
          if (rotate(v)[2] < -0.13 || (n && rotate(v)[2] > 0.59)) return;
          const outer = v.map((x) => x * (expanded ? 149 : n === 2 || key === "wheel" ? 110 : 136));
          mark("spike", rotate(outer));
          link3(
            v.map((x) => x * 104),
            outer,
            b,
            3,
          );
          point(outer, 6, i % 4 === 0 ? c : a);
        });
        if (n)
          seq(n, (i) =>
            at(X + (i - (n - 1) / 2) * (n === 2 ? 42 : 18), Y, PI / 2, () => {
              strand(-52 + i * 3, 0, 104 - i * 6, 4, i % 2 ? e : c, i, 5);
              if (n === 2) strand(-52 + i * 3, 7, 104 - i * 6, 4, i ? e : c, i, 3);
            }),
          );
        if (key === "wheel")
          seq(16, (i) =>
            at(X, Y, (i * PI) / 8, () =>
              path(
                [
                  [15, 0],
                  [90, 0],
                ],
                c,
                3,
              ),
            ),
          );
      }
      parts.sort((a, b) => a[0] - b[0]).forEach((x) => x[1]());
      modelLabels(key, targets);
    }

    function microbe(x, y, r, color, rot = 0) {
      at(x, y, rot, () => {
        pill(
          -r * 2,
          -r,
          4 * r,
          2 * r,
          grad(0, 0, r * 2.2, [
            [0, color],
            [0.83, color],
            [1, bg],
          ]),
          color,
        );
        fade(0.58, () =>
          path(
            [
              [-r, -r * 0.43],
              [r * 0.65, -r * 0.43],
            ],
            ink,
            max(1, r / 5),
          ),
        );
        fade(0.42, () => seq(5, (i) => dot((i - 2) * 0.55 * r, sin(i * 4) * r * 0.42, r * 0.12, bg)));
      });
    }
    function scope(k) {
      const zoom = k === "zoom" ? 1 + smooth(p) * 1.8 : 1;
      const count = ["count", "viable"].includes(k);
      const field = [
        "purple",
        "pink",
        "gram",
        "acid",
        "blue",
        "mixedAcid",
        "club",
        "chain",
        "cluster",
      ].includes(k);
      const dark = b;
      const violet = e,
        pink = d;
      const paper = bg;
      const cx = 320,
        cy = 166;
      orbit(cx, cy, 143, a);
      save(() => {
        dot(cx, cy, 139, ["negative", "dark", "glow"].includes(k) ? ink : paper);
        g.clip();
        g.translate(cx, cy);
        g.scale(zoom, zoom);
        if (k === "coccusWall") {
          const r = 60 + smooth(p) * 5;
          dot(0, 0, r + 21, null, e, 34);
          dot(0, 0, r, null, a, 5);
          strand(-36, 0, 72, 13, c);
        } else if (k === "resolve") {
          const span = 35;
          save(() => {
            g.filter = "blur(" + (1 - smooth(p)) * 32 + "px)";
            [-1, 1].forEach((i) => bead(i * span, 0, 27, a));
          });
        } else if (k === "divide") {
          const f = smooth(p);
          [-1, 1].forEach((i) =>
            at(i * (30 + 37 * f), 0, 0, () => {
              g.scale(0.75 + 0.25 * f, 1);
              microbe(0, 0, 26, a);
            }),
          );
          fade(1 - f, () => pill(-28, -25, 56, 50, a));
        } else if (k === "measure") {
          microbe(0, -18, 36, b);
          path(
            [
              [-108, 45],
              [108, 45],
            ],
            ink,
          );
          seq(13, (i) =>
            path(
              [
                [i * 18 - 108, 45],
                [i * 18 - 108, i % 2 ? 56 : 64],
              ],
              ink,
            ),
          );
          path(
            [
              [-72, 36],
              [-72, 73],
              [72, 73],
              [72, 36],
            ],
            c,
            3,
          );
        } else if (k === "granuloma") {
          seq(38, (i) => {
            const u = 2.4 * i,
              r = 43 + sqrt(i) * 13;
            bead(r * cos(u), r * sin(u), 17, a);
            dot(r * cos(u) + 3, r * sin(u), 7, e);
          });
          cloud(0, 0, 65, c, 0.85);
        } else if (k === "plaque") {
          seq(81, (i) => {
            const x = ((i % 9) - 4) * 30,
              y = (floor(i / 9) - 4) * 30;
            if (Math.hypot(x, y) > 25 + 55 * p) bead(x, y, 15, a);
          });
        } else if (k === "zone") {
          seq(450, (i) => dot(noise(i) * 288 - 144, noise(i + 718) * 288 - 144, 4, b));
          dot(0, 0, 85, bg, a);
          dot(0, 0, 17, ink);
          path(
            [
              [-85, 0],
              [-85 + 170 * smooth(p), 0],
            ],
            c,
            4,
          );
        } else if (count) {
          seq(10, (i) =>
            bead(((i % 5) - 2) * 45, (floor(i / 5) - 0.5) * 57, 18, k === "viable" && i > 7 ? d : a),
          );
        } else if (k === "cluster" || k === "chain") {
          seq(20, (i) => {
            const chain = k === "chain",
              u = 2.4 * i + t * 0.06;
            const x = chain ? 100 * sin(i * 0.242 - 2.3) : sqrt(i) * 22 * cos(u);
            const y = chain ? i * 10 - 98 : sqrt(i) * 22 * sin(u);
            bead(x, y, chain ? 10 : 17, violet);
          });
        } else if (k === "sheet") {
          seq(49, (i) => {
            const j = floor(i / 7),
              x = ((i % 7) - 3) * 46 + (j % 2) * 23,
              y = (j - 3) * 40;
            path(
              seq(7, (n) => [x + 26 * cos((n * PI) / 3 + PI / 6), y + 26 * sin((n * PI) / 3 + PI / 6)]),
              a,
              2,
              bg,
            );
            bead(x, y, 9, e);
          });
        } else if (k === "branch") {
          function fork(x, y, r, len, n) {
            const X = x + cos(r) * len,
              Y = y + sin(r) * len;
            path(
              [
                [x, y],
                [X, Y],
              ],
              a,
              n + 1,
            );
            if (n > 0) [-1, 1].forEach((h) => fork(X, Y, r + h * 0.63, len * 0.69, n - 1));
          }
          seq(5, (i) => fork(0, 0, t * 0.045 + (i * tau) / 5, 52, 4));
        } else
          seq(k === "single" ? 1 : 23, (i) => {
            const u = i * 2.4,
              rad = sqrt(i) * 30;
            const x = cos(u) * rad + sin(t + i) * 3,
              y = sin(u) * rad + cos(t + i) * 3;
            const r = k === "single" ? 35 : 9 + noise(i) * 3;
            const col =
              k === "pink" || k === "acid" || (k === "mixedAcid" && i % 3 === 0)
                ? pink
                : k === "blue" || k === "mixedAcid"
                  ? dark
                  : field
                    ? violet
                    : i % 2
                      ? a
                      : b;
            at(x, y, u + t * 0.027, () => {
              if (k === "negative") {
                cloud(0, 0, 40, b, 0.8);
                pill(-23, -12, 46, 24, bg, b);
              } else if (k === "glow" || k === "dark") {
                cloud(0, 0, 36, a, 0.9);
                pill(-18, -8, 36, 16, k === "glow" ? bg : ink, bg);
              } else if (k === "spiral" || (k === "mixed" && i % 3 === 1)) strand(-24, 0, 48, 6, c, i, 3);
              else if (["gull", "curved", "club"].includes(k)) {
                path(
                  seq(30, (j) => [j * 1.4 - 20, sin(j * (k === "gull" ? 0.23 : 0.114)) * 9]),
                  col,
                  8,
                );
                if (k === "club") dot(-20, 0, 7, col);
              } else if (
                k === "free" ||
                k === "variable" ||
                (k === "mixed" && i % 3 === 0) ||
                (["gram", "purple", "pink"].includes(k) && i % 2)
              )
                bead(0, 0, k === "variable" ? r + 5 * sin(i) : r, k === "free" ? c : col);
              else if (k === "fibres") dot(0, 0, 32, a, b, 1, 6);
              else {
                const h = k === "short" ? r * 0.72 : r;
                microbe(0, 0, h, k === "gram" ? pink : col);
                if (k === "spore") bead(7, 0, 8, c);
              }
            });
          });
      });
      const names = {
        zone: "Diameter across the clear zone",
        resolve: "Two points • changing clarity",
        measure: "8 scale divisions",
        zoom: zoom.toFixed(1) + "× view",
        count: "10 cells in view",
        viable: "8 viable • 2 nonviable",
        divide: "One parent → two daughters",
        mixed: "Spheres • rods • spirals",
        gram: "Purple and pink",
        spore: "Internal bodies",
        mixedAcid: "Red rods • blue background",
      };
      scopeLabels(k, zoom);
      if (["count", "viable", "zoom", "measure"].includes(k)) label(names[k], 320, 334, a);
    }
    function motion(k) {
      seq(3, (j) => {
        const type = k === "compare" ? ["travel", "jitter", "flow"][j] : k;
        const y = 73 + j * 104;
        fade(0.25, () =>
          path(
            [
              [15, y + 50],
              [625, y + 50],
            ],
            ink,
            1,
          ),
        );
        const count = k === "compare" ? 2 : 1;
        seq(count, (n) => {
          const pos = (f) => {
            const x = 96 + n * 106;
            if (type === "travel") return [x + (300 - j * 46) * f, y + 20 * sin(f * 9 + j + n)];
            if (type === "flow") return [x + 282 * f, y - 12 * f];
            if (type === "jitter") return [290 + n * 120 + sin(f * 68 + j) * 9, y + cos(f * 83 + j) * 10];
            return [x + 90 * j, y];
          };
          const col = [a, c, e][j];
          fade(0.7, () =>
            path(
              seq(90, (i) => pos((p * i) / 89)),
              col,
              3,
            ),
          );
          dot(...pos(0), 6, null, col);
          microbe(...pos(p), 11, col, type === "travel" ? cos(9 * p + j) * 0.64 : 0.25);
        });
        const info = {
          travel: [
            "Travel",
            "The rod changes position relative to the grid. The trail shows where it has been.",
          ],
          jitter: ["Jitter", "The rod vibrates around its starting point. Notice how short the trail stays."],
          flow: ["Drift", "The fluid carries the cells together. Their paths stay parallel."],
          still: ["Fixed", "Use the grid as a reference. The rod stays at its original coordinates."],
        }[type];
        if (k !== "compare" && j !== 1) {
          if (j === 0)
            note(
              "Start",
              "The open circle marks the starting position. Compare it with the rod’s current position.",
              type === "jitter" ? 290 : 96,
              type === "jitter" ? 82 : 73,
              [170, 40],
            );
          return;
        }
        note(
          ...info,
          type === "travel"
            ? 96 + (300 - j * 46) * p
            : type === "flow"
              ? 96 + 282 * p
              : type === "jitter"
                ? 290 + sin(p * 68 + j) * 9
                : 96 + 90 * j,
          type === "travel"
            ? y + 20 * sin(p * 9 + j)
            : type === "jitter"
              ? y + cos(p * 83 + j) * 10
              : type === "flow"
                ? y - 12 * p
                : y,
          [554, y + 30, 154],
        );
      });
    }
    function graph(k) {
      if (k === "fraction" || k === "half" || k === "range") {
        const n = k === "fraction" ? 8 : k === "half" ? 5 : 10;
        seq(10, (i) =>
          bead(73 + i * 55, 158, 21, i < n ? colors[k === "range" ? min(3, floor(i / 3)) : 0] : e),
        );
        note(
          k === "range" ? "Mild" : k === "half" ? "Affected" : "Viable",
          k === "range"
            ? "The left side represents less severe illness. This is a spectrum, not a time axis."
            : k === "half"
              ? "Five of ten example cultures show the measured effect. The unit is a culture, not an individual cell."
              : "Eight turquoise cells out of ten are viable. Count the entire row for the denominator.",
          128,
          158,
          [150, 78],
        );
        note(
          k === "range" ? "Severe" : k === "half" ? "Unaffected" : "Nonviable",
          k === "range"
            ? "The right side represents greater clinical severity. These are different patterns across cases."
            : k === "half"
              ? "The remaining five cultures lack the measured effect in this example."
              : "The two violet cells still belong in the total count.",
          568,
          158,
          [480, 278],
        );
        label(
          k === "fraction"
            ? "8 of 10  =  80%"
            : k === "half"
              ? "50% of cultures"
              : "Mild          →          Severe",
          320,
          264,
        );
        return;
      }
      const growth = ["lag", "log", "flat", "fall"].includes(k);
      const y = (x) =>
        growth
          ? x < 0.2
            ? 0.12
            : x < 0.49
              ? 0.12 + (x - 0.2) * 2.52
              : x < 0.73
                ? 0.85
                : 0.85 - (x - 0.73) * 2.5
          : k === "rise"
            ? 0.1 + x * x * 0.78
            : k === "rebound"
              ? 0.12 + 2.9 * (x - 0.5) ** 2
              : k === "steps"
                ? 0.12 + floor(x * 5) * 0.15
                : k === "immune"
                  ? 0.08 + 0.85 * sin(x * PI) ** 3
                  : 0.88 - 0.74 * x;
      const trace = (fn, x = 0, w = 1) =>
        seq(121, (i) => [72 + (x + (w * i) / 120) * 500, 264 - fn(x + (w * i) / 120) * 199]);
      const line = trace(y);
      path(
        [
          [72, 55],
          [72, 264],
          [583, 264],
        ],
        ink,
        2,
      );
      fade(0.21, () => path(line, b, 4));
      fade(0.14, () => path([...line, [572, 264], [72, 264]], null, 0, b));
      const [start, end] = { lag: [0, 0.2], log: [0.2, 0.49], flat: [0.49, 0.73], fall: [0.73, 1] }[k] || [
        0, 1,
      ];
      const f = start + (end - start) * p;
      path(trace(y, 0, start), b, 4);
      path(trace(y, start, f - start), a, 6);
      if (k === "immune") {
        path(
          trace((x) => 0.1 + 0.65 * smooth((x - 0.35) * 3)),
          c,
          4,
        );
        label("Agent signal", 164, 44, a);
      } else
        label(
          growth
            ? "Log viable count"
            : {
                rise: "Occurrence",
                rebound: "Occurrence",
                steps: "Passage number",
                falling: "Division potential",
              }[k],
          209,
          38,
          b,
        );
      const x = 72 + f * 500,
        h = 264 - y(f) * 199;
      dot(x, h, 18, null, c);
      bead(x, h, 9, c);
      label("Time →", 501, 306);
      note(
        growth ? { lag: "Lag", log: "Log phase", flat: "Plateau", fall: "Decline" }[k] : "Current point",
        {
          lag: "The point moves right but barely rises. Cells are adjusting while numbers stay nearly level.",
          log: "The straight climb on this logarithmic axis means repeated doubling, not equal additions.",
          flat: "A horizontal segment means no net change. New cells can still replace cells that die.",
          fall: "The line slopes down as deaths outnumber divisions.",
          rise: "The upward slope represents increasing occurrence over time.",
          rebound: "Trace the fall and return. A disease that had declined can become common again.",
          steps: "Each jump counts a transfer, not a round of cell division.",
          falling: "The downward slope represents declining capacity for further division.",
          immune:
            "The turquoise signal represents material from the agent. Its peak can come before the antibody response.",
        }[k],
        x,
        h,
        [162, 349, 196],
      );
      if (k === "immune")
        note(
          "Antibodies",
          "The later amber curve shows one possible immune response. Timing differs across infections.",
          478,
          115,
          [404, 54, 183],
        );
    }

    // Side profiles share a body coordinate system so the magnified organ stays anchored.
    const profiles = {
      cow: "M30 92L51 83L62 57L53 42L75 50L89 43L100 19L104 49L128 51L162 72Q203 83 266 69Q324 60 334 87L344 166L337 181L324 108L309 164L314 229L292 229L280 184L270 162Q217 185 151 163L139 230L116 230L116 153L94 108L50 120L29 110Z",
      sheep:
        "M32 105L64 65L51 50L88 57Q112 26 142 63Q173 42 200 65Q233 40 255 61Q310 43 319 86Q348 115 314 141L303 159L308 225H289L275 168Q245 190 214 173Q187 191 158 166L144 225H124L121 155Q96 144 98 111L60 130Z",
      pig: "M21 124L48 119L78 86L65 56L108 76Q196 36 287 73Q340 96 305 167L299 216H279L267 177Q198 202 143 177L131 216H111L101 173L27 156Z",
      horse:
        "M25 106L56 51L57 21L75 40L91 15L91 42Q147 44 170 86Q208 103 257 86Q306 68 329 95Q351 137 343 199L322 152L311 119L294 167L307 232H282L266 167Q207 182 156 159L136 232H114L123 138L105 88L49 130L28 124Z",
      dog: "M19 96L49 83L67 48L111 52L148 92L255 103Q301 105 324 49Q350 116 298 127L281 168L301 222H277L251 169L232 149Q192 170 141 163L124 222H98L112 201L108 147L82 110L36 119Z M81 55L105 100L118 61",
      cat: "M42 80L53 36L78 55L109 28L113 75L138 100Q247 65 279 106Q318 122 310 58Q304 18 335 19Q318 30 329 67Q346 125 295 134L275 183L289 220H262L235 160Q187 182 132 157L120 220H97L100 142L78 118L52 108Z",
      bird: "M25 78L52 62Q60 29 93 45Q115 57 120 93Q154 134 216 107L295 56L278 102L330 87L270 151Q241 202 182 192L194 230H161L173 221L164 192Q104 185 90 130L66 87Z",
    };
    const sites = {
      gut: [222, 143, "Intestine"],
      brain: [79, 60, "Nervous system"],
      skin: [217, 83, "Skin"],
      lung: [152, 115, "Airways"],
      udder: [262, 174, "Udder"],
      rings: [121, 98, "Lymphoid tissue"],
      heart: [154, 142, "Heart"],
      drop: [226, 124, "Fluid balance"],
      blood: [177, 124, "Blood"],
      liver: [185, 132, "Liver"],
      muscle: [280, 121, "Muscle"],
      bone: [76, 107, "Bone"],
      ear: [99, 59, "Ear"],
      eye: [68, 77, "Eye"],
      diamond: [222, 112, "Skin vessels"],
      mouth: [48, 104, "Mouth"],
      hoof: [129, 217, "Foot"],
      paw: [119, 213, "Paw"],
      wave: [56, 85, "Nose"],
      wall: [190, 118, "Vessels"],
      tree: [236, 136, "Reproduction"],
      net: [205, 114, "Host network"],
      shield: [196, 119, "Immunity"],
    };
    function host(key) {
      const [species, organ] = key.split(",");
      const name = {
        cow: "Cattle",
        pig: "Pig",
        sheep: "Small ruminant",
        horse: "Horse",
        cat: "Cat",
        bird: "Poultry",
        dog: "Dog",
      }[species];
      const [x, y, site] =
        {
          urinary: [236, 115, "Urinary tract"],
          nerve: [183, 185, "Peripheral nerves"],
          bursa: [244, 151, "Bursa"],
          wall: [180, 130, topic[1] === "Glaesserella parasuis" ? "Serosal surfaces" : "Vessels"],
          wave: [68, 103, "Upper airway"],
          paw: [116, 186, "Limb"],
        }[organ] || sites[organ];
      const local = !["net", "shield", "tree", "blood", "drop", "wall", "rings", "heart"].includes(organ);
      const profile = (paths["host" + species] ??= new Path2D(profiles[species]));
      const f = smooth(p * 3);
      const pulse = sin(t * 4);
      at(4, 35, 0, () => {
        cloud(186, 128, 212, b, 0.47);
        fade(0.24, () => dot(198, 234, 154, b, null, 0, 9));
        save(() => {
          const gr = g.createLinearGradient(40, 0, 270, 240);
          gr.addColorStop(0, a);
          gr.addColorStop(0.62, b);
          gr.addColorStop(1, e);
          fade(0.24, () => {
            g.fillStyle = gr;
            g.fill(profile);
          });
          g.strokeStyle = gr;
          g.lineWidth = 3;
          g.stroke(profile);
          g.clip(profile);
          seq(40, (i) =>
            fade(0.14, () =>
              path(
                [
                  [i * 10, 0],
                  [i * 10 - 52, 247],
                ],
                a,
                1,
              ),
            ),
          );
          fade(0.42, () =>
            path(
              [
                [40 + t * 29, 0],
                [40 + t * 29, 250],
              ],
              a,
              4,
            ),
          );
          bead(71, species === "pig" ? 111 : species === "bird" ? 65 : 77, 4, ink);
          if (local) cloud(x, y, 50, c, 0.85);
        });
        if (local) {
          dot(x, y, 14 + 3 * pulse, null, c, 2);
          bead(x, y, 7, c);
        }
      });
      const p0 = local ? [x + 4, y + 35] : [347, 155],
        p1 = [363, 119],
        p2 = [409, 119];
      path([p0, p1, p2], c, 2);
      const seg = f < 0.75 ? [p0, p1, f / 0.75] : [p1, p2, (f - 0.75) * 4];
      bead(...seg[0].map((v, i) => v + (seg[1][i] - v) * seg[2]), 5, ink);
      const r = 83 + 5 * f;
      dot(502, 158, r, bg);
      orbit(502, 158, r, a);
      cloud(502, 158, r, a);
      glyph({ urinary: "drop", nerve: "wave", bursa: "shield" }[organ] || organ, 502, 158, 119 + pulse * 3);
      note(
        name,
        topic[1] + " · " + topic[2] + ". This animal illustrates the association in this scene.",
        161,
        210,
        [155, 342, 244],
      );
      note(site, topic[3], 502, 221, [489, 342, 259]);
    }
    function map(key) {
      if (topic[1] === "Pasteur") {
        // Air can pass the curve while particles settle at its low point.
        const tube = new Path2D("M222 174V94 C222 6 313 23 325 100 S398 182 447 77");
        g.lineCap = "butt";
        g.strokeStyle = b;
        g.lineWidth = 41;
        g.stroke(tube);
        g.strokeStyle = bg;
        g.lineWidth = 36;
        g.stroke(tube);
        const flask = new Path2D("M202 157L202 179Q94 308 221 308Q350 308 242 179V157");
        g.strokeStyle = b;
        g.lineWidth = 3;
        g.stroke(flask);
        g.fillStyle = bg;
        g.fill(flask);
        fade(0.38, () => {
          g.fillStyle = c;
          g.fill(new Path2D("M168 247Q216 236 276 247Q297 304 221 304Q147 304 168 247"));
        });
        save(() => {
          g.setLineDash([6, 10]);
          g.lineDashOffset = t * 22;
          g.strokeStyle = a;
          g.stroke(tube);
        });
        seq(7, (i) => bead(365 + i * 5, 162 + sin(i) * 3, 3, d));
        note("Air", topic[5][2], 251, 49, [88, 59, 140]);
        note("Dust", topic[5][1], 381, 162, [522, 247, 152]);
        note(
          "Broth",
          "The liquid remained clear while the dust stayed in the bend. This separated the effect of air from the effect of contamination.",
          223,
          273,
          [109, 335, 145],
        );
        return;
      }
      const keys = key.split(",");
      const width = keys.length === 2 ? 295 : 211;
      const pos = (i) => 320 + width * (i - (keys.length - 1) / 2);
      keys.forEach((k, i) => {
        const x = pos(i);
        if (i) {
          fade(0.4, () =>
            path(
              [
                [x - width + 70, 163],
                [x - 70, 163],
              ],
              a,
              2,
            ),
          );
        }
        const highlighted = selected < 0 ? min(keys.length - 1, floor(p * keys.length)) : selected;
        cloud(x, 163, 111, colors[i], highlighted === i ? 0.22 : 0.06);
        dot(x, 163, 66, null, colors[i], highlighted === i ? 4 : 1.5);
        glyph(k, x, 163, 89, colors[i]);
        note(topic[4][i], topic[5][i], x, 222, [x, 335, keys.length === 2 ? 246 : 198]);
      });
    }
    function virion(x, y, r) {
      dot(x, y, r, bg, b, 3);
      seq(10, (i) => {
        const h = (i * tau) / 10 + t * 0.16;
        bead(x + r * cos(h), y + r * sin(h), r * 0.2, a);
      });
      strand(x - r * 0.6, y, r * 1.2, r * 0.28, c, 1, 2);
    }
    function cellView(k) {
      const f = smooth(p),
        cx = 317,
        cy = 168;
      function membrane(x, y, r, nucleus = true) {
        cloud(x, y, r * 1.2, b, 0.46);
        const line = seq(81, (i) => {
          const h = (i * PI) / 40,
            w = r * (1 + 0.045 * sin(h * 5 + t * 1.7) + 0.03 * sin(h * 3 - t));
          return [x + cos(h) * w, y + sin(h) * w];
        });
        path(line, a, 3);
        fade(0.16, () => path(line, null, 0, b));
        seq(40, (i) => dot(...line[i * 2], 2.7, a));
        if (nucleus) bead(x - r * 0.29, y + r * 0.08, r * 0.29, e);
      }
      if (["attach", "barrier"].includes(k)) {
        seq(8, (i) => {
          const x = 47 + i * 78;
          pill(x - 37, 176, 73, 140, bg, b);
          bead(x, 255, 20, e);
          seq(7, (j) =>
            path(
              [
                [x - 30 + j * 10, 177],
                [x - 30 + j * 10 + sin(t * 4 + j * 0.2) * 9, 151],
              ],
              a,
              3,
            ),
          );
        });
        if (topic[0] === "cell:attach" && topic[1] === "Tropism") virion(315, 57 + f * 67, 23);
        else microbe(315, 57 + f * (k === "attach" ? 74 : 177), 18, c, 0.14);
        label(k === "attach" ? "Surface contact" : "Epithelial boundary", 320, 330);
        return;
      }
      if (k === "fusion" || k === "growth") {
        const fusion = k === "fusion";
        const h = fusion ? 1 - f : f;
        if (h < 0.5) membrane(cx, cy, 112, false);
        else [-1, 1].forEach((i) => membrane(cx + i * (55 + h * 46), cy, 76, false));
        [-1, 1].forEach((i) => bead(cx + i * (38 + h * 62), cy, 28, e));
        label(fusion ? "Separate cells → shared cytoplasm" : "One cell → two cells", 320, 327);
        return;
      }
      const radius = 115 + (k === "osmosis" ? sin(p * tau) * 32 : 0);
      if (k === "regress") {
        seq(12, (i) => pill(36 + i * 48, 148 + f * 77 - 50 * sin((i * PI) / 11) * (1 - f), 47, 123, a, b));
      } else if (k === "round") {
        seq(5, (i) => {
          const x = 90 + i * 115,
            y = 167 + sin(i) * 38;
          dot(x, y, 54 - 15 * f, bg, a, 3, 87 - 48 * f);
          bead(x, y, 20, e);
        });
      } else if (k === "lysis") {
        fade(1 - f, () => membrane(cx, cy, 115));
        seq(34, (i) => {
          const u = (i * tau) / 34;
          dot(cx + cos(u) * (115 + f * noise(i) * 113), cy + sin(u) * (115 + f * noise(i) * 65), 5, a);
        });
        seq(16, (i) => bead(cx + cos(i) * (46 + f * 145), cy + sin(i) * (42 + f * 102), 8, e));
      } else {
        membrane(cx, cy, radius);
        if (k === "entry") virion(78 + f * 162, 130, 24);
        if (k === "open") {
          fade(1 - f, () => virion(327, 116, 28));
          strand(296, 116, 60 + f * 42, 13, c);
        }
        if (["make", "assemble", "exit"].includes(k))
          seq(5, (i) => {
            const x = 356 + sin(i * 2.4) * 25,
              y = 102 + i * 34;
            if (k === "make" || (k === "assemble" && f < 0.5)) {
              if (i <= p * 6 || k === "assemble") {
                strand(x - 18, y, 36, 6, c, i, 2);
                bead(x + 24, y, 6, a);
              }
            } else virion(x + (k === "exit" ? f * (135 + i * 12) : 0), y, 13);
          });
        if (["eb", "rb", "inclusion", "holes", "nuclearBody"].includes(k)) {
          const nuclear = k === "nuclearBody";
          const x = nuclear ? 284 : 359,
            y = nuclear ? 179 : 157;
          if (!nuclear && k !== "holes") dot(x, y, 57, bg, b);
          seq(k === "eb" ? 3 : k === "rb" ? 2 + floor(f * 6) : 11, (i) => {
            const r = sqrt(i) * (nuclear ? 7 : k === "holes" ? 30 : 14);
            bead(
              x + r * cos(i * 2.4),
              y + r * sin(i * 2.4),
              k === "eb" || nuclear ? 4 : k === "rb" ? 11 : 7,
              k === "holes" ? bg : c,
            );
          });
        }
        if (k === "nucleus") strand(258, 179, 51, 10, c);
        if (k === "ice")
          seq(13, (i) => glyph("burst", cx + cos(i * 3) * 92, cy + sin(i * 3) * 92, 27 + f * 29));
        if (k === "sleep" && topic[1] === "Latency") strand(260, 178, 48, 8, c);
      }
    }

    function blood(k) {
      const f = smooth(p);
      if (["mat", "button", "plain"].includes(k)) {
        dot(320, 160, 132, bg, b, 3);
        orbit(320, 160, 136, b);
        seq(106, (i) => {
          const r = sqrt(i) * (k === "button" ? 11 - 8 * f : 11);
          const x = 320 + r * cos(i * 2.4),
            y = 160 + r * sin(i * 2.4);
          if (k === "mat" && i > 7)
            path(
              [
                [x, y],
                [320 + sqrt(i - 8) * 11 * cos((i - 8) * 2.4), 160 + sqrt(i - 8) * 11 * sin((i - 8) * 2.4)],
              ],
              c,
              2,
            );
          dot(x, y, 8, d, null, 0, 6);
        });
      } else {
        [73, 258].forEach((y) =>
          seq(11, (i) => {
            if (k === "leak" && i === 5) return;
            pill(i * 61, y, 58, 29, bg, d);
            dot(i * 61 + 29, y + 14, 8, d, null, 0, 4);
          }),
        );
        seq(22, (i) => {
          if (k === "loss" && i < 17 * f) return;
          const x = ((noise(i) * 670 + t * 33) % 695) - 26,
            y = 126 + noise(i + 60) * 108;
          at(x, y, sin(i + t * 0.4), () => {
            dot(0, 0, 25, d, null, 0, 15);
            fade(0.5, () => dot(0, 0, 13, bg, null, 0, 7));
            if (k === "inside") bead(17, 0, 5, e);
          });
        });
        if (k === "leak") seq(8, (i) => bead(333 + 12 * sin(i), 231 + ((i / 8 + t * 0.27) % 1) * 114, 5, b));
        if (["rod", "virus", "dots"].includes(k))
          seq(10, (i) => {
            const x = (i * 79 + t * 40) % 650,
              y = 128 + noise(i) * 114;
            if (k === "rod") microbe(x, y, 8, a, i + t * 0.4);
            else if (k === "virus") virion(x, y, 11);
            else bead(x, y, 5, c);
          });
        if (k === "injury") cloud(340, 86, 93, d, 0.9);
        if (k === "whiteLoss")
          seq(8, (i) => {
            if (i > f * 6) bead((77 * i + t * 26) % 640, 142 + sin(i) * 33, 15, e);
          });
      }
      bloodLabels(k);
    }
    function immune(k) {
      const f = smooth(p);
      if (k === "loss") {
        seq(25, (i) => {
          fade(i / 25 + 0.92 - f, () => bead(112 + (i % 5) * 54, 70 + floor(i / 5) * 51, 20, a));
        });
        glyph("shield", 477, 166, 127, b);
      } else {
        const n = k === "complex" ? 5 : k === "bridge" ? 2 : 1;
        seq(n, (i) => {
          const x = 320 + (i - (n - 1) / 2) * 103;
          const y = 182 + sin(i * 3 + t) * 6;
          if (k === "block") virion(x, y, 52);
          else bead(x, y, n > 1 ? 33 : 57, c);
          if (k !== "antigen" && (i < n - 1 || n === 1)) {
            at(x + (n > 1 ? 51 : 0), y - (n > 1 ? 26 : 75) - 55 * (1 - f), PI, () =>
              glyph("antibody", 0, 0, n > 1 ? 99 : 78, a),
            );
          }
        });
      }
      immuneLabels(k);
    }
    function genes(k) {
      const f = smooth(p);
      if (k === "swap") {
        [0, 1].forEach((row) =>
          seq(8, (i) => {
            const x = 127 + i * 55;
            const y = 106 + (row + (i === 2 || i === 5 ? (1 - 2 * row) * f : 0)) * 137;
            at(x, y, PI / 2, () => strand(-35, 0, 70, 5, row ? e : a, i, 7));
          }),
        );
      } else if (k === "coat") {
        virion(320, 175, 80);
        seq(10, (i) =>
          bead(
            320 + 80 * cos((i * tau) / 10 + t * 0.16),
            175 + 80 * sin((i * tau) / 10 + t * 0.16),
            16,
            i < 10 * f ? e : a,
          ),
        );
      } else if (k === "fold") {
        path(
          seq(140, (i) => [96 + i * 3.2, 159 + sin(i * 0.32) * (38 + 22 * f) + f * 29 * cos(i * 0.76)]),
          a,
          7,
        );
      } else if (k === "reverse") {
        strand(144, 87, 355, 22, a);
        fade(f, () => {
          strand(144, 216, 355, 22, e);
          strand(144, 216, 355, 22, c, PI);
        });
      } else {
        seq(k === "cross" ? 2 : 1, (j) =>
          seq(17, (i) => {
            let y = 157 + sin(i * 0.76 + t * 0.34) * 27;
            if (k === "cross") y += (j + (i > 8 ? (1 - 2 * j) * f : 0)) * 117 - 53;
            if (k === "break" && i > 8) y += f * 71;
            bead(90 + i * 29, y, 13, j ? e : k === "drift" && i % 5 === 0 && i < 17 * f ? c : a);
          }),
        );
      }
      geneLabels(k);
    }
    function egg(k) {
      const x = 285,
        y = 169;
      dot(x, y, 114, bg, k === "shell" ? c : ink, 6, 147);
      dot(x, y, 104, null, k === "membrane" ? c : b, 4, 135);
      dot(x, 222, 68, k === "yolk" ? c : e);
      fade(0.78, () => dot(x, 128, 73, k === "fluid" ? b : bg, a, 2, 65));
      at(x, 127, sin(t) * 0.05, () => {
        path(
          seq(41, (i) => [28 * cos(i / 8), 32 * sin(i / 8)]),
          k === "embryo" ? c : d,
          21,
        );
        dot(29, 0, 22, k === "embryo" ? c : d);
        bead(35, -4, 7, bg);
      });
      eggLabels(k);
    }
    // Compare drawings in fixed positions. A change of focus never implies
    // that the object on the left biologically turns into the other one.
    function duo(key, previewOnly) {
      const names = {
        trace:"Trace", cigar:"Elongated yeast", sheet:"Support", unfolded:"Unfolded chain",
        cell:"Cell", wall:"Cell wall", membrane:"Membrane", yeast:"Yeast", bud:"Daughter bud",
        hypha:"Septate hypha", net:"Network", fork:"Branch", brush:"Brush", dots:"Particles",
        sac:"Sporangium", pair:"Two partners", split:"Separation", pseudo:"Pinched joins",
        mouth:"Mouth", capsule:"Capsule", paw:"Animal", nose:"Nose", brain:"Brain", head:"Vesicle and spores",
        bird:"Bird", lung:"Lungs", grain:"Feed", liver:"Liver", skin:"Skin", hair:"Hair",
        spindle:"Spindle", tube:"Slender spore", outside:"Outside shaft", inside:"Inside shaft",
        peanut:"Peanut shape", ear:"Ear", tiny:"Inside cell", wide:"Broad base", wheel:"Many buds",
        sphere:"Endospores", polyp:"Polyp", rod:"Rod shape", chain:"Linked group", person:"Human",
        broad:"Broad hypha", roots:"Opposite", offset:"Between", blood:"Blood", cluster:"Aggregate",
        cow:"Cattle", udder:"Udder", drop:"Fluid", placenta:"Placenta", kidney:"Kidney", pig:"Pig",
        dna:"DNA", blocks:"Segments", mixed:"Combined", link:"Link", ring:"Ring", rna:"Single strand",
        protein:"Protein", rings:"Multiple rings", phage:"Phage", target:"Target", lens:"Examine",
        bands:"Bands", match:"Paired strands", antibody:"Antibody", curve:"Signal", glow:"Detection",
        gap:"Gap", stack:"Collection", shield:"Protection", paper:"Record", pen:"Author",
        heart:"Heart", engulf:"Engulfment", clone:"Related cells", bone:"Bone", bursa:"Bursa",
        thymus:"Thymus", node:"Lymph node", gut:"Intestine", clock:"Time", burst:"Activation",
        talk:"Cell signals", repeat:"Repeating units", bcr:"B-cell receptor", broken:"Damage",
        fab:"Binding arms", fc:"Fc stem", pentamer:"Five units", dimer:"Two units", mast:"Mast cell",
        mhc1:"MHC I", cd8:"CD8 cell", mhc2:"MHC II", cd4:"CD4 cell", tcr:"T-cell receptor",
        loop:"Loop", pore:"Pore", virus:"Virus", moon:"Inactive", worm:"Worm", eye:"Appearance",
        scale:"Measure", wave:"Wave", out:"Direction", muscle:"Muscle", mat:"Diffuse mat", button:"Button",
        fused:"Fused line", cross:"Crossing lines", spur:"Spur", sandwich:"Bound antigen"
      };
      const focus = selected < 0 ? Number(p >= 0.45) : selected;
      key.split(" ").forEach((k,i) => {
        const x = i ? 475 : 165;
        const color = i ? c : a;
        const active = focus === i;
        cloud(x,150,149,color,active ? 0.26 : 0.06);
        if (!previewOnly) dot(x,150,113,null,color,active ? 4 : 1);
        glyph(k,x,150,previewOnly ? 260 : 198,i ? b : a);
        note(names[k],topic[3],x,263,[320+(x-320)*sceneScale,350,248]);
      });
    }
    const draw = { duo, model, scope, motion, graph, host, map, cell: cellView, blood, immune, genes, egg };
    const source = document.createElement("canvas");
    return function render(item, fraction, spin, pitch, lens, spread, focus, previewOnly = false) {
      selected = focus;
      notes = [];
      expanded = spread;
      topic = item;
      p = fraction;
      t = p * 12;
      angle = spin + t * 0.42;
      tilt = pitch + 0.24 * sin(t * 0.5);
      const [type, key] = topic[0].split(":");
      const scale = canvas.width / 640;
      g.setTransform(scale, 0, 0, scale, 0, 0);
      g.lineJoin = g.lineCap = "round";
      g.fillStyle = bg;
      g.fillRect(0, 0, 640, 420);
      cloud(315, 210, 372, b, 0.07);
      fade(0.13, () => seq(25, (i) => seq(16, (j) => dot(i * 27, j * 27, 1.3, b))));
      sceneScale = { duo:previewOnly ? 1.02 : .86, host: 1, map: 1, graph: 0.91, motion: 0.94, model: 0.84, scope: 0.93 }[type] || 0.86;
      save(() => {
        g.translate(320, 210);
        g.scale(sceneScale, sceneScale);
        g.translate(-320, -180);
        draw[type](key, previewOnly);
        if (type === "cell") cellLabels(key);
        if (type === "immune") immuneLabels(key);
      });
      if (lens) {
        if (source.width !== canvas.width) {
          source.width = canvas.width;
          source.height = canvas.height;
        }
        source.getContext("2d").drawImage(canvas, 0, 0);
        const [x, y] = lens;
        save(() => {
          dot(x, y, 84, null, c, 6);
          g.clip();
          g.translate(-x, -y);
          g.scale(2, 2);
          g.drawImage(source, 0, 0, 640, 420);
        });
      }
      if (!previewOnly) annotate(lens);
      return notes;
    };
  }
  // One visual observation before the terminology. The role of a part is
  // available on demand, without interrupting the student's first viewing.
  function takeaway([scene, name, cue, body, labels]) {
    const [kind, key] = scene.split(":");
    if (scene === "model:helix" && name === "Discovery")
      return "Tobacco mosaic virus has a spiral coat around a single strand of RNA.";
    if (kind === "host") return cue;
    if (kind === "map") return cue;
    return (
      {
        scope: {
          coccusWall: "Zoom in on one round cell. The thick wall sits outside the membrane.",
          mixed: "Compare the outlines. A sphere, a rod and a spiral are three different shapes.",
          zoom: "The rod looks bigger because you zoomed in. The bacterium hasn’t grown.",
          resolve: "Two blurry spots become distinct without moving farther apart.",
          measure: "Count the gaps between the two ends of the rod. There are eight.",
          divide: "Watch the middle narrow. One cell becomes two.",
          negative: "Follow the clear outline. The background carries the colour.",
          gram: "Read colour and shape separately. A rod can also stain purple.",
          spore: "The small oval sits inside the rod. A capsule would wrap around it.",
          cluster: "Look for a bunch of round cells, like grapes.",
          chain: "Follow the row of round cells, like beads on a string.",
          zone: "The line runs through the centre from one edge to the other.",
          plaque: "A local gap appears in a layer of cells.",
          viable: "Eight of the ten cells are alive. The other two still count in the total.",
          sheet: "Follow the shared edges to see how tightly the cells cover the surface.",
          acid: "The rods retain their pink colour.",
          mixedAcid: "Find the pink rods against the blue material.",
          dark: "The edges shine while the background stays dark.",
          glow: "The fluorescent signal makes selected structures stand out.",
          branch: "Trace a filament until it forks.",
          variable: "Compare the outlines. Cells in the same group can look different.",
        },
        model: {
          capsule: "Trace the outer halo. The capsule wraps around the cell wall.",
          wall: "Follow the thick supporting layer outside the membrane.",
          negative: "Find the thin wall between the inner and outer membranes.",
          nucleoid: "The gold DNA coil has no nuclear membrane around it.",
          spore: "One dormant body forms inside one cell. The cell count hasn’t doubled.",
          waxy: "The waxy outer layer helps explain why the stain stays in the cell.",
          ico: "Five triangular faces meet at each corner. Rotate to find another corner.",
          adeno: "Look at the corners. A fibre sticks out from each one.",
          helix: "The protein coat follows the RNA in a spiral.",
          flu: "Count eight separate RNA segments inside one particle.",
          two: "Two pairs of lines represent two double-stranded RNA segments.",
          envelope: "The spikes project outwards from a lipid envelope.",
          dna: "Trace the two strands. The rungs connect complementary bases.",
          rna: "Follow one strand along the coil. The bends are part of the same chain.",
          plasmid: "Follow the loop back to its start. This DNA is separate from the chromosome.",
          circle: "One continuous strand of DNA closes into a loop.",
          wheel: "The rim and spokes give the particle its wheel-like appearance.",
          brick: "The block-like outline is a clue to the complex shape of poxviruses.",
          bullet: "Compare the ends. One end is rounded and the other is flat.",
        },
        graph: {
          lag: "Time passes, but the viable count barely changes.",
          log: "On a log scale, a straight climb means repeated doubling.",
          flat: "The count stays level when divisions balance deaths.",
          fall: "The line slopes down because deaths outnumber divisions.",
          rise: "Read from left to right. Occurrence is increasing.",
          rebound: "Follow the dip and return. This is re-emergence.",
          immune: "The agent signal and the antibody response can peak at different times.",
          steps: "Each step represents another transfer, not another cell division.",
          range: "Read left to right as a range of severity, not a timeline.",
          half: "Five out of ten cultures are affected. Count cultures, not cells.",
          fraction: "Eight highlighted cells out of ten give 80%.",
          falling: "Over time, these cells lose the ability to keep dividing.",
        },
        motion: {
          still: "Use the grid as a reference. These rods stay in place.",
          travel: "The trail gets longer. Each cell moves relative to its neighbours.",
          jitter: "The rods shake but stay close to where they started.",
          flow: "All the rods drift together because the fluid is moving.",
          compare:
            "Compare the trails. Travel changes position, jitter stays local and drift carries neighbours together.",
        },
        cell: {
          entry: "Follow the virus from outside the cell to the inside.",
          open: "The coat opens, exposing the gold strand inside.",
          make: "The cell makes separate copies of the genome and protein parts.",
          assemble: "The separate parts come together as complete particles.",
          exit: "Follow the complete particles across the cell boundary.",
          fusion: "Two cells join. Both nuclei remain inside one shared boundary.",
          growth: "One cell divides into two. The number of cells increases.",
          round: "The same cells become rounder as their long edges draw inward.",
          lysis: "The outer boundary breaks. The contents spread beyond it.",
          inclusion: "The cluster inside the cell is separate from the violet nucleus.",
          nuclearBody: "Find the small dots inside the violet nucleus.",
          eb: "Look for the tiny compact forms inside the inclusion.",
          rb: "Count the larger bodies as they multiply inside the inclusion.",
          attach: "The particle reaches the surface and stays attached.",
          barrier: "Watch the rod move past the protective lining.",
          nucleus: "The gold RNA appears inside the violet nucleus.",
          ice: "Look where the crystals meet the membrane.",
          osmosis: "Water entering enlarges the cell. Water leaving shrinks it.",
          regress: "The raised tissue flattens as the growth regresses.",
          holes: "The dark spaces give the tissue a sponge-like appearance.",
        },
        genes: {
          swap: "Follow the colours. Whole segments change groups without being cut.",
          cross: "Only part of each sequence changes origin.",
          drift: "A few positions change colour. Most of the sequence stays the same.",
          coat: "The coat changes colour while the genome inside stays the same.",
          reverse: "RNA is the starting message. DNA is the copy.",
          fold: "It’s the same protein chain, folded into a different shape.",
          break: "One continuous chain becomes separate fragments.",
        },
        immune: {
          bind: "The tips of the Y-shaped antibody recognise an antigen.",
          block: "The antibody covers a site the particle would otherwise use to bind.",
          bridge: "Two arms of one antibody can link separate antigens.",
          complex: "Several bridges join many molecules into a network.",
          loss: "As immune cells disappear, protection weakens.",
          antigen: "The gold sphere represents the target an antibody recognises.",
        },
        blood: {
          mat: "Linked red cells spread out into a mat.",
          button: "Unlinked red cells settle into a compact button.",
          plain: "Follow the separate red cells before any linking occurs.",
          rod: "Look for turquoise rods moving between the pink red cells.",
          dots: "The yellow dots are circulating toxins, not whole bacteria.",
          virus: "Viral particles travel in the blood between red cells.",
          leak: "Fluid escapes through the vessel wall and collects outside it.",
          inside: "The violet spot is inside the red cell, close to its edge.",
          whiteLoss: "The white cells decline while red cells remain visible.",
          loss: "Fewer red cells remain available to carry oxygen.",
        },
      }[kind]?.[key] || cue
    );
  }
  window.mountVisualReview = function (root, jump, id) {
    const [title, ...story] = window.visualReviews[id];
    root.innerHTML = `
      <header><h2 tabindex="-1"></h2><div class="vr-watch"></div></header>
      <div class="vr-pair">
      <figure hidden><canvas width="1280" height="840"></canvas><figcaption></figcaption></figure>
      <div class="vr-stage">
        <canvas width="1280" height="840" tabindex="0" role="img"></canvas>
        <div class="vr-labels"></div>
        <button class="vr-cut" type="button" aria-pressed="false">Expand</button>
        <button class="vr-lens" type="button" aria-pressed="false" title="Magnify the diagram">⊕ Lens</button>
      </div>
      </div>
      <div class="vr-note" aria-live="polite">
        <h3></h3><p></p>
      </div>
      <div class="vr-tools">
        <button class="vr-play" type="button">▶ Play</button>
        <input type="range" aria-label="Story position in seconds" min="0" max="60" step=".05" value="0">
        <output>0:00</output>
        <button type="button" class="vr-pin" aria-pressed="false" title="Keep this picture beside another scene">Compare</button>
      </div>
      <div class="vr-nav">
        <button type="button" class="vr-back" aria-label="Previous scene">‹</button>
        <div class="vr-chapters"></div>
        <button type="button" class="vr-forward" aria-label="Next scene">›</button>
      </div>
      <footer></footer>`;
    const $ = (s) => root.querySelector(s);
    let retell;
    const canvas = $(".vr-stage canvas"),
      play = $(".vr-play"),
      slider = $("input"),
      lensButton = $(".vr-lens");
    $("h2").textContent = title;
    const render = createRenderer(canvas),
      cut = $(".vr-cut");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let time = 0,
      scene = -1,
      spin = 0,
      pitch = 0,
      lens = null,
      drag = null,
      pinned = -1,
      focus = -1,
      labels = [];
    const pin = $(".vr-pin"),
      reference = $("figure");
    let playing = false,
      visible = false,
      last = 0,
      frame = 0,
      preview = !reduced;
    let exploration = null;
    const tabs = story.map((item, i) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.title = item[1];
      tab.innerHTML = "<span>" + String(i + 1).padStart(2, "0") + "</span>";
      tab.setAttribute("aria-label", "Scene " + (i + 1) + " · " + item[1]);
      tab.onclick = () => seek(i * 12);
      $(".vr-chapters").append(tab);
      return tab;
    });
    function hint() {
      if (pinned >= 0) {
        $("footer").textContent =
          "The first picture stays pinned. Pick another scene to compare, or tap Unpin to return.";
        return;
      }
      $("footer").textContent =
        "Tap a label for its role. " +
        (lens
          ? "Drag the lens to inspect a detail."
          : story[scene][0].startsWith("model:")
            ? "Drag to rotate in 3D. Use the lens to zoom in."
            : "Drag across the picture to rewind or advance this scene.") +
        "  ·  Schematic";
    }
    function draw() {
      const i = min(4, floor(time / 12));
      if (scene !== i) {
        scene = i;
        spin = pitch = 0;
        const [, heading, cue, copy] = story[i];
        cut.hidden =
          !story[i][0].startsWith("model:") || ["model:circle", "model:plasmid"].includes(story[i][0]);
        cut.setAttribute("aria-pressed", "false");
        cut.textContent = "Expand";
        focus = -1;
        $(".vr-labels").replaceChildren();
        $(".vr-watch").textContent = takeaway(story[i]);
        tabs.forEach((tab, n) => tab.setAttribute("aria-current", i === n ? "step" : "false"));
        canvas.setAttribute("aria-label", heading + ". " + cue + ". " + copy + " Use arrow keys to explore.");
        hint();
      }
      slider.value = time;
      const clock = time >= 60 ? "1:00" : "0:" + String(floor(time)).padStart(2, "0");
      if ($(".vr-tools output").textContent !== clock) $(".vr-tools output").textContent = clock;
      const notes = render(
        story[scene],
        (time - scene * 12) / 12,
        spin,
        pitch,
        lens,
        cut.getAttribute("aria-pressed") === "true",
        focus,
      );
      labels = notes;
      const buttons = $(".vr-labels");
      if (!buttons.children.length) {
        notes.forEach(({ box: [x, y, w = 182] }, n) => {
          const button = document.createElement("button");
          button.type = "button";
          button.style.left = x / 6.4 + "%";
          button.style.top = y / 4.2 + "%";
          button.style.width = w / 6.4 + "%";
          button.onclick = () => {
            setPlay(false);
            focus = focus === n ? -1 : n;
            draw();
          };
          buttons.append(button);
        });
      }
      notes.forEach((part, n) => {
        const btn = buttons.children[n],
          name = part.name.replaceAll("|", " ");
        if (btn.getAttribute("aria-label") !== name) btn.setAttribute("aria-label", name);
        if (btn.getAttribute("aria-pressed") !== String(n === focus))
          btn.setAttribute("aria-pressed", String(n === focus));
      });
      const main = labels[focus];
      const finished = time === 60 && !main;
      const head = main
        ? main.name.replaceAll("|", " ")
        : (exploration?.result ?? (finished ? "Remember this" : story[i][1]));
      const body = main
        ? main.detail
        : (exploration?.why ?? (finished ? window.visualTakeaways[id] : story[i][3]));
      if ($(".vr-note h3").textContent !== head) $(".vr-note h3").textContent = head;
      if ($(".vr-note p").textContent !== body) $(".vr-note p").textContent = body;
      if (retell) retell.hidden = !finished || root.dataset.mode !== "tour";
    }
    function schedule() {
      if (!frame && visible && (playing || preview)) frame = requestAnimationFrame(tick);
    }
    function tick(now) {
      frame = 0;
      if (!root.isConnected || !visible || !(playing || preview)) return;
      if (!last) last = now;
      if (now - last >= 40) {
        const stop = exploration ? exploration.index * 12 + 11.98 : 60;
        time = min(stop, time + (now - last) / 1000);
        last = now;
        if (preview && time >= 11.98) {
          preview = false;
          time = 11.98;
        }
        if (time === stop) setPlay(false);
        draw();
      }
      schedule();
    }
    function setPlay(active) {
      if (active) focus = -1;
      preview = false;
      playing = active;
      last = 0;
      play.textContent = active ? "Ⅱ Pause" : time === 60 ? "↻ Replay" : "▶ Play";
      schedule();
    }
    function seek(to) {
      focus = -1;
      time = max(0, min(60, to));
      setPlay(false);
      draw();
    }
    play.onclick = () => {
      if (!playing && (preview || time === 60 || time === 11.98)) {
        time = 0;
        draw();
      }
      setPlay(!playing);
    };
    slider.oninput = () => seek(+slider.value);
    pin.onclick = () => {
      if (pinned < 0) {
        pinned = scene;
        reference.querySelector("canvas").getContext("2d").drawImage(canvas, 0, 0);
        reference.querySelector("figcaption").textContent = story[scene][1] + " · " + story[scene][2];
        lens = null;
        lensButton.setAttribute("aria-pressed", "false");
        seek(((scene + 1) % 5) * 12 + 6);
      } else pinned = -1;
      reference.hidden = pinned < 0;
      pin.setAttribute("aria-pressed", String(pinned >= 0));
      pin.textContent = pinned < 0 ? "Compare" : "Unpin";
      hint();
    };
    cut.onclick = () => {
      const expanded = cut.getAttribute("aria-pressed") === "false";
      cut.setAttribute("aria-pressed", String(expanded));
      cut.textContent = expanded ? "Restore" : "Expand";
      draw();
    };
    $(".vr-back").onclick = () => seek(((scene + 4) % 5) * 12);
    $(".vr-forward").onclick = () => seek(((scene + 1) % 5) * 12);
    lensButton.onclick = () => {
      lens = lens ? null : [320, 210];
      lensButton.setAttribute("aria-pressed", String(!!lens));
      hint();
      draw();
    };
    canvas.onpointerdown = (ev) => {
      canvas.setPointerCapture(ev.pointerId);
      drag = { x: ev.clientX, y: ev.clientY, spin, pitch };
      if (!lens) setPlay(false);
      move(ev);
    };
    function move(ev) {
      if (!drag) return;
      const box = canvas.getBoundingClientRect();
      const x = clamp((ev.clientX - box.left) / box.width),
        y = clamp((ev.clientY - box.top) / box.height);
      if (lens) lens = [640 * x, 420 * y];
      else if (story[scene][0].startsWith("model:")) {
        spin = drag.spin + ((ev.clientX - drag.x) * tau) / box.width;
        pitch = drag.pitch + ((ev.clientY - drag.y) * PI) / box.height;
      } else time = scene * 12 + x * 11.999;
      draw();
    }
    canvas.onpointermove = move;
    canvas.onlostpointercapture = () => {
      drag = null;
    };
    canvas.onkeydown = (ev) => {
      if (!ev.key.startsWith("Arrow")) return;
      ev.preventDefault();
      setPlay(false);
      const dx = Number(ev.key === "ArrowRight") - Number(ev.key === "ArrowLeft");
      const dy = Number(ev.key === "ArrowDown") - Number(ev.key === "ArrowUp");
      if (lens) lens = [640 * clamp((lens[0] + dx * 22) / 640), 420 * clamp((lens[1] + dy * 22) / 420)];
      else if (story[scene][0].startsWith("model:")) {
        spin += dx * 0.22;
        pitch += dy * 0.22;
      } else
        time = exploration
          ? scene * 12 + max(0, min(11.98, time - scene * 12 + dx + dy))
          : max(0, min(60, time + dx + dy));
      draw();
    };
    jump.onclick = () => {
      (root.querySelector(".study-modes [aria-pressed=true]") || $("h2")).focus({ preventScroll: true });
      root.scrollIntoView({ block: "start", behavior: "instant" });
    };
    draw();
    if (window.mountLessonExplorer && window.lessonExplorers?.[id]) {
      const resetView = () => {
        lens = null;
        lensButton.setAttribute("aria-pressed", "false");
        reference.hidden = true;
        pinned = -1;
        pin.textContent = "Compare";
        pin.setAttribute("aria-pressed", "false");
        scene = -1;
      };
      const recall = window.mountLessonExplorer(
        root,
        id,
        (item) => {
          setPlay(false);
          exploration = item;
          if (retell) retell.hidden = true;
          if (!item) return;
          // A custom model has its own SVG and controls. Skip the hidden 3D frame.
          if (item.diagram) {
            $(".vr-note h3").textContent = item.result;
            $(".vr-note p").textContent = item.why;
            return;
          }
          resetView();
          seek(item.index * 12 + (item.diagram || reduced ? 7 : 1.5));
          if (!item.diagram && !reduced) setPlay(true);
        },
        (index) => {
          exploration = null;
          resetView();
          seek(index == null ? 0 : index * 12 + 6);
          if (index == null) setPlay(true);
        },
        (thumb, item) => createRenderer(thumb)(item, 0.62, 0, 0, null, false, -1, true),
        seek,
      );
      retell = document.createElement("button");
      retell.type = "button";
      retell.className = "study-retell";
      retell.textContent = "Explain it from memory →";
      retell.hidden = true;
      retell.onclick = recall;
      $(".vr-note").after(retell);
    }
    const observer = new IntersectionObserver((entries) => {
      if (!root.isConnected) {
        observer.disconnect();
        return;
      }
      visible = entries[entries.length - 1].isIntersecting;
      last = 0;
      schedule();
    });
    observer.observe(canvas);
  };
})();
