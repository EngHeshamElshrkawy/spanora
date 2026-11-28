(function () {
  "use strict";

  var glow = document.querySelector("[data-torch-glow]");
  var cards = Array.prototype.slice.call(document.querySelectorAll("[data-testimonial]"));
  var radius = 38;
  var revealRadius = radius * 0.75;
  var threshold = window.SPANORA.config.revealThreshold || 0.9;
  var activeCard = null;
  var lastPointer = null;
  var scratching = false;
  var resizeTimer = 0;

  function wrapText(context, text, maxWidth) {
    var words = text.trim().split(/\s+/);
    var lines = [];
    var line = "";

    words.forEach(function (word) {
      var candidate = line ? line + " " + word : word;
      if (line && context.measureText(candidate).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    });

    if (line) lines.push(line);
    return lines;
  }

  function buildSamples(stage, translation) {
    var bounds = stage.getBoundingClientRect();
    var range = document.createRange();
    var samples = [];
    range.selectNodeContents(translation);
    Array.prototype.forEach.call(range.getClientRects(), function (rect) {
      var left = Math.max(0, rect.left - bounds.left);
      var right = Math.min(bounds.width, rect.right - bounds.left);
      var top = Math.max(0, rect.top - bounds.top);
      var bottom = Math.min(bounds.height, rect.bottom - bounds.top);
      [top + (bottom - top) * 0.25, top + (bottom - top) * 0.75].forEach(function (y) {
        for (var x = left + 3; x < right; x += 7) samples.push({ x: x, y: y, revealed: false });
      });
    });
    return samples;
  }

  function markRevealed(samples, point) {
    var radiusSquared = revealRadius * revealRadius;
    var revealed = 0;
    for (var i = 0; i < samples.length; i += 1) {
      var sample = samples[i];
      if (sample.revealed) continue;
      var dx = sample.x - point.x;
      var dy = sample.y - point.y;
      if (dx * dx + dy * dy <= radiusSquared) {
        sample.revealed = true;
        revealed += 1;
      }
    }
    return revealed;
  }

  function initializeCard(card) {
    var stage = card.querySelector("[data-testimonial-stage]");
    var canvas = card.querySelector("[data-testimonial-canvas]");
    var spanish = card.querySelector("[data-testimonial-spanish]");
    var translation = card.querySelector(".testimonial__translation");
    var revealButton = card.querySelector("[data-testimonial-reveal]");
    var replayButton = card.querySelector("[data-testimonial-replay]");
    var context = canvas.getContext("2d");
    var samples = [];
    var sampleRevealed = 0;
    var lastPoint = null;
    var completed = false;
    var dpr = 1;
    var lineHeight = 0;
    var lines = [];

    function measureAndPaint() {
      var width = Math.max(1, stage.getBoundingClientRect().width);
      var style = window.getComputedStyle(spanish);
      var fontSize = parseFloat(style.fontSize) || 18;
      lineHeight = parseFloat(style.lineHeight) || fontSize * 1.6;
      dpr = window.devicePixelRatio || 1;
      context.font = style.font;
      if (!context.font || context.font === "10px sans-serif") {
        context.font = style.fontSize + " " + style.fontFamily;
      }
      lines = wrapText(context, spanish.textContent, width);

      var bounds = stage.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(bounds.width * dpr));
      canvas.height = Math.max(1, Math.round(bounds.height * dpr));
      canvas.style.width = bounds.width + "px";
      canvas.style.height = bounds.height + "px";
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.globalCompositeOperation = "source-over";
      context.clearRect(0, 0, bounds.width, bounds.height);
      context.fillStyle = window.getComputedStyle(card).getPropertyValue("--testimonial-cover").trim() || "#FFF0DE";
      context.fillRect(0, 0, bounds.width, bounds.height);
      context.font = style.font;
      context.textBaseline = "top";
      context.fillStyle = window.getComputedStyle(card).getPropertyValue("--testimonial-spanish-color").trim() || "#6E5B5B";
      lines.forEach(function (line, index) {
        context.fillText(line, 0, index * lineHeight);
      });
      samples = buildSamples(stage, translation);
      sampleRevealed = 0;
    }

    function stamp(point) {
      var gradient = context.createRadialGradient(point.x, point.y, 0, point.x, point.y, radius);
      gradient.addColorStop(0, "rgba(0, 0, 0, 1)");
      gradient.addColorStop(0.7, "rgba(0, 0, 0, 1)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      context.globalCompositeOperation = "destination-out";
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(point.x, point.y, radius, 0, Math.PI * 2);
      context.fill();
      sampleRevealed += markRevealed(samples, point);
    }

    function scratchTo(point) {
      if (completed) return;
      if (!lastPoint) {
        stamp(point);
      } else {
        var dx = point.x - lastPoint.x;
        var dy = point.y - lastPoint.y;
        var distance = Math.hypot(dx, dy);
        var spacing = Math.max(1, radius / 3);
        var steps = Math.max(1, Math.ceil(distance / spacing));
        for (var step = 1; step <= steps; step += 1) {
          var progress = step / steps;
          stamp({ x: lastPoint.x + dx * progress, y: lastPoint.y + dy * progress });
        }
      }
      lastPoint = point;
      if (samples.length && sampleRevealed / samples.length >= threshold) {
        finishReveal();
      }
    }

    function moveTorch(event) {
      glow.style.transform = "translate3d(" + event.clientX + "px, " + event.clientY + "px, 0) translate(-50%, -50%)";
      glow.classList.add("is-visible");
    }

    function hideTorch() {
      glow.classList.remove("is-visible");
    }

    function finishReveal(returnFocus) {
      if (completed) return;
      completed = true;
      card.classList.add("is-done");
      translation.setAttribute("aria-hidden", "false");
      revealButton.hidden = true;
      replayButton.hidden = false;
      if (returnFocus) replayButton.focus();
      lastPoint = null;
      if (activeCard === card) activeCard = null;
      hideTorch();
    }

    function resetReveal(returnFocus) {
      completed = false;
      lastPoint = null;
      card.classList.remove("is-done");
      translation.setAttribute("aria-hidden", "true");
      revealButton.hidden = false;
      replayButton.hidden = true;
      measureAndPaint();
      if (returnFocus) revealButton.focus();
    }

    revealButton.addEventListener("click", function () { finishReveal(true); });
    replayButton.addEventListener("click", function () { resetReveal(true); });

    function pointFromEvent(event) {
      var bounds = canvas.getBoundingClientRect();
      return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    }

    function moveWithPointer(clientX, clientY) {
      var event = { clientX: clientX, clientY: clientY };
      moveTorch(event);
      if (scratching) scratchTo(pointFromEvent(event));
    }

    if (!context) {
      card.classList.add("is-fallback");
      translation.setAttribute("aria-hidden", "true");
      return;
    }

    measureAndPaint();

    stage.addEventListener("pointerenter", function (event) {
      if (completed) return;
      activeCard = card;
      lastPointer = event;
      lastPoint = null;
      scratching = event.pointerType !== "touch";
      moveTorch(event);
    });

    stage.addEventListener("pointermove", function (event) {
      if (completed) return;
      activeCard = card;
      lastPointer = event;
      if (event.pointerType !== "touch") scratching = true;
      moveWithPointer(event.clientX, event.clientY);
    });

    stage.addEventListener("pointerdown", function (event) {
      if (completed) return;
      if (stage.setPointerCapture) stage.setPointerCapture(event.pointerId);
      activeCard = card;
      lastPointer = event;
      scratching = true;
      moveWithPointer(event.clientX, event.clientY);
    });

    function stopStroke() {
      scratching = false;
      lastPoint = null;
    }

    stage.addEventListener("pointerup", stopStroke);
    stage.addEventListener("pointercancel", stopStroke);
    stage.addEventListener("pointerleave", function () {
      stopStroke();
      if (activeCard === card) activeCard = null;
      hideTorch();
    });

    card.measureAndPaint = measureAndPaint;
    card.moveWithPointer = moveWithPointer;
  }

  cards.forEach(initializeCard);

  window.addEventListener("pointermove", function (event) {
    lastPointer = event;
  }, { passive: true });

  window.addEventListener("scroll", function () {
    if (!activeCard || !lastPointer || lastPointer.pointerType === "touch") return;
    var bounds = activeCard.getBoundingClientRect();
    var inside = lastPointer.clientX >= bounds.left && lastPointer.clientX <= bounds.right &&
      lastPointer.clientY >= bounds.top && lastPointer.clientY <= bounds.bottom;
    if (inside) {
      activeCard.moveWithPointer(lastPointer.clientX, lastPointer.clientY);
    } else {
      glow.classList.remove("is-visible");
      activeCard = null;
    }
  }, { passive: true });

  window.addEventListener("resize", function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      cards.forEach(function (card) {
        if (!card.classList.contains("is-done") && card.measureAndPaint) card.measureAndPaint();
      });
    }, 150);
  }, { passive: true });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      cards.forEach(function (card) {
        if (!card.classList.contains("is-done") && card.measureAndPaint) card.measureAndPaint();
      });
    });
  }
}());
