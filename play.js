const GREEN = '#D8FF02';
        const PURPLE = '#7E4EE7';
        const DARK = '#242522';
        function svgEl(tag, attrs = {}, parent = null) {
            const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
            Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
            if (parent) parent.appendChild(node);
            return node;
        }

        function renderAvatar(idx) {
            const layer = document.getElementById('avatarLayer');
            const g = svgEl('g');
            const cx = 165;

            svgEl('rect', { x: cx - 16, y: 92, width: 32, height: 32, fill: DARK, stroke: GREEN, 'stroke-width': 3 }, g);
            svgEl('line', { x1: cx, y1: 124, x2: cx, y2: 196, stroke: GREEN, 'stroke-width': 5 }, g);
            svgEl('line', { x1: cx, y1: 196, x2: cx - 26, y2: 262, stroke: GREEN, 'stroke-width': 4 }, g);
            svgEl('line', { x1: cx, y1: 196, x2: cx + 26, y2: 262, stroke: GREEN, 'stroke-width': 4 }, g);

            if (idx === 0) {
                svgEl('polyline', { points: `${cx-32},140 ${cx-38},92 ${cx-14},64`, fill: 'none', stroke: GREEN, 'stroke-width': 4 }, g);
                svgEl('polyline', { points: `${cx+32},140 ${cx+38},92 ${cx+14},64`, fill: 'none', stroke: GREEN, 'stroke-width': 4 }, g);
                svgEl('line', { x1: cx - 32, y1: 140, x2: cx + 32, y2: 140, stroke: GREEN, 'stroke-width': 4 }, g);
                svgEl('rect', { x: cx - 18, y: 132, width: 36, height: 52, fill: GREEN, class: 'muscle-pulse' }, g);
            } else if (idx === 1) {
                svgEl('line', { x1: cx - 30, y1: 140, x2: cx + 30, y2: 140, stroke: GREEN, 'stroke-width': 4 }, g);
                svgEl('polyline', { points: `${cx+30},140 ${cx+64},100 ${cx+84},72`, fill: 'none', stroke: GREEN, 'stroke-width': 4 }, g);
                svgEl('polyline', { points: `${cx-30},140 ${cx-58},120 ${cx-74},90`, fill: 'none', stroke: GREEN, 'stroke-width': 4 }, g);
                svgEl('rect', { x: cx + 10, y: 136, width: 28, height: 48, fill: GREEN, class: 'muscle-pulse' }, g);
            } else if (idx === 2) {
                svgEl('line', { x1: cx - 38, y1: 132, x2: cx + 34, y2: 150, stroke: GREEN, 'stroke-width': 4 }, g);
                svgEl('line', { x1: cx - 38, y1: 132, x2: cx - 68, y2: 142, stroke: GREEN, 'stroke-width': 4 }, g);
                svgEl('line', { x1: cx + 34, y1: 150, x2: cx + 66, y2: 158, stroke: GREEN, 'stroke-width': 4 }, g);
                svgEl('rect', { x: cx - 24, y: 148, width: 48, height: 34, fill: GREEN, class: 'muscle-pulse' }, g);
            } else if (idx === 3) {
                svgEl('line', { x1: cx - 76, y1: 134, x2: cx + 76, y2: 134, stroke: GREEN, 'stroke-width': 4 }, g);
                svgEl('rect', { x: cx - 30, y: 130, width: 60, height: 28, fill: GREEN, class: 'muscle-pulse' }, g);
            } else {
                svgEl('line', { x1: cx - 30, y1: 140, x2: cx + 102, y2: 140, stroke: GREEN, 'stroke-width': 5 }, g);
                svgEl('polyline', { points: `${cx-30},140 ${cx-12},160 ${cx+20},150`, fill: 'none', stroke: GREEN, 'stroke-width': 4 }, g);
                svgEl('rect', { x: cx + 92, y: 128, width: 24, height: 24, fill: GREEN, class: 'muscle-pulse' }, g);
                svgEl('rect', { x: cx - 20, y: 140, width: 40, height: 42, fill: PURPLE, class: 'muscle-pulse' }, g);
            }

            layer.replaceChildren(g);
        }

        function renderScene(idx) {
            const layer = document.getElementById('sceneLayer');
            const g = svgEl('g');

            if (idx === 0) {
                svgEl('path', { d: 'M 360 72 L 360 250 L 610 250', fill: 'none', stroke: GREEN, 'stroke-width': 2.5, 'stroke-dasharray': '8 6' }, g);
                svgEl('line', { x1: 346, y1: 110, x2: 626, y2: 110, stroke: PURPLE, 'stroke-width': 4 }, g);
                svgEl('line', { x1: 346, y1: 160, x2: 626, y2: 160, stroke: GREEN, 'stroke-width': 4 }, g);
                svgEl('line', { x1: 346, y1: 210, x2: 626, y2: 210, stroke: PURPLE, 'stroke-width': 3, 'stroke-dasharray': '10 6' }, g);
                svgEl('rect', { x: 396, y: 266, width: 184, height: 30, fill: PURPLE, stroke: GREEN, 'stroke-width': 2 }, g);
                const t = svgEl('text', { x: 488, y: 286, 'text-anchor': 'middle', 'font-family': 'Cubic, monospace', 'font-size': 15, 'font-weight': 'bold', fill: GREEN }, g);
                t.textContent = '雷射掃描護欄區';
            } else if (idx === 1) {
                [[388, 78, 'CHIP A'], [518, 120, 'CHIP B']].forEach(([x, y, label]) => {
                    svgEl('rect', { x, y, width: 86, height: 56, fill: PURPLE, stroke: GREEN, 'stroke-width': 3, class: 'muscle-pulse' }, g);
                    const t = svgEl('text', { x: x + 43, y: y + 34, 'text-anchor': 'middle', 'font-family': 'Cubic, monospace', 'font-size': 13, 'font-weight': 'bold', fill: GREEN }, g);
                    t.textContent = label;
                });
            } else if (idx === 2) {
                const dial = svgEl('g', { class: 'spin-ring' }, g);
                svgEl('rect', { x: 400, y: 98, width: 140, height: 140, fill: 'none', stroke: PURPLE, 'stroke-width': 4, 'stroke-dasharray': '14 8' }, dial);
                svgEl('rect', { x: 430, y: 128, width: 80, height: 80, fill: DARK, stroke: GREEN, 'stroke-width': 3 }, dial);
                const t = svgEl('text', { x: 470, y: 174, 'text-anchor': 'middle', 'font-family': 'Cubic, monospace', 'font-size': 16, 'font-weight': 'bold', fill: GREEN }, dial);
                t.textContent = 'GATE';
            } else if (idx === 3) {
                [[380, 108], [560, 108], [380, 228], [560, 228]].forEach(([x, y]) => {
                    svgEl('line', { x1: x, y1: y, x2: 470, y2: 168, stroke: PURPLE, 'stroke-width': 2.5, 'stroke-dasharray': '6 6' }, g);
                    svgEl('rect', { x: x - 12, y: y - 12, width: 24, height: 24, fill: GREEN, class: 'muscle-pulse' }, g);
                });
                svgEl('rect', { x: 426, y: 144, width: 88, height: 48, fill: PURPLE, stroke: GREEN, 'stroke-width': 3 }, g);
                const t = svgEl('text', { x: 470, y: 174, 'text-anchor': 'middle', 'font-family': 'Cubic, monospace', 'font-size': 16, 'font-weight': 'bold', fill: GREEN }, g);
                t.textContent = '4 / 4';
            } else {
                const core = svgEl('g', { class: 'core-vibe' }, g);
                svgEl('rect', { x: 400, y: 98, width: 140, height: 140, fill: DARK, stroke: PURPLE, 'stroke-width': 4, 'stroke-dasharray': '12 6' }, core);
                svgEl('rect', { x: 430, y: 128, width: 80, height: 80, fill: PURPLE, stroke: GREEN, 'stroke-width': 3 }, core);
                [[376, 112], [564, 118], [572, 186], [546, 240], [386, 232]].forEach(([x, y]) => {
                    svgEl('rect', { x, y, width: 14, height: 14, fill: GREEN, class: 'muscle-pulse' }, g);
                });
                const t = svgEl('text', { x: 470, y: 174, 'text-anchor': 'middle', 'font-family': 'Cubic, monospace', 'font-size': 15, 'font-weight': 'bold', fill: GREEN }, core);
                t.textContent = 'BOSS';
            }

            layer.replaceChildren(g);
        }

