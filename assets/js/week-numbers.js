/* Cranky Engines: the weekly numbers, and a small chart of them (Chart.js, vendored in assets/vendor/chartjs).
   One line per week, oldest first. Add the new week at the bottom every Sunday (from "The week in numbers"
   in the game repo's Docs/log.md). s = students, e = everything. */
window.CRANKY_WEEKS = [
  { week: "2026 Oct 26", bugs: { s: 9,  e: 12 }, features: { s: 4,  e: 24 }, changes: { s: 0, e: 11 }, assets: { s: 7,  e: 34 }, students: 6, studentsTotal: 6 },
  { week: "2026 Nov 2",  bugs: { s: 1,  e: 21 }, features: { s: 3,  e: 30 }, changes: { s: 1, e: 9 },  assets: { s: 11, e: 29 }, students: 5, studentsTotal: 8 },
  { week: "2026 Nov 9",  bugs: { s: 3,  e: 23 }, features: { s: 1,  e: 29 }, changes: { s: 1, e: 12 }, assets: { s: 4,  e: 19 }, students: 4, studentsTotal: 9 },
  { week: "2026 Nov 16", bugs: { s: 21, e: 32 }, features: { s: 10, e: 37 }, changes: { s: 5, e: 11 }, assets: { s: 4,  e: 30 }, students: 6, studentsTotal: 10 },
  { week: "2026 Nov 23", bugs: { s: 14, e: 31 }, features: { s: 4,  e: 32 }, changes: { s: 2, e: 7 },  assets: { s: 18, e: 139 }, students: 6, studentsTotal: 11 },
  { week: "2026 Nov 30", bugs: { s: 8,  e: 26 }, features: { s: 5,  e: 34 }, changes: { s: 2, e: 9 },  assets: { s: 2,  e: 37 },  students: 4, studentsTotal: 11 },
  { week: "2026 Dec 7",  bugs: { s: 4,  e: 16 }, features: { s: 1,  e: 11 }, changes: { s: 1, e: 9 },  assets: { s: 4,  e: 70 },  students: 3, studentsTotal: 11 },
  { week: "2026 Dec 14", bugs: { s: 4,  e: 20 }, features: { s: 0,  e: 23 }, changes: { s: 0, e: 9 },  assets: { s: 16, e: 141 }, students: 4, studentsTotal: 11 },
  { week: "2026 Dec 21", bugs: { s: 0,  e: 41 }, features: { s: 0,  e: 33 }, changes: { s: 0, e: 17 }, assets: { s: 0,  e: 847 }, students: 0, studentsTotal: 11 }
];

(function () {
  var canvas = document.getElementById("week-chart");
  if (!canvas || !window.Chart) return;
  var weeks = window.CRANKY_WEEKS;
  // Only the weeks up to the page's own week (data-until), so old pages keep their own picture.
  var until = canvas.getAttribute("data-until");
  if (until) {
    var i = weeks.map(function (w) { return w.week; }).indexOf(until);
    if (i >= 0) weeks = weeks.slice(0, i + 1);
  }
  function css(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  }
  function build() {
    var text = css("--text-soft", "#97a3b2"), grid = css("--border", "#272e39");
    var colours = [css("--red", "#e5534b"), css("--byte", "#21a179"), css("--amber", "#e0a63a"), css("--troll", "#6d5ae6")];
    var kinds = [["bugs", "Bugs crushed"], ["features", "New features"], ["changes", "Changes"], ["assets", "New assets"]];
    var sets = kinds.map(function (k, n) {
      return { type: "bar", label: k[1], data: weeks.map(function (w) { return w[k[0]].e; }), backgroundColor: colours[n], borderRadius: 4, yAxisID: "y" };
    });
    sets.push({ type: "line", label: "Students who helped", data: weeks.map(function (w) { return w.students; }),
      borderColor: text, backgroundColor: text, borderDash: [5, 4], pointRadius: 4, tension: 0.25, yAxisID: "y2" });
    return new Chart(canvas, {
      data: { labels: weeks.map(function (w) { return w.week; }), datasets: sets },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { labels: { color: text, boxWidth: 12 } },
          tooltip: { callbacks: { afterLabel: function (c) {
            var k = kinds[c.datasetIndex]; return k ? "students: " + weeks[c.dataIndex][k[0]].s : "";
          } } } },
        scales: {
          x: { ticks: { color: text }, grid: { color: grid } },
          y: { beginAtZero: true, ticks: { color: text }, grid: { color: grid }, title: { display: true, text: "everything", color: text } },
          y2: { beginAtZero: true, suggestedMax: Math.max.apply(null, weeks.map(function (w) { return w.students; })) + 2, position: "right", ticks: { color: text, precision: 0 }, grid: { display: false }, title: { display: true, text: "students", color: text } }
        }
      }
    });
  }
  var chart = build();
  // Follow the light/dark toggle.
  new MutationObserver(function () { chart.destroy(); chart = build(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
})();
