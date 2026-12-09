// Expected-score widget: Elo, optionally with the Glicko g(RD) factor. No dependencies.
(function () {
  "use strict";
  var Q = Math.log(10) / 400;
  function g(rd) { return 1 / Math.sqrt(1 + 3 * Q * Q * rd * rd / (Math.PI * Math.PI)); }
  function expected(ra, rb, rd) {
    var factor = (rd === null || isNaN(rd)) ? 1 : g(rd);
    return 1 / (1 + Math.pow(10, -factor * (ra - rb) / 400));
  }
  function num(id) { var v = document.getElementById(id).value; return v === "" ? null : parseFloat(v); }
  function update() {
    var ra = num("ra"), rb = num("rb"), rd = num("rd"), n = num("games") || 1;
    var out = document.getElementById("out");
    if (ra === null || rb === null) { out.textContent = "Enter both ratings."; return; }
    var e = expected(ra, rb, rd);
    var txt = "<strong>Expected score: " + e.toFixed(3) + "</strong> (" + (e * 100).toFixed(1) + "%)<p>Rating gap " + (ra - rb) +
      ". Over " + n + " game" + (n === 1 ? "" : "s") + " the system predicts about " + (e * n).toFixed(1) + " points for you and " + ((1 - e) * n).toFixed(1) + " for your opponent.";
    if (rd !== null && !isNaN(rd)) txt += " Glicko factor g(" + rd + ") = " + g(rd).toFixed(3) + "; plain Elo would say " + expected(ra, rb, null).toFixed(3) + ".";
    out.innerHTML = txt + "</p>";
  }
  function shift(d) {
    ["ra", "rb"].forEach(function (id) { var el = document.getElementById(id); el.value = (parseFloat(el.value) || 0) + d; });
    update();
  }
  document.addEventListener("DOMContentLoaded", function () {
    ["ra", "rb", "rd", "games"].forEach(function (id) { document.getElementById(id).addEventListener("input", update); });
    document.getElementById("shiftUp").addEventListener("click", function () { shift(200); });
    document.getElementById("shiftDown").addEventListener("click", function () { shift(-200); });
    var body = document.querySelector("#gapTable tbody");
    [0, 50, 100, 150, 200, 300, 400, 600].forEach(function (d) {
      var e = expected(d, 0, null);
      var tr = document.createElement("tr");
      tr.innerHTML = "<td>" + d + "</td><td>" + e.toFixed(3) + "</td><td>" + (e * 10).toFixed(1) + "</td>";
      body.appendChild(tr);
    });
    update();
  });
  if (typeof module !== "undefined") module.exports = { expected: expected, g: g };
})();
