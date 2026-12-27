/* Transcribed exercise statements and independently checked solutions. */
const krData=(()=>{
 const P=s=>window.KonspektMath.parse(s), R=s=>'<mrow>'+s+'</mrow>', mo=s=>'<mo>'+s+'</mo>', mi=s=>'<mi>'+s+'</mi>';
 const math=(s)=>'<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">'+R(s)+'</math>';
 const m=s=>math(P(s)), frac=(a,b)=>'<mfrac>'+R(P(a))+R(P(b))+'</mfrac>';
 const lim=(v,to,body)=>'<munder><mi mathvariant="normal">lim</mi>'+R(P(v+'→'+to))+'</munder>'+body;
 const integral=(a,b,body)=>'<msubsup><mo>∫</mo>'+R(P(a))+R(P(b))+'</msubsup>'+body+'<mspace width="0.16em"/><mi mathvariant="normal">d</mi>'+mi('x');
 const L=(v,to,s)=>math(lim(v,to,P(s))), LF=(v,to,a,b)=>math(lim(v,to,frac(a,b)));
 const I=(a,b,s)=>math(integral(a,b,P(s))), IF=(a,b,n,d)=>math(integral(a,b,frac(n,d)));
 const step=(title,formula='')=>({title,formula:formula?m(formula):''});
 const q=(title,formula,answer,steps,rules,options=null,note='')=>({title,formula,answer,steps,rules,options,note});
 const ruleLim='limₓ→₀ sin x/x=1; limₓ→₀ tan x/x=1';
 const ruleExp='limₓ→₀ (1+x)¹/ˣ=e';
 const ruleConj='(√a−√b)(√a+√b)=a−b';
 const ruleNL='∫ₐᵇ f(x)dx=F(b)−F(a)';
 const rulePower='∫xⁿdx=xⁿ⁺¹/(n+1)+C';
 return [
 {id:'kr2-main',number:2,title:'Вариант 0',topic:'Пределы и производные',questions:[
 q('Вычислить предел числовой последовательности.',L('n','∞','√(4n²+12n−5)−√(4n²−8n+1)'),5,[
 step('Умножаем и делим на сопряжённое.','(20n−6)/(√(4n²+12n−5)+√(4n²−8n+1))'),
 step('Делим числитель и знаменатель на n.','(20−6/n)/(√(4+12/n−5/n²)+√(4−8/n+1/n²))'),
 step('При n→∞ все слагаемые с n в знаменателе стремятся к нулю.','20/(2+2)=5')],[ruleConj]),
 q('Вычислить предел функции, не используя правило Лопиталя.',LF('x','4','x²−16','√(2x+1)−3'),24,[
 step('Разложим числитель и умножим на сопряжённое.','(x−4)(x+4)(√(2x+1)+3)/(2x+1−9)'),
 step('Знаменатель равен 2(x−4). Сокращаем общий множитель.','(x+4)(√(2x+1)+3)/2'),
 step('Подставляем x=4.','8·6/2=24')],[ruleConj,'a²−b²=(a−b)(a+b)']),
 q('Вычислить предел функции, не используя правило Лопиталя.',math('<mi mathvariant="normal">ln</mi><mo>(</mo>'+lim('x','0',P('(1+sin 3x)^(2/tan x)'))+'<mo>)</mo>'),6,[
 step('Пусть u=sin 3x. Используем второй замечательный предел.','(1+u)^(2/tan x)=((1+u)^(1/u))^(2u/tan x)'),
 step('Показатель степени стремится к 6 по первому замечательному пределу.','limₓ→₀ 2sin(3x)/tan x=6'),
 step('Внутренний предел равен e⁶. Берём логарифм.','ln(e⁶)=6')],[ruleLim,ruleExp]),
 q('Вычислить L. В ответ записать значение ln L.',math(P('L=')+lim('x','0',frac('e^(4x)−1−4x','1−cos 2x'))), 'ln 4',[
 step('Получаем неопределённость 0/0. Применяем правило Лопиталя.','limₓ→₀ (4e^(4x)−4)/(2sin 2x)'),
 step('Снова 0/0. Дифференцируем числитель и знаменатель.','L=limₓ→₀ 16e^(4x)/(4cos 2x)=4'),
 step('По условию нужен логарифм L, а не само L.','ln L=ln 4')],['lim f/g=lim f′/g′'],['4','ln 4','2','ln 2'],'В таблице ответов исходного файла указано 4. Это значение L; правильный ответ на поставленный вопрос — ln 4.'),
 q('Найти значение производной в точке x₀=1.',m('y=ln³(sin((π/2)x²)+e−1)'),0,[
 step('Обозначим внутреннее выражение.','u=sin((π/2)x²)+e−1'),
 step('Применяем правило цепочки.','y′=3ln²u·u′/u'),
 step('При x=1 получаем u=e, а u′=π·cos(π/2)=0.','y′(1)=0')],['(ln u)′=u′/u','(f(g(x)))′=f′(g(x))g′(x)']),
 q('Найти производную y по x параметрически заданной функции при t₀=0.',m('x(t)=ln(1+2t)+t²; y(t)=e^(3t)+7t'),5,[
 step('Дифференцируем x(t).','x′ₜ=2/(1+2t)+2t'),
 step('Дифференцируем y(t).','y′ₜ=3e^(3t)+7'),
 step('При t=0 делим производные.','y′ₓ=10/2=5')],['dy/dx=y′ₜ/x′ₜ']),
 q('Найти производную неявной функции в точке M(3;1).',m('x²+2xy−y²=14'),-2,[
 step('Дифференцируем обе части по x с учётом того, что y зависит от x.','2x+2y+2xy′−2yy′=0'),
 step('Подставляем координаты точки.','6+2+6y′−2y′=0'),
 step('Решаем линейное уравнение.','4y′=−8; y′=−2')],['(uv)′=u′v+uv′','(y²)′=2yy′']),
 q('Найти наклонную асимптоту y=kx+b. В ответ записать b.',m('f(x)=(2x³+3x²−5x+1)/(x²−2x+4)'),7,[
 step('Находим коэффициент наклона делением старших степеней.','k=limₓ→∞ f(x)/x=2'),
 step('Вычитаем 2x и приводим к общему знаменателю.','f(x)−2x=(7x²−13x+1)/(x²−2x+4)'),
 step('Предел равен отношению старших коэффициентов.','b=7; y=2x+7')],['k=lim f(x)/x','b=lim(f(x)−kx)'])
 ]},
 {id:'kr2-extra',number:2,title:'Вариант 0 (дополнительный)',topic:'Пределы и производные',questions:[
 q('Вычислить предел числовой последовательности.',L('n','∞','√(9n²+24n−7)−√(9n²−12n+5)'),6,[
 step('Умножаем на сопряжённое.','(36n−12)/(√(9n²+24n−7)+√(9n²−12n+5))'),
 step('Делим на n.','(36−12/n)/(√(9+24/n−7/n²)+√(9−12/n+5/n²))'),
 step('Переходим к пределу.','36/(3+3)=6')],[ruleConj]),
 q('Вычислить предел функции без правила Лопиталя.',LF('x','3','x²−9','√(3x+7)−4'),16,[
 step('Разлагаем числитель и домножаем на сопряжённое.','(x−3)(x+3)(√(3x+7)+4)/(3x+7−16)'),
 step('Сокращаем x−3.','(x+3)(√(3x+7)+4)/3'),step('Подставляем x=3.','6·8/3=16')],[ruleConj,'a²−b²=(a−b)(a+b)']),
 q('Вычислить L без правила Лопиталя. Записать ln L.',math(P('L=')+lim('x','0',P('(1+tan 4x)^(2/sin x)'))),8,[
 step('Пусть u=tan 4x. Приводим к второму замечательному пределу.','(1+u)^(2/sin x)=((1+u)^(1/u))^(2u/sin x)'),
 step('По первому замечательному пределу показатель стремится к 8.','limₓ→₀ 2tan(4x)/sin x=8'),
 step('Вычисляем логарифм.','L=e⁸; ln L=8')],[ruleLim,ruleExp]),
 q('Вычислить предел функции с помощью правила Лопиталя.',LF('x','0','e^(6x)−1−6x','1−cos 2x'),9,[
 step('Дифференцируем числитель и знаменатель.','limₓ→₀ (6e^(6x)−6)/(2sin 2x)'),
 step('Снова неопределённость 0/0, повторяем правило.','limₓ→₀ 36e^(6x)/(4cos 2x)'),
 step('Подставляем x=0.','36/4=9')],['lim f/g=lim f′/g′']),
 q('Найти значение производной в точке x₀=1.',m('y=(1+ln(3x²−2))²'),12,[
 step('Дифференцируем квадрат и логарифм по правилу цепочки.','y′=2(1+ln(3x²−2))·6x/(3x²−2)'),
 step('Подставляем x=1; ln 1=0.','y′(1)=2·1·6/1=12')],['(ln u)′=u′/u','(u²)′=2uu′']),
 q('Найти производную y по x при t₀=0.',m('x(t)=√(4t+1)+t²; y(t)=ln(1+8t)+6t'),7,[
 step('Вычисляем производную x(t).','x′ₜ=2/√(4t+1)+2t'),
 step('Вычисляем производную y(t).','y′ₜ=8/(1+8t)+6'),
 step('Подставляем t=0 и делим.','y′ₓ=14/2=7')],['dy/dx=y′ₜ/x′ₜ','(√u)′=u′/(2√u)']),
 q('Найти производную неявной функции в точке M(2;3).',m('x³+2xy−y²=11'),9,[
 step('Дифференцируем обе части.','3x²+2y+2xy′−2yy′=0'),
 step('Подставляем x=2 и y=3.','12+6+4y′−6y′=0'),
 step('Решаем уравнение.','18−2y′=0; y′=9')],['(uv)′=u′v+uv′','(y²)′=2yy′']),
 q('Найти наклонную асимптоту y=kx+b. Записать b.',m('f(x)=(3x³−5x²+4x−2)/(x²+x−3)'),-8,[
 step('Вычисляем k по старшим коэффициентам.','k=limₓ→∞ f(x)/x=3'),
 step('Вычитаем 3x.','f(x)−3x=(−8x²+13x−2)/(x²+x−3)'),
 step('Находим предел.','b=−8; y=3x−8')],['k=lim f(x)/x','b=lim(f(x)−kx)'])
 ]},
 {id:'kr3-01',number:3,title:'Вариант 0/1',topic:'Интегральное исчисление',questions:[
 q('Вычислите определённый интеграл.',IF('1','4','3(√x−1)²','√x'),'2',[
 step('Раскрываем квадрат и делим на корень.','3(√x−1)²/√x=3(√x−2+1/√x)'),
 step('Интегрируем почленно.','F(x)=2x√x−6x+6√x'),
 step('Подставляем верхнюю границу 4.','F(4)=16−24+12=4'),
 step('Подставляем нижнюю границу 1, затем вычитаем.','F(1)=2−6+6=2; I=4−2=2')],[rulePower,ruleNL],['2','4','6','1,5']),
 q('Вычислите определённый интеграл.',IF('0','2','6x','(x²+1)²'),'2,4',[
 step('Подстановка: u=x²+1, du=2x dx. Границы 1 и 5.','6x dx=3du'),
 step('Находим первообразную.','F(x)=−3/(x²+1)'),
 step('Подставляем пределы.','F(2)−F(0)=−3/5−(−3)=2,4')],[rulePower,ruleNL],['1,2','2,4','3','0,6']),
 q('Вычислите определённый интеграл.',I('0','π/6','12sin(2x)cos²(2x)'),'1,75',[
 step('Подстановка u=cos 2x.','du=−2sin(2x)dx'),
 step('Интегрируем −6u².','F(x)=−2cos³(2x)'),
 step('Верхняя граница: cos(π/3)=1/2; нижняя: cos 0=1.','I=−2(1/8−1)=7/4=1,75')],[rulePower,ruleNL],['2,25','1,5','1,75','0,75']),
 q('Вычислите определённый интеграл.',I('0','π/2','(4x−2π)cos x'),'−4',[
 step('Интегрируем по частям. Выбираем u=4x−2π, dv=cos x dx.','du=4dx; v=sin x'),
 step('Находим первообразную.','F(x)=(4x−2π)sin x+4cos x'),
 step('Подставляем границы.','F(π/2)=0; F(0)=4; I=0−4=−4')],['∫u dv=uv−∫v du',ruleNL],['4','−2','2','−4']),
 q('Вычислите определённый интеграл.',IF('2','5','14x+10','(x−1)²(x+1)'),'9+ln 2',[
 step('Раскладываем дробь на простейшие.','(14x+10)/((x−1)²(x+1))=A/(x−1)+B/(x−1)²+C/(x+1)'),
 step('Домножаем на общий знаменатель; при x=1 получаем B=12, при x=−1 получаем C=−1, при x=0 получаем A=1.','14x+10=A(x−1)(x+1)+B(x+1)+C(x−1)²'),
 step('Интегрируем каждую дробь.','F(x)=ln((x−1)/(x+1))−12/(x−1)'),
 step('Подставляем пределы и объединяем логарифмы.','F(5)=ln(4/6)−3; F(2)=ln(1/3)−12; I=9+ln 2')],['∫dx/x=ln|x|+C',rulePower,ruleNL],['9+ln 2','9−ln 2','6+ln 3','12+ln 2'])
 ]},
 {id:'kr3-02',number:3,title:'Вариант 0/2',topic:'Интегральное исчисление',questions:[
 q('Вычислите определённый интеграл.',IF('1','9','3(√x+2)²','√x'),'196',[
 step('Раскрываем квадрат и делим на корень.','3(√x+2)²/√x=3(√x+4+4/√x)'),
 step('Интегрируем почленно.','F(x)=2x√x+12x+24√x'),
 step('Подставляем верхнюю и нижнюю границы.','F(9)=54+108+72=234; F(1)=2+12+24=38'),
 step('Вычитаем.','I=234−38=196')],[rulePower,ruleNL],['148','196','164','180']),
 q('Вычислите определённый интеграл.',IF('0','1','12x²','(x³+1)²'),'2',[
 step('Подставляем u=x³+1; du=3x²dx.','12x²dx=4du'),
 step('Интегрируем степень −2.','F(x)=−4/(x³+1)'),
 step('Подставляем пределы.','I=−4/2−(−4/1)=2')],[rulePower,ruleNL],['4','1','2','3']),
 q('Вычислите определённый интеграл.',I('0','π/4','8cos x sin³x'),'0,5',[
 step('Подставляем u=sin x; du=cos x dx.','8∫u³du=2u⁴+C'),
 step('Возвращаемся к x.','F(x)=2sin⁴x'),
 step('Подставляем границы.','I=2(√2/2)⁴−0=2·1/4=0,5')],[rulePower,ruleNL],['1','0,25','2','0,5']),
 q('Вычислите определённый интеграл.',I('0','π/2','4x cos(2x)'),'−2',[
 step('Интегрируем по частям: u=4x, dv=cos 2x dx.','du=4dx; v=(1/2)sin 2x'),
 step('Находим первообразную.','F(x)=2x sin(2x)+cos 2x'),
 step('Синус на обеих границах равен нулю.','I=cos π−cos 0=−1−1=−2')],['∫u dv=uv−∫v du',ruleNL],['−2','2','−4','0']),
 q('Вычислите определённый интеграл.',IF('2','5','10x+14','(x−1)²(x+1)'),'9−ln 2',[
 step('Раскладываем дробь на простейшие.','(10x+14)/((x−1)²(x+1))=A/(x−1)+B/(x−1)²+C/(x+1)'),
 step('Сравниваем коэффициенты: при x=1 получаем B=12, при x=−1 получаем C=1, при x=0 получаем A=−1.','10x+14=A(x−1)(x+1)+B(x+1)+C(x−1)²'),
 step('Находим первообразную.','F(x)=ln((x+1)/(x−1))−12/(x−1)'),
 step('Подставляем пределы.','F(5)=ln(6/4)−3; F(2)=ln 3−12; I=9−ln 2')],['∫dx/x=ln|x|+C',rulePower,ruleNL],['9+ln 2','9−ln 2','6−ln 3','12−ln 2'])
 ]}
 ];
})();

