(function () {
  "use strict";

  var DATA = window.LIBRARY_DATA;
  var trail = [];
  var view = { type: "hall" };
  var HELP = "Commands: look · go to <house> · open <entry> · show sources · show related · back · help. Or use the search box.";
  var PREFIX = /^(go to|go|enter|open|read|inspect|visit)(\s+|$)/;

  function $(id) { return document.getElementById(id); }
  var els = {
    houses: $("houses"), article: $("article"), related: $("related"),
    crumb: $("breadcrumb"), search: $("search"), form: $("command-form"),
    cmd: $("command"), messages: $("messages"), status: $("status")
  };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function link(target, label) {
    return '<a href="#" data-go="' + esc(target) + '">' + esc(label) + '</a>';
  }
  function houseById(id) { return DATA.houses.filter(function (h) { return h.id === id; })[0] || null; }
  function recordById(id) { return DATA.records.filter(function (r) { return r.id === id; })[0] || null; }
  function recordsIn(houseId) { return DATA.records.filter(function (r) { return r.house === houseId; }); }
  function findHouse(t) {
    return DATA.houses.filter(function (h) { return h.name.toLowerCase() === t || h.aliases.indexOf(t) !== -1; })[0] || null;
  }
  function findRecord(t) {
    return DATA.records.filter(function (r) { return r.title.toLowerCase() === t || r.aliases.indexOf(t) !== -1; })[0] || null;
  }
  function plainSource(s) {
    if (typeof s === "string") return s;
    var title = [s.author, s.title].filter(Boolean).join(" — ");
    var details = [s.edition, s.location, s.accessDate ? "Accessed " + s.accessDate : ""].filter(Boolean);
    return title + (details.length ? " (" + details.join("; ") + ")" : "");
  }
  function indexedSubjects() {
    return DATA.houses.map(function (h) {
      return { kind: "house", id: h.id, label: h.name, aliases: h.aliases };
    }).concat(DATA.records.map(function (r) {
      return { kind: "record", id: r.id, label: r.title, aliases: r.aliases };
    }));
  }
  // Subjects whose name or alias contains the query ("contains"), and subjects
  // that share at least one word with it ("nearby"). Never invents an entry.
  // A phrase matches anywhere in a name; a single word matches the start of a word in it.
  function keyMatches(key, t) {
    if (t.indexOf(" ") !== -1) return key.indexOf(t) !== -1;
    return key.split(/[\s,()—'-]+/).some(function (w) { return w.indexOf(t) === 0; });
  }
  function matchSubjects(t) {
    var words = t.split(" ").filter(function (w) { return w.length > 2; });
    var contains = [], near = [];
    indexedSubjects().forEach(function (item) {
      var keys = [item.label].concat(item.aliases).map(function (k) { return k.toLowerCase(); });
      if (t.length >= 3 && keys.some(function (k) { return keyMatches(k, t); })) { contains.push(item); return; }
      var score = words.filter(function (w) { return keys.join(" ").indexOf(w) !== -1; }).length;
      if (score) near.push({ item: item, score: score });
    });
    near.sort(function (a, b) { return b.score - a.score; });
    return { contains: contains, nearby: near.slice(0, 5).map(function (n) { return n.item; }) };
  }
  function labelsOf(items) { return items.map(function (i) { return i.label; }).join(", "); }
  function openSubject(item) {
    note("");
    go(item.kind === "house" ? { type: "house", id: item.id } : { type: "record", id: item.id });
  }
  function note(text) { els.messages.textContent = text; }
  function renderSource(source) {
    if (typeof source === "string") return esc(source);

    var title = [source.author, source.title].filter(Boolean).join(" — ");
    var link = source.url && /^https?:\/\//i.test(source.url)
      ? '<a href="' + esc(source.url) + '" target="_blank" rel="noopener noreferrer">' + esc(title) + "</a>"
      : esc(title);
    var details = [source.edition, source.location, source.accessDate ? "Accessed " + source.accessDate : ""]
      .filter(Boolean);
    return link + (details.length ? " (" + esc(details.join("; ")) + ")" : "");
  }

  function go(next, keepTrail) {
    if (keepTrail !== false) trail.push(view);
    view = next;
    render();
    window.scrollTo(0, 0);
  }
  function back() {
    if (!trail.length) { note("You are in the Great Hall. There is nowhere to go back to."); return; }
    view = trail.pop();
    render();
  }

  function renderHouses() {
    els.houses.innerHTML = "<h2>Houses</h2><ol>" + DATA.houses.map(function (h, i) {
      var active = view.type === "house" && view.id === h.id ? ' class="active"' : "";
      return "<li" + active + ">" + (i + 1) + ". " + link("house:" + h.id, h.name) + "</li>";
    }).join("") + "</ol>";
  }
  function renderCrumb() {
    var parts = [link("hall:", "Great Hall")];
    if (view.type === "house" || view.type === "record") {
      var h = houseById(view.type === "house" ? view.id : recordById(view.id).house);
      parts.push(link("house:" + h.id, h.name));
    }
    if (view.type === "record") parts.push(esc(recordById(view.id).title));
    if (view.type === "search") parts.push("Search: " + esc(view.q));
    els.crumb.innerHTML = parts.join(" &rsaquo; ");
  }
  function renderHall() {
    els.article.innerHTML =
      "<h1>The Great Hall</h1>" +
      '<p class="lede">A reference library about the human world, the mind, the heavens and the natural world. Enter a house, or type a command below.</p>' +
      '<ul class="rooms">' + DATA.houses.map(function (h) {
        return "<li>" + link("house:" + h.id, h.name) + "<span>" + esc(h.summary) + "</span></li>";
      }).join("") + "</ul>" +
      '<p class="note">Entries are at different research stages. Check each record\'s status, evidence note, and sources; draft entries are not yet fully reviewed.</p>';
    els.related.innerHTML = "<h2>Related</h2><p class=\"muted\">Enter a house or entry to see related subjects.</p>";
  }
  function renderHouse(id) {
    var h = houseById(id);
    var items = recordsIn(id);
    els.article.innerHTML =
      "<h1>" + esc(h.name) + "</h1>" +
      '<p class="lede">' + esc(h.summary) + "</p>" +
      (items.length
        ? '<ul class="rooms">' + items.map(function (r) {
            return "<li>" + link("record:" + r.id, r.title) + "<span>" + esc(r.kind) + " — " + esc(r.summary) + "</span></li>";
          }).join("") + "</ul>"
        : '<p class="note">The library has no entries in this house yet.</p>');
    els.related.innerHTML = "<h2>Related</h2><p class=\"muted\">Choose an entry to see its related subjects.</p>";
  }
  function renderRecord(id) {
    var r = recordById(id);
    var evidence = r.evidence
      ? '<p class="evidence">Evidence: ' + esc(r.evidence) + "</p>"
      : "";
    els.article.innerHTML =
      '<p class="kind">' + esc(r.kind) + " · " + esc(r.status) + "</p>" +
      "<h1>" + esc(r.title) + "</h1>" +
      '<p class="lede">' + esc(r.summary) + "</p>" +
      evidence +
      r.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      "<h3>Sources</h3><ul class=\"sources\">" + r.sources.map(function (s) {
        return "<li>" + renderSource(s) + "</li>";
      }).join("") + "</ul>";
    var rel = r.related.map(function (rid) { return recordById(rid); }).filter(Boolean);
    els.related.innerHTML = "<h2>Related</h2>" + (rel.length
      ? "<ul>" + rel.map(function (x) { return "<li>" + link("record:" + x.id, x.title) + "</li>"; }).join("") + "</ul>"
      : '<p class="muted">No related entries yet.</p>');
  }
  function renderSearch(q) {
    var t = q.toLowerCase();
    var houses = DATA.houses.filter(function (h) { return (h.name + " " + h.summary).toLowerCase().indexOf(t) !== -1; });
    var records = DATA.records.filter(function (r) {
      return (r.title + " " + r.summary + " " + r.body.join(" ")).toLowerCase().indexOf(t) !== -1;
    });
    var items = houses.map(function (h) { return "<li>" + link("house:" + h.id, h.name) + "</li>"; })
      .concat(records.map(function (r) { return "<li>" + link("record:" + r.id, r.title) + "</li>"; }));
    els.article.innerHTML = "<h1>Search</h1><p class=\"muted\">Results for “" + esc(q) + "”</p>" +
      (items.length ? '<ul class="rooms">' + items.join("") + "</ul>" : '<p class="note">Nothing indexed matches this yet.</p>');
    els.related.innerHTML = "<h2>Related</h2><p class=\"muted\">Choose a result to see related subjects.</p>";
  }

  function render() {
    renderHouses();
    renderCrumb();
    if (view.type === "hall") renderHall();
    else if (view.type === "house") renderHouse(view.id);
    else if (view.type === "record") renderRecord(view.id);
    else if (view.type === "search") renderSearch(view.q);
  }

  function command(raw) {
    var t = raw.trim().toLowerCase().replace(/\s+/g, " ");
    if (!t) return;
    if (t === "help") return note(HELP);
    if (t === "look" || t === "look around") return go({ type: "hall" });
    if (t === "back") return back();
    if (t === "show sources") {
      if (view.type !== "record") return note("Open an entry first, then ask for its sources.");
      return note("Sources: " + recordById(view.id).sources.map(plainSource).join("; "));
    }
    if (t === "show related" || t === "show related subjects") {
      if (view.type !== "record") return note("Open an entry first, then ask for related subjects.");
      var related = recordById(view.id).related.map(recordById).filter(Boolean);
      return note(related.length
        ? "Related subjects: " + related.map(function (r) { return r.title; }).join(", ") + "."
        : "No related entries yet for this one.");
    }
    if (PREFIX.test(t)) {
      var target = t.replace(PREFIX, "").replace(/^the /, "").replace(/ (collection|room|hall)$/, "").trim();
      if (!target) return note("Say where to go, for example: go to astronomy.");
      if (/^\d{1,4}( ?(bce|bc|ce|ad))?$/.test(target)) {
        return note("Dates are not indexed yet, so there is no timeline at " + target.toUpperCase() + ". Open a house or entry instead, or type look.");
      }
      var house = findHouse(target);
      if (house) return openSubject({ kind: "house", id: house.id });
      var record = findRecord(target);
      if (record) return openSubject({ kind: "record", id: record.id });
      var found = matchSubjects(target);
      if (found.contains.length === 1) {
        openSubject(found.contains[0]);
        return note("Opened " + found.contains[0].label + ", the only indexed subject matching “" + target + "”.");
      }
      if (found.contains.length > 1) {
        return note("More than one subject matches “" + target + "”: " + labelsOf(found.contains) + ". Name the one you want.");
      }
      if (found.nearby.length) {
        return note("The library has no entry for “" + target + "” yet. Nearby subjects: " + labelsOf(found.nearby) + ".");
      }
      return note("The library has no entry for “" + target + "” yet. Type look to see the houses.");
    }
    note("Unknown command “" + raw.trim() + "”. Type help.");
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("[data-go]") : null;
    if (!a) return;
    e.preventDefault();
    var parts = a.getAttribute("data-go").split(":");
    if (parts[0] === "hall") go({ type: "hall" });
    else if (parts[0] === "house") go({ type: "house", id: parts[1] });
    else if (parts[0] === "record") go({ type: "record", id: parts[1] });
  });

  els.form.addEventListener("submit", function (e) {
    e.preventDefault();
    command(els.cmd.value);
    els.cmd.value = "";
  });

  els.search.addEventListener("input", function () {
    var q = els.search.value.trim();
    if (q.length >= 2) {
      if (view.type !== "search") trail.push(view);
      view = { type: "search", q: q };
      render();
    } else if (view.type === "search") {
      view = trail.pop() || { type: "hall" };
      render();
    }
  });

  els.status.textContent = "Local · no internet or AI needed";
  render();
  note(HELP);

  var initialRecord = new URLSearchParams(window.location.search).get("record");
  if (initialRecord) {
    var requestedRecord = recordById(initialRecord);
    if (requestedRecord) {
      go({ type: "record", id: requestedRecord.id }, false);
    } else {
      note("The library has no record with ID “" + initialRecord + "”.");
    }
  }
})();
