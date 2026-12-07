/* Geographic paths and the local light-gray basemap share one Web Mercator extent. */
(() => {
  const el = id => document.getElementById(id);
  function svgNode(type, attributes = {}) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', type);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    return node;
  }
  function ground(svg) {
    svg.append(svgNode('image', {href:'assets/orlando-light-gray.webp', x:0, y:0, width:1000, height:1000, opacity:.75}));
  }
  const map = el('net-map'), time = el('net-time'), measure = el('net-metric');
  const roadSelect = el('net-road'), segmentSelect = el('net-segment');
  const {roads, times} = networkData;
  const roadById = new Map(roads.map(row => [row.id, row]));
  const colors = ['#53976b','#88b790','#eadb93','#edaa64','#d66c43','#a52e36'];
  const thresholds = {delay:[5,10,20,40,80], queue:[10,25,50,100,200]};
  ground(map);
  const roadsLayer = svgNode('g', {fill:'none','stroke-linecap':'round','stroke-linejoin':'round'});
  const targets = svgNode('g',{fill:'none',stroke:'transparent','stroke-width':12,'pointer-events':'stroke'});
  const selected = svgNode('path',{fill:'none',stroke:'#203141','stroke-width':6,'stroke-linecap':'round'});
  const selectedColor = svgNode('path',{fill:'none','stroke-width':3,'stroke-linecap':'round'});
  map.append(roadsLayer,selected,selectedColor,targets);
  const lines = roads.map(road => {
    const path=svgNode('path',{d:road.path,'stroke-width':3.4});
    roadsLayer.append(path);
    const hit=svgNode('path',{d:road.path,'data-id':road.id});targets.append(hit);
    return path;
  });
  for (const name of [...new Set(roads.map(r=>r.road))].sort()) roadSelect.add(new Option(name,name));
  let active=106083, timer=null;
  function format(value,unit){return value===null?'No data':value.toFixed(1)+' '+unit;}
  function color(value,key){
    if(value===null)return '#a7aaab';
    const bin=thresholds[key].findIndex(limit=>value<limit);
    return colors[bin<0?5:bin];
  }
  const history=el('segment-history');
  const bins=times.map((_,i)=>i);
  let displayedSegment=null, displayedBin=null;
  function drawHistory(row,i){
    if(displayedSegment===row.id){
      if(displayedBin!==i)Plotly.relayout(history,{'shapes[0].x0':i,'shapes[0].x1':i});
    }else{
      el('segment-history-title').textContent=row.road+' · Segment '+row.id;
      const delayColor='#286285', queueColor='#a2522f';
      const series=[['Delay','delay','s',delayColor,'y'],['Queue length','queue','m',queueColor,'y2']].map(
        ([name,key,unit,color,yaxis])=>({type:'scatter',mode:'lines',name,x:bins,y:row[key],yaxis,
          customdata:times,line:{color,width:2,dash:key==='queue'?'dash':'solid'},
          hovertemplate:'%{customdata} · %{y:.1f} '+unit+'<extra>'+name+'</extra>'}));
      const ticks=[0,8,16,24,32,40,48,56,63];
      Plotly.react(history,series,{
        font:{family:'Source Sans 3, Arial, sans-serif',size:13},height:325,margin:{l:55,r:55,t:35,b:40},
        showlegend:true,legend:{orientation:'h',x:0,y:1.03,yanchor:'bottom'},hovermode:'x',
        xaxis:{range:[0,63],tickvals:ticks,ticktext:ticks.map(k=>times[k]),gridcolor:'#eceff0',automargin:true},
        yaxis:{title:'Delay (s)',color:delayColor,rangemode:'tozero',gridcolor:'#e6eaec',automargin:true},
        yaxis2:{title:'Queue length (m)',color:queueColor,overlaying:'y',side:'right',rangemode:'tozero',showgrid:false,zeroline:false,automargin:true},
        shapes:[{type:'line',xref:'x',yref:'paper',x0:i,x1:i,y0:0,y1:1,line:{color:'#687780',width:1.5,dash:'dot'}}]
      },{responsive:true,displaylogo:false,displayModeBar:false});
      displayedSegment=row.id;
    }
    displayedBin=i;
  }
  function selectedInfo(){
    const row=roadById.get(active), i=Number(time.value);
    drawHistory(row,i);
    selected.setAttribute('d',row.path);selectedColor.setAttribute('d',row.path);
    selectedColor.setAttribute('stroke',color(row[measure.value][i],measure.value));
    el('net-readout').replaceChildren();
    for(const text of [row.road,'Segment '+row.id,'Delay  '+format(row.delay[i],'s'),'Queue  '+format(row.queue[i],'m')]){
      const span=document.createElement('span');span.textContent=text;el('net-readout').append(span);
    }
  }
  function draw(){
    const i=Number(time.value), key=measure.value;
    el('net-time-label').textContent=times[i];
    roads.forEach((row,k)=>{
      lines[k].setAttribute('stroke',color(row[key][i],key));
      const relevant=!roadSelect.value || roadSelect.value===row.road;
      lines[k].style.opacity=relevant?'1':'.22';
      targets.children[k].style.pointerEvents=relevant?'stroke':'none';
    });
    selectedInfo();
  }
  const minWidth = 125;
  let fittedView = [0, 0, 1000];
  function setView(x, y, width) {
    const bound = value => Math.max(0, Math.min(1000 - width, value));
    map.setAttribute('viewBox', [bound(x), bound(y), width, width].join(' '));
    map.classList.toggle('zoomed', width < 1000);
    el('net-zoom-in').disabled = width <= minWidth;
    el('net-zoom-out').disabled = width >= 1000;
  }
  function zoom(factor, anchor) {
    const view = map.viewBox.baseVal;
    const width = Math.max(minWidth, Math.min(1000, view.width * factor));
    const x = anchor?.x ?? view.x + view.width / 2;
    const y = anchor?.y ?? view.y + view.height / 2;
    setView(x - (x - view.x) * width / view.width, y - (y - view.y) * width / view.height, width);
  }
  el('net-zoom-in').onclick = () => zoom(1 / 1.5);
  el('net-zoom-out').onclick = () => zoom(1.5);
  el('net-fit').onclick = () => setView(...fittedView);
  map.addEventListener('wheel', event => {
    if (!event.ctrlKey && !event.metaKey) return;
    event.preventDefault();
    const anchor = new DOMPoint(event.clientX, event.clientY).matrixTransform(map.getScreenCTM().inverse());
    zoom(event.deltaY < 0 ? 1 / 1.2 : 1.2, anchor);
  }, {passive:false});
  let drag;
  map.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary || map.viewBox.baseVal.width >= 1000) return;
    const view = map.viewBox.baseVal;
    drag = {id:event.pointerId, left:event.clientX, top:event.clientY, x:view.x, y:view.y,
      width:view.width, scale:map.getScreenCTM().a};
  });
  map.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.left, dy = event.clientY - drag.top;
    if (!drag.moved && Math.hypot(dx, dy) < 4) return;
    if (!drag.moved) map.setPointerCapture(event.pointerId);
    drag.moved = true;
    setView(drag.x - dx / drag.scale, drag.y - dy / drag.scale, drag.width);
  });
  function endDrag(event) {
    if (drag?.id === event.pointerId) drag = null;
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  function setRoad(){
    const filtered=roads.filter(r=>!roadSelect.value || r.road===roadSelect.value);
    if(!filtered.some(r=>r.id===active))active=filtered[Math.floor(filtered.length/2)].id;
    segmentSelect.replaceChildren(...filtered.map(r=>new Option(String(r.id),String(r.id))));
    segmentSelect.value=String(active);
    let view=[0,0,1000];
    if(roadSelect.value){
      const bounds=filtered.map(row=>lines[roads.indexOf(row)].getBBox());
      const x=Math.min(...bounds.map(b=>b.x)),y=Math.min(...bounds.map(b=>b.y));
      const w=Math.max(...bounds.map(b=>b.x+b.width))-x,h=Math.max(...bounds.map(b=>b.y+b.height))-y;
      const side=Math.min(1000,Math.max(w,h,110)*1.17);
      view=[x+(w-side)/2,y+(h-side)/2,side];
    }
    fittedView = view;
    setView(...view);
    draw();
  }
  function updateKey(){
    const key=measure.value,cuts=thresholds[key],holder=el('net-key');
    holder.replaceChildren();
    const title=document.createElement('strong');title.textContent=measure.selectedOptions[0].text;holder.append(title);
    const labels=['< '+cuts[0],...cuts.slice(1).map((v,i)=>cuts[i]+'–'+v),cuts[4]+'+','No data'];
    labels.forEach((label,i)=>{
      const span=document.createElement('span'),swatch=document.createElement('i');
      swatch.style.backgroundColor=colors[i]||'#a7aaab';span.append(swatch,label);holder.append(span);
    });
  }
  function stop(){clearInterval(timer);timer=null;el('net-play').textContent='Play day';}
  let autoplayObserver;
  function startDay(){
    const last=times.length-1;
    if(Number(time.value)===last)time.value=0;
    draw();
    el('net-play').textContent='Pause';
    timer=setInterval(()=>{
      time.value=Number(time.value)+1;
      draw();
      if(Number(time.value)===last)stop();
    },420);
  }
  el('net-play').onclick=()=>{
    autoplayObserver?.disconnect();
    if(timer===null)startDay();else stop();
  };
  time.oninput=()=>{autoplayObserver?.disconnect();stop();draw();};
  measure.onchange=()=>{updateKey();draw();};
  roadSelect.onchange=setRoad;segmentSelect.onchange=()=>{active=Number(segmentSelect.value);selectedInfo();};
  targets.onclick=event=>{if(event.target.dataset.id){active=Number(event.target.dataset.id);segmentSelect.value=String(active);selectedInfo();}};
  updateKey();setRoad();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    autoplayObserver=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.intersectionRatio>=0.25)){
        autoplayObserver.disconnect();
        startDay();
      }
    },{threshold:0.25});
    autoplayObserver.observe(map);
  }
})();
