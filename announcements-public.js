(function () {
  var PUBLISHED_KEY = "npw_announcement_published";
  var mount = document.getElementById("official-announcements");

  if (!mount) return;

  function escapeHtml(s) {
    var d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }

  function loadPublishedLocal() {
    try {
      var raw = localStorage.getItem(PUBLISHED_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function renderWithPub(pub) {
    if (!pub || !pub.html || pub.html === "<p><br></p>") {
      mount.hidden = true;
      mount.innerHTML = "";
      mount.classList.remove("reveal", "is-visible");
      return;
    }

    var clean = window.DOMPurify ? DOMPurify.sanitize(pub.html) : pub.html;

    mount.hidden = false;
    mount.classList.add("reveal", "is-visible");
    mount.innerHTML =
      '<div class="section-inner official-announcements-inner">' +
      '<h2 class="official-announcements-heading" id="official-announcements-heading">Official announcements</h2>' +
      (pub.title
        ? '<p class="official-announcements-title">' +
          escapeHtml(pub.title) +
          "</p>"
        : "") +
      '<div class="official-announcements-body ql-snow">' +
      '<div class="ql-editor announce-rendered">' +
      clean +
      "</div></div>" +
      (pub.publishedAt
        ? '<p class="official-announcements-date">' +
          new Date(pub.publishedAt).toLocaleString(undefined, {
            dateStyle: "medium",
            timeStyle: "short",
          }) +
          "</p>"
        : "") +
      "</div>";
  }

  function render() {
    renderWithPub(loadPublishedLocal());
  }

  function refresh() {
    if (window.NPWApi && window.NPWApi.enabled()) {
      window.NPWApi
        .get("/api/announcements/published")
        .then(function (pub) {
          if (pub && pub.html) {
            try {
              localStorage.setItem(PUBLISHED_KEY, JSON.stringify(pub));
            } catch (e) {}
            renderWithPub(pub);
          } else {
            render();
          }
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
    if (e.key === PUBLISHED_KEY) refresh();
  });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") refresh();
  });
  window.addEventListener("focus", refresh);
})();
