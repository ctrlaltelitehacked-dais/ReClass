/**
 * ReClass Google Apps Script translation bridge.
 * Deploy as Web app: Execute as Me; Who has access: Anyone.
 * Public endpoint: sends selected learning text to Google LanguageApp.
 * IMPORTANT: This URL can be invoked by anybody. Do not send private student data.
 * Google Apps Script quotas/rate limits apply. Do not put secrets in this file.
 */
const SUPPORTED = Object.freeze({
  en:'en', zh:'zh-CN', hi:'hi', es:'es', fr:'fr', ar:'ar',
  bn:'bn', pt:'pt', ru:'ru', ur:'ur', mr:'mr'
});
const MAX_CHARS = 1400;

function doGet(e) {
  const q = (e && e.parameter) || {};
  const callback = String(q.callback || '');
  if (!/^rcb_[0-9]{1,20}$/.test(callback)) {
    return ContentService.createTextOutput(JSON.stringify({ok:false,error:'Invalid callback'}))
      .setMimeType(ContentService.MimeType.JSON);
  }
  let result;
  try {
    const source = String(q.source || 'en').toLowerCase();
    const target = String(q.target || 'hi').toLowerCase();
    const text = String(q.text || '');
    if (!SUPPORTED[source] || !SUPPORTED[target]) throw new Error('Unsupported language');
    if (!text.trim() || text.length > MAX_CHARS) throw new Error('Text must be 1–1400 characters');
    // Translate on demand. No server-side caching of student-entered content.
    const translation = source === target ? text : LanguageApp.translate(text, SUPPORTED[source], SUPPORTED[target]);
    result = {ok:true,translations:{[target]:translation},source:source,target:target};
  } catch (error) {
    result = {ok:false,error:String(error && error.message || error).slice(0,200)};
  }
  // Script-tag JSONP is required because the app is a static HTML page on another origin.
  // Only the fixed callback pattern above can be emitted as executable JavaScript.
  const json = JSON.stringify(result).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
  return ContentService.createTextOutput(callback+'('+json+');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}

function testTranslation() {
  const sample = LanguageApp.translate('Plants need light and water.', 'en', 'hi');
  Logger.log(sample);
}
