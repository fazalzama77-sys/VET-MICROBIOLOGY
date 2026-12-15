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
    const style = getComputedStyle(canvas);
    const token = (k) => style.getPropertyValue("--" + k).trim();
    const [a, b, c, d, e, white, bg] = ["aqua", "sky", "gold", "pink", "lilac", "paper", "night"].map((k) => {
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
          [0, white],
          [0.3, col],
          [0.8, col],
          [1, bg],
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
    function label(s, x, y, col = white, size = 22) {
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
      bead(x + cos(t) * r, y + sin(t) * r, 5, col);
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
    function model(key) {
      const X = 320,
        Y = 163;
      cloud(X, Y, 228, b, 0.36);
      fade(0.2, () => dot(X, Y, 245, null, b, 1, 88));
      const parts = [];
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
          const light = vs.reduce((n, v) => n - v[1] - v[0], 0) / 800;
          const pts = vs.map(([x, y, h]) => [X + (x * 730) / (730 - h), Y + (y * 730) / (730 - h)]);
          parts.push([
            z,
            () => {
              path(pts, null, 0, bg);
              fade(0.33 + light + z / 350, () => path([...pts, pts[0]], white, 2.2, z > 45 ? a : b));
              fade(0.38, () => path([...pts, pts[0]], white, 1.4));
              const mid = pts.reduce(([x, y], [u, v]) => [x + u / 3, y + v / 3], [0, 0]);
              fade(0.26, () =>
                path(
                  [...pts, pts[0]].map(([x, y]) => [(mid[0] + x) / 2, (mid[1] + y) / 2]),
                  white,
                  1.7,
                ),
              );
            },
          ]);
        });
        if (key === "adeno")
          verts.forEach((v) => {
            const end = v.map((n) => n * 1.19);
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
              point(
                axis([(i - 7) * 12, cos(u) * 64, sin(u) * 64]),
                key === "wall" ? 5 : 3,
                key === "waxy" ? c : e,
              );
            }),
          );
        }
        if (key === "spore") point(axis([54, 0, 0]), 44, c);
        else {
          let prev;
          seq(130, (i) => {
            const u = i * 0.32;
            const v = axis([(i - 65) * 1.55, cos(u) * (brick ? 22 + 12 * cos(i * 0.052) : 30), sin(u) * 30]);
            if (prev) link3(prev, v, c, 4);
            prev = v;
          });
          if (bacterial)
            seq(62, (i) =>
              point(axis([noise(i) * 190 - 95, noise(i + 100) * 72 - 36, noise(i + 200) * 68 - 34]), 3.5, e),
            );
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
            at(X + (i - (n - 1) / 2) * (n === 2 ? 42 : 18), Y, PI / 2, () =>
              strand(-52 + i * 3, 0, 104 - i * 6, 4, i % 2 ? e : c, i, 5),
            ),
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
      const captions = {
        capsule: "Outer halo · capsule",
        wall: "Thick peptidoglycan",
        negative: "Outer membrane • thin wall",
        nucleoid: "DNA inside the cytoplasm",
        waxy: "Lipid-rich outer layer",
        spore: "Dormant endospore",
        helix: "Protein coil • RNA inside",
        ico: "20 faces • 12 vertices",
        adeno: "Fibres at the vertices",
        flu: "8 RNA segments",
        two: "2 genome segments",
        rna: "Single RNA strand",
        circle: "Circular ssDNA",
        plasmid: "Circular plasmid",
        dna: "DNA double helix",
        brick: "Complex particle",
        bullet: "Bullet-shaped virion",
        envelope: "Lipid envelope • spikes",
        wheel: "Wheel-like profile",
      };
      label(captions[key], 320, 333, a);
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
            white,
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
      const violet = token("hl-purple-border"),
        pink = token("hl-pink-border");
      const paper = white;
      const cx = 320,
        cy = 166;
      orbit(cx, cy, 143, a);
      save(() => {
        dot(cx, cy, 139, field ? paper : bg);
        g.clip();
        g.translate(cx, cy);
        g.scale(zoom, zoom);
        if (k === "resolve") {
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
            white,
          );
          seq(13, (i) =>
            path(
              [
                [i * 18 - 108, 45],
                [i * 18 - 108, i % 2 ? 56 : 64],
              ],
              white,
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
          dot(0, 0, 17, white);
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
                pill(-23, -12, 46, 24, bg, white);
              } else if (k === "glow" || k === "dark") {
                cloud(0, 0, 36, a, 0.9);
                pill(-18, -8, 36, 16, k === "glow" ? a : bg, white);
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
      label(names[k] || topic[1], 320, 334, a);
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
            white,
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
        label(
          type === "travel" ? "Travel" : type === "flow" ? "Drift" : type === "still" ? "Fixed" : "Jitter",
          548,
          y,
        );
      });
    }
    function graph(k) {
      if (k === "fraction" || k === "half" || k === "range") {
        const n = k === "fraction" ? 8 : k === "half" ? 5 : 10;
        seq(10, (i) =>
          bead(73 + i * 55, 158, 21, i < n ? colors[k === "range" ? min(3, floor(i / 3)) : 0] : e),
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
        white,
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
        label("Antibodies", 482, 44, c);
      } else label(growth ? "Log viable count" : topic[1], 202, 38, b);
      const x = 72 + f * 500,
        h = 264 - y(f) * 199;
      dot(x, h, 18, null, c);
      bead(x, h, 9, c);
      label("Time →", 501, 306);
      if (growth) seq(floor(1 + y(f) * 18), (i) => dot(80 + i * 16, 307 + sin(t + i) * 5, 6, a));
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
          bead(71, species === "pig" ? 111 : species === "bird" ? 65 : 77, 4, white);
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
      bead(...seg[0].map((v, i) => v + (seg[1][i] - v) * seg[2]), 5, white);
      const r = 83 + 5 * f;
      dot(502, 158, r, bg);
      orbit(502, 158, r, a);
      cloud(502, 158, r, a);
      glyph({ urinary: "drop", nerve: "wave", bursa: "shield" }[organ] || organ, 502, 158, 119 + pulse * 3);
      label(name, 172, 312, b);
      label(site, 498, 283, c, 20);
    }
    function map(key) {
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
          const f = (t * 0.32) % 1;
          bead(x - width + 70 + (width - 140) * f, 163, 6, c);
        }
        const s = 1 + 0.08 * sin(6 * p - i * 2);
        cloud(x, 163, 111, colors[i], 0.45);
        orbit(x, 163, s * 65, colors[i]);
        glyph(k, x, 163, 89 * s, colors[i]);
        label(topic[4][i], x, 273, white, 20);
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
      label(topic[2], 320, 331, a, 21);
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
            if (i > f * 6) bead((77 * i + t * 26) % 640, 142 + sin(i) * 33, 15, white);
          });
      }
      label(topic[1], 320, 327);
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
            at(x + (n > 1 ? 51 : 0), y - (n > 1 ? 26 : 75) - 80 * (1 - f), PI, () =>
              glyph("antibody", 0, 0, n > 1 ? 99 : 78, a),
            );
          }
        });
      }
      label(topic[2], 320, 311, b);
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
        label("RNA", 70, 87);
        label("DNA", 70, 216);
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
      label(topic[1], 320, 317, c);
    }
    function egg(k) {
      const x = 285,
        y = 169;
      dot(x, y, 114, bg, k === "shell" ? c : white, 6, 147);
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
      label(
        { shell: "Shell", membrane: "Membranes", fluid: "Amnion", yolk: "Yolk", embryo: "Embryo" }[k],
        505,
        170,
      );
    }
    const draw = { model, scope, motion, graph, host, map, cell: cellView, blood, immune, genes, egg };
    const source = document.createElement("canvas");
    return function render(item, fraction, spin, pitch, lens, spread) {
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
      g.fillRect(0, 0, 640, 360);
      cloud(315, 160, 372, b, 0.16);
      fade(0.13, () => seq(25, (i) => seq(14, (j) => dot(i * 27, j * 27, 1.3, b))));
      fade(0.31, () =>
        seq(64, (i) => dot((noise(i) * 655 + 7 * t) % 651, noise(i + 94) * 363, noise(i) * 2, white)),
      );
      draw[type](key);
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
          g.drawImage(source, 0, 0, 640, 360);
        });
      }
    };
  }
  window.mountVisualReview = function (root, jump, id) {
    const [title, ...story] = window.visualReviews[id];
    root.innerHTML = `
      <header><span>MICRO THEATRE &nbsp; / &nbsp; 01:00</span><h2 tabindex="-1"></h2></header>
      <div class="vr-pair">
      <figure hidden><canvas width="1280" height="720"></canvas><figcaption></figcaption></figure>
      <div class="vr-stage">
        <canvas width="1280" height="720" tabindex="0" role="img"></canvas>
        <button class="vr-cut" type="button" aria-pressed="false">Expand</button>
        <button class="vr-lens" type="button" aria-pressed="false" title="Magnify the diagram">⊕ Lens</button>
      </div>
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
      <div class="vr-note" aria-live="polite">
        <h3></h3><strong></strong><p></p>
      </div>
      <footer></footer>`;
    const $ = (s) => root.querySelector(s);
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
      pinned = -1;
    const pin = $(".vr-pin"),
      reference = $("figure");
    let playing = false,
      visible = false,
      last = 0,
      frame = 0,
      preview = !reduced;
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
        (lens
          ? "Drag the lens to inspect a detail."
          : story[scene][0].startsWith("model:")
            ? "Drag to rotate in 3D. Use the lens to zoom in."
            : "Drag across the picture to rewind or advance this scene.") + "  ·  Schematic";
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
        $("h3").textContent = heading;
        $(".vr-note strong").textContent = cue;
        $(".vr-note p").textContent = copy;
        tabs.forEach((tab, n) => tab.setAttribute("aria-current", i === n ? "step" : "false"));
        canvas.setAttribute("aria-label", heading + ". " + cue + ". " + copy + " Use arrow keys to explore.");
        hint();
      }
      slider.value = time;
      const clock = time >= 60 ? "1:00" : "0:" + String(floor(time)).padStart(2, "0");
      if ($("output").textContent !== clock) $("output").textContent = clock;
      render(
        story[scene],
        (time - scene * 12) / 12,
        spin,
        pitch,
        lens,
        cut.getAttribute("aria-pressed") === "true",
      );
    }
    function schedule() {
      if (!frame && visible && (playing || preview)) frame = requestAnimationFrame(tick);
    }
    function tick(now) {
      frame = 0;
      if (!root.isConnected || !visible || !(playing || preview)) return;
      if (!last) last = now;
      if (now - last >= 40) {
        time = min(60, time + (now - last) / 1000);
        last = now;
        if (preview && time >= 11.98) {
          preview = false;
          time = 11.98;
        }
        if (time === 60) setPlay(false);
        draw();
      }
      schedule();
    }
    function setPlay(active) {
      preview = false;
      playing = active;
      last = 0;
      play.textContent = active ? "Ⅱ Pause" : time === 60 ? "↻ Replay" : "▶ Play";
      schedule();
    }
    function seek(to) {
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
      lens = lens ? null : [320, 163];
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
      if (lens) lens = [640 * x, 360 * y];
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
      if (lens) lens = [640 * clamp((lens[0] + dx * 22) / 640), 360 * clamp((lens[1] + dy * 22) / 360)];
      else if (story[scene][0].startsWith("model:")) {
        spin += dx * 0.22;
        pitch += dy * 0.22;
      } else time = max(0, min(60, time + dx + dy));
      draw();
    };
    jump.onclick = () => {
      $("h2").focus({ preventScroll: true });
      root.scrollIntoView({ block: "start", behavior: "instant" });
    };
    draw();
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
