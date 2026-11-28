(function () {
  "use strict";

  var data = window.SPANORA;
  var email = data.config.email;
  var whatsappNumber = data.config.whatsapp.replace(/\D/g, "");

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function mailto(subject, body) {
    return "mailto:" + email +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  }

  function whatsappLink(message) {
    return "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
  }

  var genericLink = mailto("Spanora enquiry", "Hello Spanora,\n\nI'd like to know more about your courses.");
  var placementLink = mailto(
    "Spanora placement test request",
    "Hello Spanora,\n\nI'd like to request a placement test.\n\nMy name:\nMy goals for learning Spanish:\nMy previous Spanish study:"
  );
  var genericWhatsAppLink = whatsappLink("Hello Spanora, I'd like to know more about your courses.");
  var placementWhatsAppLink = whatsappLink("Hello Spanora, I'd like to request a placement test. My name is: My goals for learning Spanish: My previous Spanish study:");

  document.querySelectorAll('[data-mailto="generic"]').forEach(function (link) {
    link.href = genericLink;
  });
  document.querySelectorAll('[data-mailto="placement"]').forEach(function (link) {
    link.href = placementLink;
  });
  document.querySelectorAll('[data-whatsapp="generic"]').forEach(function (link) {
    link.href = genericWhatsAppLink;
  });
  document.querySelectorAll('[data-whatsapp="placement"]').forEach(function (link) {
    link.href = placementWhatsAppLink;
  });

  document.querySelector("[data-intro-es]").innerHTML = data.intro.paragraphs.map(function (paragraph) {
    return "<p>" + escapeHtml(paragraph.es) + "</p>";
  }).join("");
  document.querySelector("[data-intro-en]").innerHTML = data.intro.paragraphs.map(function (paragraph) {
    return "<p>" + escapeHtml(paragraph.en) + "</p>";
  }).join("");
  document.querySelector("[data-intro-done]").textContent = data.intro.completion;

  var teacher = data.teacher;
  var bio = teacher.bio ? '<p class="teacher-bio">' + escapeHtml(teacher.bio) + "</p>" : "";
  var credentials = teacher.credentials.map(function (item) {
    return '<div class="credential"><span class="credential__mark" aria-hidden="true">✳</span><div><strong>' +
      escapeHtml(item.label) + "</strong><span>" + escapeHtml(item.value) + "</span></div></div>";
  }).join("");
  document.querySelector("[data-teacher]").innerHTML =
    '<figure class="teacher-portrait">' +
    '<img src="' + escapeHtml(teacher.photo) + '" alt="Portrait of ' + escapeHtml(teacher.name) + '" loading="lazy">' +
    "</figure><div class=\"teacher-copy\">" +
    "<h3>" + escapeHtml(teacher.name) + "</h3>" + bio +
    '<h3 class="visually-hidden">Credentials</h3><div class="credentials">' + credentials + "</div></div>";

  var programIcons = {
    cap: '<path d="M2 9.5 12 4.5l10 5-10 5-10-5Z"/><path d="M6 11.5v4.8c3 2.6 9 2.6 12 0v-4.8"/><path d="M22 9.5V15"/>',
    book: '<path d="M3.5 5.5C6 4 9.4 4 12 6.2 14.6 4 18 4 20.5 5.5v13.3c-2.5-1.4-5.9-1.4-8.5.7-2.6-2.1-6-2.1-8.5-.7Z"/><path d="M12 6.2v13.3"/>',
    music: '<path d="M9 17.5V5.5l11-2v12"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="15.5" r="2.5"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8.5 7V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V7"/><path d="M3 12.5h18"/>'
  };

  function renderFeeRow(program, fee) {
    var level = fee.label || fee.level;
    var price = new Intl.NumberFormat("en").format(fee.price) + " " + escapeHtml(data.config.currency);
    var subject = "Spanora enquiry: " + program.name + (fee.level ? " " + fee.level : "");
    var body = "Hello Spanora,\n\nI'm interested in " + program.name +
      (fee.level ? " (" + fee.level + ")" : "") +
      ".\nMy name:\nMy current Spanish level (if known):\nPreferred schedule:";
    return '<tr><th scope="row">' + escapeHtml(level) +
      (fee.hours ? '<span class="fee-placeholder">' + escapeHtml(fee.hours) + "</span>" : "") +
      "</th><td>" + price + '</td><td><a aria-label="Ask about ' + escapeHtml(program.name) +
      (fee.level ? " " + escapeHtml(fee.level) : "") +
      '" href="' + escapeHtml(mailto(subject, body)) + '">Ask</a></td></tr>';
  }

  function renderProgramFees(program) {
    var hasSublevels = program.fees.length && Array.isArray(program.fees[0].sublevels);
    if (hasSublevels) {
      return '<div class="fee-levels">' + program.fees.map(function (group) {
        var rows = group.sublevels.map(function (fee) {
          return renderFeeRow(program, fee);
        }).join("");
        return '<details class="fee-group"><summary><span>' + escapeHtml(group.level) +
          '</span><span class="fee-group__meta">' + group.sublevels.length + ' sublevels</span></summary>' +
          '<table class="fee-table fee-table--group"><caption class="visually-hidden">' +
          escapeHtml(group.level) + " level fees and course hours</caption><thead><tr>" +
          '<th scope="col">Sublevel</th><th scope="col">Fee</th>' +
          '<th scope="col"><span class="visually-hidden">Enquire</span></th></tr></thead><tbody>' +
          rows + "</tbody></table></details>";
      }).join("") + (program.feeNote ? '<p class="program-card__fee-note">' +
        escapeHtml(program.feeNote) + "</p>" : "") + "</div>";
    }

    var fees = program.fees.map(function (fee) {
      return renderFeeRow(program, fee);
    }).join("");
    return '<table class="fee-table"><caption>Fees per ' + (program.fees.length === 1 ? "program" : "level") +
      '</caption><thead><tr><th scope="col">Level</th><th scope="col">Fee</th>' +
      '<th scope="col"><span class="visually-hidden">Enquire</span></th></tr></thead><tbody>' +
      fees + "</tbody></table>";
  }

  document.querySelector("[data-programs]").innerHTML = data.programs.map(function (program) {
    var hasProgramIcon = Object.prototype.hasOwnProperty.call(programIcons, program.icon);
    var iconClass = hasProgramIcon ? " program-card__icon--" + program.icon : "";
    return '<article class="program-card"><div class="program-card__head">' +
      (hasProgramIcon ? '<span class="program-card__icon' + iconClass + '" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
        programIcons[program.icon] + "</svg></span>" : "") +
      '<p class="program-card__label">' + escapeHtml(program.label) +
      '</p></div><h3>' + escapeHtml(program.name) + (program.acronym ? ' <span>(' + escapeHtml(program.acronym) + ")</span>" : "") +
      '</h3><p class="program-card__subtitle">' + escapeHtml(program.acronym ? "Language Core Program" : program.label) +
      '</p><span class="format-badge">' + escapeHtml(program.format) + "</span>" +
      (program.prerequisite ? '<p class="program-card__prerequisite">' + escapeHtml(program.prerequisite) + "</p>" : "") +
      program.description.map(function (paragraph) { return '<p class="program-card__description">' + escapeHtml(paragraph) + "</p>"; }).join("") +
      (program.aside ? '<p class="program-card__aside">' + escapeHtml(program.aside) + "</p>" : "") +
      '<div class="program-card__fees">' + renderProgramFees(program) + '</div><div class="program-card__actions"><a class="button button--secondary button--small" href="' +
      escapeHtml(mailto("Spanora enquiry: " + program.name, "Hello Spanora,\n\nI'm interested in " + program.name +
        ".\nMy name:\nMy current Spanish level (if known):\nPreferred schedule:")) +
      '">Enroll by email<span class="visually-hidden">: ' + escapeHtml(program.name) + '</span></a>' +
      '<a class="button button--whatsapp button--small" href="' +
      escapeHtml(whatsappLink("Hello Spanora, I'm interested in " + program.name + ". My name is: My current Spanish level (if known): My preferred schedule:")) +
      '">WhatsApp<span class="visually-hidden">: ask about ' + escapeHtml(program.name) + '</span></a></div></article>';
  }).join("");

  var testimonialRegion = document.querySelector("[data-testimonials]");
  testimonialRegion.innerHTML = data.testimonials.map(function (item) {
    return '<article class="testimonial" data-testimonial>' +
      '<div class="testimonial__quote" data-testimonial-stage>' +
      '<blockquote class="testimonial__text" lang="es" data-testimonial-spanish>“' + escapeHtml(item.quote) + "”</blockquote>" +
      '<blockquote class="testimonial__translation" lang="en" aria-hidden="true">“' +
      escapeHtml(item.translation) + '”</blockquote>' +
      '<canvas class="testimonial__canvas" data-testimonial-canvas aria-hidden="true"></canvas></div>' +
      '<div class="testimonial__tools">' +
      '<button class="text-button" type="button" data-testimonial-reveal>Read in English</button>' +
      '<button class="text-button" type="button" data-testimonial-replay hidden>Replay</button></div>' +
      '<p class="testimonial__name">' + escapeHtml(item.name) + '</p><p class="testimonial__program">' +
      escapeHtml(item.program) + "</p></article>";
  }).join("");

  document.querySelector("[data-faq]").innerHTML = data.faqs.map(function (item, index) {
    return '<details class="faq-item"' + (item.id ? ' id="' + escapeHtml(item.id) + '"' : "") +
      '><summary>' + escapeHtml(item.question) +
      '</summary><div class="faq-item__answer"><p>' + escapeHtml(item.answer) +
      (index === 2 ? ' <a href="' + escapeHtml(placementLink) + '">Request it by email</a> or <a href="' +
        escapeHtml(placementWhatsAppLink) + '">WhatsApp us</a>.' : "") +
      "</p></div></details>";
  }).join("");

  document.querySelector("[data-year]").textContent = new Date().getFullYear();
  document.querySelector("[data-copy-email]").addEventListener("click", function () {
    var status = document.querySelector("[data-copy-status]");
    function fallbackCopy() {
      var range = document.createRange();
      var address = document.querySelector(".contact-details a");
      range.selectNodeContents(address);
      var selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "Email selected — copy it with Ctrl+C or ⌘C.";
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(function () {
        status.textContent = "Email copied.";
      }).catch(function () {
        fallbackCopy();
      });
    } else {
      fallbackCopy();
    }
  });
}());
