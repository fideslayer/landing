// Classic script: no import or export. Counts one page view per visit to the public site.
// Sends nothing unless this is the production host and the visitor has not opted out.
const POSTHOG_TOKEN = ""; // shortcut: empty until the owner sets the public project token, then the script sends events

(function () {
  if (!POSTHOG_TOKEN) return;
  if (location.hostname !== "fideslayer.com") return;
  if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true)
    return;

  fetch("https://eu.i.posthog.com/i/v0/e/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      api_key: POSTHOG_TOKEN,
      event: "$pageview",
      distinct_id: crypto.randomUUID(),
      properties: {
        $current_url: location.origin + location.pathname,
        $process_person_profile: false,
        $geoip_disable: true,
      },
    }),
    keepalive: true,
    referrerPolicy: "no-referrer",
  }).catch((err) => console.error("page-view: send failed; trace=page-view-send", err)); // a lost page view is acceptable
})();
