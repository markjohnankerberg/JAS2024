/*
 * Follow Him SMS signup - the browser half.
 *
 * 1. GET  /api/v1/messaging/signups/config   which lists are open, each with the
 *    consent wording to show, and the Cloudflare Turnstile site key.
 * 2. Show a consent checkbox per list this module is set to (module field "Lists"),
 *    and the time zone list, pre-set to the browser's zone.
 * 3. POST /api/v1/messaging/signups          { phone_number, lists, consent,
 *    turnstile_token, first_name, last_name, email, time_zone }. time_zone is an
 *    IANA name (America/Chicago); with the picker turned off, the browser's is sent. 201 means they are signed up
 *    pending their YES: the platform texts them to confirm.
 *
 * Errors come back as { "message": "..." } (or { "detail": ... } when a field is
 * malformed) and are shown as they are: they are written for the person filling in
 * the form.
 */
(function () {
  "use strict";

  document.querySelectorAll(".atri-sms").forEach(function (root) {
    setUp(root).catch(function (err) {
      hide(root, "[data-loading]");
      showError(root, err.userMessage || "Signup isn't available right now. Please try again later.");
      console.error(err);
    });
  });

  async function setUp(root) {
    var form = root.querySelector("[data-form]");
    var submit = root.querySelector("[data-submit]");
    var api = root.dataset.apiBase.replace(/\/+$/, "") + "/api/v1/messaging/signups";
    var headers = { "Content-Type": "application/json", "X-Public-Key": root.dataset.publicKey };
    var wanted = root.dataset.lists.split(",").map(function (s) { return s.trim(); }).filter(Boolean);

    var config = await request("GET", api + "/config");
    var lists = config.lists.filter(function (item) { return wanted.indexOf(item.slug) !== -1; });
    if (!lists.length) {
      // The slug is wrong, or the list is not open to signups on the platform.
      console.error("ATRI SMS form: none of [" + wanted.join(", ") + "] is open to signups.");
      throw userError("Signup isn't available right now. Please try again later.");
    }
    renderLists(lists);
    renderTimeZones(config.time_zones || []);
    hide(root, "[data-loading]");
    form.hidden = false;

    var captchaToken = "";
    var sending = false;
    var captcha = await whenTurnstileLoads().then(function (turnstile) {
      return turnstile.render(form.querySelector("[data-captcha]"), {
        sitekey: config.turnstile_site_key,
        callback: function (token) { captchaToken = token; submit.disabled = sending; },
        "expired-callback": function () { captchaToken = ""; submit.disabled = true; },
        "error-callback": function () { captchaToken = ""; submit.disabled = true; },
      });
    });

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      hide(root, "[data-error]");

      var chosen = Array.prototype.slice
        .call(form.querySelectorAll("input[name=lists]:checked"))
        .map(function (box) { return box.value; });
      if (!form.phone_number.value.trim()) {
        form.phone_number.focus();
        return showError(root, "Please enter your mobile number.");
      }
      if (form.email && form.email.value && !form.email.checkValidity()) {
        form.email.focus();
        return showError(root, "Please check your email address.");
      }
      if (!chosen.length) {
        return showError(root, lists.length > 1
          ? "Please tick at least one box to choose what to receive."
          : "Please tick the box to agree to receive texts.");
      }
      if (!captchaToken) return showError(root, "Please complete the verification.");

      sending = true;
      submit.disabled = true;
      try {
        await request("POST", api, {
          phone_number: form.phone_number.value.trim(),
          lists: chosen,
          consent: true, // every chosen list is a box they ticked beside its consent wording
          turnstile_token: captchaToken,
          first_name: field("first_name"),
          last_name: field("last_name"),
          email: field("email"),
          time_zone: form.time_zone ? form.time_zone.value : browserTimeZone(),
        });
        form.hidden = true;
        var thanks = root.querySelector("[data-thanks]");
        thanks.hidden = false;
        thanks.focus();
      } catch (err) {
        showError(root, err.userMessage || "Something went wrong. Please try again.");
        if (err.status === undefined) console.error(err);
        // A Turnstile token is good for one try.
        window.turnstile.reset(captcha);
        captchaToken = "";
      } finally {
        sending = false;
        submit.disabled = !captchaToken;
      }
    });

    function field(name) {
      return form[name] ? form[name].value.trim() : "";
    }

    // The browser's zone is chosen when listed; otherwise it is added, by its
    // IANA name, so someone abroad is still right. Unknown browsers get Eastern.
    function renderTimeZones(zones) {
      var select = form.querySelector("[data-time-zone]");
      if (!select) return;
      var detected = browserTimeZone();
      var options = zones.slice();
      if (detected && !options.some(function (zone) { return zone.id === detected; })) {
        options.push({ id: detected, label: detected.replace(/_/g, " ") });
      }
      options.forEach(function (zone) {
        var option = document.createElement("option");
        option.value = zone.id;
        option.textContent = zone.label;
        select.append(option);
      });
      select.value = detected && options.length ? detected : "America/New_York";
      if (!select.value && options.length) select.value = options[0].id;
    }

    function renderLists(items) {
      var box = form.querySelector("[data-lists-box]");
      if (items.length > 1) box.querySelector("[data-lists-legend]").hidden = false;
      items.forEach(function (item) {
        var label = document.createElement("label");
        label.className = "atri-sms__consent";
        var input = document.createElement("input");
        input.type = "checkbox";
        input.name = "lists";
        input.value = item.slug;
        var text = document.createElement("span");
        if (items.length > 1) {
          var name = document.createElement("strong");
          name.textContent = item.name;
          text.append(name, document.createElement("br"));
        }
        // Shown as plain text, word for word: this is what they agree to.
        text.append(document.createTextNode(item.consent_text));
        label.append(input, text);
        box.append(label);
      });
    }

    async function request(method, url, body) {
      var response;
      try {
        response = await fetch(url, { method: method, headers: headers, body: body && JSON.stringify(body) });
      } catch (err) {
        throw userError("We couldn't reach our server. Please check your connection and try again.");
      }
      var data = await response.json().catch(function () { return {}; });
      if (!response.ok) {
        var err = userError(messageFrom(response.status, data));
        err.status = response.status;
        throw err;
      }
      return data;
    }
  }

  // --- helpers ----------------------------------------------------------------

  function messageFrom(status, data) {
    if (status === 429) return "Too many tries. Please wait a few minutes and try again.";
    if (typeof data.message === "string" && data.message) return data.message;
    if (status === 422) return "Please check your details and try again.";
    return "Something went wrong. Please try again.";
  }

  function browserTimeZone() {
    try {
      var zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      // Reported when the browser cannot tell; the platform would refuse it.
      return zone === "Etc/Unknown" ? "" : zone;
    } catch (err) {
      return "";
    }
  }

  function userError(message) {
    var err = new Error(message);
    err.userMessage = message;
    return err;
  }

  function whenTurnstileLoads() {
    return new Promise(function (resolve) {
      (function wait() { window.turnstile ? resolve(window.turnstile) : setTimeout(wait, 50); })();
    });
  }

  function showError(root, message) {
    var box = root.querySelector("[data-error]");
    box.textContent = message;
    box.hidden = false;
  }

  function hide(root, selector) { root.querySelector(selector).hidden = true; }
})();
