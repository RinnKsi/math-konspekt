(function(){
 const root=document.documentElement, button=document.getElementById('themeToggle');
 function update(){const dark=root.dataset.theme==='dark';document.getElementById('themeIcon').textContent=dark?'☀':'☾';document.getElementById('themeLabel').textContent=dark?'Светлая':'Тёмная';button.setAttribute('aria-label',dark?'Включить светлую тему':'Включить тёмную тему');button.title=button.getAttribute('aria-label');document.querySelector('meta[name=theme-color]').content=dark?'#101113':'#f7f8fa';}
 button.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('konspekt-theme-v1',root.dataset.theme)}catch(e){}update();if(typeof drawDiagrams==='function')drawDiagrams()});update();
})();
