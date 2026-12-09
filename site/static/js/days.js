// 일정 아코디언 — 여행 중이면 오늘 날짜만 펼치고, 모두 펼치기/접기 토글 (JS 없어도 details 는 동작)
  (function () {
    var days = document.querySelectorAll("details.day-block");
    var btn = document.getElementById("daysToggle");
    var tz = (document.getElementById("weather") || {}).getAttribute
      ? document.getElementById("weather").getAttribute("data-tz") : null;

    // 여행지 시간대 기준 오늘 (YYYY-MM-DD)
    var today;
    try {
      today = new Intl.DateTimeFormat("en-CA", { timeZone: tz || undefined }).format(new Date());
    } catch (e) { today = ""; }
    days.forEach(function (d) {
      if (d.getAttribute("data-date") === today) d.open = true;
    });

    function sync() {
      var allOpen = Array.prototype.every.call(days, function (d) { return d.open; });
      btn.textContent = allOpen ? "모두 접기" : "모두 펼치기";
      btn.setAttribute("aria-pressed", allOpen ? "true" : "false");
    }
    if (!btn) return;
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-pressed") !== "true";
      days.forEach(function (d) { d.open = open; });
      sync();
    });
    days.forEach(function (d) { d.addEventListener("toggle", sync); });
    sync();
  })();
