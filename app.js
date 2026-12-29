{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const won = n => Math.round(n).toLocaleString("ko-KR");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const byId = Object.fromEntries([...WORKS, ...EXTRA].map(w => [w.id, w]));
document.documentElement.classList.add("js");
/* 구역이 이 쪽에 있을 때만 채운다 */
const put = (q, h) => { const el = $(q); if (el) el.innerHTML = h; return el; };
const css = k => getComputedStyle(document.documentElement).getPropertyValue(k).trim();
const seed = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
let ticks = () => {};   // 보기 창을 여닫을 때 회전 진열을 멈추고 다시 돌린다

/* 예전 포트폴리오 주소(#film, #dash)로 들어와도 첫 쪽이 처음부터 열리게 한다 */
if (/^#(film|dash)$/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);

/* ── 아이콘 ── */
const I = {
  stack: '<path d="M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5"/>', app: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M7 13l3 2.5L7 18M13 18h4"/>', star: '<path d="M12 3l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8z"/>',
  auto: '<path d="M4 12a8 8 0 0113.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 01-13.7 5.6L4 15.5M4 20v-4.5h4.5"/>', search: '<path d="M4 20V11M9 20V5M14 20v-6"/><circle cx="17.5" cy="9.5" r="3.5"/><path d="M20 12l2 2"/>', code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/>', teach: '<path d="M3 5h18v11H3zM12 16v4M8 20h8M8 12l3-3 2 2 3-3"/>',
  down: '<path d="M3 5l6 7 4-4 8 10M21 12v6h-6"/>', shield: '<path d="M12 3l8 3v5.5c0 4.7-3.3 8.2-8 9.5-4.7-1.3-8-4.8-8-9.5V6zM8.5 12l2.5 2.5 4.5-5"/>', book: '<path d="M5 4h10a4 4 0 014 4v12H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11M9 8h6"/>',
  ask: '<path d="M4 5h16v11H10l-4 4v-4H4zM9.5 9.2a2.5 2.5 0 113.6 2.2c-.8.4-1.1.8-1.1 1.6M12 14.6v.1"/>', lead: '<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>', help: '<path d="M8 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2 20c0-3.5 2.6-6 6-6s6 2.5 6 6M16 11a3 3 0 10-1-5.8M17 14c3 .3 5 2.6 5 6"/>',
  ok: '<path d="M4 12.5l5 5L20 6.5"/>', hold: '<path d="M12 7v6M12 17v.5"/><circle cx="12" cy="12" r="9"/>', stop: '<svg viewBox="0 0 16 16"><path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z"/></svg>', go: '<svg viewBox="0 0 16 16"><path d="M4 2l10 6-10 6z"/></svg>',
};
const ic = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;

/* ── 글 채우기 ── */
put("#float", FLOAT.map(([k, v, t]) => `<div>${ic(k)}<p><b>${esc(v)}</b><span>${esc(t)}</span></p></div>`).join(""));
put("#hcert", CERT.slice(0, 3).map(c => `<li>${esc(c[0])}</li>`).join(""));
put("#cert", CERT.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join(""));
put("#skills", SKILLS.map(([k, t, p, e, h, g]) => `<a href="${h}">${ic(k)}<h3>${esc(t)}</h3><p>${esc(p)}</p><p class="ev">${esc(e)}</p><span class="go">${esc(g)}</span></a>`).join(""));
put("#case", CASES.map(([p, m, v, d]) => `<li><p class="pb">${esc(p)}</p><p class="mk">${esc(m)}</p><div class="re"><b>${esc(v)}</b><p>${esc(d)}</p></div></li>`).join(""));
put("#hows", HOW.map(([t, p]) => `<li><b>${esc(t)}</b><p>${esc(p)}</p></li>`).join(""));
put("#safe", SAFE.map(t => `<li>${esc(t)}</li>`).join(""));
put("#tools", TOOLS.map(t => `<li>${esc(t)}</li>`).join(""));
put("#hidden", HIDDEN.map(t => `<li>${esc(t)}</li>`).join(""));
put("#lane", ROAD.map(([y, t, p, k]) => `<li class="${k ? "k" : ""}"><div class="y">${y}</div><b>${esc(t)}</b><p>${esc(p)}</p></li>`).join(""));
put("#award", TEAM.map(t => `<li>${esc(t)}</li>`).join(""));
if (SITE.email) put("#mail", `<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>`);
const verb = w => w.src ? (w.kind === "play" ? "해보기" : "영상") : "자료";
put("#topics", TOPICS.map(([t, p, ids]) => `<li><div><b>${esc(t)}</b><p>${esc(p)}</p></div><div class="bt">${ids.map(i => `<button type="button" data-open="${i}" aria-label="${esc(byId[i].t)} ${verb(byId[i])}">${verb(byId[i])}${verb(byId[i]) === "영상" ? " " + esc(byId[i].m) : ""}</button>`).join("")}</div></li>`).join(""));
const tile = w => `<button type="button" class="tile" data-open="${w.id}"><span class="pic"><img src="img/w_${w.id}.webp" alt="" loading="lazy" width="960" height="600"${w.pos ? ` style="object-position:${w.pos}"` : ""}><span class="tag${w.m === "해보기" ? " go" : ""}">${esc(w.m)}</span></span><b>${esc(w.t)}</b><p>${esc(w.d)}</p></button>`;
put("#pgrid", PICK.map(i => tile(byId[i])).join(""));
const kv = ([v, t, p]) => `<div><dt>${esc(t)}</dt><dd>${esc(v)}</dd><p>${esc(p)}</p></div>`;
put("#akpi", AKPI.map(kv).join(""));
put("#dlec", LKPI.map(([v, t]) => `<li><b>${esc(v)}</b>${esc(t)}</li>`).join(""));
let zoomAt = () => {};
/* ── 스크롤 이야기 ── */
if ($("#flow")) {
  $("#fbig").innerHTML = FLOW.map(f => `<span>${esc(f[0])}</span>`).join("");
  $("#ftxt").innerHTML = FLOW.map(f => `<article><h2>${esc(f[1])}</h2><p>${esc(f[2])}</p><p class="ev">${esc(f[3])}</p></article>`).join("");
  $("#fnav").innerHTML = FLOW.map((f, i) => `<button type="button" aria-label="${i + 1}. ${esc(f[1])}"><i></i></button>`).join("");
  $("#fstill").innerHTML = FLOW.map((f, i) => `<article><img src="img/flow_${i + 1}.webp" alt="" loading="lazy" width="900" height="640"><div><h3>${esc(f[1])}</h3><p>${esc(f[2])}</p><p class="ev">${esc(f[3])}</p></div></article>`).join("");
  const still = () => document.documentElement.classList.add("nogl");
  window.__flowStill = still;
  const gl = (() => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } })();
  if (calm || !gl) still();
  else { // 이야기 구역이 가까워지면 3D 를 불러온다
    const near = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; near.disconnect(); const s = document.createElement("script"); s.src = "flow.js"; s.onerror = still; document.body.append(s); }, { rootMargin: "1600px" }); near.observe($("#flow"));
  }
}
/* ── 분석 체험 ── */
if ($("#demo")) {
  $("#dname").textContent = DEMO.name;
  $("#dproc").innerHTML = DEMO.proc.map((p, i) => `<button type="button" data-i="${i}">${esc(p.n)}</button>`).join("");
  const sum = a => a.reduce((x, y) => x + y, 0), avg = a => a.length ? sum(a) / a.length : 0;
  let dp = 0, dc = 0; const tip = $("#tip"), lab = $(".lab");
  /* 앞뒤 달 평균을 견주어 판정. 20% 넘게 줄고, 우연히 그럴 확률이 5%보다 작을 때만 ‘효과 있음’ */
  function judge(c) {
    if (!c.act) return null;
    const a = c.m.slice(0, c.act - 1), b = c.m.slice(c.act - 1), A = avg(a), B = avg(b), drop = (A - B) / A, z = (A - B) / Math.sqrt(sum(a) / a.length ** 2 + sum(b) / b.length ** 2);
    return { A, B, drop, z, ok: drop > .2 && z > 1.96 };
  }
  function drawDemo(first) {
    const P = DEMO.proc[dp], C = P.c, tot = sum(C.map(c => sum(c.m))), c = C[dc], rows = C.map((x, i) => [i, sum(x.m)]), mx = Math.max(...rows.map(r => r[1]));
    $$("#dproc button").forEach((b, i) => b.setAttribute("aria-pressed", i === dp));
    const real = rows.filter(r => C[r[0]].n !== "기타").sort((a, b) => b[1] - a[1]), top2 = real.slice(0, 2);
    $("#dkpi").innerHTML = `<div><span>한 해 불량</span><b>${won(tot)}건</b></div><div><span>불량률</span><b>${(tot / P.q / 12 * 1e6 / 1e4).toFixed(2)}%</b></div><div><span>많은 원인 두 가지의 몫</span><b>${Math.round(sum(top2.map(r => r[1])) / tot * 100)}%</b></div>`;
    $("#dt1").innerHTML = `${esc(P.n)} 원인별 건수 <small>막대를 눌러 보십시오</small>`;
    const order = [...real, ...rows.filter(r => C[r[0]].n === "기타")];
    if (first || $("#dbar").dataset.p !== String(dp)) {
      $("#dbar").dataset.p = dp;
      $("#dbar").innerHTML = order.map(([i, n]) => `<button type="button" data-i="${i}"><span>${esc(C[i].n)}</span><span class="tr"><i style="width:0"></i></span><span class="vv">${won(n)}<small>${Math.round(n / tot * 100)}%</small></span></button>`).join("");
      requestAnimationFrame(() => requestAnimationFrame(() => $$("#dbar i").forEach((el, k) => el.style.width = order[k][1] / mx * 100 + "%")));
    }
    $$("#dbar button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === dc));
    /* 월별 막대 */
    $("#dt2").innerHTML = `${esc(P.n)} ${esc(c.n)} 월별 건수 <small>${c.act ? css("--cw").replace(/"/g, "") : ""}</small>`;
    const nar = $("#dtrend").clientWidth < 480, W = nar ? Math.max(280, $("#dtrend").clientWidth) : 620, H = 300, x0 = 40, y0 = 262, ph = 214, m = Math.max(...c.m), st = m > 100 ? 50 : m > 40 ? 20 : m > 16 ? 10 : 5, ym = Math.ceil(m / st) * st, bw = (W - x0) / 12, Y = v => y0 - v / ym * ph;
    let s = ""; for (let v = 0; v <= ym; v += st * (ym / st > 4 ? 2 : 1)) s += `<line x1="${x0}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}" stroke="${css("--cg")}"/><text x="${x0 - 10}" y="${Y(v) + 5}" text-anchor="end">${v}</text>`;
    c.m.forEach((v, i) => { const af = c.act && i >= c.act - 1, x = x0 + i * bw + 1 + bw * .13, w = bw * .74, h = Math.max(2, y0 - Y(v)), r = 4;
      s += `<g data-m="${i}"><path class="m" fill="${css(af ? "--c2" : "--c1")}" d="M${x} ${y0}v${-(h - r)}q0 ${-r} ${r} ${-r}h${w - r * 2}q${r} 0 ${r} ${r}v${h - r}z"/><text x="${x + w / 2}" y="${y0 + 24}" text-anchor="middle">${i + 1}${nar ? "" : "월"}</text><rect class="hit" x="${x0 + i * bw}" y="${y0 - ph}" width="${bw}" height="${ph + 30}"/></g>`; });
    if (c.act) { const x = x0 + (c.act - 1) * bw, r = c.act > 7; s += `<line x1="${x}" x2="${x}" y1="22" y2="${y0}" stroke="${css("--c3")}" stroke-width="2" stroke-dasharray="5 5"/><text class="act" x="${x + (r ? -10 : 10)}" y="34" text-anchor="${r ? "end" : "start"}">${c.act}월 조치 시작</text>`; }
    $("#dtrend").innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(P.n)} ${esc(c.n)} 월별 불량 건수 ${c.m.join(", ")}">${s}</svg>`;
    /* 판정 */
    const j = judge(c), share = Math.round(sum(c.m) / tot * 100);
    const [cls, k, word] = !j ? ["no", "hold", "조치 전"] : j.ok ? ["ok", "ok", "효과 있음"] : ["hold", "hold", "판단 보류"];
    const txt = !j ? `${c.n}은(는) 이 공정 불량의 ${share}%입니다. 달마다 ${won(Math.min(...c.m))}~${won(Math.max(...c.m))}건으로 비슷하게 나옵니다. 아직 조치하지 않았으니 ${real[0][1] > sum(c.m) ? `몫이 더 큰 ${C[real[0][0]].n}부터 보는 편이 낫습니다.` : "먼저 원인을 확인할 차례입니다."}`
      : j.ok ? `${c.what}. 달 평균 ${won(j.A)}건이 ${won(j.B)}건으로 ${Math.round(j.drop * 100)}% 줄었습니다. 기준인 20%를 넘었고 우연으로 보기 어렵습니다.`
      : `${c.what}. 달 평균 ${won(j.A)}건이 ${won(j.B)}건으로 ${Math.round(j.drop * 100)}% 줄었지만 기준인 20%에 못 미칩니다. 효과가 있다고 말하기는 이릅니다.`;
    $("#djudge").innerHTML = `<span class="mk ${cls}">${ic(k)}${word}</span><p>${esc(txt)}</p>`;
    $("#dtable").innerHTML = `<table><thead><tr><th scope="col">원인</th>${c.m.map((_, i) => `<th scope="col">${i + 1}월</th>`).join("")}<th scope="col">합계</th></tr></thead><tbody>${order.map(([i, n]) => `<tr><th scope="row">${esc(C[i].n)}</th>${C[i].m.map(v => `<td>${v}</td>`).join("")}<td><b>${won(n)}</b></td></tr>`).join("")}</tbody></table>`;
  }
  $("#dproc").onclick = e => { const b = e.target.closest("button"); if (b) { dp = +b.dataset.i; dc = 0; drawDemo(); } };
  $("#dbar").onclick = e => { const b = e.target.closest("button"); if (b) { dc = +b.dataset.i; drawDemo(); } };
  $("#dtrend").addEventListener("pointermove", e => {
    const g = e.target.closest("g[data-m]"); if (!g) return tip.classList.remove("on");
    const c = DEMO.proc[dp].c[dc], i = +g.dataset.m, r = lab.getBoundingClientRect(), b = $(".m", g).getBoundingClientRect();
    tip.innerHTML = `${i + 1}월 ${esc(c.n)} <b>${c.m[i]}건</b>${c.act ? `<br>${i >= c.act - 1 ? "조치 뒤" : "조치 전"}` : ""}`; tip.classList.add("on");
    tip.style.transform = `translate(${Math.min(r.width - tip.offsetWidth - 8, Math.max(8, b.left - r.left + b.width / 2 - tip.offsetWidth / 2))}px,${b.top - r.top - tip.offsetHeight - 8}px)`;
  });
  $("#dtrend").addEventListener("pointerleave", () => tip.classList.remove("on"));
  drawDemo(true); { let w = 0; new ResizeObserver(() => { const n = $("#dtrend").clientWidth; if (Math.abs(n - w) > 20) { w = n; drawDemo(); } }).observe($("#dtrend")); }
}
/* ── 회전 진열 ── */
if ($("#ring")) {
  const ring = $("#ring"), stage = $("#stage"), NA = APPS.length; let ai = 0, at = 0, ago = !calm, aseen = false, ahold = false;
  ring.innerHTML = APPS.map(([k, t], i) => `<button type="button" data-i="${i}" aria-label="${esc(t)}"><img src="img/a_${k}.webp" alt="" loading="lazy" width="1200" height="750"></button>`).join("");
  $("#cdots").innerHTML = APPS.map((a, i) => `<button type="button" data-i="${i}" aria-label="${esc(a[1])}"><i></i></button>`).join("");
  const cards = $$("button", ring);
  function place() {
    const w = cards[0].offsetWidth, narrow = innerWidth < 700;
    cards.forEach((c, i) => {
      let d = ((i - ai) % NA + NA) % NA; if (d > NA / 2) d -= NA; const s = Math.sign(d), a = Math.abs(d);
      const x = a === 0 ? 0 : a === 1 ? (narrow ? .74 : .8) : a === 2 ? 1.2 : 1.42, z = a === 0 ? 0 : a === 1 ? -190 : a === 2 ? -300 : -460, ry = a === 0 ? 0 : a === 1 ? 46 : 54;
      c.style.transform = `translate3d(${s * x * w}px,0,${z}px) rotateY(${-s * ry}deg)`; c.style.opacity = a > 2 ? 0 : 1; c.style.filter = a ? `brightness(${a === 1 ? .97 : .93})` : "none"; c.style.zIndex = 9 - a;
      c.inert = a > 2; c.setAttribute("aria-current", d === 0); c.tabIndex = a > 2 ? -1 : 0;
    });
    $$("#cdots button").forEach((b, i) => i === ai ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
    const [, t, kind, one, pb, ck, id] = APPS[ai]; $("#cname").textContent = t;
    $("#cinfo").innerHTML = `<div class="t"><span>${esc(kind)}</span><h3>${esc(t)}</h3><p>${esc(one)}</p>${id ? `<button type="button" class="pill white" data-open="${id}">여기서 해 보기</button>` : ""}</div><div><h4>불편했던 점</h4><p>${esc(pb)}</p></div><div><h4>${/시험|걸립|밖으로/.test(ck) ? "확인한 것" : "하는 일"}</h4><p>${esc(ck)}</p></div>`;
  }
  function turn(i) { ai = (i + NA) % NA; place(); aTick(); }
  function aTick() { clearTimeout(at); if (ago && aseen && !ahold && !document.hidden && !$("#vw").open) at = setTimeout(() => turn(ai + 1), 4200); }
  function stopBtn() { $("#cstop").innerHTML = ago ? I.stop : I.go; $("#cstop").setAttribute("aria-label", ago ? "자동 넘김 멈추기" : "자동으로 넘기기"); }
  $("#cp").onclick = () => turn(ai - 1); $("#cn").onclick = () => turn(ai + 1);
  $("#cstop").onclick = () => { ago = !ago; stopBtn(); aTick(); };
  $("#cdots").onclick = e => { const b = e.target.closest("button"); if (b) turn(+b.dataset.i); };
  let ax = 0, moved = false;
  ring.onclick = e => { const b = e.target.closest("button"); if (!b || moved) return; const i = +b.dataset.i; if (i !== ai) turn(i); else zoomAt(i); };
  stage.addEventListener("pointerdown", e => { ax = e.clientX; moved = false; });
  stage.addEventListener("pointerup", e => { const d = e.clientX - ax; if (Math.abs(d) > 46) { moved = true; turn(ai + (d < 0 ? 1 : -1)); setTimeout(() => moved = false, 60); } });
  stage.addEventListener("dragstart", e => e.preventDefault());
  $("#apps").addEventListener("keydown", e => { if (e.key === "ArrowRight") turn(ai + 1); if (e.key === "ArrowLeft") turn(ai - 1); });
  [stage, $("#cinfo"), $(".ctrl")].forEach(el => { el.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { ahold = true; aTick(); } }); el.addEventListener("pointerleave", () => { ahold = false; aTick(); }); });
  $("#apps").addEventListener("focusin", e => { if (e.target.matches(":focus-visible")) { ahold = true; aTick(); } }); $("#apps").addEventListener("focusout", () => { ahold = false; aTick(); });
  new IntersectionObserver(([e]) => { aseen = e.isIntersecting; aTick(); }, { threshold: .4 }).observe(stage);
  new ResizeObserver(place).observe(stage); place(); stopBtn(); ticks = aTick; document.addEventListener("visibilitychange", aTick);
  zoomAt = i => { const [k, t, , one] = APPS[i], el = document.createElement("img"); el.src = `img/a_${k}.webp`; el.alt = t + " 화면"; show(t, one, el, false); };
}
/* ── 작품관 ── */
if ($("#grid")) {
  let kind = "all", full = false; const FIRST = 8;
  $("#chips").innerHTML = Object.entries(KIND).map(([k, t]) => `<button type="button" data-k="${k}">${t}<small>${k === "all" ? WORKS.length : WORKS.filter(w => w.kind === k).length}</small></button>`).join("");
  function drawWorks() {
    const set = kind === "all" ? WORKS : WORKS.filter(w => w.kind === kind), cut = kind === "all" && !full ? set.slice(0, FIRST) : set;
    $("#grid").innerHTML = cut.map(tile).join("");
    $$("#chips button").forEach(b => b.setAttribute("aria-pressed", b.dataset.k === kind));
    const rest = set.length - cut.length; $("#more").hidden = !rest; $("#more").textContent = `작품 ${rest}개 더 보기`;
  }
  $("#chips").onclick = e => { const b = e.target.closest("button"); if (b) { kind = b.dataset.k; drawWorks(); } };
  $("#more").onclick = () => { full = true; drawWorks(); $$("#grid .tile")[FIRST].focus({ preventScroll: true }); };
  drawWorks();
}
/* ── 작업 기록 ── */
if ($("#bars")) {
  let mon = ""; const maxM = Math.max(...MONTHS.map(m => m[1])), maxK = Math.max(...KINDS.map(k => k[1]));
  $("#bars").innerHTML = MONTHS.map(([m, n]) => `<button type="button" data-m="${m}" aria-label="${+m}월 ${n}건"><b>${n}</b><i style="height:${n / maxM * 74}%"></i><span>${+m}월</span></button>`).join("");
  $("#kinds").innerHTML = KINDS.map(([t, n]) => `<div><span>${esc(t)}</span><i style="width:${n / maxK * 100}%"></i><b>${n}</b></div>`).join("");
  function drawLog() {
    const q = $("#q").value.trim().toLowerCase(), r = LOG.filter(([d, k, t]) => (!mon || d.startsWith(mon + ".")) && (!q || (d + k + t).toLowerCase().includes(q)));
    $("#list").innerHTML = r.map(([d, k, t]) => `<li><span>${d}</span><span>${esc(k)}</span>${esc(t)}</li>`).join("") || '<li class="none">찾는 작업이 없습니다. 다른 낱말로 찾아보십시오.</li>';
    $("#cnt").textContent = `${mon ? +mon + "월" : "전체"} ${mon ? MONTHS.find(m => m[0] === mon)[1] : 238}건 가운데 ${r.length}건 표시`; $$("#bars button").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === mon));
  }
  $("#bars").onclick = e => { const b = e.target.closest("button"); if (b) { mon = mon === b.dataset.m ? "" : b.dataset.m; drawLog(); } };
  $("#q").oninput = drawLog; drawLog();
}
/* ── 첫 쪽: 회사, 목차, 핵심 역량, 주요 업무, 역량별 AI 도구 ── */
const bars = ([t, u, rows]) => { const m = Math.max(...rows.map(r => r[1])); return `<figure class="mini"><figcaption>${esc(t)}</figcaption>${rows.map(([n, v], i) => `<div><span>${esc(n)}</span><i style="width:${v / m * 100}%"${i === rows.length - 1 ? ' class="hi"' : ""}></i><b>${won(v)}${esc(u)}</b></div>`).join("")}</figure>`; };
if ($("#firm")) {
  put("#firm", FIRMS.map(([y, n, h, w, m, r, L]) => `<article><div class="fh"><span>${esc(y)}</span><span>${esc(h)}</span></div><h3>${esc(n)}</h3><p class="fr">${esc(r)} <small>${esc(m)}</small></p><p>${esc(w)}</p><ul>${L.map(x => `<li>${esc(x)}</li>`).join("")}</ul></article>`).join(""));
  /* 이 쪽의 내용: 요약 아래 단추 줄과 오른쪽 점 */
  const SEC = [["#brief", "경력 요약"], ["#able", "핵심 역량"], ["#duty", "주요 업무"], ["#star", "대표 사례"], ["#result", "불량률 변화"], ["#field8", "전체 활동"], ["#road", "걸어온 길"], ["#lic", "자격과 수상"], ["#aix", "AI 활용"]];
  put("#toc", SEC.slice(1).map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join(""));
  const rail = document.createElement("nav"); rail.id = "rail"; rail.setAttribute("aria-label", "이 쪽의 위치");
  rail.innerHTML = SEC.map(([h, t]) => `<a href="${h}"><span>${esc(t)}</span><i></i></a>`).join(""); $("#main").append(rail);
  const spot = () => {
    const y = innerHeight * .4; let at = -1; SEC.forEach(([h], i) => { if ($(h).getBoundingClientRect().top < y) at = i; });
    $$("a", rail).forEach((a, i) => i === at ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
    /* 자체 장면 점이 있는 이야기 구간과 바닥에서는 감춘다 */
    const s = $("#star").getBoundingClientRect(), f = $("footer").getBoundingClientRect(), n = $("#aix .night").getBoundingClientRect();
    rail.classList.toggle("off", at < 0 || (s.top < y && s.bottom > innerHeight * .6) || f.top < innerHeight * .7);
    $("#hd").classList.toggle("solid", n.top < 76 && n.bottom > 14);   // 짙은 띠 위에서는 머리띠가 잿빛으로 비치지 않게 한다
    rail.classList.toggle("inv", n.top < innerHeight * .5 && n.bottom > innerHeight * .5);
  };
  let sp = 0; addEventListener("scroll", () => { if (!sp) sp = requestAnimationFrame(() => { sp = 0; spot(); }); }, { passive: true }); spot();
  /* 핵심 역량 여섯 가지 */
  const own = k => DUTY.filter(d => d.a.split(" ").includes(k)).length;
  put("#ab6", ABLE.map(a => `<button type="button" data-k="${a.k}"><span class="at">${ic(a.ic)}<b>${esc(a.t)}</b></span><span class="av">${esc(a.v)}<small>${esc(a.s)}</small></span><span class="ap">${esc(a.p)}</span><span class="go">관련 업무 ${own(a.k)}건 보기</span></button>`).join(""));
  put("#know", KNOW.map(t => `<li>${esc(t)}</li>`).join(""));
  /* 주요 업무 열한 가지 */
  const li = x => x.map(t => `<li>${esc(t)}</li>`).join(""), all = $("#dall"), AN = Object.fromEntries(ABLE.map(a => [a.k, a.t])), RO = { "총괄": 1, "주관": 2 };
  put("#dl2", DUTY.map((d, i) => `<li data-a="${d.a}"><details${i ? "" : " open"}><summary><i>${i + 1}</i><span class="dn"><b>${esc(d.t)}</b><small>${esc(d.y)}</small></span><span class="do">${esc(d.d[DUTYLINE[i]])}</span><span class="ro r${RO[d.o] || 3}">${esc(d.o)}</span><span class="dv"><b>${esc(d.v)}</b><small>${esc(d.s)}</small></span></summary>
    <div class="db"><p class="dw">${esc(d.w)}</p><div class="d3"><div><h4>문제</h4><p>${esc(d.p)}</p></div><div><h4>한 일</h4><ul>${li(d.d)}</ul></div><div class="res"><h4>결과</h4><ul>${li(d.r)}</ul>${d.bar ? bars(d.bar) : ""}</div></div><p class="df"><span>쌓은 역량: ${d.a.split(" ").map(k => esc(AN[k])).join(", ")}</span>${d.go ? `<a class="pill line" href="${d.go[0]}">${esc(d.go[1])}</a>` : ""}</p></div></details></li>`).join(""));
  put("#dtab", [["all", "전체", DUTY.length], ...ABLE.map(a => [a.k, a.t, own(a.k)])].map(([k, t, n]) => `<button type="button" data-k="${k}">${esc(t)}<small>${n}</small></button>`).join(""));
  const boxes = () => $$("#dl2>li:not([hidden]) details");
  const sync = () => { const o = boxes().every(x => x.open); all.textContent = o ? "모두 접기" : "모두 펼치기"; all.setAttribute("aria-expanded", o); };
  const only = k => { $$("#dtab button").forEach(b => b.setAttribute("aria-pressed", b.dataset.k === k)); $$("#dl2>li").forEach(l => l.hidden = k !== "all" && !l.dataset.a.split(" ").includes(k)); sync(); const t = $("#dtab"), b = $("[aria-pressed=true]", t); t.scrollLeft = b.offsetLeft - t.offsetLeft - 20; };
  $("#dtab").onclick = e => { const b = e.target.closest("button"); if (b) only(b.dataset.k); };
  all.onclick = () => { const o = !boxes().every(x => x.open); boxes().forEach(x => x.open = o); sync(); };
  $("#dl2").addEventListener("toggle", sync, true);
  $("#ab6").onclick = e => { const b = e.target.closest("button"); if (!b) return; only(b.dataset.k); $("#duty").scrollIntoView({ behavior: calm ? "auto" : "smooth" }); $(`#dtab [data-k="${b.dataset.k}"]`).focus({ preventScroll: true }); };
  only("all");
  /* 역량마다 AI로 만든 도구 */
  put("#map6", ABLE.map(a => { const [n, d, v, s, id] = a.ai; return `<li><p class="mt">${ic(a.ic)}${esc(a.t)}</p><div><b>${esc(n)}</b><p>${esc(d)}</p>${id ? `<button type="button" class="pill ghost" data-open="${id}">여기서 해 보기</button>` : ""}</div><p class="mv"><b>${esc(v)}</b>${esc(s)}</p></li>`; }).join(""));
}
/* ── 품질 경력 ── */
const narrow = matchMedia("(max-width:860px)");
/* 목록에서 고른 것의 설명을 넓은 화면은 옆에, 좁은 화면은 고른 줄 바로 아래에 붙인다 */
const dock = (box, det) => { const on = $("[aria-pressed=true]", box); if (narrow.matches && on) on.parentElement.append(det); else box.append(det); };
if ($("#firm")) {
  put("#ckpi", CKPI.map(kv).join(""));
  const col = ([t, u, ys, vs, d]) => { const f = v => v.toFixed(u === "%" ? 2 : 1), m = Math.max(...vs), W = 360, H = 190, bw = W / vs.length; return `<article><h3>${esc(t)}</h3><p class="bigv">${f(vs[0])}${esc(u === "%" ? "%" : "")} → <b>${f(vs.at(-1))}${esc(u === "%" ? "%" : " " + u)}</b></p><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t)} ${ys.map((y, i) => y + "년 " + vs[i] + u).join(", ")}">${vs.map((v, i) => { const h = Math.max(3, v / m * 126), x = i * bw + 9, w = bw - 18, r = Math.min(4, h / 2), y = 158; return `<path class="${i === vs.length - 1 ? "hi" : ""}" d="M${x} ${y}v${-(h - r)}q0 ${-r} ${r} ${-r}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - r}z"/><text x="${x + w / 2}" y="${y - h - 8}" text-anchor="middle">${f(v)}</text><text class="yr" x="${x + w / 2}" y="${H - 8}" text-anchor="middle">${ys[i]}</text>`; }).join("")}</svg><p>${esc(d)}</p></article>`; };
  put("#trend", TREND.map(col).join("") + `<article><h3>${esc(ZERO[1].replace(" 0건", ""))}</h3><p class="bigv"><b>0건</b></p><ul class="cars" aria-hidden="true">${Array(ZERO[0]).fill(`<li>${ic("ok")}</li>`).join("")}</ul><p>${esc(ZERO[2])}</p></article>`);
  /* 여덟 영역 */
  put("#goal", GOAL.map((g, i) => `<li><button type="button" data-g="${i}" aria-pressed="false">${esc(g)}</button></li>`).join(""));
  put("#f8", FIELD.map(([n, c, g, l]) => `<article data-g="${g}"><p class="fg">${esc(GOAL[g])}</p><h3>${esc(n)}</h3><b>${c}</b><ul>${l.map(x => `<li>${esc(x)}</li>`).join("")}</ul></article>`).join(""));
  let g = -1; $("#goal").onclick = e => { const b = e.target.closest("button"); if (!b) return; g = g === +b.dataset.g ? -1 : +b.dataset.g; $$("#goal button").forEach(x => x.setAttribute("aria-pressed", +x.dataset.g === g)); $$("#f8 article").forEach(a => a.classList.toggle("dim", g >= 0 && +a.dataset.g !== g)); };
  put("#mes", ME.map(([k, t, p]) => `<div>${ic(k)}<h3>${esc(t)}</h3><p>${esc(p)}</p></div>`).join(""));
  put("#jt", esc(JEJU[0])); put("#jp", esc(JEJU[1])); put("#jl", JEJU[2].map(t => `<li>${esc(t)}</li>`).join(""));
  put("#lic1", LICENSE.map(([a, b, c]) => `<li><div><b>${esc(a)}</b><p>${esc(b)}</p></div><span>${esc(c)}</span></li>`).join(""));
  put("#lic2", STUDY.map(([v, t, p]) => `<li><div><b>${esc(t)}</b><p>${esc(p)}</p></div><span class="s">${esc(v)}</span></li>`).join(""));
  put("#lic3", PRIZE.map(([t, v]) => `<li><div><b>${esc(t)}</b></div><span class="s">${esc(v)}</span></li>`).join(""));
  put("#awp", PRIZEPIC.map(([i, t]) => `<li><img src="img/award_${i}.webp" alt="${esc(t)} 상장" loading="lazy" width="324" height="300"><p>${esc(t)}</p></li>`).join(""));
}

/* ── 1,928개의 점이 별 다섯 개가 되기까지 ── */
if ($("#star")) {
  const sec = $("#star"), cv = $("#scv"), x = cv.getContext("2d"), N = 1928, BW = 1000, BH = 620, R = seed(1928), cl = v => Math.max(0, Math.min(1, v)), st = (p, a, b) => { const t = cl((p - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
  put("#stxt", STAR.map(f => `<article><p class="when">${esc(f[0])}</p><h2>${esc(f[1])}</h2><p>${esc(f[2])}</p><p class="ev">${esc(f[3])}</p></article>`).join(""));
  put("#snav", STAR.map((f, i) => `<button type="button" aria-label="${i + 1}. ${esc(f[1])}"><i></i></button>`).join(""));
  const arts = $$("#stxt article"), navs = $$("#snav button");
  const starPath = (c, cx, cy, r) => { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .46 : r; c[i ? "lineTo" : "moveTo"](cx + Math.cos(a) * q, cy + Math.sin(a) * q); } c.closePath(); };
  /* 그림을 점 n 개로 고르게 채운다 */
  const fill = (paint, n) => {
    const c = document.createElement("canvas"); c.width = BW; c.height = BH; const k = c.getContext("2d", { willReadFrequently: true }); paint(k); const D = k.getImageData(0, 0, BW, BH).data;
    const scan = s => { const o = []; let j = 0; for (let y = s / 2; y < BH; y += s * .866, j++) for (let q = j % 2 ? s / 2 : 0; q < BW; q += s) if (D[((y | 0) * BW + (q | 0)) * 4 + 3] > 128) o.push([q, y]); return o; };
    let lo = 2, hi = 40; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; scan(m).length >= n ? lo = m : hi = m; } const o = scan(lo); while (o.length > n) o.splice(R() * o.length | 0, 1); return o.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  };
  let T = null; const dot = Array.from({ length: N }, () => ({ d: R(), a: R() * 6.283, r: .75 + R() * .5, f: R(), r2: R() }));
  function targets() {
    const big = fill(k => { k.beginPath(); starPath(k, 500, 330, 285); k.fill(); }, N);
    const list = Array.from({ length: N }, (_, i) => { const c = i / 35 | 0, r = i % 35; return [c * 17.4 + 16, r * 16.6 + 28]; });
    const cell = (n, cols, gap, rad) => { const rows = Math.ceil(n / cols), ox = (BW - (cols - 1) * gap) / 2, oy = (BH - (rows - 1) * gap) / 2; return Array.from({ length: N }, (_, i) => { const k = Math.floor(i * n / N), m = i - Math.ceil(k * N / n), q = Math.sqrt((m + .5) / (N / n)) * rad, a = m * 2.39996; return [ox + (k % cols) * gap + Math.cos(a) * q, oy + (k / cols | 0) * gap + Math.sin(a) * q]; }); };
    const num = fill(k => { k.font = "800 400px Disp, sans-serif"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("723", 500, 330); }, N);
    const five = fill(k => { for (let i = 0; i < 5; i++) { k.beginPath(); starPath(k, 104 + i * 180, 320, 82); k.fill(); } k.fillRect(916, 306, 72, 22); k.fillRect(941, 281, 22, 72); }, N);
    T = [big, list, cell(30, 6, 104, 40), cell(149, 15, 62, 19), num, five];
  }
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); let CV, CB, CR = hex("#e5304a"), sc = k => getComputedStyle(sec).getPropertyValue(k).trim();
  let W = 0, H = 0, DP = 1, small = false;
  const size = (w, h, d) => { W = w; H = h; DP = d; cv.width = w * d; cv.height = h * d; small = w < 861; };
  function draw(c, p, t, full) {
    const w = W, h = H, aw = full ? w * .9 : small ? w * .92 : Math.min(w * .56, 960), ah = full ? h * .86 : small ? h * .42 : h * .76, k = Math.min(aw / BW, ah / BH), ox = full ? (w - BW * k) / 2 : small ? (w - BW * k) / 2 : Math.min(w - BW * k - 84, w * .42 + (w * .56 - BW * k) / 2), oy = full ? (h - BH * k) / 2 : small ? 92 + (ah - BH * k) / 2 : (h - BH * k) / 2 + 26;
    c.setTransform(DP, 0, 0, DP, 0, 0); c.clearRect(0, 0, w, h); c.setTransform(DP * k, 0, 0, DP * k, DP * ox, DP * oy);
    const rs = Math.max(1, .62 / k);
    /* 등급 별 다섯 자리 */
    const row = Math.max(1 - st(p, .15, .19), 0); if (row > 0) { c.globalAlpha = row; for (let i = 0; i < 5; i++) { c.beginPath(); starPath(c, 392 + i * 54, 8, 21); c.fillStyle = i < 1 ? sc("--v") : sc("--so"); c.fill(); } c.globalAlpha = 1; }
    const fr = st(p, .8, .86) * .5; if (fr > .01) { c.globalAlpha = fr; c.strokeStyle = sc("--b"); c.lineWidth = 2.5; for (let i = 0; i < 5; i++) { c.beginPath(); starPath(c, 104 + i * 180, 320, 93); c.stroke(); } c.globalAlpha = 1; }
    const sweep = st(p, .235, .345), fall = st(p, .035, .13), keys = [[.165, .235], [.385, .45], [.475, .555], [.585, .655], [.775, .85]];
    const sz = [3.1, 4.7, 3.9, 3.9, 4.2, 3.6], pool = new Map();
    for (let i = 0; i < N; i++) {
      const D = dot[i]; let X = T[0][i][0], Y = T[0][i][1], S = sz[0], col;
      /* 별이 부서져 내린다 */
      const f = cl(fall * 1.5 - D.d * .5), ff = f * f; if (D.f > .2) { X += Math.cos(D.a) * 34 * ff; Y = mix(Y, Math.max(Y, 606 - 150 * Math.exp(-(((X - 500) / 165) ** 2)) * D.r2), ff); }
      keys.forEach(([a, b], n) => { const q = D.d * .32, u = st(p, a + (b - a) * q, b - (b - a) * (.32 - q)); if (u <= 0) return; const to = T[n + 1][i], arc = Math.sin(u * Math.PI) * 46; X = mix(X, to[0], u) + Math.cos(D.a) * arc * (1 - u * .4); Y = mix(Y, to[1], u) + Math.sin(D.a) * arc; S = mix(S, sz[n + 1], u); });
      if (!calm) { X += Math.sin(t * 1.3 + D.a) * .9; Y += Math.cos(t * 1.1 + D.a * 2) * .9; }
      /* 색: 지적은 붉은 점, 대조를 마치면 보라, 끝에는 보라에서 파랑으로 */
      const seen = st(sweep, i / N * .9, i / N * .9 + .1), bl = st(p, .56, .82) * (i / N);
      const lvl = p < .16 ? (D.f > .2 ? st(f, 0, 1) : 0) : 1 - seen; // 1 붉음, 0 보라
      const key = (Math.round(lvl * 6) << 8) | Math.round(bl * 8); let a = pool.get(key); if (!a) pool.set(key, a = []); a.push(X, Y, S * D.r * rs * .62 + S * .3);
    }
    for (const [key, a] of pool) { const l = (key >> 8) / 6, b = (key & 255) / 8, base = CV.map((v, i) => mix(v, CB[i], b)), rgb = base.map((v, i) => Math.round(mix(v, CR[i], l))); c.fillStyle = `rgb(${rgb})`; c.beginPath(); for (let i = 0; i < a.length; i += 3) { c.moveTo(a[i] + a[i + 2], a[i + 1]); c.arc(a[i], a[i + 1], a[i + 2], 0, 6.283); } c.fill(); }
    /* 세는 숫자 */
    const lab = (s, o, yy) => { if (o < .01) return; c.globalAlpha = o; c.font = `800 ${small ? 58 : 44}px Disp, sans-serif`; c.textAlign = "right"; const m = c.measureText(s).width; c.fillStyle = "rgba(255,255,255,.93)"; c.beginPath(); c.roundRect(BW - m - 48, yy - 48, m + 44, 66, 20); c.fill(); c.fillStyle = css("--ink"); c.fillText(s, BW - 26, yy); c.globalAlpha = 1; };
    lab(`${won(N * sweep)}건 대조`, st(p, .225, .25) * (1 - st(p, .375, .4)), 2); lab(`${Math.round(mix(30, 149, st(p, .48, .55)))}개 항목`, st(p, .44, .465) * (1 - st(p, .575, .6)), -14);
  }
  function text(p) { arts.forEach((a, i) => { const o = (i ? st(p, i * .2 - .005, i * .2 + .03) : 1) * (i < 4 ? 1 - st(p, i * .2 + .165, i * .2 + .195) : 1); a.style.opacity = o; a.style.visibility = o > .01 ? "visible" : "hidden"; a.style.transform = small ? `translateY(${(1 - o) * 14}px)` : `translateY(calc(-50% + ${(1 - o) * 18}px))`; }); const at = Math.min(4, p * 5 | 0); navs.forEach((n, i) => i === at ? n.setAttribute("aria-current", "true") : n.removeAttribute("aria-current")); }
  const boot = () => {
    CV = hex(sc("--v")); CB = hex(sc("--b")); targets();
    if (calm) {
      sec.classList.add("still"); size(900, 560, 1.5);
      put("#sstill", STAR.map((f, i) => { draw(x, [0, .36, .565, .72, 1][i], 0, true); return `<article><img src="${cv.toDataURL("image/webp", .9)}" alt="" width="900" height="560"><div><p class="when">${esc(f[0])}</p><h3>${esc(f[1])}</h3><p>${esc(f[2])}</p><p class="ev">${esc(f[3])}</p></div></article>`; }).join("")); return;
    }
    let cur = 0, vis = false, raf = 0, last = 0, T0 = 0; const goal = () => { const r = sec.getBoundingClientRect(); return cl(-r.top / (r.height - innerHeight)); };
    const loop = now => { raf = 0; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; T0 += dt; const g = goal(); cur += (g - cur) * (1 - Math.exp(-dt * 8)); if (Math.abs(g - cur) < .0002) cur = g; draw(x, cur, T0); text(cur); if (vis) raf = requestAnimationFrame(loop); };
    const go = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
    new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) go(); }, { rootMargin: "60px" }).observe(sec);
    new ResizeObserver(() => { if (!cv.clientWidth) return; size(cv.clientWidth, cv.clientHeight, Math.min(devicePixelRatio || 1, 2)); go(); }).observe(cv);
    navs.forEach((n, i) => n.onclick = () => { const r = sec.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * [.01, .345, .56, .71, .99][i], behavior: "smooth" }); });
    window.__star = { p: () => cur };
  };
  document.fonts.load("800 400px Disp", "723").then(boot, boot);
}
/* ── 점 10만 개 ── */
if ($("#field")) {
  const field = $("#field"), fx = field.getContext("2d"), N = 100000; let yi = 0, base = null, reds = [], fr = 0, auto = 0, FP = 1, FD = 1, fw = 0;
  $("#years").innerHTML = PPM.map(([y, p], i) => `<button type="button" data-i="${i}"><b>${won(p)}</b>${y}년</button>`).join("");
  function layField() {
    FD = Math.min(devicePixelRatio || 1, 2); const W = field.clientWidth * FD | 0, H = field.clientHeight * FD | 0; if (!W || W === fw) return; fw = W;
    field.width = W; field.height = H; const cols = Math.ceil(W / Math.sqrt(W * H / N)); FP = W / cols; const rows = Math.ceil(N / cols), ph = H / rows;
    base = document.createElement("canvas"); base.width = W; base.height = H; const x = base.getContext("2d"), r = seed(2019), g = Math.max(1, FP * .8), tone = css("--pt").split(" ");
    x.fillStyle = css("--pb"); x.fillRect(0, 0, W, H); for (let i = 0; i < N; i++) { x.fillStyle = tone[r() * 4 | 0]; x.fillRect((i % cols) * FP, (i / cols | 0) * ph, g, g); }
    const pick = new Set(); while (pick.size < 461) pick.add(r() * N | 0);
    reds = [...pick].map((n, i) => ({ x: ((n % cols) + .5) * FP, y: ((n / cols | 0) + .5) * ph, i, a: 0 })); paint(true);
  }
  function paint(now) {
    const want = Math.round(PPM[yi][1] / 10); let busy = false; fx.drawImage(base, 0, 0); const R = Math.max(3.4 * FD, FP * 1.3) * (want < 40 ? 1.9 : want < 90 ? 1.35 : 1);
    for (const b of reds) {
      const goal = b.i < want ? 1 : 0; b.a = now || calm ? goal : b.a + (goal - b.a) * .12; if (Math.abs(goal - b.a) > .01) busy = true; else b.a = goal; if (b.a < .02) continue; const r = R * b.a;
      fx.fillStyle = "#fff"; fx.beginPath(); fx.arc(b.x, b.y, r * 1.35, 0, 7); fx.fill(); fx.fillStyle = "#e5304a"; fx.beginPath(); fx.arc(b.x, b.y, r, 0, 7); fx.fill();
    }
    cancelAnimationFrame(fr); if (busy) fr = requestAnimationFrame(() => paint());
  }
  let cnt = 0;
  function year(i) {
    const from = +$("#ppm").textContent.replace(/,/g, ""), to = PPM[i][1]; yi = i; $("#ppmy").textContent = PPM[i][0] + "년 공정 불량률"; $$("#years button").forEach((b, n) => b.setAttribute("aria-pressed", n === i)); if (base) paint(); cancelAnimationFrame(cnt);
    const s = performance.now(), step = n => { const k = calm ? 1 : Math.min(1, (n - s) / 700), e = 1 - (1 - k) ** 3; $("#ppm").textContent = won(from + (to - from) * e); if (k < 1) cnt = requestAnimationFrame(step); }; cnt = requestAnimationFrame(step);
  }
  $("#years").onclick = e => { const b = e.target.closest("button"); if (b) { clearInterval(auto); year(+b.dataset.i); } };
  year(calm ? PPM.length - 1 : 0); new ResizeObserver(layField).observe(field);
  if (!calm) { const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); auto = setInterval(() => { if (yi < PPM.length - 1) year(yi + 1); else clearInterval(auto); }, 1700); }, { threshold: .55 }); io.observe(field); }
}
/* ── 강의 ── */
if ($("#lkpi")) {
  put("#lkpi", LKPI.map(kv).join(""));
  put("#lcar", LCAREER.map(([y, t, p, k]) => `<li class="${k ? "k" : ""}"><div class="y">${esc(y)}</div><div><b>${esc(t)}</b><p>${esc(p)}</p></div></li>`).join(""));
  put("#lqual", LQUAL.map(([a, b, c]) => `<li><div><b>${esc(a)}</b><p>${esc(b)}</p></div><span>${esc(c)}</span></li>`).join(""));
  put("#lstudy", `배우는 일도 이어 왔습니다. 품질 교육 ${esc(STUDY[0][0])}, ESG 교육 ${esc(STUDY[1][0])}을 수료했습니다.`);
  put("#lway", LWAY.map(([t, p]) => `<li><b>${esc(t)}</b><p>${esc(p)}</p></li>`).join(""));
  /* 대표 강의 */
  let ri = 0, gi = 0; const goBtn = i => `<button type="button" class="pill line" data-open="${i}">${esc(byId[i].t)} ${byId[i].kind === "play" ? "해 보기" : "영상"}</button>`;
  put("#rtab", LREP.map((r, i) => `<button type="button" data-i="${i}">${esc(r.k)}</button>`).join(""));
  const big = () => { const r = LREP[ri], [f, t] = r.img[gi]; $("#rbig img").src = `img/${f}.webp`; $("#rbig img").alt = "교재 화면: " + t; put("#rcap", esc(t)); $$("#rth button").forEach((b, i) => b.setAttribute("aria-pressed", i === gi)); };
  const rep = i => {
    ri = i; gi = 0; const r = LREP[i]; $$("#rtab button").forEach((b, k) => b.setAttribute("aria-pressed", k === i));
    put("#rbox", `<div class="rt"><h3>${esc(r.t)}</h3><p>${esc(r.p)}</p><dl>${r.st.map(([v, t]) => `<div><dt>${esc(t)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div><figure class="rg"><button type="button" id="rbig" aria-label="교재 화면 크게 보기"><img width="1280" height="720"></button><figcaption id="rcap"></figcaption><div id="rth">${r.img.map(([f, t], k) => `<button type="button" data-k="${k}" aria-label="${esc(t)}"><img src="img/${f}.webp" alt="" width="1280" height="720" loading="lazy"></button>`).join("")}</div></figure><ol class="rp">${r.plan.map(([h, t, d]) => `<li><span>${esc(h)}</span><b>${esc(t)}</b><p>${esc(d)}</p></li>`).join("")}</ol>${r.go.length ? `<div class="act">${r.go.map(goBtn).join("")}</div>` : ""}`); big();
  };
  $("#rtab").onclick = e => { const b = e.target.closest("button"); if (b) rep(+b.dataset.i); };
  $("#rbox").onclick = e => { const t = e.target.closest("#rth button"); if (t) { gi = +t.dataset.k; return big(); } if (e.target.closest("#rbig")) { const [f, c] = LREP[ri].img[gi], el = document.createElement("img"); el.src = `img/${f}.webp`; el.alt = c; show(LREP[ri].k, c, el, false); } };
  rep(0);
  /* 과정 33개 */
  let cg = "all", ci = 0; const box = $(".cbox"), det = $("#cdet"), GN = Object.fromEntries(CGROUP.map(g => [g[0], g]));
  put("#ctab", [["all", "전체"], ...CGROUP].map(([k, n]) => `<button type="button" data-k="${k}">${esc(n)}<small>${k === "all" ? COURSE.length : COURSE.filter(c => c.g === k).length}</small></button>`).join(""));
  const detail = i => {
    ci = i; const c = COURSE[i], m = Math.max(...c.mod.map(x => x[2]), 1); $$("#clist button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === i));
    det.innerHTML = `<p class="fg">${esc(GN[c.g][1])}, ${esc(c.lv)}</p><h3>${esc(c.n)}</h3><p>${esc(c.s)}</p><ul class="meta"><li><b>${esc(c.hl)}</b></li><li>${esc(c.ty)}</li><li>${esc(c.w.join(", "))}</li></ul>
      <h4>배우는 순서</h4><ol class="mods">${c.mod.map(([t, d, n]) => `<li><b>${esc(t)}</b><p>${esc(d)}</p>${n ? `<span><i style="width:${n / m * 100}%"></i>${n}분</span>` : ""}</li>`).join("")}</ol>
      ${c.goal.length ? `<h4>마치면 할 수 있는 것</h4><ul class="tick">${c.goal.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}${c.go.length ? `<div class="act">${c.go.map(goBtn).join("")}</div>` : ""}`;
    dock(box, det); const on = $("#clist [aria-pressed=true]"), L = $("#clist"); if (on && !narrow.matches && (on.offsetTop < L.scrollTop || on.offsetTop > L.scrollTop + L.clientHeight - 60)) L.scrollTop = on.offsetTop - 180;
  };
  const list = () => { $$("#ctab button").forEach(b => b.setAttribute("aria-pressed", b.dataset.k === cg)); const L = COURSE.map((c, i) => [c, i]).filter(([c]) => cg === "all" || c.g === cg); box.append(det); put("#clist", L.map(([c, i]) => `<li><button type="button" data-i="${i}"><span>${esc(c.n)}${c.nw === 1 ? "<em>새 과정</em>" : ""}</span><small>${esc(c.h ? c.hl.split(", ").pop() : "구축 지원")}</small></button></li>`).join("")); detail(L.some(l => l[1] === ci) ? ci : L[0][1]); };
  $("#ctab").onclick = e => { const b = e.target.closest("button"); if (b) { cg = b.dataset.k; list(); } };
  $("#clist").onclick = e => { const b = e.target.closest("button"); if (b) detail(+b.dataset.i); };
  ci = COURSE.findIndex(c => c.go.includes("pptai")); list(); narrow.addEventListener("change", () => dock(box, det));
  if (!calm) { const r = $("#room"); $("#lhome").addEventListener("pointermove", e => { if (e.pointerType === "touch") return; r.style.setProperty("--mx", (e.clientX / innerWidth - .5) * 2); r.style.setProperty("--my", (e.clientY / innerHeight - .5) * 2); }); }
}
/* ── 직무기술서 인쇄: A4 세 장 ── */
{
  const head = (t, p) => `<header><img src="img/me.webp" alt=""><div><h1>강태현 <small>${t}</small></h1><p>${p}</p></div></header>`, cl = (a, b) => `<div class="cl"><span>${esc(a)}</span><b>${esc(b)}</b></div>`, bx = (v, t, p) => `<div class="bx"><b>${esc(v)}</b>${esc(t)}<small>${esc(p)}</small></div>`, li = x => `<ul>${x.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;
  const foot = n => `<footer><span>자세한 내용과 프로그램 화면: solrosolro1-afk.github.io/portfolio. 연락처는 이력서를 참고해 주십시오.</span><span>${n} / 3</span></footer>`;
  put("#sheet", `<div class="pg">${head("직무기술서", `<b>떨어진 품질을 되찾고 지켜 온 품질 전문가</b><br>품질 경력 17년, 자동차 1차 부품사 15년<br>${esc(FIRMS[0][3])}`)}
<h2>경력 요약</h2><table class="f">${FIRMS.map(f => `<tr><td>${esc(f[0])}<small>${esc(f[2])}</small></td><td>${esc(f[1])}<small>${esc(f[5])}</small><small>${esc(f[4])}</small></td><td>${li(f[6])}</td></tr>`).join("")}</table>
<div class="r r4 kp">${CKPI.map(k => bx(...k)).join("")}</div>
<h2>핵심 역량</h2><table class="a">${ABLE.map(a => `<tr><td>${esc(a.t)}</td><td><b>${esc(a.v)}</b><small>${esc(a.s)}</small></td><td>${esc(a.p)}</td></tr>`).join("")}</table>
<h2>다루는 규격과 도구</h2><p>${KNOW.map(esc).join(", ")}</p>
<div class="r r2"><div><h2>자격</h2>${LICENSE.map(l => cl(l[0], l[2])).join("")}</div><div><h2>수상과 교육</h2>${PRIZE.slice(0, 3).map(p => cl(...p)).join("")}${cl("누적 교육 시간", STUDY[2][0])}</div></div>${foot(1)}</div>
<div class="pg">${head("주요 업무", "<b>맡아 온 주요 업무 열한 가지</b><br>기간과 역할, 한 일, 결과를 함께 적었습니다")}
<table class="d"><thead><tr><th>업무</th><th>한 일</th><th>결과</th></tr></thead>${DUTY.map(d => `<tr><td>${esc(d.t)}<small>${esc(d.y)}, ${esc(d.o)}</small></td><td>${li(d.d)}</td><td>${li(d.r)}</td></tr>`).join("")}</table>${foot(2)}</div>
<div class="pg">${head("AI 활용과 강의", "<b>현장 기준을 정하고, 필요한 도구를 AI와 함께 만듭니다</b><br>여섯 달 동안 앱·도구 35개, 대시보드 30개를 포함해 238건을 만들었습니다")}
<h2>업무마다 만든 도구</h2><table class="m">${ABLE.map(a => `<tr><td>${esc(a.t)}</td><td><b>${esc(a.ai[0])}</b><br>${esc(a.ai[1])}</td><td><b>${esc(a.ai[2])}</b><br>${esc(a.ai[3])}</td></tr>`).join("")}</table>
<h2>AI로 하는 일</h2><div class="r r4">${SKILLS.map(s => `<div class="bx"><h3>${esc(s[1])}</h3><small>${esc(s[2])}</small></div>`).join("")}</div>
<h2>일하는 방식</h2><p>문제와 기준은 사람이 정하고, 코드와 반복 계산은 AI에 맡깁니다. 결과는 공식 집계와 대조해 사람이 다시 확인합니다. 협력사 이름, 도면, 고객 자료는 밖으로 내보내지 않습니다.</p>
<h2>강의</h2><div class="r r4">${LKPI.map(k => bx(...k)).join("")}</div>
<table class="y">${LCAREER.slice(1).map(c => `<tr><td>${esc(c[0])}</td><td>${esc(c[1])}</td><td>${esc(c[2])}</td></tr>`).join("")}</table>${foot(3)}</div>`);
  $$("[data-print]").forEach(b => b.onclick = () => print());
}
/* ── 나타나기 ── */
if (!calm) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8%" });
  ["main h2", "h1.t", "#firm article", ".toc", ".ab6>*", ".know", "#dl2>li", "#map6>li", ".nx>*", "#cert li", ".s4>*", ".lab", ".c6 li", "ol.h3", ".safe>div", ".ppm", ".l2 figure", "#lane li", ".end>*", ".d2 article", ".k4>div", "#lcar li", ".qual", ".rep", ".cbox", ".w5 li", ".tr3 article", "#f8 article", ".jeju", ".l3>div", ".aw4 li", ".g4 .tile"].forEach(s => $$(s).forEach(el => { if (el.closest(".story,.rep *,.d2 article *,#ahome,#home") || el.classList.contains("rv")) return; el.classList.add("rv"); el.style.setProperty("--i", [...el.parentElement.children].indexOf(el) % 4); io.observe(el); }));
  const who = $("#who"); if (who) $("#home").addEventListener("pointermove", e => { if (e.pointerType === "touch") return; who.style.setProperty("--mx", (e.clientX / innerWidth - .5) * 2); who.style.setProperty("--my", (e.clientY / innerHeight - .5) * 2); });
}
/* ── 보기 창 ── */
const vw = $("#vw"), vb = $("#vb");
function show(t, d, el, canFull) { $("#vt").textContent = t; $("#vd").textContent = d; $("#vf").hidden = !canFull; vb.replaceChildren(el); document.body.classList.add("lock"); vw.showModal(); ticks(); }
function open(id) {
  const w = byId[id]; if (!w) return; let el;
  if (w.src && w.src.endsWith(".html")) { el = document.createElement("iframe"); el.title = w.t; el.allow = "fullscreen"; el.src = w.src; }
  else if (w.src) { el = document.createElement("video"); el.controls = el.playsInline = el.autoplay = true; el.poster = `img/w_${w.id}.webp`; el.src = w.src; }
  else { el = document.createElement("img"); el.src = `img/w_${w.id}.webp`; el.alt = w.t + " 화면"; }
  show(w.t, w.d, el, !!w.src);
}
document.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (b) open(b.dataset.open); });
$("#vx").onclick = () => vw.close(); vw.onclick = e => { if (e.target === vw) vw.close(); };
vw.addEventListener("close", () => { if (vw.open) return; vb.replaceChildren(); document.body.classList.remove("lock"); ticks(); });
$("#vf").onclick = () => { const p = vb.firstElementChild?.requestFullscreen?.(); p?.catch(() => {}); };
/* ── 마무리 산등성이 ── */
if ($("#hill")) {
  {
    const r = seed(17), W = 1600, H = 420, cx = 15, cy = 5, pt = []; let s = "";
    for (let j = 0; j <= cy; j++) for (let i = 0; i <= cx; i++) { const u = i / cx, ridge = H * (.62 - .34 * Math.pow(Math.sin(u * 3.1 + .5), 2) - .12 * Math.sin(u * 9)); pt.push([i * W / cx + (i && i < cx ? (r() - .5) * 74 : 0), j === 0 ? ridge + (r() - .5) * 60 : ridge + (H - ridge) * j / cy + (j < cy ? (r() - .5) * 26 : 6)]); }
    const col = (a, b, c) => { const k = Math.max(0, Math.min(1, .5 + ((b[1] - a[1]) / 200) + (r() - .5) * .3)), d = (a[1] + b[1] + c[1]) / 3 / H; const mix = (x, y) => Math.round(x + (y - x) * k); return `rgba(${mix(52, 128)},${mix(24, 84)},${mix(140, 255)},${(.85 - d * .45).toFixed(2)})`; };
    for (let j = 0; j < cy; j++) for (let i = 0; i < cx; i++) { const a = pt[j * (cx + 1) + i], b = pt[j * (cx + 1) + i + 1], c = pt[(j + 1) * (cx + 1) + i], d = pt[(j + 1) * (cx + 1) + i + 1]; [[a, b, c], [b, d, c]].forEach(t => s += `<path d="M${t.map(p => p.map(v => v.toFixed(0)).join(" ")).join("L")}z" fill="${col(...t)}"/>`); }
    $("#hill").innerHTML = s;
  }
}
/* ── 머리와 메뉴 ── */
const hd = $("#hd"), menu = $("#menu"), shut = () => { hd.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); };
menu.onclick = () => menu.setAttribute("aria-expanded", hd.classList.toggle("open"));
addEventListener("keydown", e => { if (e.key === "Escape") shut(); }); document.addEventListener("click", e => { if (!e.target.closest("#hd")) shut(); });
$$("#nav a").forEach(a => { if (a.getAttribute("href") === document.body.dataset.page + ".html") { a.classList.add("at"); a.setAttribute("aria-current", "page"); } });

/* 다른 쪽에서 #자리 주소로 들어오면 내용이 다 채워진 뒤 그 자리로 바로 옮긴다(그사이 직접 넘겼으면 그대로 둔다) */
if (location.hash.length > 1) {
  const at = document.getElementById(location.hash.slice(1)); let own = false; ["wheel", "touchstart", "keydown"].forEach(e => addEventListener(e, () => own = true, { once: true, passive: true }));
  const jump = () => { if (at && !own) at.scrollIntoView({ behavior: "instant" }); };
  jump(); document.fonts.ready.then(jump); addEventListener("load", jump, { once: true });
}
}
