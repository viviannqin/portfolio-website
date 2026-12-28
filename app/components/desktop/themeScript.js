// Runs before React hydrates so the page never flashes the wrong theme.
export const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');if(['morning','sunset','night'].indexOf(t)<0){var h=new Date().getHours();t=h>=6&&h<17?'morning':h>=17&&h<20?'sunset':'night';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='night';}})();`;
