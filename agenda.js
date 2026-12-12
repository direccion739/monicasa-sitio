/* Agenda v2: tarjetas "elige tu grupo" + calendario con detalle por dia (hover / clic).
   Fuente unica de datos: las filas de #groups-table (data-cat, data-start, data-end en AAAA-MM-JJ).
   Para publicar una fecha: editar data-start / data-end de la fila. Todo lo demas se genera solo. */
(function () {
  var box = document.getElementById("agenda");
  var table = document.getElementById("groups-table");
  if (!box || !table) return;
  var lang = (document.documentElement.lang || "fr").slice(0, 2);
  var loc = { fr: "fr-CA", en: "en-CA", es: "es-MX" }[lang] || "fr-CA";
  var T = {
    fr: { all: "Tout", cats: { espagnol: "Espagnol", anglais: "Anglais", francais: "Français", enfants: "Enfants", sorties: "Activités", ele: "Formation ELE" },
      filter: "Filtrer par activité", prev: "Mois précédent", next: "Mois suivant", cal: "Calendrier des cours",
      listTitle: "Choisis ton groupe", calTitle: "Le calendrier, jour par jour",
      hint: "Passe le curseur ou clique sur un jour de couleur pour voir le détail.",
      empty: "Aucune date confirmée pour ce mois.", pending: "Les dates de début et de fin s’afficheront ici dès qu’elles seront confirmées.",
      none: "Aucune activité à venir dans cette catégorie.",
      from: "Du", to: "au", level: "Niveau", where: "Lieu", dates: "Dates", spots: "Places", enrol: "Je m’inscris", startTag: "Début du groupe", also: "Aussi" },
    en: { all: "All", cats: { espagnol: "Spanish", anglais: "English", francais: "French", enfants: "Kids", sorties: "Activities", ele: "ELE training" },
      filter: "Filter by activity", prev: "Previous month", next: "Next month", cal: "Course calendar",
      listTitle: "Pick your group", calTitle: "The calendar, day by day",
      hint: "Hover over or click a colored day to see the details.",
      empty: "No confirmed dates this month.", pending: "Start and end dates will appear here as soon as they are confirmed.",
      none: "No upcoming activity in this category.",
      from: "From", to: "to", level: "Level", where: "Where", dates: "Dates", spots: "Spots", enrol: "Sign me up", startTag: "Group starts", also: "Also" },
    es: { all: "Todo", cats: { espagnol: "Español", anglais: "Inglés", francais: "Francés", enfants: "Niños", sorties: "Actividades", ele: "Formación ELE" },
      filter: "Filtrar por actividad", prev: "Mes anterior", next: "Mes siguiente", cal: "Calendario de cursos",
      listTitle: "Elige tu grupo", calTitle: "El calendario, día por día",
      hint: "Pasa el cursor o haz clic en un día de color para ver el detalle.",
      empty: "No hay fechas confirmadas este mes.", pending: "Las fechas de inicio y fin aparecerán aquí en cuanto se confirmen.",
      none: "No hay actividades próximas en esta categoría.",
      from: "Del", to: "al", level: "Nivel", where: "Lugar", dates: "Fechas", spots: "Cupo", enrol: "Quiero inscribirme", startTag: "Inicia el grupo", also: "También" }
  }[lang] || null;
  if (!T) return;

  var tbc = box.dataset.tbc || "";
  var enrolUrl = box.dataset.enrol || "";
  var NB = " ";

  function parse(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  var fmt = new Intl.DateTimeFormat(loc, { day: "numeric", month: "long", year: "numeric" });
  var fmtShort = new Intl.DateTimeFormat(loc, { day: "numeric", month: "short" });
  var fmtLong = new Intl.DateTimeFormat(loc, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  var today = new Date();
  var today0 = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  // Datos
  var rows = Array.prototype.slice.call(table.tBodies[0].rows).map(function (tr) {
    var s = parse(tr.dataset.start), e = parse(tr.dataset.end) || s;
    if (s) tr.querySelector(".d-start").textContent = fmt.format(s);
    if (s && parse(tr.dataset.end)) tr.querySelector(".d-end").textContent = fmt.format(e);
    else if (s) tr.querySelector(".d-end").innerHTML = '<mark class="tbc">' + tbc + "</mark>";
    var sched = tr.cells[3].textContent.replace(/\s+/g, " ").trim();
    var tm = /(\d{1,2})\s*h(?:\s*(\d{2}))?/.exec(sched);
    var link = tr.cells[6].querySelector("a");
    return {
      tr: tr, cat: tr.dataset.cat, start: s, end: e,
      weekly: !!(s && e && +e !== +s),
      name: tr.cells[0].textContent.trim(),
      level: tr.cells[1].textContent.trim(),
      format: tr.cells[2].textContent.trim(),
      schedHtml: tr.cells[3].innerHTML,
      sched: sched,
      shortTime: tm ? tm[1] + NB + "h" + (tm[2] ? NB + tm[2] : "") : "",
      where: tr.dataset.where || "",
      href: tr.dataset.href || "",
      datesNote: tr.dataset.dates || "",
      spotsHtml: tr.cells[6].innerHTML,
      link: link ? { href: link.getAttribute("href"), label: link.textContent.trim() } : null
    };
  });

  function isPast(r) { return r.end && r.end < today0; }
  function occurs(r, day) {
    if (!r.start || day < r.start || day > r.end) return false;
    return r.weekly ? day.getDay() === r.start.getDay() : +day === +r.start;
  }
  function enrolable(r) { return r.cat === "espagnol" || r.cat === "anglais" || r.cat === "francais" || r.cat === "enfants"; }
  function button(r) {
    if (r.link) return { href: r.link.href, label: r.link.label, ext: true };
    if (enrolable(r) && (r.href || enrolUrl)) return { href: r.href || enrolUrl, label: T.enrol, ext: false };
    return null;
  }

  var filter = "all";
  function visible(r) { return filter === "all" || r.cat === filter; }

  // Mes inicial: primer grupo por empezar (o la primera actividad futura)
  var upcoming = rows.filter(function (r) { return r.start && !isPast(r); }).sort(function (a, b) { return a.start - b.start; });
  var firstGroup = upcoming.filter(function (r) { return r.weekly; })[0] || upcoming[0];
  var cur = firstGroup ? new Date(firstGroup.start.getFullYear(), firstGroup.start.getMonth(), 1) : new Date(today.getFullYear(), today.getMonth() + 1, 1);

  // Filtros
  var bar = document.createElement("div");
  bar.className = "tabs-nav agenda-filters";
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", T.filter);
  var keys = ["all"].concat(Object.keys(T.cats)).filter(function (k) { return k === "all" || rows.some(function (r) { return r.cat === k; }); });
  keys.forEach(function (k) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "tab-btn agenda-chip" + (k === "all" ? " active" : "");
    b.dataset.filter = k;
    b.setAttribute("aria-pressed", k === "all" ? "true" : "false");
    b.textContent = k === "all" ? T.all : T.cats[k];
    bar.appendChild(b);
  });
  box.appendChild(bar);

  // Tarjetas
  var listTitle = document.createElement("h2");
  listTitle.className = "agenda-sub";
  listTitle.textContent = T.listTitle;
  box.appendChild(listTitle);
  var cards = document.createElement("div");
  cards.className = "gcards";
  box.appendChild(cards);

  function datesText(list) {
    var r = list[0];
    if (list.length > 1) { // actividades repetidas (p. ej. un taller al mes)
      var years = {};
      list.forEach(function (x) { years[x.start.getFullYear()] = 1; });
      var one = Object.keys(years).length === 1;
      var txt = list.map(function (x) { return one ? fmtShort.format(x.start) : fmt.format(x.start); }).join(", ");
      return one ? txt + " " + list[list.length - 1].start.getFullYear() : txt;
    }
    if (!r.start) return r.datesNote ? esc(r.datesNote) : '<mark class="tbc">' + esc(tbc) + "</mark>";
    if (r.weekly) return T.from + NB + fmt.format(r.start) + " " + T.to + NB + fmt.format(r.end);
    return fmt.format(r.start);
  }

  function drawCards() {
    var groups = [], seen = {};
    rows.forEach(function (r) {
      if (!visible(r) || isPast(r)) return;
      var key = r.cat === "sorties" && !r.weekly && r.start ? r.cat + "|" + r.name + "|" + r.format + "|" + r.sched : null;
      if (key && seen[key]) { seen[key].push(r); return; }
      var g = [r];
      if (key) seen[key] = g;
      groups.push(g);
    });
    if (!groups.length) { cards.innerHTML = '<p class="agenda-note">' + T.none + "</p>"; return; }
    cards.innerHTML = groups.map(function (g) {
      var r = g[0], b = button(r);
      return '<article class="gcard gc-' + r.cat + '">' +
        '<p class="gtag">' + esc(r.format) + "</p>" +
        "<h3>" + esc(r.name) + "</h3>" +
        '<p class="gwhen">' + r.schedHtml.replace(/,\s*/, " · ") + "</p>" +
        '<ul class="gmeta">' +
        "<li><span>" + T.level + "</span>" + esc(r.level) + "</li>" +
        "<li><span>" + T.dates + "</span>" + datesText(g) + "</li>" +
        (r.where ? "<li><span>" + T.where + "</span>" + esc(r.where) + "</li>" : "") +
        "<li><span>" + T.spots + "</span>" + r.spotsHtml.replace(/<a [^>]*>[^<]*<\/a>/, "").trim() + "</li>" +
        "</ul>" +
        (b ? '<a class="btn btn-primary" href="' + esc(b.href) + '"' + (b.ext ? ' target="_blank" rel="noopener"' : "") + ">" + esc(b.label) + "</a>" : "") +
        "</article>";
    }).join("");
    // Si "Places" ne contenait qu'un lien, la ligne reste vide: on la retire.
    Array.prototype.forEach.call(cards.querySelectorAll(".gmeta li"), function (li) {
      if (!li.textContent.replace(li.firstChild.textContent, "").trim()) li.parentNode.removeChild(li);
    });
  }

  // Calendario
  var calTitle = document.createElement("h2");
  calTitle.className = "agenda-sub";
  calTitle.textContent = T.calTitle;
  box.appendChild(calTitle);
  var hint = document.createElement("p");
  hint.className = "agenda-note cal-hint";
  hint.textContent = T.hint;
  box.appendChild(hint);
  var head = document.createElement("div");
  head.className = "cal-head";
  head.innerHTML = '<button type="button" class="cal-nav" data-dir="-1" aria-label="' + T.prev + '">‹</button>' +
    '<h3 class="cal-title" aria-live="polite"></h3>' +
    '<button type="button" class="cal-nav" data-dir="1" aria-label="' + T.next + '">›</button>';
  box.appendChild(head);
  var wrap = document.createElement("div");
  wrap.className = "tbl-wrap cal-wrap";
  box.appendChild(wrap);
  var info = document.createElement("div");
  info.className = "dayinfo";
  info.setAttribute("aria-live", "polite");
  box.appendChild(info);

  var selected = "";

  function eventsOn(day) {
    return rows.filter(function (r) { return visible(r) && occurs(r, day); });
  }

  function showDay(key) {
    selected = key;
    Array.prototype.forEach.call(wrap.querySelectorAll(".dcell.has"), function (c) {
      c.classList.toggle("sel", c.dataset.day === key);
    });
    var d = parse(key), ev = d ? eventsOn(d) : [];
    if (!ev.length) { info.innerHTML = '<p class="agenda-note" style="margin:0">' + (rows.some(function (r) { return r.start; }) ? T.empty : T.pending) + "</p>"; return; }
    info.innerHTML = "<h4>" + cap(fmtLong.format(d)) + "</h4>" + ev.map(function (r) {
      var b = button(r);
      var isStart = r.weekly && +d === +r.start;
      return '<div class="dayev ev-' + r.cat + '"><span class="dot"></span><div>' +
        "<b>" + esc(r.name) + "</b> · " + esc(r.format) +
        (isStart ? ' <span class="startflag">' + T.startTag + "</span>" : "") +
        "<br><span class=\"muted\">" + r.schedHtml.replace(/,\s*/, " · ") + " · " + esc(r.level) + "</span>" +
        (b ? '<br><a class="dayev-link" href="' + esc(b.href) + '"' + (b.ext ? ' target="_blank" rel="noopener"' : "") + ">" + esc(b.label) + " →</a>" : "") +
        "</div></div>";
    }).join("");
  }

  function draw() {
    var y = cur.getFullYear(), m = cur.getMonth();
    var mt = new Intl.DateTimeFormat(loc, { month: "long", year: "numeric" }).format(cur);
    head.querySelector(".cal-title").textContent = cap(mt);
    var first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate();
    var offset = (first.getDay() + 6) % 7; // la semana empieza el lunes
    var dn = [];
    for (var i = 0; i < 7; i++) dn.push(new Intl.DateTimeFormat(loc, { weekday: "short" }).format(new Date(2024, 0, 1 + i)));
    var html = '<table class="agcal" aria-label="' + T.cal + '"><thead><tr>' + dn.map(function (n) { return '<th scope="col">' + n + "</th>"; }).join("") + "</tr></thead><tbody>";
    var d = 1 - offset, firstEv = "";
    while (d <= days) {
      html += "<tr>";
      for (var c = 0; c < 7; c++, d++) {
        if (d < 1 || d > days) { html += '<td class="off"></td>'; continue; }
        var day = new Date(y, m, d), ev = eventsOn(day), pills = "";
        ev.forEach(function (r) {
          var isStart = r.weekly && +day === +r.start;
          pills += '<span class="ev ev-' + r.cat + (isStart ? " is-start" : "") + '">' + (isStart ? "★ " : "") + esc(T.cats[r.cat] || r.name) + (r.shortTime ? " · " + r.shortTime : "") + "</span>";
        });
        var isToday = +day === +today0;
        var k = iso(day);
        if (ev.length) {
          if (!firstEv) firstEv = k;
          html += '<td' + (isToday ? ' class="today"' : "") + '><button type="button" class="dcell has" data-day="' + k + '" aria-label="' + esc(fmtLong.format(day)) + '"><span class="dn">' + d + "</span>" + pills + "</button></td>";
        } else {
          html += '<td' + (isToday ? ' class="today"' : "") + '><div class="dcell"><span class="dn">' + d + "</span></div></td>";
        }
      }
      html += "</tr>";
    }
    html += "</tbody></table>";
    wrap.innerHTML = html;
    var keep = selected && wrap.querySelector('.dcell.has[data-day="' + selected + '"]') ? selected : firstEv;
    if (keep) showDay(keep);
    else { selected = ""; info.innerHTML = '<p class="agenda-note" style="margin:0">' + (rows.some(function (r) { return r.start; }) ? T.empty : T.pending) + "</p>"; }
  }

  function apply() {
    rows.forEach(function (r) { r.tr.hidden = !visible(r); });
    drawCards();
    selected = "";
    draw();
  }

  bar.addEventListener("click", function (e) {
    var b = e.target.closest(".agenda-chip");
    if (!b) return;
    filter = b.dataset.filter;
    Array.prototype.forEach.call(bar.children, function (x) {
      var on = x === b;
      x.classList.toggle("active", on);
      x.setAttribute("aria-pressed", on ? "true" : "false");
    });
    apply();
  });
  head.addEventListener("click", function (e) {
    var b = e.target.closest(".cal-nav");
    if (!b) return;
    cur = new Date(cur.getFullYear(), cur.getMonth() + (+b.dataset.dir), 1);
    selected = "";
    draw();
  });
  function pick(e) {
    var c = e.target.closest && e.target.closest(".dcell.has");
    if (c && c.dataset.day !== selected) showDay(c.dataset.day);
  }
  wrap.addEventListener("click", pick);
  wrap.addEventListener("focusin", pick);
  wrap.addEventListener("mouseover", function (e) { if (!window.matchMedia || window.matchMedia("(hover:hover)").matches) pick(e); });
  apply();
})();
