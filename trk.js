/* Simdia visit counter. No cookies, no names, no device numbers, nothing kept on your phone or computer.
   The key is Supabase's public key: it can add to the counts, never read them. */
(function () {
  var me = document.currentScript, site = me && me.dataset.site, quiet = me && me.dataset.quiet, U = window.TRK_URL || 'https://dauedpcbdekbktxeaxch.supabase.co', K = 'sb_publishable_kwfQax8qHqof1DsQ30fpHQ_-GNr6lSb', host = location.hostname, errs = 0;
  if (!site || !(window.TRK_URL || /(^|\.)sim(dia|sabha)\.in$|\.workers\.dev$/.test(host)) || (navigator.webdriver && !window.TRK_URL)) return;
  try { var q = new URLSearchParams(location.search).get('countme'); if (q === 'no') localStorage.setItem('simdia-nocount', '1'); if (q === 'yes') localStorage.removeItem('simdia-nocount'); if (localStorage.getItem('simdia-nocount')) return; } catch (e) { }
  function send(ev, b) { try { fetch(U + '/rest/v1/rpc/trk', { method: 'POST', keepalive: true, credentials: 'omit', headers: { apikey: K, 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ p_site: site, p_ev: ev }, b)) }).catch(function () { }); } catch (e) { } }
  function uid() { return crypto.randomUUID ? crypto.randomUUID() : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, function (c) { return (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16); }); }
  function from() { try { var p = new URLSearchParams(location.search).get('from') || new URLSearchParams(location.search).get('utm_source'); if (p) return p; if (!document.referrer) return ''; var h = new URL(document.referrer).hostname.replace(/^www\./, ''); return h === host.replace(/^www\./, '') ? 'own' : h; } catch (e) { return ''; } }
  var id = uid(), left = 2, on = false, beat = 0;
  var t = setInterval(function () {                                    // counted once someone has looked for two seconds
    if (document.hidden) return; if (!on) { if (--left > 0) return; on = true; send('view', { p_id: id, p_path: location.pathname, p_src: from() }); if (quiet) clearInterval(t); return; }
    if (++beat % 60 === 0 && beat <= 7200) send('beat', { p_id: id });   // "still here", once a minute while the page is open in front
  }, 1000);
  addEventListener('visibilitychange', function () { if (document.hidden && on && !quiet) send('beat', { p_id: id }); });
  window.simDo = function (name, label) { send('do', { p_path: name, p_x: label || '' }); };
  function err(m) { if (errs++ < 3 && m && !/Script error|ResizeObserver|extension:/.test(m)) send('error', { p_path: location.pathname, p_x: String(m) }); }
  addEventListener('error', function (e) { if (!/extension:/.test(e.filename || '')) err(e.message); });
  addEventListener('unhandledrejection', function (e) { err(e.reason && (e.reason.message || e.reason)); });
})();
