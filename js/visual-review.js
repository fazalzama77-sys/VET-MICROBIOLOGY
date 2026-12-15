// Each drawing uses a 64-unit field. The second layer highlights the distinguishing feature.
(function () {
  "use strict";
  const disk = (x, y, r) => `M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
  const dots = (r, ...points) => points.map(([x,y]) => disk(x,y,r)).join("");
  const cell = "M7 31Q9 11 24 9T53 19Q64 40 46 52T13 48Q5 42 7 31Z";
  const rod = "M12 36L36 12A11 11 0 0 1 52 28L28 52A11 11 0 0 1 12 36Z";
  const shell = "M32 5L56 19V45L32 59 8 45V19Z";
  const eyes = dots(1.5,[22,30],[42,30]);
  const axes = "M8 8V54H58";
  const curve = "M10 46H19C29 46 26 14 36 14H45Q51 14 57 41";
  const art = {
    helix: ["M32 5V59",Array.from({length:4},(_, i) =>
      `M16 ${10+i*11}c0 -8 32 -4 32 6s-32 4 -32 5`).join("")],
    two: [shell,"M18 22H46M18 40H46M18 26H46M18 44H46"],
    rebound: [axes,"M12 12Q36 78 55 12M46 17L55 12 57 22"],
    jitter: ["M14 28L26 36 24 17 43 42 47 24 29 47 17 22 40 29",disk(32,32,5)],
    button: [disk(32,32,26),disk(32,32,6),"var(--danger)"],
    mat: [disk(32,32,26),dots(2,[18,22],[30,15],[42,22],[49,31],[37,33],[24,33],[14,33],[23,44],[35,48],[45,42],[30,24]),"var(--danger)"],
    diamond: ["M7 17Q32 7 57 17V50Q32 40 7 50Z","M11 28L20 19 29 28 20 37ZM32 30L42 20 52 30 42 40Z"],
    inclusion: [cell+disk(24,29,11),dots(4,[43,24],[38,39],[45,36])],
    wheel: [disk(32,32,25)+disk(32,32,18),"M32 14V50M14 32H50M19 19L45 45M19 45L45 19"+disk(32,32,6)],
    lens: [disk(26,26,19)+"M40 40L55 55", "M16 26A10 10 0 0 1 26 16M21 33L31 23"+disk(34,32,2)],
    flask: ["M22 31V18C22 7 37 5 41 16S49 28 56 17M30 31V18C30 15 32 14 34 19S48 42 61 23M22 31C-4 57 13 58 26 58S56 57 30 31","M14 42Q20 39 26 42T38 42Q51 57 26 57T14 42Z"],
    shield: ["M32 6L54 14Q57 46 32 58Q7 46 10 14Z","M20 31L29 40 45 23"],
    link: ["M25 24L36 13A11 11 0 0 1 52 29L40 41M39 40L28 51A11 11 0 0 1 12 35L24 23","M22 42L42 22"],
    tree: ["M32 18V30M11 40V30H53V40M32 30V40",disk(32,12,6)+dots(6,[11,47],[32,47],[53,47])],
    dots: [dots(7,[13,23],[36,13],[48,44],[22,50]),dots(6,[29,31],[52,24],[10,39])],
    pair: [disk(32,32,26),dots(7,[22,32],[42,32])],
    scale: ["M6 20H58V44H6Z","M14 20V32M23 20V27M32 20V32M41 20V27M50 20V32"],
    rod: [rod,"M18 41L41 18M23 46L46 23"],
    red: [disk(32,32,28),rod,"var(--danger)"],
    negative: [disk(32,32,28)+rod,""],
    wall: ["M7 12H57V41H7ZM7 22H57M7 32H57M19 12V22M44 12V22M32 22V32M19 32V41M44 32V41","M7 48H57M7 54H57"],
    layers: ["M6 14H58V21H6ZM6 43H58V50H6Z","M6 29H58V35H6ZM16 14V6M32 14V6M48 14V6"],
    halo: [disk(32,32,27),disk(32,32,15)],
    dna: ["M15 6C15 25 49 36 49 58M49 6C49 25 15 36 15 58","M17 11H47M22 20H42M22 44H42M17 53H47"],
    lag: [axes+curve,"M10 46H19"],
    log: [axes+curve,"M19 46C29 46 26 14 36 14"],
    plateau: [axes+curve,"M36 14H45Q51 14 57 41"],
    rise: [axes,"M12 48Q41 48 52 10M42 15L52 10 56 21"],
    fall: [axes,"M12 15H29Q44 15 55 47M44 42L55 47 57 36"],
    gut: ["M22 56V49Q8 49 8 39V18Q8 9 17 9H47Q56 9 56 18V41Q56 50 45 50H32V56","M18 37V22Q18 18 24 18H42Q50 18 46 26H29Q23 26 25 33H42Q49 33 45 41H28"],
    leaf: ["M14 49Q-1 16 53 8Q57 61 14 49Z","M7 57L42 22M23 41V30M30 34H41"],
    net: ["M10 17L34 9 55 26 44 53 16 49ZM10 17L44 53M16 49L55 26M34 9L29 37",dots(5,[10,17],[34,9],[55,26],[44,53],[16,49],[29,37])],
    burst: ["M24 10A24 24 0 1 0 54 41L40 38 48 28 30 30 36 18 23 24Z",dots(3,[44,10],[54,20],[54,32],[19,37],[30,47])],
    blood: ["M6 33C6 9 58 9 58 33S6 58 6 33Z","M16 30C20 19 44 19 48 30Q32 42 16 30Z"],
    phage: ["M32 5L46 13V28L32 36 18 28V13ZM32 36V46M15 56L22 46H42L49 56M32 46V58","M25 17L38 23 27 26 36 14"],
    split: ["M8 13L23 25M41 39L56 51M8 51L23 39M41 25L56 13","M35 8L27 30H37L29 56"],
    target: [disk(30,34,23)+disk(30,34,13),"M30 34L55 9M44 10L55 9 54 20"],
    out: ["M38 10A23 23 0 1 0 38 54","M26 32H58M48 22L58 32 48 42"],
    flow: ["M8 14H54M8 32H54M8 50H54","M46 7L54 14 46 21M46 25L54 32 46 39M46 43L54 50 46 57"],
    cluster: [dots(7,[24,15],[40,16],[15,29],[47,31],[24,44],[39,47]),disk(31,30,8)],
    chain: [dots(6,[10,44],[32,34],[54,20]),dots(6,[22,42],[42,25])],
    udder: ["M8 9Q5 42 32 42T56 9M16 39V51Q19 59 23 51V42M40 42V51Q44 59 48 51V39","M32 40Q25 33 32 17M10 18Q21 25 26 13"],
    lung: ["M27 17Q15 15 8 39T27 47ZM37 17Q49 15 56 39T37 47Z","M32 6V25L18 39M32 25L46 39M23 34L16 32M41 34L48 32"],
    rings: [disk(32,32,25)+disk(32,32,17),disk(32,32,9)],
    brain: ["M32 12Q24 2 17 15Q7 16 10 27Q1 38 13 44Q15 58 25 54L32 50Q46 61 51 45Q64 40 55 28Q58 13 47 15Q41 2 32 12Z","M32 12V50M10 27Q21 24 21 34M23 20L32 26M13 44Q18 39 23 44M54 28Q44 27 44 35M32 40Q44 35 48 46"],
    skin: ["M6 26Q15 30 22 24T40 25T58 26V52H6ZM6 36Q15 40 23 35T41 36T58 37","M19 25Q25 5 35 13T46 28M15 43H22M34 45H44"],
    heart: ["M32 55C-22 20 22 -4 32 21C42 -4 86 20 32 55Z","M12 31H23L28 23 35 41 40 31H52"],
    spore: [rod,disk(39,25,8)],
    bird: ["M10 56Q19 45 15 30Q12 12 33 14T49 35L42 39Q33 43 44 56M20 15Q14 4 24 9Q31 0 34 10Q47 4 41 15","M46 24L59 32 45 35Z"+disk(34,25,2)],
    muscle: ["M5 42Q16 41 20 29T46 12L55 7 59 19Q49 23 46 34T19 49L9 55Z","M21 40L39 22M29 41L44 26M18 33L35 19"],
    bone: ["M10 38Q2 48 13 51Q16 62 26 54L28 46 46 28Q60 26 56 16L49 13Q46 2 36 10L35 18 18 35Z","M24 39L40 23"],
    drop: ["M32 5Q12 30 12 38A20 20 0 0 0 52 38Q52 30 32 5Z","M21 38Q21 46 29 48"],
    ear: ["M40 45Q53 33 51 20C49 1 12 2 12 25Q12 33 19 37Q24 41 23 49C22 61 39 61 40 45Z","M21 24C21 9 46 14 40 29Q29 32 32 42M22 21Q31 21 31 28"],
    mouth: ["M5 29Q21 12 32 19Q43 12 59 29Q32 63 5 29ZM6 29Q32 35 58 29","M20 33V45Q32 66 44 45V33ZM32 34V43"],
    cow: ["M14 23Q11 12 32 15Q53 12 50 23L45 48H19ZM14 22L4 16Q2 30 15 30M50 22L60 16Q62 30 49 30M17 17Q8 12 11 5L23 15M47 17Q56 12 53 5L41 15",eyes+"M15 48Q15 39 32 39T49 48T32 57T15 48Z"+dots(2,[24,48],[40,48])],
    sheep: ["M15 23Q32 8 49 23Q48 49 32 56Q16 49 15 23ZM15 23Q0 25 6 36L16 30M49 23Q64 25 58 36L48 30","M14 24Q5 13 19 13Q20 4 30 9Q41 2 44 13Q58 12 50 24Q39 29 31 23Q22 29 14 24Z"+eyes+"M27 44L32 48 37 44"],
    pig: [disk(32,34,23)+"M11 23L6 7 22 13M53 23L58 7 42 13",eyes+"M19 43Q19 34 32 34T45 43T32 52T19 43Z"+dots(1.5,[27,43],[37,43])],
    wave: ["M6 31Q12 7 19 31T32 31T45 31T58 31","M6 39Q12 15 19 39T32 39T45 39T58 39"],
    eye: ["M4 32Q32 1 60 32Q32 63 4 32Z",disk(32,32,13)+disk(32,32,5)],
    hoof: ["M13 7L17 26 7 48Q17 56 28 51L32 30 36 51Q47 56 57 48L47 26 51 7","M17 26Q32 20 47 26M11 41L27 44M37 44L53 41"],
    cell: [cell,disk(30,31,12)+disk(33,28,3)],
    capsid: [shell,"M8 19L44 25 32 59 20 25 56 19M8 45L20 25 32 5 44 25 56 45M8 45H56"],
    brick: ["M6 21Q6 13 14 13H50Q58 13 58 21V43Q58 51 50 51H14Q6 51 6 43Z","M16 18Q25 18 26 26H38Q39 18 48 18V46Q39 46 38 38H26Q25 46 16 46Z"],
    bars: [disk(32,32,26),"M16 23V35M21 19V43M26 25V47M31 17V40M36 21V44M41 16V37M46 24V43M51 26V35"],
    fusion: ["M11 34C-1 14 20 3 31 13C54 2 65 24 53 35C62 53 38 64 27 51C9 60 0 42 11 34Z",dots(6,[20,25],[41,23],[32,41])],
    moon: ["M38 7A25 25 0 1 0 57 40A22 22 0 0 1 38 7Z","M43 13H55L43 26H55"],
    whole: ["M10 45L18 23 16 5 28 15 42 10 48 17 47 35 55 54H37L31 36 23 53Q10 61 10 45Z","M43 12Q56 16 55 36L48 31M13 39L26 44"+disk(26,25,2)+disk(17,47,1)],
    egg: ["M32 5C13 5 -5 58 32 58S51 5 32 5Z",disk(32,37,13)],
    paw: [dots(6,[10,29],[23,15],[41,15],[54,29]),"M17 44Q32 15 47 44Q54 61 32 53Q10 61 17 44Z"],
    bullet: ["M12 50V27A20 20 0 0 1 52 27V50ZM12 56H52","M21 44L43 38 21 32 43 26 25 21"],
    virus: [disk(32,32,20)+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `M${32+20*Math.cos(a)} ${32+20*Math.sin(a)}l${8*Math.cos(a)} ${8*Math.sin(a)}`}).join(""),disk(32,32,14)+"M24 32Q28 20 32 32T40 32"],
    liver: ["M7 45Q4 9 29 14L55 18Q64 31 38 37L24 48Q8 59 7 45Z","M34 16Q37 29 30 40M15 32Q16 22 24 22"],
    antibody: ["M10 10L28 34V56H36V34L54 10M20 7L32 23 44 7","M6 14L19 4M45 4L58 14"]
  };

  function illustration(key) {
    const [outline, detail, ink] = art[key];
    return `<svg viewBox="0 0 64 64" aria-hidden="true" stroke="currentColor" stroke-width="2.5"
        stroke-linejoin="round" stroke-linecap="round" fill="currentColor" fill-opacity=".13">
      <path d="${outline}" fill-rule="evenodd" fill-opacity="${key === 'negative' ? .65 : .13}"/>
      <path d="${detail}" style="color:${ink || 'var(--mark)'}" fill-opacity=".32"
        stroke-width="${['lag','log','plateau'].includes(key) ? 6 : 2.5}"/>
    </svg>`;
  }

  function shuffled() {
    const order = [0, 1, 2];
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  }

  window.mountVisualReview = function (root, jump, topicId) {
    const [title, ...cards] = window.visualReviews[topicId];
    root.innerHTML = `
      <div class="vr-meta">Visual review · 1–2 min</div>
      <h2 tabindex="-1"></h2>
      <div class="vr-prompt" aria-live="polite"></div>
      <div class="vr-deck"></div>
      <div class="vr-detail" role="status" aria-atomic="true"></div>
      <div class="vr-actions">
        <button type="button" class="vr-reset">Explore</button>
        <button type="button" class="vr-next"></button>
      </div>`;
    const find = selector => root.querySelector(selector);
    const heading = find("h2");
    const prompt = find(".vr-prompt");
    const deck = find(".vr-deck");
    const detail = find(".vr-detail");
    const reset = find(".vr-reset");
    const next = find(".vr-next");
    heading.textContent = title;
    jump.onclick = () => {
      heading.focus({preventScroll:true});
      root.scrollIntoView({block:"start", behavior:"instant"});
    };

    let order = null;
    let step = 0;
    let solved = false;
    const tiles = cards.map(([key, label], i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.innerHTML = illustration(key) + "<span></span>";
      button.lastChild.textContent = label;
      button.onclick = () => order ? answer(i) : explore(i);
      deck.append(button);
      return button;
    });

    function explain(head, body, state = "") {
      detail.dataset.result = state;
      detail.innerHTML = "<strong></strong><span></span>";
      detail.firstChild.textContent = head;
      detail.lastChild.textContent = body;
    }

    function explore(i) {
      order = null;
      next.hidden = false;
      reset.hidden = true;
      prompt.textContent = "Select a picture to explore each idea.";
      tiles.forEach((tile, j) => {
        tile.disabled = false;
        tile.querySelector("small")?.remove();
        tile.removeAttribute("data-result");
        tile.setAttribute("aria-pressed", i === j);
      });
      explain(cards[i][2], cards[i][3]);
      next.textContent = "Match the clues →";
    }

    function ask() {
      solved = false;
      reset.hidden = false;
      next.hidden = true;
      tiles.forEach(tile => {
        tile.disabled = false;
        tile.querySelector("small")?.remove();
        tile.removeAttribute("aria-pressed");
        tile.removeAttribute("data-result");
      });
      prompt.textContent = `Clue ${step + 1} of 3 · ${cards[order[step]][2]}`;
      explain("Which picture matches?", "Choose a concept above to check your answer.");
      tiles[0].focus({preventScroll:true});
    }

    function answer(i) {
      if (solved) return;
      const [,label,cue,why] = cards[i];
      solved = i === order[step];
      tiles[i].dataset.result = solved ? "yes" : "no";
      if (!solved) {
        explain("Try again · " + label, cue + ". " + why, "no");
        return;
      }
      explain((step === 2 ? "All 3 matched · " : "Correct · ") + label, why, "yes");
      next.textContent = step === 2 ? "Play again ↻" : "Next clue →";
      next.hidden = false;
      tiles.forEach((tile, j) => {
        tile.disabled = true;
        if (j !== i) tile.removeAttribute("data-result");
        if (step === 2) {
          const cue = document.createElement("small");
          cue.textContent = cards[j][2];
          tile.append(cue);
        }
      });
      next.focus({preventScroll:true});
    }

    reset.onclick = () => {
      explore(order[step]);
      find('[aria-pressed="true"]').focus({preventScroll:true});
    };
    next.onclick = () => {
      if (!order || step === 2) {
        order = shuffled();
        step = 0;
      } else step++;
      ask();
    };
    explore(0);
  };
})();