function preview(i){
 renderAvatar(i);renderScene(i);
 el('svgHudTag').textContent='STAGE 0'+(i+1)+' / '+(i===4?20:15)+'s';
 el('svgMuscleTag').textContent=['雙手高舉','左右伸展','轉動上身','展臂合掌','交替出拳'][i];
 const g=el('avatarLayer').firstElementChild;
 const arms=g.querySelectorAll('polyline');
 function motion(node,attr,values,dur){
  svgEl('animate',{attributeName:attr,values,dur,repeatCount:'indefinite',begin:'indefinite'},node).beginElement();
 }
 if(i===0 || i===1){
  arms.forEach((arm,j)=>{
   const up=arm.getAttribute('points'),down=arm.getAttribute('points').split(' ')[0]+((i===0?j===1:j===0)?' 231,151 247,119':' 99,151 83,119');
   motion(arm,'points',i===0?[down,up,up,up,down].join(';'):j?[down,up,down].join(';'):[up,down,up].join(';'),'2.4s');
  })
 }else if(i===2){
  const shoulders=svgEl('g',{},g);
  shoulders.append(...Array.from(g.children).slice(4,7));
  svgEl('animateTransform',{attributeName:'transform',type:'rotate',values:'0 165 141;-28 165 141;0 165 141',dur:'2.4s',repeatCount:'indefinite',begin:'indefinite'},shoulders).beginElement();
 }else if(i===3){
  g.children[4].remove();
  for(const x of [89,241]){
   const arm=svgEl('polyline',{stroke:GREEN,'stroke-width':5,fill:'none'},g);
   const start=x<165?'135,134 111,134 ':'195,134 219,134 ';
   const open=start+x+',134',close=(x<165?'135,134 132,161 ':'195,134 198,161 ')+'165,140';
   motion(arm,'points',[open,open,close,close,open].join(';'),'2.6s')
  }
 }else{
  motion(g.children[4],'x2','267;195;195;195;267','1.2s');
  motion(g.children[6],'x','257;185;185;185;257','1.2s');
  const guard='135,140 153,160 185,150';
  motion(arms[0],'points',[guard,guard,'135,140 94,146 62,146',guard,guard].join(';'),'1.2s');
  motion(svgEl('rect',{y:134,width:24,height:24,fill:GREEN},g),'x','173;173;50;173;173','1.2s')
 }
}
const missions=[['潛進數位基地','雙手高舉過頭，維持姿勢穿過雷射掃描區。'],['尋找道具','左右手輪流伸向斜上方，抓住漂浮的解密晶片。'],['開啟機關','雙腳站穩，向左右轉動上半身，帶動機關。'],['密碼解鎖','雙臂向兩側展開，再回到胸前合掌，輸入動作密碼。'],['擊破母體','左右交替出拳，打破防護罩，喚醒沉睡的分身。']];
const el=id=>document.getElementById(id);
missions.forEach(([name,action],i)=>{
 const b=document.createElement('button');b.textContent='0'+(i+1);b.setAttribute('aria-label','第'+(i+1)+'關 '+name);
 b.onclick=()=>{preview(i);for(const item of el('tabs').children)item.setAttribute('aria-pressed',String(item===b));el('stage').textContent=name;el('move').textContent=action;el('duration').textContent='TIME　/　'+(i===4?20:15)+' 秒'};
 el('tabs').append(b)
});
el('tabs').firstChild.click();
