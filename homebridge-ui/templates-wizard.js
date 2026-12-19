'use strict';

/**
 * Wizard helpers for FRITZ!Box templates and scenarios (v1.4.1).
 * Pure functions, used by server.js and ci/templates-mock-test.cjs.
 */

/**
 * Reduce the parsed template list to what the wizard shows.
 * AVM: auto-created templates without <sub_templates/> belong to a predefined
 * scenario and should not be shown.
 *
 * @param {Array<object>} list  result of parseTemplateList()
 * @returns {Array<{identifier, name, isScenario, subCount, deviceCount}>}
 */
function templatesForWizard(list) {
  return (Array.isArray(list) ? list : [])
    .filter((t) => t && t.identifier && !(t.autocreate && !t.isScenario))
    .map((t) => ({
      identifier: t.identifier,
      name: t.name,
      isScenario: t.isScenario === true,
      subCount: (t.subTemplates || []).length,
      deviceCount: (t.devices || []).length,
    }))
    .sort((a, b) => (a.isScenario === b.isScenario ? a.name.localeCompare(b.name, 'de') : a.isScenario ? 1 : -1));
}

/** Wizard error text for a failed template read (lang: 'de' or 'en', default 'de'). */
function templateErrorText(err, lang = 'de') {
  const de = !String(lang || 'de').toLowerCase().startsWith('en');
  if (!err) return de ? 'Unbekannter Fehler.' : 'Unknown error.';
  if (err.code === 403 || err.code === 'NO_SID') {
    return de
      ? 'Die FritzBox verweigert den Zugriff. Der FritzBox-Benutzer braucht die Berechtigung „Smart Home“.'
      : 'The FRITZ!Box denies access. The FRITZ!Box user needs the "Smart Home" permission.';
  }
  if (err.code === 'TEMPLATE_TIMEOUT' || err.code === 'WIZARD_TIMEOUT') {
    return de
      ? 'Die FritzBox hat nicht rechtzeitig geantwortet. Bitte später noch einmal versuchen.'
      : 'The FRITZ!Box did not answer in time. Please try again later.';
  }
  const detail = err.code || err.message || err;
  return de ? `Vorlagen konnten nicht gelesen werden (${detail}).` : `Could not read the templates (${detail}).`;
}

module.exports = { templatesForWizard, templateErrorText };
