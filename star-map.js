(function () {
  "use strict";

  var records = window.LIBRARY_DATA ? window.LIBRARY_DATA.records : [];
  var shapes = window.STAR_MAP_DATA;
  var linkedRecords = {
    Ori: ["AST-ORI", "AST-BET", "AST-RIG", "AST-BLX", "AST-SAI", "AST-MIN"],
    Tau: ["AST-PLE", "AST-ALD"],
    Leo: ["AST-REG"],
    Lyr: ["AST-VEG"],
    PsA: ["AST-FOM"],
    Sco: ["AST-ANT"],
    Boo: ["AST-ARC"],
    Car: ["AST-CAN"],
    CMa: ["AST-SIR"]
  };
  var regions = [
    ["Andromeda", "And"], ["Antlia", "Ant"], ["Apus", "Aps"],
    ["Aquarius", "Aqr"], ["Aquila", "Aql"], ["Ara", "Ara"],
    ["Aries", "Ari"], ["Auriga", "Aur"], ["Boötes", "Boo"],
    ["Caelum", "Cae"], ["Camelopardalis", "Cam"], ["Cancer", "Cnc"],
    ["Canes Venatici", "CVn"], ["Canis Major", "CMa"], ["Canis Minor", "CMi"],
    ["Capricornus", "Cap"], ["Carina", "Car"], ["Cassiopeia", "Cas"],
    ["Centaurus", "Cen"], ["Cepheus", "Cep"], ["Cetus", "Cet"],
    ["Chamaeleon", "Cha"], ["Circinus", "Cir"], ["Columba", "Col"],
    ["Coma Berenices", "Com"], ["Corona Australis", "CrA"],
    ["Corona Borealis", "CrB"], ["Corvus", "Crv"], ["Crater", "Crt"],
    ["Crux", "Cru"], ["Cygnus", "Cyg"], ["Delphinus", "Del"],
    ["Dorado", "Dor"], ["Draco", "Dra"], ["Equuleus", "Equ"],
    ["Eridanus", "Eri"], ["Fornax", "For"], ["Gemini", "Gem"],
    ["Grus", "Gru"], ["Hercules", "Her"], ["Horologium", "Hor"],
    ["Hydra", "Hya"], ["Hydrus", "Hyi"], ["Indus", "Ind"],
    ["Lacerta", "Lac"], ["Leo", "Leo"], ["Leo Minor", "LMi"],
    ["Lepus", "Lep"], ["Libra", "Lib"], ["Lupus", "Lup"],
    ["Lynx", "Lyn"], ["Lyra", "Lyr"], ["Mensa", "Men"],
    ["Microscopium", "Mic"], ["Monoceros", "Mon"], ["Musca", "Mus"],
    ["Norma", "Nor"], ["Octans", "Oct"], ["Ophiuchus", "Oph"],
    ["Orion", "Ori"], ["Pavo", "Pav"], ["Pegasus", "Peg"],
    ["Perseus", "Per"], ["Phoenix", "Phe"], ["Pictor", "Pic"],
    ["Pisces", "Psc"], ["Piscis Austrinus", "PsA"], ["Puppis", "Pup"],
    ["Pyxis", "Pyx"], ["Reticulum", "Ret"], ["Sagitta", "Sge"],
    ["Sagittarius", "Sgr"], ["Scorpius", "Sco"], ["Sculptor", "Scl"],
    ["Scutum", "Sct"], ["Serpens", "Ser"], ["Sextans", "Sex"],
    ["Taurus", "Tau"], ["Telescopium", "Tel"], ["Triangulum", "Tri"],
    ["Triangulum Australe", "TrA"], ["Tucana", "Tuc"], ["Ursa Major", "UMa"],
    ["Ursa Minor", "UMi"], ["Vela", "Vel"], ["Virgo", "Vir"],
    ["Volans", "Vol"], ["Vulpecula", "Vul"]
  ].map(function (item) {
    return {
      id: item[1].toLowerCase(),
      name: item[0],
      latin: item[1],
      recordIds: linkedRecords[item[1]] || []
    };
  });
  var commonNames = {
    Ori: { alf: "Betelgeuse", bet: "Rigel", gam: "Bellatrix", zet: "Alnitak", eps: "Alnilam", dlt: "Mintaka", kap: "Saiph" },
    Tau: { alf: "Aldebaran", bet: "Elnath" },
    Leo: { alf: "Regulus", bet: "Denebola", gam: "Algieba" },
    Lyr: { alf: "Vega", bet: "Sheliak", gam: "Sulafat" },
    PsA: { alf: "Fomalhaut" },
    Sco: { alf: "Antares", bet: "Acrab", dlt: "Dschubba", lam: "Shaula", ups: "Lesath" },
    Boo: { alf: "Arcturus", eps: "Izar", gam: "Seginus" },
    Car: { alf: "Canopus", bet: "Miaplacidus", eps: "Avior", iot: "Aspidiske" },
    CMa: { alf: "Sirius", bet: "Mirzam", eps: "Adhara", dlt: "Wezen", eta: "Aludra", gam: "Muliphein" }
  };
  var historicalPlates = {
    Ori: {
      src: "assets/images/constellations/orion.jpg",
      alt: "An 1824 engraving of Orion as a hunter with a raised club and lion's hide.",
      source: "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Orion_(best_currently_available_version_-_2014).jpg",
      caption: "Urania's Mirror · plate 29 · Orion"
    },
    Tau: {
      src: "assets/images/constellations/taurus.jpg",
      alt: "An 1824 engraving of Taurus as a bull, with Orion and neighboring figures.",
      source: "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Taurus.jpg",
      caption: "Urania's Mirror · plate 17 · Taurus"
    },
    Leo: {
      src: "assets/images/constellations/leo.jpg",
      alt: "An 1824 engraving showing Leo Major and Leo Minor as lions.",
      source: "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Leo_Major_and_Leo_Minor.jpg",
      caption: "Urania's Mirror · plate 20 · Leo Major and Leo Minor"
    },
    Lyr: {
      src: "assets/images/constellations/lyra.jpg",
      alt: "An 1824 engraving of the lyre of Lyra, among Cygnus and neighboring figures.",
      source: "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Lacerta,_Cygnus,_Lyra,_Vulpecula_and_Anser.jpg",
      caption: "Urania's Mirror · plate 14 · Lyra and neighboring figures"
    },
    PsA: {
      src: "assets/images/constellations/piscis-austrinus.jpg",
      alt: "An 1824 engraving of Aquarius pouring water toward Piscis Australis, the Southern Fish.",
      source: "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Aquarius,_Piscis_Australis_%26_Ballon_Aerostatique.jpg",
      caption: "Urania's Mirror · plate 26 · Piscis Australis"
    },
    Sco: {
      src: "assets/images/constellations/scorpius.jpg",
      alt: "An 1824 engraving of Scorpius as a large scorpion.",
      source: "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Scorpio.jpg",
      caption: "Urania's Mirror · plate 23 · Scorpius"
    },
    Boo: {
      src: "assets/images/constellations/bootes.jpg",
      alt: "An 1824 engraving of Boötes as a man holding two hunting dogs.",
      source: "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Bootes,_Canes_Venatici,_Coma_Berenices,_and_Quadrans_Muralis.jpg",
      caption: "Urania's Mirror · plate 10 · Boötes and neighboring figures"
    },
    Car: {
      src: "assets/images/constellations/carina.jpg",
      alt: "An 1824 engraving of Argo Navis, the ship later divided into Carina, Puppis, and Vela.",
      source: "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Noctua,_Corvus,_Crater,_Sextans_Urani%C3%A6,_Hydra,_Felis,_Lupus,_Centaurus,_Antlia_Pneumatica,_Argo_Navis,_and_Pyxis_Nautica.jpg",
      caption: "Urania's Mirror · plate 32 · Argo Navis"
    },
    CMa: {
      src: "assets/images/constellations/canis-major.jpg",
      alt: "An 1824 engraving of Canis Major as a dog beside Lepus, the hare.",
      source: "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Canis_Major,_Lepus,_Columba_Noachi_%26_Cela_Sculptoris.jpg",
      caption: "Urania's Mirror · plate 30 · Canis Major"
    }
  };
  var greekLetters = {
    alf: "α", bet: "β", gam: "γ", dlt: "δ", eps: "ε", zet: "ζ",
    eta: "η", tht: "θ", iot: "ι", kap: "κ", lam: "λ", mu: "μ",
    nu: "ν", xi: "ξ", omi: "ο", pi: "π", rho: "ρ", sig: "σ",
    tau: "τ", ups: "υ", phi: "φ", chi: "χ", psi: "ψ", ome: "ω"
  };
  var list = document.getElementById("constellation-list");
  var search = document.getElementById("constellation-search");
  var svg = document.getElementById("star-chart");
  var label = document.getElementById("chart-label");
  var title = document.getElementById("record-title");
  var summary = document.getElementById("record-summary");
  var kind = document.getElementById("record-kind");
  var recordList = document.getElementById("record-list");
  var openButton = document.getElementById("open-in-library");
  var historicalImageLink = document.getElementById("historical-art-link");
  var historicalImage = document.getElementById("historical-art");
  var historicalCaption = document.getElementById("historical-plate-caption");
  var historicalSource = document.getElementById("historical-plate-source");
  var historicalFigure = document.querySelector(".historical-plate");
  var visualPair = document.querySelector(".visual-pair");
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
      var constellation = shapes.constellations[region.latin];
      var starNames = constellation ? constellation.stars.map(function (star) {
        return star.bayer + " " + region.latin + " " + designation(star, region) + " " + starName(star, region);
      }).join(" ") : "";
      return (region.name + " " + region.latin + " " + recordNames + " " + starNames)
        .toLowerCase().indexOf(query) !== -1;
    });

    list.innerHTML = filtered.length ? filtered.map(function (region) {
      var active = currentRegion && currentRegion.id === region.id ? " active" : "";
      return '<button type="button" class="region-button' + active + '" data-region="' + esc(region.id) + '">' +
        "<span>" + esc(region.name) + "</span>" +
        "<span>" + esc(region.latin) + "</span></button>";
    }).join("") : '<p class="empty-state">No matching constellations.</p>';

    Array.prototype.forEach.call(list.querySelectorAll("[data-region]"), function (button) {
      button.addEventListener("click", function () {
        selectRegion(button.getAttribute("data-region"));
      });
    });
  }

  function projectStars(stars) {
    var vectors = stars.map(function (star) {
      var ra = star.raHours * Math.PI / 12;
      var dec = star.declination * Math.PI / 180;
      return [Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec)];
    });
    var center = vectors.reduce(function (sum, vector) {
      return [sum[0] + vector[0], sum[1] + vector[1], sum[2] + vector[2]];
    }, [0, 0, 0]);
    var centerRa = Math.atan2(center[1], center[0]);
    var centerDec = Math.atan2(center[2], Math.hypot(center[0], center[1]));
    var projected = vectors.map(function (vector) {
      var ra = Math.atan2(vector[1], vector[0]);
      var dec = Math.asin(vector[2]);
      var deltaRa = ra - centerRa;
      var cosDec = Math.cos(dec);
      var sinCenterDec = Math.sin(centerDec);
      var cosCenterDec = Math.cos(centerDec);
      var denominator = sinCenterDec * Math.sin(dec) + cosCenterDec * cosDec * Math.cos(deltaRa);
      return {
        x: -(cosDec * Math.sin(deltaRa) / denominator),
        y: (cosCenterDec * Math.sin(dec) - sinCenterDec * cosDec * Math.cos(deltaRa)) / denominator,
        denominator: denominator
      };
    });
    if (projected.some(function (point) { return !isFinite(point.x) || point.denominator <= 0.001; })) {
      projected = stars.map(function (star) {
        var ra = star.raHours * Math.PI / 12;
        var dec = star.declination * Math.PI / 180;
        var deltaRa = Math.atan2(Math.sin(ra - centerRa), Math.cos(ra - centerRa));
        return {
          x: -deltaRa * Math.cos(centerDec),
          y: dec - centerDec
        };
      });
    }
    var minX = Math.min.apply(null, projected.map(function (point) { return point.x; }));
    var maxX = Math.max.apply(null, projected.map(function (point) { return point.x; }));
    var minY = Math.min.apply(null, projected.map(function (point) { return point.y; }));
    var maxY = Math.max.apply(null, projected.map(function (point) { return point.y; }));
    var width = Math.max(maxX - minX, 0.0001);
    var height = Math.max(maxY - minY, 0.0001);
    var scale = Math.min(560 / width, 420 / height);
    var midX = (minX + maxX) / 2;
    var midY = (minY + maxY) / 2;

    return projected.map(function (point) {
      return {
        x: 350 + (point.x - midX) * scale,
        y: 260 - (point.y - midY) * scale
      };
    });
  }

  function designation(star, region) {
    var match = /^([a-z]+)(.*)$/i.exec(star.bayer);
    if (!match || !greekLetters[match[1].toLowerCase()]) {
      return star.bayer + " " + region.latin;
    }
    return greekLetters[match[1].toLowerCase()] + match[2].replace(/V/g, " ") + " " + region.latin;
  }

  function commonName(star, region) {
    var match = /^([a-z]+)/i.exec(star.bayer);
    var base = match ? match[1].toLowerCase() : "";
    return commonNames[region.latin] && commonNames[region.latin][base];
  }

  function starName(star, region) {
    return commonName(star, region) || designation(star, region);
  }

  function drawChart(region) {
    var constellation = shapes.constellations[region.latin];
    while (svg.children.length > 2) svg.removeChild(svg.lastChild);
    if (!constellation) {
      var empty = document.createElementNS("http://www.w3.org/2000/svg", "text");
      empty.setAttribute("class", "chart-empty");
      empty.setAttribute("x", 350);
      empty.setAttribute("y", 260);
      empty.textContent = "Star-pattern data is not available for this region yet.";
      svg.appendChild(empty);
      document.getElementById("chart-title").textContent = region.name + " chart data unavailable";
      document.getElementById("chart-description").textContent =
        "No star-pattern data is currently available for " + region.name + ".";
      return;
    }
    var positions = projectStars(constellation.stars);

    constellation.lines.forEach(function (line) {
      for (var index = 1; index < line.stars.length; index += 1) {
        var first = positions[line.stars[index - 1]];
        var second = positions[line.stars[index]];
        var segment = document.createElementNS("http://www.w3.org/2000/svg", "line");
        segment.setAttribute("class", "chart-line chart-line--" + line.weight);
        segment.setAttribute("x1", first.x);
        segment.setAttribute("y1", first.y);
        segment.setAttribute("x2", second.x);
        segment.setAttribute("y2", second.y);
        svg.appendChild(segment);
      }
    });

    constellation.stars.forEach(function (star, index) {
      var point = positions[index];
      var circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("class", "chart-star" + (commonName(star, region) ? " primary" : ""));
      circle.setAttribute("cx", point.x);
      circle.setAttribute("cy", point.y);
      circle.setAttribute("r", Math.max(1.8, Math.min(7, 5 - (star.magnitude + 1.5) * 0.8)));
      var starTitle = document.createElementNS("http://www.w3.org/2000/svg", "title");
      starTitle.textContent = starName(star, region) + " · visual magnitude " + star.magnitude;
      circle.appendChild(starTitle);
      svg.appendChild(circle);

      if (commonName(star, region)) {
        var text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("class", "chart-star-label");
        text.setAttribute("x", point.x + 8);
        text.setAttribute("y", point.y - 7);
        text.textContent = starName(star, region);
        svg.appendChild(text);
      }
    });

    document.getElementById("chart-title").textContent = region.name + " modern star pattern, J2000.0";
    document.getElementById("chart-description").textContent =
      "Stars plotted using Sky and Telescope J2000.0 right ascension and declination. Where available, the historical figure is shown separately and is not geometrically registered to this chart.";
  }

  function selectRegion(regionId) {
    var region = regions.filter(function (item) { return item.id === regionId; })[0];
    if (!region) return;

    currentRegion = region;
    drawChart(region);
    var plate = historicalPlates[region.latin];
    historicalFigure.hidden = !plate;
    visualPair.classList.toggle("visual-pair--single", !plate);
    if (plate) {
      historicalImageLink.href = plate.src;
      historicalImage.src = plate.src;
      historicalImage.alt = plate.alt;
      historicalCaption.textContent = plate.caption;
      historicalSource.href = plate.source;
    }
    label.innerHTML = "<span>J2000.0 STAR POSITIONS</span><strong>" + esc(region.name) + "</strong>";
    kind.textContent = "IAU SKY REGION · " + esc(region.latin);
    title.textContent = region.name;

    var items = regionRecords(region);
    summary.textContent = region.latin === "Ori"
      ? "Orion's modern star positions are shown beside Sidney Hall's historical figure. The visible stars lie at different distances and are not one physical group."
      : (items.length ? items[0].summary : "No Library articles are indexed for this IAU sky region yet.");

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
  var plottedCount = Object.keys(shapes.constellations).length;
  document.getElementById("record-count").textContent =
    plottedCount + "/" + regions.length + " regions plotted · " + indexedCount +
    " Library records · " + shapes.epoch;

  renderList();
  selectRegion("ori");
})();
