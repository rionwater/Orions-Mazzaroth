(function () {
  "use strict";

  var records = window.LIBRARY_DATA ? window.LIBRARY_DATA.records : [];
  var regions = [
    {
      id: "orion", name: "Orion", latin: "ORI",
      recordIds: ["AST-ORI", "AST-BET", "AST-RIG", "AST-BLX", "AST-SAI", "AST-MIN"],
      points: [[350, 170], [260, 260], [440, 260], [350, 310], [310, 350], [390, 350], [350, 430]],
      lines: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6]]
    },
    {
      id: "taurus", name: "Taurus", latin: "TAU",
      recordIds: ["AST-PLE", "AST-ALD"],
      points: [[350, 110], [300, 210], [390, 230], [450, 310], [260, 330], [360, 420]],
      lines: [[0, 1], [1, 2], [2, 3], [1, 4], [4, 5]]
    },
    {
      id: "leo", name: "Leo", latin: "LEO",
      recordIds: ["AST-REG"],
      points: [[220, 150], [280, 210], [360, 230], [430, 300], [390, 390], [290, 360], [230, 280]],
      lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 1]]
    },
    {
      id: "lyra", name: "Lyra", latin: "LYR",
      recordIds: ["AST-VEG"],
      points: [[350, 130], [300, 240], [430, 250], [390, 390], [280, 400]],
      lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 1]]
    },
    {
      id: "piscis-austrinus", name: "Piscis Austrinus", latin: "PSA",
      recordIds: ["AST-FOM"],
      points: [[340, 130], [280, 220], [410, 240], [350, 330], [250, 400], [430, 400]],
      lines: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]]
    },
    {
      id: "scorpius", name: "Scorpius", latin: "SCO",
      recordIds: ["AST-ANT"],
      points: [[220, 130], [280, 190], [300, 270], [350, 330], [420, 360], [470, 320], [490, 260]],
      lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6]]
    },
    {
      id: "bootes", name: "Boötes", latin: "BOO",
      recordIds: ["AST-ARC"],
      points: [[350, 100], [280, 210], [420, 220], [360, 330], [250, 400], [450, 410]],
      lines: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]]
    },
    {
      id: "carina", name: "Carina", latin: "CAR",
      recordIds: ["AST-CAN"],
      points: [[230, 130], [320, 190], [430, 230], [360, 320], [250, 390], [470, 390]],
      lines: [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5]]
    },
    {
      id: "canis-major", name: "Canis Major", latin: "CMa",
      recordIds: ["AST-SIR"],
      points: [[350, 130], [280, 230], [420, 250], [360, 340], [250, 390], [470, 400]],
      lines: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]]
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
      element.setAttribute("x1", first[0]);
      element.setAttribute("y1", first[1]);
      element.setAttribute("x2", second[0]);
      element.setAttribute("y2", second[1]);
      svg.appendChild(element);
    });

    region.points.forEach(function (point, index) {
      var element = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      element.setAttribute("class", "chart-star" + (index === 0 ? " primary" : ""));
      element.setAttribute("cx", point[0]);
      element.setAttribute("cy", point[1]);
      element.setAttribute("r", index === 0 ? "7" : "4");
      svg.appendChild(element);
    });

    document.getElementById("chart-title").textContent = region.name + " stylized sky region";
  }

  function selectRegion(regionId) {
    var region = regions.filter(function (item) { return item.id === regionId; })[0];
    if (!region) return;

    currentRegion = region;
    drawChart(region);
    label.innerHTML = "<span>STYLIZED VIEW</span><strong>" + esc(region.name) + "</strong>";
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
