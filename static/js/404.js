(function () {
    var path = window.location.pathname;
    var name = path.split("/").filter(Boolean).pop() || "";
    name = name.replace(/\.html?$/, "");
    var values = { path: path, name: name ? name + ".md" : "" };
    document.querySelectorAll("[data-requested]").forEach(function (el) {
        var value = values[el.dataset.requested];
        if (value) el.textContent = value;
    });
})();
