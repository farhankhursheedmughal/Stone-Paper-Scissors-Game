(function () {
  "use strict";

  var AudioCtx = window.AudioContext || window.webkitAudioContext;
  var ctx = null;

  function getCtx() {
    if (!ctx) {
      ctx = new AudioCtx();
    }
   
    if (ctx.state === "suspended") {
      ctx.resume();
    }
    return ctx;
  }

  function tone(frequency, duration, type, volume, delay) {
    var audioCtx = getCtx();
    var startTime = audioCtx.currentTime + (delay || 0);

    var oscillator = audioCtx.createOscillator();
    var gain = audioCtx.createGain();

    oscillator.type = type || "sine";
    oscillator.frequency.setValueAtTime(frequency, startTime);

    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(volume || 0.15, startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    oscillator.connect(gain);
    gain.connect(audioCtx.destination);

    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.02);
  }

  function playClickSound(id) {
    var pitches = { paper: 440, rock: 330, scissors: 550 };
    tone(pitches[id] || 400, 0.12, "triangle", 0.16, 0);
  }

  function playWinSound() {
    tone(523.25, 0.12, "triangle", 0.18, 0); // C5
    tone(659.25, 0.12, "triangle", 0.18, 0.1); // E5
    tone(783.99, 0.18, "triangle", 0.2, 0.2); // G5
  }

  function playLoseSound() {
    tone(392.0, 0.16, "sawtooth", 0.14, 0); // G4
    tone(293.66, 0.22, "sawtooth", 0.14, 0.14); // D4
  }

  function playDrawSound() {
    tone(440, 0.14, "sine", 0.14, 0);
    tone(440, 0.14, "sine", 0.14, 0.16);
  }

  // --- Wire up click sounds on the three choice buttons ---
  ["paper", "rock", "scissors"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) {
      el.addEventListener("click", function () {
        playClickSound(id);
      });
    }
  });

  var msgEl = document.getElementById("msg");
  if (msgEl) {
    var lastText = msgEl.textContent;

    var observer = new MutationObserver(function () {
      var text = (msgEl.textContent || "").toLowerCase();
      if (text === lastText) return;
      lastText = text;

      if (text.indexOf("win") !== -1) {
        playWinSound();
      } else if (text.indexOf("lose") !== -1 || text.indexOf("lost") !== -1) {
        playLoseSound();
      } else if (text.indexOf("draw") !== -1 || text.indexOf("tie") !== -1) {
        playDrawSound();
      }
    });

    observer.observe(msgEl, { characterData: true, childList: true, subtree: true });
  }
})();