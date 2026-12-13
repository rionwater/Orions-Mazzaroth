(function () {
  "use strict";

  var records = window.LIBRARY_DATA ? window.LIBRARY_DATA.records : [];
  var regions = [
    {
      id: "orion", name: "Orion", latin: "ORI",
      recordIds: ["AST-ORI", "AST-BET", "AST-RIG", "AST-BLX", "AST-SAI", "AST-MIN"],
      points: [
        { name: "Meissa", x: 350, y: 105, primary: false },
        { name: "Betelgeuse", x: 250, y: 175, primary: true },
        { name: "Bellatrix", x: 450, y: 175, primary: false },
        { name: "Alnitak", x: 310, y: 260, primary: false },
        { name: "Alnilam", x: 350, y: 270, primary: true },
        { name: "Mintaka", x: 390, y: 280, primary: false },
        { name: "Saiph", x: 295, y: 400, primary: false },
        { name: "Rigel", x: 405, y: 410, primary: true }
      ],
      lines: [[0, 1], [0, 2], [1, 3], [1, 7], [2, 5], [2, 7], [3, 4], [4, 5], [3, 6], [5, 7], [6, 7]]
    },
    {
      id: "taurus", name: "Taurus", latin: "TAU",
      recordIds: ["AST-PLE", "AST-ALD"],
      points: [
        { name: "Elnath", x: 410, y: 110, primary: false },
        { name: "Aldebaran", x: 300, y: 255, primary: true },
        { name: "Pleiades", x: 430, y: 330, primary: false, cluster: true },
        { name: "ζ Tauri", x: 520, y: 180, primary: false },
        { name: "γ Tauri", x: 250, y: 330, primary: false }
      ],
      lines: [[0, 1], [1, 2], [1, 4], [0, 3], [3, 2], [2, 4]]
    },
    {
      id: "leo", name: "Leo", latin: "LEO",
      recordIds: ["AST-REG"],
      points: [
        { name: "Regulus", x: 250, y: 390, primary: true },
        { name: "Algieba", x: 170, y: 250, primary: false },
        { name: "Adhafera", x: 240, y: 190, primary: false },
        { name: "Rasalas", x: 315, y: 170, primary: false },
        { name: "Denebola", x: 510, y: 340, primary: false },
        { name: "Zosma", x: 405, y: 250, primary: false },
        { name: "Chertan", x: 430, y: 400, primary: false }
      ],
      lines: [[0, 1], [1, 2], [2, 3], [3, 5], [5, 4], [4, 6], [6, 0]]
    },
    {
      id: "lyra", name: "Lyra", latin: "LYR",
      recordIds: ["AST-VEG"],
      points: [
        { name: "Vega", x: 350, y: 140, primary: true },
        { name: "Sheliak", x: 300, y: 300, primary: false },
        { name: "Sulafat", x: 430, y: 300, primary: false },
        { name: "δ Lyrae", x: 390, y: 410, primary: false },
        { name: "ζ Lyrae", x: 280, y: 410, primary: false }
      ],
      lines: [[0, 1], [1, 4], [4, 3], [3, 2], [2, 0]]
    },
    {
      id: "piscis-austrinus", name: "Piscis Austrinus", latin: "PSA",
      recordIds: ["AST-FOM"],
      points: [
        { name: "Fomalhaut", x: 350, y: 130, primary: true },
        { name: "β Piscis Austrini", x: 250, y: 220, primary: false },
        { name: "γ Piscis Austrini", x: 450, y: 220, primary: false },
        { name: "δ Piscis Austrini", x: 520, y: 330, primary: false },
        { name: "ε Piscis Austrini", x: 290, y: 390, primary: false },
        { name: "α Microscopii", x: 470, y: 410, primary: false }
      ],
      lines: [[0, 1], [0, 2], [1, 4], [4, 3], [3, 2], [3, 5]]
    },
    {
      id: "scorpius", name: "Scorpius", latin: "SCO",
      recordIds: ["AST-ANT"],
      points: [
        { name: "Acrab", x: 180, y: 150, primary: false },
        { name: "Dschubba", x: 230, y: 210, primary: false },
        { name: "Antares", x: 300, y: 280, primary: true },
        { name: "ε Scorpii", x: 350, y: 350, primary: false },
        { name: "ζ Scorpii", x: 420, y: 400, primary: false },
        { name: "Sargas", x: 500, y: 390, primary: false },
        { name: "Shaula", x: 520, y: 300, primary: false },
        { name: "Lesath", x: 555, y: 350, primary: false }
      ],
      lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]
    },
    {
      id: "bootes", name: "Boötes", latin: "BOO",
      recordIds: ["AST-ARC"],
      points: [
        { name: "Arcturus", x: 300, y: 390, primary: true },
        { name: "Izar", x: 350, y: 250, primary: false },
        { name: "δ Boötis", x: 430, y: 180, primary: false },
        { name: "γ Boötis", x: 520, y: 220, primary: false },
        { name: "β Boötis", x: 470, y: 320, primary: false },
        { name: "μ Boötis", x: 220, y: 310, primary: false }
      ],
      lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 1], [1, 5], [5, 0]]
    },
    {
      id: "carina", name: "Carina", latin: "CAR",
      recordIds: ["AST-CAN"],
      points: [
        { name: "Canopus", x: 160, y: 410, primary: true },
        { name: "Miaplacidus", x: 260, y: 300, primary: false },
        { name: "Avior", x: 390, y: 220, primary: false },
        { name: "Aspidiske", x: 520, y: 180, primary: false },
        { name: "θ Carinae", x: 430, y: 330, primary: false }
      ],
      lines: [[0, 1], [1, 2], [2, 3], [2, 4], [4, 1]]
    },
    {
      id: "canis-major", name: "Canis Major", latin: "CMa",
      recordIds: ["AST-SIR"],
      points: [
        { name: "Sirius", x: 350, y: 430, primary: true },
        { name: "Mirzam", x: 280, y: 280, primary: false },
        { name: "Muliphein", x: 420, y: 260, primary: false },
        { name: "Wezen", x: 350, y: 210, primary: false },
        { name: "Adhara", x: 230, y: 150, primary: false },
        { name: "Aludra", x: 470, y: 150, primary: false }
      ],
      lines: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 5]]
    }
  ];

  var list = document.getElementById("constellation-list");
  var search = document.getElementById("constellation-search");
  var svg = document.getElementById("star-chart");
  var label = document.getElementById("chart-label");
  var title = document.getElementById("record-title");
  var summary = document.getElementById("record-summary");
  var kind = document.getElementById("record-kind");
  var recordList = document.getElementById("record-list");
  var openButton = document.getElementById("open-in-library");
  var currentRegion = null;

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
  }

  function recordById(id) {
    return records.filter(function (record) { return record.id === id; })[0] || null;
  }

  function regionRecords(region) {
    return region.recordIds.map(recordById).filter(Boolean);
  }

  function renderList(filter) {
    var query = (filter || "").trim().toLowerCase();
    var filtered = regions.filter(function (region) {
      if (!query) return true;
      var recordNames = regionRecords(region).map(function (record) {
        return record.title + " " + record.aliases.join(" ");
      }).join(" ");
      return (region.name + " " + recordNames).toLowerCase().indexOf(query) !== -1;
    });

    list.innerHTML = filtered.map(function (region) {
      var active = currentRegion && currentRegion.id === region.id ? " active" : "";
      return '<button type="button" class="region-button' + active + '" data-region="' + esc(region.id) + '">' +
        "<span>" + esc(region.name) + "</span>" +
        "<span>" + esc(region.latin) + "</span></button>";
    }).join("");

    Array.prototype.forEach.call(list.querySelectorAll("[data-region]"), function (button) {
      button.addEventListener("click", function () {
        selectRegion(button.getAttribute("data-region"));
      });
    });
  }

  function drawChart(region) {
    while (svg.children.length > 2) svg.removeChild(svg.lastChild);

    region.lines.forEach(function (line) {
      var first = region.points[line[0]];
      var second = region.points[line[1]];
      var element = document.createElementNS("http://www.w3.org/2000/svg", "line");
      element.setAttribute("class", "chart-line");
      element.setAttribute("x1", first.x);
      element.setAttribute("y1", first.y);
      element.setAttribute("x2", second.x);
      element.setAttribute("y2", second.y);
      svg.appendChild(element);
    });

    region.points.forEach(function (point) {
      var element = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      element.setAttribute("class", "chart-star" + (point.primary ? " primary" : ""));
      element.setAttribute("cx", point.x);
      element.setAttribute("cy", point.y);
      element.setAttribute("r", point.primary ? "7" : (point.cluster ? "9" : "4"));
      svg.appendChild(element);

      var label = document.createElementNS("http://www.w3.org/2000/svg", "text");
      label.setAttribute("class", "chart-star-label");
      label.setAttribute("x", point.x + 10);
      label.setAttribute("y", point.y - 8);
      label.textContent = point.name;
      svg.appendChild(label);
    });

    document.getElementById("chart-title").textContent = region.name + " recognizable asterism";
  }

  function selectRegion(regionId) {
    var region = regions.filter(function (item) { return item.id === regionId; })[0];
    if (!region) return;

    currentRegion = region;
    drawChart(region);
    label.innerHTML = "<span>ASTERISM PATTERN</span><strong>" + esc(region.name) + "</strong>";
    kind.textContent = "IAU CONSTELLATION REGION · " + esc(region.latin);
    title.textContent = region.name;

    var regionRecord = recordById("AST-" + (region.id === "canis-major" ? "SIR" : region.id.substring(0, 3).toUpperCase()));
    var items = regionRecords(region);

    if (region.id === "orion") {
      summary.textContent = "The familiar Orion pattern is a cultural and visual figure; its stars lie at different distances and are not one physical group.";
    } else if (region.id === "taurus") {
      summary.textContent = "Aldebaran and the Pleiades are cross-indexed within this starter Taurus region, but they are separate kinds of object.";
    } else {
      summary.textContent = regionRecord
        ? regionRecord.summary
        : "A starter sky-region entry. Existing Library records are listed below.";
    }

    recordList.innerHTML = items.map(function (record) {
      return '<li><button type="button" data-record="' + esc(record.id) + '">' +
        esc(record.title) + "<small>" + esc(record.kind) + "</small></button></li>";
    }).join("");

    Array.prototype.forEach.call(recordList.querySelectorAll("[data-record]"), function (button) {
      button.addEventListener("click", function () {
        openRecord(button.getAttribute("data-record"));
      });
    });

    openButton.disabled = items.length === 0;
    openButton.onclick = function () {
      openRecord(items.length ? items[0].id : null);
    };

    renderList(search.value);
  }

  function openRecord(recordId) {
    if (!recordId) return;
    window.location.href = "library.html?record=" + encodeURIComponent(recordId);
  }

  search.addEventListener("input", function () {
    renderList(search.value);
  });

  var indexedIds = regions.reduce(function (ids, region) {
    return ids.concat(region.recordIds);
  }, []).filter(function (id, index, ids) {
    return ids.indexOf(id) === index;
  });
  var indexedCount = indexedIds.filter(recordById).length;
  document.getElementById("record-count").textContent = indexedCount + " indexed records";

  renderList();
  selectRegion("orion");
})();
