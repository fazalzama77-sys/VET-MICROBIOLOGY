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
  const models = {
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
  window.mountLessonExplorer = function (root, id, showScene, playTour) {
    const data = window.lessonExplorers[id];
    const { question, action, options, recall } = data;
    let current = 0,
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
      const outcome =
        state.damage <= 45
          ? {
              lung: "Air spaces remain open",
              leak: "Fluid stays inside",
              villi: id === "u1-t21" ? "Net water uptake" : "Absorption is preserved",
            }[item.diagram]
          : null;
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
    function switchMode(next, index) {
      mode = next;
      root.dataset.mode = mode;
      [...menu.children].forEach((b, i) =>
        b.setAttribute("aria-pressed", String(["explore", "tour", "recall"][i] === mode)),
      );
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
    ["explore", "tour", "recall"].forEach((m, i) => (menu.children[i].onclick = () => switchMode(m)));
    lead.querySelector(".study-action").textContent = action;
    switchMode("explore");
    return () => switchMode("recall");
  };
})();
