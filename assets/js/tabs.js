// Project copy of themes/doks-core/assets/js/tabs.js (project assets take precedence over the theme).
// Change: every localStorage access is wrapped in try/catch. The theme reads storage at the top
// level, so when storage is blocked it throws and aborts the whole app.js bundle (TOC scrollspy,
// read progress, shortcuts...). Keep the rest identical to the theme when updating the submodule.
// Based on: https://github.com/gohugoio/hugoDocs/blob/master/_vendor/github.com/gohugoio/gohugoioTheme/assets/js/tabs.js

/**
 * Scripts which manages Code Toggle tabs.
 */
var i;
// store tabs variable
var allTabs = document.querySelectorAll('[data-toggle-tab]');
var allPanes = document.querySelectorAll('[data-pane]');

function toggleTabs(event) {
  if (event.target) {
    event.preventDefault();
    var clickedTab = event.currentTarget;
    var targetKey = clickedTab.getAttribute('data-toggle-tab');
  } else {
    var targetKey = event;
  }
  // We store the config language selected in users' localStorage
  try {
    window.localStorage.setItem('configLangPref', targetKey);
  } catch (e) {
    /* storage unavailable */
  }
  var selectedTabs = document.querySelectorAll('[data-toggle-tab=' + targetKey + ']');
  var selectedPanes = document.querySelectorAll('[data-pane=' + targetKey + ']');

  for (var i = 0; i < allTabs.length; i++) {
    allTabs[i].classList.remove('active');
    allPanes[i].classList.remove('active');
  }

  for (var i = 0; i < selectedTabs.length; i++) {
    selectedTabs[i].classList.add('active');
    selectedPanes[i].classList.add('show', 'active');
  }
}

for (i = 0; i < allTabs.length; i++) {
  allTabs[i].addEventListener('click', toggleTabs);
}
// Upon page load, if user has a preferred language in its localStorage, tabs are set to it.
var storedLangPref = null;
try {
  storedLangPref = window.localStorage.getItem('configLangPref');
} catch (e) {
  /* storage unavailable */
}
if (storedLangPref) {
  toggleTabs(storedLangPref);
}
