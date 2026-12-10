/* Agenda: filtros por actividad + calendario mensual.
   Fuente unica de datos: las filas de #groups-table (data-cat, data-start, data-end en AAAA-MM-JJ).
   Para publicar una fecha: editar data-start / data-end de la fila. El texto se genera solo. */
(function () {
  var box = document.getElementById("agenda");
  var table = document.getElementById("groups-table");
  if (!box || !table) return;
  var lang = (document.documentElement.lang || "fr").slice(0, 2);
  var loc = { fr: "fr-CA", en: "en-CA", es: "es-MX" }[lang] || "fr-CA";
  var T = {
    fr: { all: "Tout", cats: { espagnol: "Espagnol", anglais: "Anglais", francais: "Français", enfants: "Enfants", sorties: "Activités", ele: "Formation ELE" },
      filter: "Filtrer par activité", prev: "Mois précédent", next: "Mois suivant", cal: "Calendrier des cours",
      empty: "Aucune date confirmée pour ce mois.", pending: "Les dates de début et de fin s'afficheront ici dès qu'elles seront confirmées.", to: "au" },
    en: { all: "All", cats: { espagnol: "Spanish", anglais: "English", francais: "French", enfants: "Kids", sorties: "Activities", ele: "ELE training" },
      filter: "Filter by activity", prev: "Previous month", next: "Next month", cal: "Course calendar",
      empty: "No confirmed dates this month.", pending: "Start and end dates will appear here as soon as they are confirmed.", to: "to" },
    es: { all: "Todo", cats: { espagnol: "Español", anglais: "Inglés", francais: "Francés", enfants: "Niños", sorties: "Actividades", ele: "Formación ELE" },
      filter: "Filtrar por actividad", prev: "Mes anterior", next: "Mes siguiente", cal: "Calendario de cursos",
      empty: "No hay fechas confirmadas este mes.", pending: "Las fechas de inicio y fin aparecerán aquí en cuanto se confirmen.", to: "al" }
  }[lang] || null;
  if (!T) return;

  function parse(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  var fmt = new Intl.DateTimeFormat(loc, { day: "numeric", month: "long", year: "numeric" });
  var fmtShort = new Intl.DateTimeFormat(loc, { day: "numeric", month: "short" });

  var rows = Array.prototype.slice.call(table.tBodies[0].rows).map(function (tr) {
    var s = parse(tr.dataset.start), e = parse(tr.dataset.end) || parse(tr.dataset.start);
    if (s) tr.querySelector(".d-start").textContent = fmt.format(s);
    if (e && parse(tr.dataset.end)) tr.querySelector(".d-end").textContent = fmt.format(e);
    else if (s && !parse(tr.dataset.end)) tr.querySelector(".d-end").innerHTML = '<mark class="tbc">' + box.dataset.tbc + "</mark>";
    return { tr: tr, cat: tr.dataset.cat, start: s, end: e, name: tr.cells[0].querySelector("b").textContent, level: tr.cells[1].textContent };
  });

  var dated = rows.filter(function (r) { return r.start; });
  var today = new Date();
  var cur = dated.length
    ? new Date(dated.map(function (r) { return r.start; }).sort(function (a, b) { return a - b; })[0].getFullYear(),
               dated.map(function (r) { return r.start; }).sort(function (a, b) { return a - b; })[0].getMonth(), 1)
    : new Date(today.getFullYear(), today.getMonth() + 1, 1);
  var filter = "all";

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

  // Calendario
  var head = document.createElement("div");
  head.className = "cal-head";
  head.innerHTML = '<button type="button" class="cal-nav" data-dir="-1" aria-label="' + T.prev + '">‹</button>' +
    '<h2 class="cal-title" aria-live="polite"></h2>' +
    '<button type="button" class="cal-nav" data-dir="1" aria-label="' + T.next + '">›</button>';
  box.appendChild(head);
  var wrap = document.createElement("div");
  wrap.className = "tbl-wrap cal-wrap";
  box.appendChild(wrap);
  var msg = document.createElement("p");
  msg.className = "agenda-note cal-msg";
  box.appendChild(msg);

  function visible(r) { return filter === "all" || r.cat === filter; }

  function draw() {
    var y = cur.getFullYear(), m = cur.getMonth();
    var mt = new Intl.DateTimeFormat(loc, { month: "long", year: "numeric" }).format(cur);
    head.querySelector(".cal-title").textContent = mt.charAt(0).toUpperCase() + mt.slice(1);
    var first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate();
    var offset = (first.getDay() + 6) % 7; // semana empieza el lunes
    var dn = [];
    for (var i = 0; i < 7; i++) dn.push(new Intl.DateTimeFormat(loc, { weekday: "short" }).format(new Date(2024, 0, 1 + i)));
    var html = '<table class="agcal" aria-label="' + T.cal + '"><thead><tr>' + dn.map(function (n) { return '<th scope="col">' + n + "</th>"; }).join("") + "</tr></thead><tbody>";
    var d = 1 - offset, any = false;
    while (d <= days) {
      html += "<tr>";
      for (var c = 0; c < 7; c++, d++) {
        if (d < 1 || d > days) { html += '<td class="off"></td>'; continue; }
        var day = new Date(y, m, d), ev = "";
        rows.forEach(function (r) {
          if (!r.start || !visible(r)) return;
          if (day >= r.start && day <= r.end) {
            any = true;
            var edge = (+day === +r.start ? " is-start" : "") + (+day === +r.end ? " is-end" : "");
            ev += '<span class="ev ev-' + r.cat + edge + '" title="' + r.name + " · " + r.level + '">' + r.name + "</span>";
          }
        });
        var isToday = +day === +new Date(today.getFullYear(), today.getMonth(), today.getDate());
        html += '<td' + (isToday ? ' class="today"' : "") + '><span class="dn">' + d + "</span>" + ev + "</td>";
      }
      html += "</tr>";
    }
    html += "</tbody></table>";
    wrap.innerHTML = html;
    msg.textContent = dated.length ? (any ? "" : T.empty) : T.pending;
  }

  function apply() {
    rows.forEach(function (r) { r.tr.hidden = !visible(r); });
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
    draw();
  });
  apply();
})();
