// Small explanatory models. Numbers and geometry are illustrative, not measurements.
(function () {
  "use strict";
  const A = "var(--aqua)",
    B = "var(--sky)",
    C = "var(--gold)",
    P = "var(--pink)",
    V = "var(--lilac)",
    I = "var(--ink)",
    W = "white",
    L = "var(--line)";
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const text = (x, y, s, col = I, size = 21) =>
    `<text x="${x}" y="${y}" fill="${col}" text-anchor="middle" font-weight="650" font-size="${size}">${s}</text>`;
  const dot = (x, y, r, fill, stroke = "none", w = 2) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const path = (points, stroke, w = 3, fill = "none") =>
    `<path d="${points}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const rect = (x, y, w, h, r, fill, stroke = "none", weight = 2) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${weight}"/>`;
  const group = (elements, opacity) => `<g opacity="${opacity}">${elements}</g>`;
  const move = (x, y, content) => `<g transform="translate(${x} ${y})">${content}</g>`;
  const badge = (x, y, s, color, w = 146) =>
    rect(x - w / 2, y - 25, w, 38, 19, W, color) + text(x, y + 1, s, color, 19);
  const arrow = (x, y, dy, color) =>
    path(`M${x} ${y}v${dy}m-7 ${-Math.sign(dy) * 9}l7 ${Math.sign(dy) * 9}l7 ${-Math.sign(dy) * 9}`, color, 3);
  const surface = (x, y, color) => dot(x, y, 12, W, color) + dot(x, y, 5, color);
  const rod = (x, y, c) => rect(x - 18, y - 8, 36, 16, 8, c) + path(`M${x - 10} ${y - 3}h12`, W, 2);
  const core = (x, y) => move(x, y, path("M-34 0q8 -27 17 0t17 0t17 0t17 0", C, 4));
  const scale = (x, y, s, body) => move(x, y, `<g transform="scale(${s})">${body}</g>`);
  const rowOfCells = (x, y, n, c) => repeat(n, (i) => dot(x + i * 22, y, 10, W, c) + dot(x + i * 22, y, 5, c));

  function optics(i, state) {
    const { size, clarity } = state;
    const gap = 42 * size,
      blur = (20 - clarity * 0.19) * size;
    const distinct = clarity >= 55;
    const field = (x, s, q) =>
      dot(x, 121, 85, W, L, 3) +
      dot(x, 121, 77, W, B, 1) +
      `<g filter="url(#blur-${x})" clip-path="url(#window-${x})">${dot(x - s / 2, 121, s * 0.34, V) + dot(x + s / 2, 121, s * 0.34, V)}</g>
      <defs><clipPath id="window-${x}"><circle cx="${x}" cy="121" r="75"/></clipPath>
      <filter id="blur-${x}" x="-180%" y="-280%" width="460%" height="660%"><feGaussianBlur stdDeviation="${q}"/></filter></defs>`;
    return (
      field(130, 42, 18) +
      field(390, gap, blur) +
      text(130, 247, "Original image", B) +
      text(390, 247, size.toFixed(1) + "× view", A) +
      text(260, 130, "→", B, 34) +
      text(260, 288, distinct ? "Two distinct spots" : "Limited detail", I)
    );
  }
  function growth(i, state) {
    const x = state.time,
      stage = x < 20 ? 0 : x < 50 ? 1 : x < 75 ? 2 : 3;
    const y = x < 20 ? 187 : x < 50 ? 187 - (x - 20) * 4 : x < 75 ? 67 : 67 + (x - 75) * 4;
    let line = "M54 187H138L264 67H369L474 167";
    return (
      text(150, 31, "Log viable count", I, 18) +
      path("M54 45V208H480", B, 2) +
      path(line, L, 9) +
      `<clipPath id="elapsed"><rect width="${54 + 4.2 * x}" height="211"/></clipPath><g clip-path="url(#elapsed)">${path(line, A, 7)}</g>` +
      [20, 50, 75].map((k) => group(path(`M${54 + 4.2 * k} 49v159`, B, 1), 0.23)).join("") +
      surface(54 + 4.2 * x, y, C) +
      text(266, 235, "Time →", I, 17) +
      badge(
        260,
        278,
        ["Adjustment", "Divisions > deaths", "Divisions = deaths", "Deaths > divisions"][stage],
        A,
        245,
      )
    );
  }
  function cellCut(i) {
    const ring = (w, h, col) => rect(260 - w / 2, 145 - h / 2, w, h, h / 2, W, col, 6);
    return (
      group(ring(388, 202, B), i === 0 ? 1 : 0.12) +
      group(ring(345, 164, V), i <= 1 ? 1 : 0.14) +
      ring(314, 132, A) +
      group(
        repeat(32, (j) => dot(150 + ((j * 59) % 219), 103 + ((j * 43) % 84), 4, V)) +
          scale(260, 145, 1.9, core(0, 0)),
        i === 2 ? 1 : 0.22,
      ) +
      path(["M110 69L68 32H18", "M128 79L78 33H18", "M271 127L338 36H421"][i], I, 2) +
      text([70, 85, 412][i], 23, ["Capsule", "Cell wall", "DNA"][i], I, 19) +
      text(260, 281, ["Outer shield", "Firm support", "Inside the membrane"][i], A)
    );
  }
  function wall(positive, absent = false) {
    const membrane = (y) =>
      repeat(20, (j) =>
        move(35 + j * 23, y, dot(0, 0, 8, B) + dot(0, 31, 8, B) + path("M-3 5v21M3 5v21", B, 3)),
      );
    const mesh = repeat(absent ? 0 : positive ? 5 : 1, (r) => rowOfCells(39, 163 - r * 20, 21, V));
    return (
      group(rect(20, 218, 480, 69, 14, A), 0.07) +
      membrane(193) +
      mesh +
      (positive || absent ? "" : membrane(70)) +
      badge(
        260,
        36,
        absent ? "No peptidoglycan" : positive ? "Thick wall" : "Outer membrane",
        positive ? V : B,
        234,
      ) +
      text(260, 270, "Cytoplasm", A) +
      (!positive && !absent ? text(260, 138, "Thin wall", V, 19) : "") +
      (absent ? text(260, 138, "Membrane only", A) : "")
    );
  }
  function villi(i, state, id) {
    const fluid = id === "u1-t21",
      damage = state.damage / 100;
    const h = fluid ? 100 : 106 - damage * 85;
    const ridge = "M20 196" + repeat(6, () => "q12 0 15 -" + h + "q25 -36 50 0q3 " + h + " 15 " + h);
    const arrows = fluid ? 2 + Math.round(4 * damage) : 6 - Math.round(5 * damage);
    const sign = fluid && damage > 0.5 ? -1 : 1;
    return (
      group(path(ridge + "V280H20Z", "none", 0, P), 0.13) +
      path(ridge, P, 9) +
      repeat(6, (j) => dot(60 + j * 80, 211 - h, 7, P)) +
      repeat(arrows, (j) =>
        arrow(arrows === 1 ? 260 : 60 + (j * 400) / (arrows - 1), sign > 0 ? 32 : 81, sign * 38, A),
      ) +
      text(260, 20, sign > 0 ? "Water absorbed ↓" : "Water secreted ↑", A, 18) +
      text(
        260,
        241,
        fluid
          ? sign < 0
            ? "Net fluid loss"
            : "Water uptake"
          : damage > 0.5
            ? "Less absorptive surface"
            : "Tall surface folds",
        I,
      ) +
      text(260, 274, fluid ? "Intestinal fluid balance" : "Small intestine", A, 18)
    );
  }
  function leak(i, state) {
    const d = state.damage / 100;
    const end = repeat(10, (j) => rect(22 + j * 48, 83, 47, 22, 9, W, P));
    return (
      group(rect(20, 103, 480, 70, 0, P), 0.07) +
      end +
      repeat(10, (j) =>
        j !== 4 && j !== 5
          ? rect(22 + j * 48, 171, 47, 22, 9, W, P)
          : rect(22 + j * 48 + (j === 4 ? -1 : 1) * 10 * d, 171, 45 - 15 * d, 22, 9, W, P),
      ) +
      repeat(
        9,
        (j) =>
          dot(54 + j * 50, 139 + Math.sin(j * 4) * 11, 12, P) +
          dot(54 + j * 50, 139 + Math.sin(j * 4) * 11, 5, W),
      ) +
      repeat(Math.round(23 * d), (j) => dot(169 + ((j * 43) % 191), 214 + ((j * 17) % 39), 6, B)) +
      (d > 0.2 ? arrow(259, 152, 66, B) : "") +
      text(260, 46, "Inside a blood vessel", I) +
      text(260, 284, d > 0.45 ? "Fluid in surrounding tissue" : "Fluid mostly retained", B)
    );
  }
  function lung(i, state, id) {
    const f = state.damage / 100;
    const wet = id === "u5-t10",
      spots = id === "u1-t15" || id === "u1-t18";
    return (
      path("M233 18V102L149 167M233 102L318 167", B, 19) +
      repeat(6, (j) => {
        let x = 132 + (j % 3) * 106,
          y = 151 + Math.floor(j / 3) * 78;
        const affected = j < Math.round(6 * f);
        return (
          dot(x, y, 47, W, A, 3) +
          dot(x, y, 39, affected ? (wet ? B : spots ? C : P) : W) +
          (affected ? group(dot(x, y, 33, W), 0.32) : dot(x, y, 38, W)) +
          text(x, y + 6, affected ? (wet ? "Fluid" : spots ? "Focus" : "Injury") : "Air", affected ? I : A, 17)
        );
      }) +
      text(361, 48, "Airway", B, 18) +
      path("M250 44H314", B, 2) +
      text(260, 298, "Air spaces available for gas exchange", I, 19)
    );
  }
  function tone(i) {
    const w = [217, 354, 302][i];
    return (
      text(260, 36, ["Persistent contraction", "Weak contraction", "Injured tissue"][i], I) +
      repeat(5, (j) =>
        move(
          260 - w / 2,
          82 + j * 31,
          rect(0, 0, w, 26, 13, i === 2 && j % 2 ? C : P) +
            repeat(12, (k) => group(path(`M${(w * (k + 1)) / 13} 3v20`, W, 3), 0.6)),
        ),
      ) +
      path("M83 63V245M437 63V245", L, 2) +
      (i === 2 ? path("M248 80l15 35 -15 25 16 36 -18 47", W, 12) : "") +
      text(260, 278, ["Muscle stays short", "Muscle stays slack", "Muscle fibres are damaged"][i], A)
    );
  }
  function red(i, state, id) {
    const blocked = id === "p5-t14",
      linked = blocked ? i === 0 : i === 1;
    const r = linked ? 10 : 3;
    let cells = Array.from({ length: 90 }, (_, j) => [
      260 + Math.sqrt(j) * Math.cos(j * 2.4) * r,
      130 + Math.sqrt(j) * Math.sin(j * 2.4) * r,
    ]);
    return (
      dot(260, 130, 115, W, B, 4) +
      dot(260, 130, 106, W, L) +
      (linked
        ? cells.map(([x, y], j) => (j < 8 ? "" : path(`M${x} ${y}L${cells[j - 8].join(" ")}`, C, 2))).join("")
        : "") +
      cells.map(([x, y]) => dot(x, y, 8, P, W, 1)).join("") +
      text(260, 284, linked ? "Linked cells spread out" : "Unlinked cells settle together", I)
    );
  }
  function count(i, state) {
    const live = state.live,
      vol = state.volume;
    return (
      rect(36, 45, 171, 197, 17, W, B, 3) +
      group(rect(39, 240 - vol * 46, 165, vol * 46, 10, B), 0.11) +
      repeat(10, (j) => dot(56 + 32 * (j % 5), 239 - vol * (j < 5 ? 34 : 12), 9, j < live ? A : V)) +
      text(120, 278, vol + " mL", B) +
      text(365, 79, live * 10 + "%", A, 34) +
      text(365, 107, "viable", I, 19) +
      text(365, 178, (10 / vol).toFixed(vol === 3 ? 2 : 1) + " cells/mL", B, 24) +
      text(365, 208, "total concentration", I, 17) +
      text(365, 268, live + " alive out of 10", A, 19)
    );
  }
  function paths(i, state) {
    const f = state.elapsed / 100;
    return (
      repeat(3, (j) => {
        const y = 55 + j * 77,
          x = 97 + j * 23;
        const pos = (t) =>
          i === 1
            ? [x + Math.sin(t * 56 + j) * 9, y + Math.cos(t * 75 + j) * 8]
            : [
                x + t * (i === 0 ? 290 - 63 * j : 252),
                y + (i === 0 ? Math.sin(9 * t + j) * 20 - Math.sin(j) * 20 : -15 * t),
              ];
        return (
          path(
            "M" + Array.from({ length: 60 }, (_, k) => pos((f * k) / 59).join(" ")).join("L"),
            [A, B, V][j],
            4,
          ) +
          dot(...pos(0), 8, W, I) +
          rod(...pos(f), [A, B, V][j])
        );
      }) + text(260, 283, "Open circles mark starting positions", I, 18)
    );
  }
  function cycle(i, state) {
    const f = state.elapsed / 100;
    const particle = (x, y, r) =>
      dot(x, y, r, W, B, 3) +
      scale(x, y, r / 42, core(0, 0)) +
      repeat(9, (k) => dot(x + r * Math.cos(k * 0.698), y + r * Math.sin(k * 0.698), 4, A));
    return (
      dot(259, 137, 118, W, A, 4) +
      dot(208, 147, 35, V) +
      path("M184 162L125 216H53", V, 2) +
      text(92, 239, "Nucleus", V, 19) +
      path("M353 66L395 29H484", A, 2) +
      text(433, 53, "Host cell", A, 19) +
      (f < 0.26 ? particle(45 + f * 560, 85, 23) : "") +
      (f >= 0.26
        ? repeat(5, (j) => {
            const x = 267 + Math.sin(j * 2) * 31,
              y = 71 + j * 33;
            if (j > Math.floor((f - 0.26) * 16)) return "";
            return f < 0.62
              ? scale(x, y, 0.56, core(0, 0) + dot(45, 0, 9, A))
              : particle(x + Math.max(0, f - 0.76) * 765, y, 15);
          })
        : "") +
      text(
        260,
        289,
        f < 0.26
          ? "Entry"
          : f < 0.4
            ? "Genome exposed"
            : f < 0.62
              ? "Separate parts"
              : f < 0.76
                ? "Complete particles"
                : "Release",
        A,
      )
    );
  }
  function name(i) {
    return (
      '<g font-style="italic">' +
      text(126, 131, "Escherichia", A, 31) +
      group(text(282, 131, "coli", V, 31), i >= 1 ? 1 : 0.14) +
      "</g>" +
      group(text(412, 131, "strain X", B, 26), i > 1 ? 1 : 0.13) +
      path("M32 151v12H" + [216, 317, 477][i] + "v-12", I, 3) +
      text(260, 228, ["Genus", "Full species name", "One example strain"][i], I, 24)
    );
  }
  // Switch a single anatomical or molecular feature while holding the view fixed.
  function fungi(i, { magnify }, id) {
    const key = id + "-" + i;
    const cell = (x, y, r) => dot(x, y, r, W, A, 4) + dot(x - r * .16, y, r * .29, V);
    const spore = (x, y) => dot(x, y, 8, W, B, 3);
    const ring = (r, n, fn) => repeat(n, j =>
      fn(r * Math.sin(j * Math.PI * 2 / n), r * Math.cos(j * Math.PI * 2 / n)));
    const shaft = (inside) =>
      rect(-33,-89,66,178,8,W,A,4) +
      repeat(6, j => spore(inside ? -13 : -44, -68 + j*27) + spore(inside ? 13 : 44, -68 + j*27));
    const pair = (left, right, a, b) =>
      scale(137,148,magnify,left) + scale(383,148,magnify,right) +
      text(137,284,a,A,22) + text(383,284,b,B,22);
    const stalk = path("M-7 87V0H7V87",A,4,W);
    const head = stalk + dot(0,0,34,W,A,4) +
      repeat(13, j => `<g transform="rotate(${(j-6)*21})">` + path("M0 -34V-46",A,4)
        + spore(0,-55) + spore(0,-72) + "</g>");
    const brush = stalk + repeat(4, j => {
      const x = (j-1.5)*35;
      return path(`M0 16L${x} -20V-33`,A,5) + repeat(3,n=>spore(x,-40-n*17));
    });
    const sac = stalk + dot(0,-14,62,W,A,5) + move(0,-14,ring(43,10,spore)+ring(21,5,spore)+spore(0,0));
    const yeast = cell(0,0,46) + cell(39,-38,18);
    if (key === "u2-t05-3") return pair(shaft(false),shaft(true),"Ectothrix · outside","Endothrix · inside");
    if (key === "u2-t04-1" || key === "u2-t04-2")
      return pair(head,brush,"Aspergillus","Penicillium") +
        text(i===1?137:383,26,i===1?"Swollen vesicle":"Branching stalk",I);
    if (id === "u2-t02") return pair(brush,sac,"Conidia · exposed","Spores · enclosed");
    if (id === "u2-t03")
      return pair(repeat(3,n=>rect(-19,-84+56*n,38,55,18,W,A,4)),dot(0,0,82,W,B,4)+yeast,"Pinched joins","Capsule halo");
    const tissue = [
      null,
      dot(0,0,84,W,B,4) + dot(-35,0,27,V) + repeat(5,n=>cell(17+29*(n%2),-45+n*23,10)),
      path("M0 -42A47 47 0 1 0 35 -7A31 31 0 1 0 0 -42Z",A,4,W) + path("M0 -42L35 -7",C,5),
      cell(0,0,40)+ring(57,8,(x,y)=>cell(x,y,17)),
      dot(0,0,80,W,A,6)+ring(55,12,spore)+ring(32,8,spore)+spore(0,0)
    ];
    return pair(path("M0 85V0L-51 -62M0 0L53 -62M-24 -29V-74",A,14),tissue[i],
      "Mould form",["","Inside macrophage","Broad bud base","Multiple buds","Spherule"][i]);
  }
  function transfer(i,{ age }) {
    // Relative levels in a conceptual example. No clinical thresholds or age scale.
    const maternal = t => 232 - 150*Math.exp(-3*t);
    const active = t => 230 - 139/(1+Math.exp(-12*(t-.61)));
    const x = t => 46+430*t;
    const line = (fn,col) =>
      path("M"+Array.from({length:51},(_,n)=>[x(n/50),fn(n/50)].join(" ")).join("L"),col,5)
      + dot(x(age),fn(age),10,W,col,5);
    return text(260,27,"Relative antibody levels · example",I,21) +
      text(129,62,"Maternal IgG",A,22) + text(394,62,"Calf’s response",V,22) +
      path("M46 70V249H478",I,2) + path(`M${x(age)} 75V249`,B,2) +
      line(maternal,A) + line(active,V) +
      text(122,281,"After colostrum",A,19) + text(389,281,"Later in life",V,19);
  }
  function library(i, { tissue }) {
    const genes = ["A","B","C","D"];
    const block = (j,y) => rect(39+j*115,y,97,40,9,[A,B,V,I][j]) + text(87+j*115,y+28,genes[j],W);
    return text(260,32,"Same genome · four example genes",I) +
      repeat(4,j=>block(j,48)) +
      repeat(4,j=>[true,!tissue,!!tissue,false][j] ? arrow(87+j*115,98,57,A) + block(j,167) :
        rect(39+j*115,167,97,40,9,W,L,3)) +
      text(260,244,(tissue?"Brain":"Liver") + " · cDNA from expressed RNA",I) +
      text(260,281,"A shared · D silent in both examples",B,19);
  }
  function blot(i, { readout }) {
    const labels = ["DNA","RNA","Protein"];
    const band = j => j===0 || (j===1 && readout>=1) || (j===2 && readout>=2);
    return repeat(3,j=>{
      const x=89+j*171;
      return text(x,36,["Southern","Northern","Western"][j],I,22) +
        rect(x-64,53,128,145,12,W,i===j+1?A:L,4) +
        (band(j)?rect(x-47,118,94,13,3,[A,B,V][j]):text(x,133,"—",I,24)) +
        text(x,231,labels[j],[A,B,V][j]) + text(x,262,band(j)?"Detected":"No signal",I,19);
    }) + text(260,297,"Separate blots · illustrative readouts",I,17);
  }
  function display(i, { route }) {
    const first = route !== 1;
    return text(260,29,["Cytosolic protein","Internalised protein","Cross-presentation"][route],I,23) +
      rect(13,50,494,92,22,W,A,4) + text(130,91,first?"MHC I":"MHC II",A,24) +
      text(128,120,"Presenting cell",I,18) +
      path("M224 92V164H250M296 92V164H270",A,14) +
      rect(236,140,48,16,6,C) + path("M288 148L333 171H355",C) + text(408,178,"Peptide",I) +
      rect(15,214,490,79,26,W,V,4) + path("M241 225V188L252 177M279 225V188L268 177",V,11) +
      path("M230 190H159",V) + text(105,197,"TCR",V) +
      text(260,263,first?"CD8 T cell":"CD4 T cell",V,25);
  }
  const models = {
    fungi, transfer, library, display, blot,
    optics,
    growth,
    villi,
    leak,
    lung,
    tone,
    red,
    count,
    paths,
    cycle,
    name,
    cut: cellCut,
    gram: () => wall(false, false),
    wall: (i, state, id) => wall(i === 0, id === "u1-t31" ? i === 1 : i === 2),
    barrier: (i) =>
      repeat(8, (j) =>
        j === 4 && i === 1 ? "" : rect(20 + j * 60, 120, 57, 115, 22, W, B, 3) + dot(48 + j * 60, 179, 14, V),
      ) +
      repeat(6, (j) => rod(60 + j * 74, 72, A)) +
      rod(290, i === 1 ? 242 : 96, C) +
      text(260, 283, i === 1 ? "Beyond the lining" : "At the surface", I),
    node: () =>
      repeat(7, (j) => dot(260, 133, 114 - j * 15, j % 2 ? W : C, V, 2)) +
      text(260, 286, "Layers inside a lymph node", I),
  };

  // Controls are local to this mounted lesson. They never feed marks or progress.
  // Keep all five pictures in place while the reader traces connections.
  // Only the picture rail captures vertical drags. The text still scrolls the page.
  function mountMap(root, id, paint, visit, explore) {
    const [, ...story] = window.visualReviews[id];
    const map = document.createElement("section");
    map.className = "story-map";
    map.innerHTML = `<h2></h2><div class="story-actions">
      <span>Slide down the pictures or tap a row</span>
      <button type="button" aria-pressed="false">Cover clues</button>
      </div><div class="story-rows"></div>
      <div class="story-detail" aria-live="polite"><b></b><p></p>
      <button type="button" hidden>Open this scene →</button>
      <button type="button" hidden>Try the model →</button></div>`;
    const rows = map.querySelector(".story-rows");
    const detail = map.querySelector(".story-detail");
    const cover = map.querySelector(".story-actions button");
    const open = detail.querySelector("button");
    const model = detail.lastElementChild;
    const examples = window.lessonExplorers[id].options;
    map.querySelector("h2").textContent = window.lessonExplorers[id].question;
    root.querySelector(".study-modes").after(map);
    let current = -1, covered = false, painted = false;
    const cards = story.map((item, i) => {
      const card = document.createElement("button");
      card.type = "button";
      card.innerHTML = `<span class="story-picture"><canvas width="224" height="147" aria-hidden="true"></canvas></span>
        <b></b><span class="story-arrow" aria-hidden="true">›</span><span class="story-clue"></span>`;
      card.querySelector("b").textContent = item[1];
      card.querySelector(".story-clue").textContent = item[2];
      const pic = card.firstElementChild;
      let lastTouch = -Infinity;
      card.onpointerup = e => {
        if (e.pointerType !== "touch") return;
        lastTouch = e.timeStamp;
        if (!pic.contains(e.target)) focus(current === i ? -1 : i);
      };
      card.onclick = e => {
        if (e.detail && (pic.contains(e.target) || e.timeStamp - lastTouch < 500)) return;
        focus(current === i ? -1 : i);
      };
      pic.onpointerdown = e => {
        if (!e.isPrimary || e.button !== 0) return;
        pic.setPointerCapture(e.pointerId);
        focus(i);
      };
      pic.onpointermove = e => {
        if (!pic.hasPointerCapture(e.pointerId)) return;
        const hit = cards.findIndex(c => e.clientY <= c.getBoundingClientRect().bottom);
        const next = hit < 0 ? cards.length - 1 : hit;
        if (next === current) return;
        // Fast swipes can skip rows between pointer events.
        if (covered && current >= 0) {
          for (let j = Math.min(current, next); j <= Math.max(current, next); j++)
            cards[j].classList.remove("is-covered");
        }
        focus(next);
      };
      rows.append(card);
      return card;
    });
    function focus(index) {
      current = index;
      cards.forEach((card, i) => {
        card.setAttribute("aria-pressed", String(i === index));
        if (index === i) card.classList.remove("is-covered");
      });
      open.hidden = index < 0;
      const option = examples.findIndex(o => o.diagram && o.index === index);
      model.hidden = option < 0;
      model.onclick = () => navigate(() => explore(option));
      detail.querySelector("b").textContent = index < 0
        ? covered ? "Picture it first" : "How it fits together"
        : story[index][1] + " · " + story[index][2];
      detail.querySelector("p").textContent = index < 0
        ? covered ? "Say what each picture means, then slide down to uncover the connections." : window.visualTakeaways[id]
        : story[index][3];
      detail.style.setProperty("--thread", index < 0 ? "var(--aqua)" : "var(--sky)");
      if (covered && cards.every(c => !c.classList.contains("is-covered"))) {
        covered = false;
        cover.textContent = "Cover clues";
        cover.setAttribute("aria-pressed", "false");
      }
    }
    function mask(value) {
      covered = value;
      cover.textContent = value ? "Show all" : "Cover clues";
      cover.setAttribute("aria-pressed", String(value));
      cards.forEach(c => c.classList.toggle("is-covered", value));
      focus(-1);
    }
    cover.onclick = () => mask(!covered);
    open.onclick = () => navigate(() => visit(current));
    function navigate(go) {
      go();
      root.scrollIntoView({block: "start"});
      root.querySelector(".study-modes [aria-pressed=true]").focus({preventScroll:true});
    }
    mask(false);
    // A small static frame is sufficient here. Allocate only on first view.
    function paintFrames() {
      if (painted) return;
      painted = true;
      cards.forEach((c, i) => paint(c.querySelector("canvas"), story[i]));
    }
    const observer = new IntersectionObserver(entries => {
      if (!root.isConnected || entries.some(e => e.isIntersecting)) {
        observer.disconnect();
        if (root.isConnected) paintFrames();
      }
    }, {rootMargin:"400px"});
    observer.observe(map);
    return map;
  }

  // 10 seconds to orient, 5 x 12 seconds to connect, 10 to recall and
  // 10 to check the explanation. The last frame stays still until dismissed.
  function guidedReview(root, id, setMode, paint, playFrame) {
    const data = window.lessonExplorers[id];
    const [, ...scenes] = window.visualReviews[id];
    const photo = window.reviewPhotos?.[id];
    const bar = document.createElement("div");
    bar.className = "guided";
    bar.innerHTML = `<button type="button" class="guided-start">▶ Start 90s review</button>
      <div class="guided-controls" hidden>
        <button type="button" class="guided-toggle">Pause</button>
        <input type="range" min="0" max="90" step=".1" value="0" aria-label="Review position in seconds">
        <output></output><button type="button" class="guided-exit">Exit</button>
      </div>
      <section class="guided-frame"><b></b><h2></h2><div class="guided-visual"></div><p></p></section>`;
    root.prepend(bar);
    const get = selector => bar.querySelector(selector);
    const start = get(".guided-start"), controls = get(".guided-controls"), toggle = get(".guided-toggle");
    const frame = get(".guided-frame"), art = get(".guided-visual"), slider = get("input");
    frame.hidden = true;
    let photoBox;
    if (photo) {
      const [key, x, y, feature] = photo;
      const [source, number] = key.split("_");
      const credit = window.topicImages?.[source]?.[number];
      const url = "images/review/" + key + ".webp";
      photoBox = document.createElement("div");
      photoBox.className = "guided-photo";
      photoBox.innerHTML = `<button type="button" aria-pressed="false"><img alt="">
        <span aria-hidden="true"></span></button><strong></strong><small></small>`;
      const zoom = photoBox.querySelector("button"), image = photoBox.querySelector("img");
      const attribution = photoBox.querySelector("small");
      image.alt = feature;
      image.src = url;
      image.loading = "lazy";
      zoom.style.setProperty("--x", x + "%");
      zoom.style.setProperty("--y", y + "%");
      zoom.setAttribute("aria-label", "Magnify " + feature);
      zoom.onclick = () => zoom.setAttribute("aria-pressed", String(zoom.getAttribute("aria-pressed") !== "true"));
      photoBox.querySelector("strong").textContent = feature + " · Tap to zoom";
      if (credit) {
        const link = (title, href) => {
          const a = document.createElement("a");
          a.href = href;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = title;
          return a;
        };
        attribution.append(link("Source",credit.pageUrl), " · ", link(credit.license,credit.licenseUrl));
        const by = document.createElement("span");
        by.textContent = " · " + photo[5];
        attribution.append(by);
        if (photo[5].includes("CDC")) attribution.append(" · ", link("Free CDC images","https://phil.cdc.gov/"));
      } else attribution.textContent = "AI illustration · Example of colostrum transfer";
      start.insertAdjacentHTML("afterbegin", '<img alt="" loading="lazy">');
      start.firstElementChild.src = url;
      image.onerror = () => {
        photoBox = null;
        if (stage === 0) intro();
      };
    }
    function strip() {
      const strip = document.createElement("div");
      strip.className = "guided-strip";
      art.replaceChildren(strip);
      scenes.forEach(item => {
        const tile = document.createElement("span");
        tile.innerHTML = '<canvas width="224" height="147" aria-hidden="true"></canvas><b></b>';
        tile.lastChild.textContent = item[1];
        strip.append(tile);
        paint(tile.firstChild, item);
      });
    }
    function intro() {
      if (photoBox) {
        photoBox.querySelector("button").setAttribute("aria-pressed", "false");
        art.replaceChildren(photoBox);
        get("p").textContent = photo[4];
      } else {
        strip();
        get("p").textContent = "Follow these five pictures. At the end, try to explain how they fit together.";
      }
    }
    let stage = -1, time = 0, playing = false, raf = 0, last = 0;
    let activeModel = -1;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Put the explanatory change inside the timed pass. No extra slider
    // interaction is needed to see what happens between the endpoints.
    function modelFrame(seconds) {
      const i = Math.floor(seconds / 12);
      const item = data.options.find(o => o.index === i);
      const key = item?.diagram;
      if (!["fungi","transfer","library","blot","display","growth","villi"].includes(key)) return false;
      const t = reduced ? .65 : (seconds % 12) / 12;
      const bounds = [0,20,50,75,100];
      const state = {
        magnify: 1,
        age: (i - 2 + t) / 3,
        tissue: Number(i === 3 || (i === 4 && t > .5)),
        readout: Math.min(2,i-1),
        route: id === "u4-t11" ? Number(i === 3) : i-1,
        time: bounds[i-1] + (bounds[i]-bounds[i-1])*t,
        damage: 12 + 78 * Math.min(1, t * 1.5)
      };
      if (activeModel !== i) {
        activeModel = i;
        root.dataset.guide = "card";
        frame.hidden = false;
        get("b").textContent = "Picture " + (i+1) + " of 5 · Schematic";
        get("h2").textContent = scenes[i][1] + " · " + scenes[i][2];
        get("p").textContent = scenes[i][3];
        art.innerHTML = '<div class="study-graphic"><svg aria-hidden="true" viewBox="0 0 520 307"></svg></div>';
      } else if (!["growth","transfer","villi"].includes(key) && !(key === "library" && i === 4)) return true;
      art.querySelector("svg").innerHTML = models[key](i,state,id);
      return true;
    }
    function render() {
      const next = time < 10 ? 0 : time < 70 ? 1 : time < 80 ? 2 : 3;
      if (next === 1 && modelFrame(time - 10)) {
        stage = 4;
      } else if (stage !== next) {
        activeModel = -1;
        stage = next;
        root.dataset.guide = stage === 1 ? "scenes" : "card";
        frame.hidden = stage === 1;
        if (stage === 1) setMode("tour", 0);
        else {
          get("b").textContent = ["Look closely", "", "Say it in your own words", "How it fits together"][stage];
          get("h2").textContent = stage === 0 ? data.question : data.recall;
          if (stage === 0) intro();
          else {
            strip();
            get("p").textContent = stage === 2 ? "Use the pictures to reconstruct the idea." : data.answer;
          }
        }
      }
      if (stage === 1) playFrame(reduced ? Math.floor((time-10)/12)*12+6 : time-10);
      slider.value = time;
      const seconds = Math.ceil(90-time);
      const label = seconds ? Math.floor(seconds/60) + ":" + String(seconds%60).padStart(2,"0") : "Done";
      if (get("output").textContent !== label) get("output").textContent = label;
    }
    function tick(now) {
      if (!playing || !root.isConnected) return;
      if (!last) last = now;
      if (now-last >= 50) {
        time = Math.min(90,time+(now-last)/1000);
        last = now;
        render();
      }
      if (time >= 90) run(false);
      else raf = requestAnimationFrame(tick);
    }
    function run(active) {
      playing = active;
      cancelAnimationFrame(raf);
      last = 0;
      toggle.textContent = active ? "Pause" : time >= 90 ? "Replay" : "Resume";
      if (active) raf = requestAnimationFrame(tick);
    }
    start.onclick = () => {
      setMode("recall");
      start.hidden = true;
      controls.hidden = false;
      time = 0;
      render();
      run(true);
      root.scrollIntoView({block:"start"});
      toggle.focus({preventScroll:true});
    };
    toggle.onclick = () => {
      if (time >= 90) { time = 0; render(); }
      run(!playing);
    };
    slider.oninput = () => { time = Number(slider.value); run(false); render(); };
    get(".guided-exit").onclick = () => {
      run(false);
      stage = -1;
      activeModel = -1;
      delete root.dataset.guide;
      frame.hidden = controls.hidden = true;
      start.hidden = false;
      setMode(id.startsWith("u") ? "map" : "explore");
      start.focus({preventScroll:true});
    };
    root.addEventListener("keydown", e => {
      if (playing && e.target.closest(".vr-stage, .guided-photo")) run(false);
    });
    root.addEventListener("pointerdown", e => {
      if (playing && e.target.closest(".vr-stage, .guided-photo")) run(false);
    });
    const watch = new IntersectionObserver(entries => {
      if (!root.isConnected) watch.disconnect();
      else if (!entries[entries.length-1].isIntersecting && playing) run(false);
    });
    watch.observe(root);
  }

  window.mountLessonExplorer = function (root, id, showScene, playTour, paint, playFrame) {
    const data = window.lessonExplorers[id];
    const { question, action, options, recall } = data;
    let current = options.length === 5 ? Math.max(0,options.findIndex(o => o.diagram)) : 0,
      mode = "explore";
    const state = { size: 1, clarity: 9, live: 8, volume: 2, elapsed: 0, time: 8, damage: 82 };
    const menu = document.createElement("div");
    menu.className = "study-modes";
    menu.innerHTML =
      '<button type="button">Explore</button><button type="button">60s tour</button><button type="button">Recall</button>';
    const lead = document.createElement("section");
    lead.className = "study-lead";
    lead.innerHTML = `<h2 tabindex="-1"></h2><div class="study-action"></div><div class="study-switch"></div>`;
    const diagram = document.createElement("div");
    diagram.className = "study-diagram";
    diagram.innerHTML = '<div class="study-graphic"></div><div class="study-inputs"></div>';
    const memory = document.createElement("section");
    memory.className = "study-memory";
    memory.hidden = true;
    memory.innerHTML = `<div class="study-action">Explain it in your own words</div><h2></h2>
       <button type="button" class="study-reveal">Show the connection</button>
       <div class="study-recap" hidden><p></p><div class="study-action">Revisit any part of the lesson</div><div class="study-links"></div></div>`;
    const pair = root.querySelector(".vr-pair");
    const layout = document.createElement("div");
    layout.className = "study-layout";
    root.prepend(menu, lead);
    pair.before(layout);
    layout.append(pair, diagram, root.querySelector(".vr-note"));
    root.append(memory);
    const buttons = options.map((o, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = o.label;
      button.onclick = () => choose(i);
      lead.querySelector(".study-switch").append(button);
      return button;
    });
    lead.querySelector("h2").textContent = question;
    memory.querySelector("h2").textContent = recall;
    memory.querySelector("p").textContent = data.answer;
    const reveal = memory.querySelector(".study-reveal");
    reveal.onclick = () => {
      memory.querySelector(".study-recap").hidden = false;
      reveal.hidden = true;
    };
    window.visualReviews[id].slice(1).forEach((s, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.innerHTML = "<b></b><span></span>";
      btn.querySelector("b").textContent = s[1];
      btn.querySelector("span").textContent = s[2] + " ›";
      btn.onclick = () => switchMode("tour", i);
      memory.querySelector(".study-links").append(btn);
    });
    const controls = diagram.querySelector(".study-inputs");
    function describe(item) {
      const { size, clarity, damage, live, volume } = state;
      const model = item.diagram;
      if (model === "blot") return [
        "DNA is detectable. No RNA or protein signal is visible in this example. A gene can be present without detectable expression.",
        "DNA and transcript are detectable. A transcript alone does not demonstrate detectable protein.",
        "All three targets are detectable. Even a protein band cannot establish biological activity."
      ][state.readout];
      if (model === "transfer") return state.age < .32
        ? "Maternal IgG is already present after colostrum uptake. The calf has had little time to develop its own response."
        : state.age < .6 ? "Maternal antibody is falling. The calf’s own response is still developing. The timing varies between calves."
        : "The calf’s own response now dominates in this example. Active responses can leave memory cells. Transferred antibodies alone cannot.";
      if (model === "library") return "Gene " + (state.tissue ? "C" : "B") + " is expressed in this example tissue. Switch tissues and follow gene A. The genome stays the same while the RNA represented in cDNA changes.";
      if (model === "display") return [
        "Cytosolic proteins usually provide peptides for class I. CD8 cells inspect this display.",
        "Proteins taken into vesicles usually supply peptides for class II. CD4 cells inspect this display.",
        "Some dendritic cells can present external material on class I. Follow the MHC label to predict the CD8 response."
      ][state.route];
      if (model === "optics") {
        return clarity < 55
          ? "At " +
              size.toFixed(1) +
              "× the image is still blurred. Move Detail to the right without changing zoom. Look for a gap between the spots."
          : "You can see two spots. Lower the zoom while keeping the detail. The image shrinks, but the gap is still visible.";
      }
      if (model === "count") {
        return (
          live +
          " alive ÷ 10 total = " +
          live * 10 +
          "% viability. The same 10 cells in " +
          volume +
          " mL give " +
          Number((10 / volume).toFixed(2)) +
          " cells/mL. Move Volume and watch which value stays fixed."
        );
      }
      if (damage <= 45 && ["lung", "villi", "leak"].includes(model)) {
        if (model === "lung")
          return "Most air spaces are open. Increase the injury and watch how much space remains for gas exchange.";
        if (model === "leak")
          return "Most fluid stays inside the vessel. Increase leakage and follow the blue dots into the surrounding tissue.";
        return id === "u1-t21"
          ? "The lining still absorbs water. Increase secretion and watch the direction of net water movement."
          : "The tall folds give the intestine more surface for absorption. Increase injury and compare the outline and arrows.";
      }
      return item.why;
    }
    function draw() {
      const item = options[current];
      const reason = describe(item);
      const outcome = ({ transfer:"Passive and active immunity", library:"One genome, different messages", blot:"Three readouts from one example", display:"Who reads the peptide?" })[item.diagram] || (
        state.damage <= 45
          ? {
              lung: "Air spaces remain open",
              leak: "Fluid stays inside",
              villi: id === "u1-t21" ? "Net water uptake" : "Absorption is preserved",
            }[item.diagram]
          : null);
      root.querySelector(".vr-note h3").textContent = outcome || item.result;
      root.querySelector(".vr-note p").textContent = reason;
      diagram.querySelector(".study-graphic").innerHTML =
        `<svg viewBox="0 0 520 307" aria-hidden="true" width="520" height="307">${models[item.diagram](current, state, id)}</svg>`;
      diagram.querySelector(".study-graphic").setAttribute("role", "img");
      diagram
        .querySelector(".study-graphic")
        .setAttribute("aria-label", (outcome || item.result) + ". " + reason);
    }
    function range(label, key, low, high, step, format) {
      const wrap = document.createElement("label");
      wrap.innerHTML = '<span></span><input type="range"><output></output>';
      wrap.querySelector("span").textContent = label;
      const input = wrap.querySelector("input");
      Object.assign(input, { min: low, max: high, step, value: state[key] });
      input.setAttribute("aria-label", label);
      const update = () => {
        const value = format(state[key]);
        wrap.querySelector("output").textContent = value;
        input.setAttribute("aria-valuetext", value);
      };
      input.oninput = () => {
        state[key] = Number(input.value);
        if (key === "route") select(id === "u4-t11" ? (state.route === 1 ? 3 : 1) : state.route + 1);
        if (key === "age") select(state.age < .32 ? 2 : state.age < .6 ? 3 : 4);
        if (key === "readout") select(state.readout + 1);
        if (key === "time") select(state.time < 20 ? 0 : state.time < 50 ? 1 : state.time < 75 ? 2 : 3);
        if (key === "elapsed" && options[0].diagram === "cycle")
          select(state.elapsed < 26 ? 0 : state.elapsed < 40 ? 1 : state.elapsed < 76 ? 2 : 3);
        if (key === "size" || key === "clarity") select(key === "size" ? 0 : 1);
        if (key === "live" || key === "volume") select(key === "live" ? 0 : 1);
        update();
        draw();
      };
      update();
      controls.append(wrap);
    }
    function select(i) {
      current = i;
      buttons.forEach((btn, j) => btn.setAttribute("aria-pressed", String(i === j)));
      showScene(options[i]);
    }
    function choose(i) {
      const item = options[i],
        key = item.diagram;
      diagram.hidden = !key;
      root.classList.toggle("study-custom", !!key);
      controls.replaceChildren();
      select(i);
      if (!key) return;
      if (key === "fungi") {
        state.magnify = 1;
        range("Detail", "magnify", .65, 1.2, .05, x => x.toFixed(2) + "×");
      }
      if (key === "transfer") {
        state.age = [0,0,.1,.45,.9][i];
        range("Time", "age", 0, 1, .01, x => x < .32 ? "Early" : x < .6 ? "Overlap" : "Later");
      }
      if (key === "blot") {
        state.readout = Math.min(2, i-1);
        range("Signals", "readout", 0, 2, 1, x => ["DNA", "+ RNA", "+ protein"][x]);
      }
      if (key === "library") {
        state.tissue = i === 3 ? 1 : 0;
        range("Tissue", "tissue", 0, 1, 1, x => x ? "Brain" : "Liver");
      }
      if (key === "display") {
        state.route = id === "u4-t11" ? Number(i === 3) : i-1;
        range("Route", "route", 0, 2, 1, x => ["Cytosol", "Vesicle", "Cross"][x]);
      }
      if (key === "growth") {
        state.time = [10, 36, 62, 91][i];
        range("Time", "time", 0, 100, 1, (x) => options[current].label);
      }
      if (key === "optics") {
        state.size = i === 0 ? 1.5 : 1;
        state.clarity = i === 1 ? 93 : 10;
        range("Zoom", "size", 1, 2.3, 0.1, (x) => x.toFixed(1) + "×");
        range("Detail", "clarity", 0, 100, 1, (x) => (x < 55 ? "Blurred" : "Clear"));
      }
      if (key === "cycle" || key === "paths") {
        state.elapsed = key === "paths" ? 80 : [15, 32, 70, 96][i];
        range("Time", "elapsed", 0, 100, 1, (x) => x + "%");
      }
      if (key === "count") {
        state.live = 8;
        state.volume = i === 0 ? 1 : 3;
        range("Alive", "live", 0, 10, 1, (x) => x + " / 10");
        range("Volume", "volume", 1, 4, 1, (x) => x + " mL");
      }
      if (["leak", "lung", "villi"].includes(key)) {
        state.damage = key === "leak" && id === "u5-t17" && i === 0 ? 20 : 84;
        range(
          key === "leak" ? "Leakage" : id === "u1-t21" ? "Secretion" : "Injury",
          "damage",
          0,
          100,
          1,
          (x) => (x === 0 ? "None" : x <= 45 ? "Low" : x < 75 ? "Moderate" : "High"),
        );
      }
      draw();
    }
    const map = id.startsWith("u") && mountMap(root, id, paint, i => switchMode("tour", i), i => {
      current = i;
      switchMode("explore");
    });
    const modes = ["explore", "tour", "recall"];
    if (map) {
      const first = document.createElement("button");
      first.type = "button";
      first.textContent = "Map";
      menu.prepend(first);
      modes.unshift("map");
    }
    if (options.length === 5) {
      lead.classList.add("study-five");
    }
    function switchMode(next, index) {
      mode = next;
      root.dataset.mode = mode;
      [...menu.children].forEach((b, i) =>
        b.setAttribute("aria-pressed", String(modes[i] === mode)),
      );
      if (map) map.hidden = mode !== "map";
      lead.hidden = mode !== "explore";
      memory.hidden = mode !== "recall";
      diagram.hidden = true;
      root.classList.remove("study-custom");
      if (mode === "explore") choose(current);
      else if (mode === "tour") playTour(index);
      else {
        showScene(null);
        reveal.hidden = false;
        memory.querySelector(".study-recap").hidden = true;
      }
    }
    modes.forEach((m, i) => (menu.children[i].onclick = () => switchMode(m)));
    lead.querySelector(".study-action").textContent = action;
    switchMode(modes[0]);
    guidedReview(root, id, switchMode, paint, playFrame);
    return () => switchMode("recall");
  };
})();