const krStorageKey='konspekt-controls-v1';
let krRecords={};try{krRecords=JSON.parse(localStorage.getItem(krStorageKey)||'{}')||{}}catch(e){}
let krSelected=null,krSubject='h';
const krSave=()=>{try{localStorage.setItem(krStorageKey,JSON.stringify(krRecords))}catch(e){}};
function krRecord(v){return krRecords[v.id]||(krRecords[v.id]={answers:Array(v.questions.length).fill(''),submitted:false,best:null})}
function krIsCorrect(q,a){if(q.graph){if(!a)return false;let edges=krEdges(a),g=q.graph,out=g.x.map(x=>edges.filter(e=>e[0]===x).length),ins=g.y.map(y=>edges.filter(e=>e[1]===y).length);return ({inLe1:()=>ins.every(n=>n<=1),outGe1:()=>out.every(n=>n>=1),outLe1:()=>out.every(n=>n<=1),inGe1:()=>ins.every(n=>n>=1),outGt1:()=>out.every(n=>n>1),someIn0:()=>ins.some(n=>n===0),bijective:()=>out.every(n=>n===1)&&ins.every(n=>n===1)})[g.mode]();}if(a===undefined||String(a).trim()==='')return false;if(q.options)return String(a)===String(q.answer);const n=Number(String(a).trim().replace(/−/g,'-').replace(',','.'));return Number.isFinite(n)&&Math.abs(n-Number(q.answer))<1e-8}
function krLocked(r,i){return r.submitted||Boolean(r.checked?.[i])}
function krChecked(v,r){return v.questions.filter((q,i)=>krLocked(r,i)).length}
function krScore(v,r){return v.questions.filter((q,i)=>krIsCorrect(q,r.answers[i])).length}
function krMath(s){return /[А-Яа-яЁё]/u.test(String(s))?esc(s):window.KonspektMath.math(String(s))}
function krSwitch(){return '<div class="course-switch"><button class="'+(krSubject==='d'?'active':'')+'" data-kr-subject="d">Дискретная математика</button><button class="'+(krSubject==='h'?'active':'')+'" data-kr-subject="h">Высшая математика</button></div>'}
function krControlPage(){
 const homework=page==='topic'&&tab==='homework';
 const target=homework?$('#lessonbody'):content;
 if(!homework){rememberSubject(krSubject);nav();$('#crumb').textContent=displayName(krSubject)+' / Контрольные работы';}
 let v=krData.find(x=>x.id===(homework?'dz-conics':krSelected));
 if(!v){const items=krData.filter(x=>!x.homework&&(x.subject||'h')===krSubject),nums=[...new Set(items.map(x=>x.number))];target.innerHTML=krSwitch()+'<h1>Контрольные работы</h1><p class="lede">'+displayName(krSubject)+' · '+items.length+' вариантов, '+items.reduce((a,x)=>a+x.questions.length,0)+' заданий. Проверяй каждое задание сразу после своей попытки или весь вариант целиком.</p>'+nums.map(n=>'<section class="kr-group"><div class="sectionhead"><h2>'+ (krSubject==='h'?'Контрольная работа № '+n:'Контрольная работа по соответствиям')+'</h2></div><p class="muted">'+esc(items.find(x=>x.number===n).topic)+'</p><div class="kr-variants">'+items.filter(x=>x.number===n).map(x=>{let r=krRecord(x),filled=r.answers.filter(a=>String(a).trim()).length;return '<article class="kr-variant"><div class="small">'+x.questions.length+' заданий</div><h3>'+esc(x.title)+'</h3><div class="kr-status">'+(r.best!==null?'Лучший результат: '+r.best+' / '+x.questions.length:filled?'Заполнено: '+filled+' / '+x.questions.length:'Не начато')+'</div>'+bar(r.best??filled,x.questions.length)+'<button class="primary" data-kr-open="'+x.id+'">'+(r.submitted?'Посмотреть результат':filled?'Продолжить':'Начать вариант')+'</button></article>'}).join('')+'</div></section>').join('');return}
 let r=krRecord(v), total=v.questions.length,filled=r.answers.filter(a=>String(a).trim()).length,score=krScore(v,r);
 target.innerHTML=(homework?'<h2>Домашнее задание · 12 задач</h2>':'<button class="textbtn" data-kr-back>← Все варианты</button><div class="eyebrow">'+(v.subject==='d'?'Дискретная математика':'Контрольная работа № '+v.number)+' · '+esc(v.topic)+'</div><h1>'+esc(v.title)+'</h1>')+(v.transcribed?'<p class="note">Вариант восстановлен по рукописному разбору: утверждения сохранены, формулировки и задания на построение приведены к интерактивному формату.</p>':'')+'<p class="lede">'+(r.submitted?'Результат сохранён. Открой разбор каждого задания, чтобы повторить формулы.':'Реши самостоятельно и нажми «Проверить задание»: откроются ответ, формулы и пошаговое объяснение.')+'</p><div class="kr-summary panel"><div><strong id="krCounter">'+(r.submitted?'Результат: '+score+' из '+total:'Заполнено: '+filled+' из '+total+' · проверено: '+krChecked(v,r))+'</strong><div id="krTrack">'+bar(r.submitted?score:filled,total)+'</div></div>'+(r.submitted?'<button class="secondary" data-kr-retry>Решить заново</button>':homework?'':'<button class="secondary" data-kr-back>Сохранить и выйти</button>')+'</div>'+v.questions.map((q,i)=>{
 const a=r.answers[i]??'',good=krIsCorrect(q,a),locked=krLocked(r,i);
 const controls=q.graph?krGraph(q,i,a,locked):q.options?'<div class="kr-options">'+q.options.map((o,j)=>'<label class="opt '+(locked&&o===q.answer?'kr-right':'')+'"><input type="radio" name="kr-'+i+'" value="'+esc(o)+'" data-kr-answer="'+i+'" '+(a===o?'checked ':'')+(locked?'disabled':'')+'><span class="kr-letter">'+['А','Б','В','Г'][j]+'.</span><span>'+krMath(o)+'</span></label>').join('')+'</div>':'<label class="small kr-input-label" for="kr-answer-'+i+'">Числовой ответ</label><input id="kr-answer-'+i+'" class="answer" data-kr-answer="'+i+'" type="text" inputmode="decimal" autocomplete="off" placeholder="Например, −2" value="'+esc(a)+'" '+(locked?'disabled':'')+'>';
 return '<article class="kr-question panel '+(locked?(good?'kr-correct':'kr-incorrect'):'')+'" id="kr-question-'+i+'"><div class="kr-qhead"><span class="small">Задание '+(i+1)+'</span>'+(locked?'<span class="kr-feedback">'+(good?'Верно':'Ошибка')+'</span>':'')+'</div><h3>'+esc(q.title)+'</h3><div class="formula kr-formula">'+q.formula+'</div>'+controls+'<div class="kr-task-actions"><button class="textbtn" data-ai-task="'+i+'">Спросить ИИ</button>'+(!locked?'<button class="primary" data-kr-check="'+i+'">Проверить задание</button>':'')+'<span class="small kr-task-notice" role="status"></span></div>'+(locked?'<div class="kr-answer-result"><span>'+(q.graph?'Пример подходящего графа:':'Правильный ответ:')+'</span> '+krMath(q.answer)+'</div>'+(q.note?'<p class="note">'+esc(q.note)+'</p>':'')+'<details class="kr-solution" '+'open'+'><summary>Пошаговое решение</summary><div class="kr-solution-grid"><ol>'+q.steps.map(s=>'<li><p>'+esc(s.title)+'</p>'+(s.formula?'<div class="formula kr-formula">'+s.formula+'</div>':'')+'</li>').join('')+'</ol><aside><h3>Использованные формулы</h3>'+q.rules.map(f=>'<div class="formula">'+esc(f)+'</div>').join('')+'</aside></div></details>':'')+'</article>'
 }).join('')+'<div class="kr-bottom">'+(r.submitted?(homework?'':'<button class="secondary" data-kr-back>К списку вариантов</button>')+'<button class="primary" data-kr-retry>Решить заново</button>':'<p id="krNotice" class="small" role="status"></p><button class="primary" data-kr-submit>Проверить вариант</button>')+'</div>';
}
document.addEventListener('input',e=>{let el=e.target.closest('[data-kr-answer]');if(!el||!(page==='control'||(page==='topic'&&tab==='homework')))return;let v=krData.find(x=>x.id===(page==='topic'?'dz-conics':krSelected));if(!v)return;let r=krRecord(v);if(krLocked(r,+el.dataset.krAnswer))return;r.answers[+el.dataset.krAnswer]=el.value;krSave();let filled=r.answers.filter(a=>String(a).trim()).length;$('#krCounter').textContent='Заполнено: '+filled+' из '+v.questions.length+' · проверено: '+krChecked(v,r);$('#krTrack').innerHTML=bar(filled,v.questions.length);if($('#krNotice'))$('#krNotice').textContent=''});
document.addEventListener('click',e=>{let el=e.target.closest('[data-kr-subject],[data-kr-open],[data-kr-back],[data-kr-submit],[data-kr-retry],[data-kr-check]');if(!el||!(page==='control'||(page==='topic'&&tab==='homework')))return;let d=el.dataset;if(d.krSubject){krSubject=d.krSubject;krSelected=null}else if(d.krOpen){krSelected=d.krOpen}else if(d.krBack!==undefined){krSelected=null}else{
 let v=krData.find(x=>x.id===(page==='topic'?'dz-conics':krSelected));if(!v)return;let r=krRecord(v);
 if(d.krCheck!==undefined){
 const i=+d.krCheck;
 if(krLocked(r,i))return;
 if(!String(r.answers[i]??'').trim()){el.closest('.kr-question').querySelector('.kr-task-notice').textContent='Сначала введи или выбери ответ.';return}
 (r.checked??={})[i]=true;
 if(krChecked(v,r)===v.questions.length){r.submitted=true;r.best=Math.max(r.best??0,krScore(v,r))}
 krSave();const y=window.scrollY;krControlPage();window.scrollTo(0,y);return;
 }
 if(d.krSubmit!==undefined){let blank=v.questions.findIndex((q,i)=>!String(r.answers[i]??'').trim());if(blank>=0){$('#krNotice').textContent='Ответь на все задания перед проверкой.';document.getElementById('kr-question-'+blank).scrollIntoView({block:'center',behavior:'smooth'});return}r.submitted=true;r.best=Math.max(r.best??0,krScore(v,r));krSave()}
 if(d.krRetry!==undefined){r.answers=Array(v.questions.length).fill('');r.submitted=false;r.checked={};krSave()}
 }krControlPage();window.scrollTo(0,0)});

