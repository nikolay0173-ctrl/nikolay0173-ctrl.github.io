(function () {
  "use strict";

  var dialog = document.getElementById("player");
  if (!dialog || typeof dialog.showModal !== "function") {
    return;
  }

  var video = document.getElementById("player-video");
  var title = document.getElementById("player-title");
  var kind = document.getElementById("player-kind");
  var time = document.getElementById("player-time");
  var closeButton = dialog.querySelector(".player__close");
  var previousFocus = null;

  function openVideo(card) {
    previousFocus = card;
    kind.textContent = card.dataset.kind || "Видео";
    title.textContent = card.dataset.title || "Видео";
    time.textContent = card.dataset.time || "";
    video.poster = card.dataset.poster || "";
    video.style.aspectRatio = card.dataset.src.indexOf("-sborka.") > -1 ? "9 / 16" : "3 / 4";

    if (video.getAttribute("src") !== card.dataset.src) {
      video.src = card.dataset.src;
      video.load();
    }

    dialog.showModal();
    document.body.classList.add("is-locked");

    var playback = video.play();
    if (playback && typeof playback.catch === "function") {
      playback.catch(function () {
        /* Автовоспроизведение может быть запрещено — остаются обычные кнопки плеера. */
      });
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-video]"), function (card) {
    card.addEventListener("click", function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
      event.preventDefault();
      openVideo(card);
    });
  });

  function closeVideo() {
    if (dialog.open) {
      dialog.close();
    }
  }

  closeButton.addEventListener("click", closeVideo);

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) {
      closeVideo();
    }
  });

  dialog.addEventListener("close", function () {
    video.pause();
    video.removeAttribute("src");
    video.removeAttribute("poster");
    video.load();
    document.body.classList.remove("is-locked");
    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus({ preventScroll: true });
    }
  });
})();
