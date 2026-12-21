// Renders the HF Engineering roadmap from ROADMAP (roadmap-data.js) and CHAPTER_DETAILS (chapter-details.js).
// Routes use the URL hash: #/ , #/level/1 ... #/level/6, #/extended, #/supporting, #/resources.
(function () {
  "use strict";

  const view = document.getElementById("view");
  const nav = document.getElementById("nav");

  // Wikipedia search is the reference target for each topic. Every topic gets a link.
  const TOPIC_SEARCH = "https://en.wikipedia.org/w/index.php?search=";

  // Create an element. Text is always set with text nodes, never innerHTML.
  function h(tag, attrs, children) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const key of Object.keys(attrs)) {
        if (key === "class") el.className = attrs[key];
        else el.setAttribute(key, attrs[key]);
      }
    }
    (children || []).forEach(function (child) {
      if (child === null || child === undefined) return;
      el.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return el;
  }

  function topicLink(text, context) {
    const query = encodeURIComponent(text + (context ? " " + context : " radio engineering"));
    return h("a", {
      href: TOPIC_SEARCH + query,
      target: "_blank",
      rel: "noopener noreferrer",
      title: "Search for " + text
    }, [text]);
  }

  function list(items) {
    return h("ul", { class: "topics" }, items.map(function (item) {
      return h("li", null, [topicLink(item)]);
    }));
  }

  function badge(priority) {
    return h("span", { class: "badge badge-" + priority.toLowerCase() }, [priority]);
  }

  function table(headers, rows) {
    return h("div", { class: "table-wrap" }, [
      h("table", null, [
        h("thead", null, [h("tr", null, headers.map(function (t) { return h("th", null, [t]); }))]),
        h("tbody", null, rows.map(function (cells) {
          return h("tr", null, cells.map(function (c) {
            return h("td", null, [c]);
          }));
        }))
      ])
    ]);
  }

  // Detailed notes block for a chapter: overview, formulas, pitfall, verification.
  function detailBlock(no) {
    const d = typeof CHAPTER_DETAILS !== "undefined" ? CHAPTER_DETAILS[no] : null;
    if (!d) return null;
    const rows = [h("p", null, [d.overview])];
    if (d.formulas) rows.push(h("p", null, [h("strong", null, ["Key relations: "]), d.formulas]));
    if (d.pitfall) rows.push(h("p", null, [h("strong", null, ["Common pitfall: "]), d.pitfall]));
    if (d.verify) rows.push(h("p", null, [h("strong", null, ["How to verify: "]), d.verify]));
    const res = typeof CHAPTER_RESOURCES !== "undefined" ? CHAPTER_RESOURCES[no] : null;
    if (res && res.length) {
      rows.push(h("p", null, [h("strong", null, ["External resources:"])]));
      rows.push(h("ul", null, res.map(function (r) {
        return h("li", null, [
          h("a", { href: r.url, target: "_blank", rel: "noopener noreferrer" }, [r.title]),
          " — " + r.note
        ]);
      })));
    }
    return h("details", { class: "chapter-detail" }, [
      h("summary", null, ["Detailed notes"]),
      h("div", { class: "detail-body" }, rows)
    ]);
  }

  function sectionCard(section) {
    const nodes = [
      h("h3", null, [section.no + ". " + section.title]),
      list(section.items)
    ];
    const detail = detailBlock(section.no);
    if (detail) nodes.push(detail);
    if (section.note) nodes.push(h("p", { class: "note" }, [section.note]));
    return h("section", { class: "card", id: "section-" + section.no }, nodes);
  }

  function crumb(label) {
    return h("p", { class: "crumb" }, [h("a", { href: "#/" }, ["Home"]), " / " + label]);
  }

  function findLevel(n) {
    return ROADMAP.levels.find(function (l) { return l.level === n; });
  }

  function renderHome() {
    const rows = ROADMAP.levels.map(function (l) {
      const first = l.sections[0].no;
      const last = l.sections[l.sections.length - 1].no;
      return [
        h("a", { href: "#/level/" + l.level }, ["Level " + l.level + ": " + l.name]),
        "Sections " + first + "-" + last,
        l.outcome
      ];
    });

    return [
      h("h1", null, [ROADMAP.title]),
      h("p", { class: "lead" }, [ROADMAP.scopeNote]),
      h("p", { class: "meta" }, ["Curriculum version " + ROADMAP.version]),
      h("p", null, [ROADMAP.curriculumSummary]),
      h("h2", null, ["Six mastery levels"]),
      table(["Level", "Sections", "Outcome"], rows),
      h("h2", null, ["Beyond the core levels"]),
      h("ul", null, [
        h("li", null, [h("a", { href: "#/extended" }, ["Extended chapters 55-80"]), ": ionospheric sounding, standards, direction finding, electrically small antennas, magnetic components, high-power engineering, EMC, security, production, and research methods."]),
        h("li", null, [h("a", { href: "#/supporting" }, ["Supporting topics"]), ": 20 cross-cutting specializations with recommended levels."]),
        h("li", null, [h("a", { href: "#/resources" }, ["Projects, disciplines, references, and targets"]), "."])
      ]),
      h("h2", null, ["Mastery priorities"]),
      h("p", null, ["Recommended learning priorities for chip design, electronics, and measurement:"]),
      list(ROADMAP.learningPriorities)
    ];
  }

  function renderLevel(levelNo) {
    const level = findLevel(levelNo);
    if (!level) return renderNotFound();
    const first = level.sections[0].no;
    const last = level.sections[level.sections.length - 1].no;
    const prev = levelNo > 1 ? h("a", { href: "#/level/" + (levelNo - 1) }, ["← Level " + (levelNo - 1)]) : h("span");
    const next = levelNo < ROADMAP.levels.length ? h("a", { href: "#/level/" + (levelNo + 1) }, ["Level " + (levelNo + 1) + " →"]) : h("span");

    return [
      crumb("Level " + levelNo),
      h("h1", null, ["Level " + levelNo + ": " + level.name]),
      h("p", { class: "lead" }, [level.objective]),
      h("p", null, [h("strong", null, ["Sections: "]), first + "-" + last + "."]),
      h("div", { class: "card goal" }, [h("strong", null, ["Level outcome: "]), level.outcome]),
      h("div", { class: "pager" }, [prev, next])
    ].concat(level.sections.map(sectionCard));
  }

  function renderExtended() {
    return [
      crumb("Extended chapters 55-80"),
      h("h1", null, ["Extended chapters 55-80"]),
      h("p", { class: "lead" }, [
        "Additional chapters that extend the 54 core chapters. Each chapter lists its recommended mastery level and priority."
      ]),
      table(["Chapter", "Subject", "Mastery level", "Priority"], ROADMAP.extended.map(function (c) {
        return [
          h("a", { href: "#ch-" + c.no }, [String(c.no)]),
          c.title,
          c.levels,
          badge(c.priority)
        ];
      }))
    ].concat(ROADMAP.extended.map(function (c) {
      const nodes = [
        h("h3", null, [c.no + ". " + c.title]),
        h("p", { class: "meta" }, ["Mastery level: " + c.levels + " · Priority: " + c.priority]),
        list(c.items)
      ];
      const detail = detailBlock(c.no);
      if (detail) nodes.push(detail);
      if (c.note) nodes.push(h("p", { class: "note" }, [c.note]));
      return h("section", { class: "card", id: "ch-" + c.no }, nodes);
    }));
  }

  function renderSupporting() {
    return [
      crumb("Supporting topics"),
      h("h1", null, ["Important supporting topics"]),
      h("p", { class: "lead" }, [ROADMAP.supportingNote]),
      table(["No.", "Topic", "Recommended level"], ROADMAP.supporting.map(function (s, i) {
        return [String(i + 1), topicLink(s.title), s.levels];
      }))
    ];
  }

  function renderResources() {
    return [
      crumb("Projects, disciplines, references, and targets"),
      h("h1", null, ["Projects, disciplines, references, and targets"]),
      h("h2", null, ["Practical mastery projects"]),
      table(["Level", "Project", "Skills demonstrated"], ROADMAP.projects.map(function (p) {
        return [String(p.level), topicLink(p.project), p.skills];
      })),
      h("p", { class: "note" }, [ROADMAP.projectNote]),
      h("h2", null, ["Most important engineering disciplines"]),
      table(["Discipline", "Essential sections"], ROADMAP.disciplines.map(function (d) {
        return [d.discipline, d.sections];
      })),
      h("h2", null, ["Recommended mandatory additions"]),
      h("p", null, ["For chip design, electronics, and advanced measurement, these additions are mandatory:"]),
      list(ROADMAP.mandatoryAdditions),
      h("h2", null, ["Essential technical references"]),
      h("ul", null, ROADMAP.references.map(function (r) {
        return h("li", null, [
          h("a", { href: r.url, target: "_blank", rel: "noopener noreferrer" }, [r.name]),
          " — " + r.use + "."
        ]);
      })),
      h("p", { class: "note" }, [ROADMAP.referenceNote]),
      h("h2", null, ["Completeness review"]),
      table(["Mastery area", "Status"], ROADMAP.completeness),
      h("h2", null, ["Final mastery target"]),
      h("p", null, [ROADMAP.finalTarget])
    ];
  }

  function renderNotFound() {
    return [h("h1", null, ["Page not found"]), h("p", null, [h("a", { href: "#/" }, ["Return to the roadmap"])])];
  }

  function route() {
    const hash = window.location.hash.replace(/^#\/?/, "");
    const parts = hash.split("/").filter(Boolean);
    let nodes;

    if (parts.length === 0) nodes = renderHome();
    else if (parts[0] === "level" && /^[1-6]$/.test(parts[1] || "")) nodes = renderLevel(Number(parts[1]));
    else if (parts[0] === "extended") nodes = renderExtended();
    else if (parts[0] === "supporting") nodes = renderSupporting();
    else if (parts[0] === "resources") nodes = renderResources();
    else nodes = renderNotFound();

    view.replaceChildren.apply(view, nodes);
    markActiveNav(parts);
    window.scrollTo(0, 0);
  }

  function buildNav() {
    const links = [{ label: "Overview", hash: "#/", key: "home" }];
    ROADMAP.levels.forEach(function (l) {
      links.push({ label: "Level " + l.level + ": " + l.name, hash: "#/level/" + l.level, key: "level-" + l.level });
    });
    links.push({ label: "Extended chapters (55-80)", hash: "#/extended", key: "extended" });
    links.push({ label: "Supporting topics", hash: "#/supporting", key: "supporting" });
    links.push({ label: "Projects and references", hash: "#/resources", key: "resources" });

    nav.replaceChildren.apply(nav, links.map(function (link) {
      return h("a", { href: link.hash, "data-key": link.key }, [link.label]);
    }));
  }

  function markActiveNav(parts) {
    let key = "home";
    if (parts[0] === "level") key = "level-" + parts[1];
    else if (parts[0]) key = parts[0];
    nav.querySelectorAll("a").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-key") === key);
    });
  }

  buildNav();

  const toggle = document.querySelector(".menu-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }
  nav.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      nav.classList.remove("open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    }
  });

  window.addEventListener("hashchange", route);
  route();
})();
