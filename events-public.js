(function () {
  var KEY = "npw_events_published";
  var listEl = document.getElementById("events-list");
  if (!listEl) return;

  function loadLocal() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return [];
      var data = JSON.parse(raw);
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return [];
    }
  }

  function normalizeList(data) {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.events)) return data.events;
    return [];
  }

  function render() {
    var events = loadLocal().filter(function (ev) {
      return (
        ev &&
        (String(ev.title || "").trim() ||
          String(ev.meta || "").trim() ||
          String(ev.desc || "").trim())
      );
    });

    listEl.innerHTML = "";

    if (events.length === 0) {
      var empty = document.createElement("li");
      empty.className = "card events-empty";
      empty.textContent =
        "No events listed yet. Staff can add them under Events in the dashboard. Check Discord for informal updates.";
      listEl.appendChild(empty);
      return;
    }

    events.forEach(function (ev) {
      var li = document.createElement("li");
      li.className = "card event-card event-card-enter";
      if (ev.id) li.dataset.eventId = ev.id;

      var title = document.createElement("h3");
      title.className = "event-title";
      title.textContent = ev.title || "Untitled";

      li.appendChild(title);

      if (String(ev.meta || "").trim()) {
        var meta = document.createElement("p");
        meta.className = "event-meta";
        meta.textContent = ev.meta;
        li.appendChild(meta);
      }

      if (String(ev.desc || "").trim()) {
        var desc = document.createElement("p");
        desc.className = "event-desc";
        desc.textContent = ev.desc;
        li.appendChild(desc);
      }

      listEl.appendChild(li);
    });
  }

  function refresh() {
    if (window.NPWApi && window.NPWApi.enabled()) {
      window.NPWApi
        .get("/api/events/published")
        .then(function (data) {
          var list = normalizeList(data);
          try {
            localStorage.setItem(KEY, JSON.stringify(list));
          } catch (e) {}
          render();
        })
        .catch(function () {
          render();
        });
    } else {
      render();
    }
  }

  refresh();

  window.addEventListener("storage", function (e) {
    if (e.key === KEY) refresh();
  });

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") refresh();
  });
  window.addEventListener("focus", refresh);
})();