function krEdges(a){try{let v=JSON.parse(a);return Array.isArray(v)?v:[]}catch(e){return []}}
let krGraphSources={};
function krGraph(q,i,a,locked){
 const edges=krEdges(a),g=q.graph,ys=(arr,j)=>28+j*(164/Math.max(1,arr.length-1)),id='kr-arr-'+i,src=krGraphSources[i];
 return '<div class="kr-graph"><p class="small">Выбери вершину слева, затем справа. Повторное нажатие удаляет стрелку.</p><svg viewBox="0 0 360 224" class="diagram" aria-label="Граф соответствия"><defs><marker id="'+id+'" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0,0 L6,3 L0,6" fill="currentColor"/></marker></defs>'+edges.map(([x,y])=>{let j=g.x.indexOf(x),k=g.y.indexOf(y);return j<0||k<0?'':'<line class="edge" x1="84" y1="'+ys(g.x,j)+'" x2="276" y2="'+ys(g.y,k)+'" marker-end="url(#'+id+')"/>'}).join('')+g.x.map((x,j)=>'<g class="vertex '+(src===x?'selected':'')+'" '+(locked?'':'tabindex="0" role="button" data-kr-vertex="'+i+':L:'+x+'"')+' aria-label="Источник '+x+'"><circle cx="64" cy="'+ys(g.x,j)+'" r="20"/><text x="64" y="'+(ys(g.x,j)+6)+'" text-anchor="middle">'+x+'</text></g>').join('')+g.y.map((y,j)=>'<g class="vertex" '+(locked?'':'tabindex="0" role="button" data-kr-vertex="'+i+':R:'+y+'"')+' aria-label="Цель '+y+'"><circle cx="296" cy="'+ys(g.y,j)+'" r="20"/><text x="296" y="'+(ys(g.y,j)+6)+'" text-anchor="middle">'+y+'</text></g>').join('')+'</svg><div class="graph-tools"><span class="small">'+(edges.length?esc(edges.map(e=>e.join('→')).join(', ')):'Стрелок нет')+'</span>'+(!locked?'<button class="secondary" data-kr-empty="'+i+'">Очистить граф</button>':'')+'</div></div>';
}
document.addEventListener('click',e=>{let el=e.target.closest('[data-kr-vertex],[data-kr-empty]');if(!el||page!=='control')return;let v=krData.find(x=>x.id===krSelected);if(!v)return;let r=krRecord(v);let d=el.dataset,i=Number(d.krEmpty??d.krVertex.split(':')[0]);if(krLocked(r,i))return;let q=v.questions[i],edges=krEdges(r.answers[i]);if(d.krEmpty!==undefined){edges=[];r.answers[i]='[]';delete krGraphSources[i]}else{let [,side,value]=d.krVertex.split(':');if(side==='L'){krGraphSources[i]=value}else if(krGraphSources[i]){let source=krGraphSources[i],idx=edges.findIndex(e=>e[0]===source&&e[1]===value);if(idx>=0)edges.splice(idx,1);else edges.push([source,value]);r.answers[i]=JSON.stringify(edges);delete krGraphSources[i]}}krSave();let node=el.closest('.kr-graph');node.outerHTML=krGraph(q,i,r.answers[i],false);const filled=r.answers.filter(a=>String(a).trim()).length;$('#krCounter').textContent='Заполнено: '+filled+' из '+v.questions.length+' · проверено: '+krChecked(v,r);$('#krTrack').innerHTML=bar(filled,v.questions.length)});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-kr-vertex]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
