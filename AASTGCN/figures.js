/* Interactive figures use only the manuscript's selected examples and aggregate metrics. */
(() => {
  const el = id => document.getElementById(id);
  const config = {responsive:true, displaylogo:false, modeBarButtonsToRemove:['lasso2d','select2d'],
    toImageButtonOptions:{format:'svg',filename:'AASTGCN-figure'}};
  function layout(yTitle) {
    return {autosize:true, margin:{l:58,r:16,t:18,b:60}, font:{family:'Source Sans 3, Arial, sans-serif',size:13,color:'#30353a'},
      xaxis:{gridcolor:'#e7eaeb',automargin:true}, yaxis:{title:yTitle,gridcolor:'#e7eaeb',rangemode:'tozero',automargin:true},
      hovermode:'closest',legend:{orientation:'h',y:-.21,x:0},dragmode:'zoom'};
  }
  const line = (name,x,y,color,more={}) => ({name,x,y,type:'scatter',mode:'lines',line:{color,width:2},...more});

  const a = studyData.anomaly, idx = a.time.map((_,i)=>i);
  const selectedDay='2024-10-07', day=a.weeks[selectedDay];
  const observedLine = n => line('Observed delay · 7 Oct',idx.slice(0,n),day.slice(0,n),'#245c99',{
    customdata:a.time.slice(0,n),hovertemplate:'%{customdata} · %{y:.2f} s<extra>7 Oct</extra>'});
  function marks(n) {
    const points=idx.filter(i=>i<n && a.flag[i]);
    return {x:points,y:points.map(i=>day[i]),customdata:points.map(i=>a.time[i]),name:'Abnormal delay',type:'scatter',mode:'markers',
      marker:{symbol:'x',size:8,color:'#bd3d3b'},hovertemplate:'%{customdata} · %{y:.2f} s<extra>Flagged</extra>'};
  }
  const abLayout=layout('Delay (s)');
  const equation = el('reference-band-equation').content.querySelector('svg');
  const narrowChart = matchMedia('(max-width:600px)');
  function boundaryPlacement(narrow) {
    return narrow
      ? {x:0, y:1, sizex:0.98, sizey:0.34}
      : {x:0.015, y:0.985, sizex:0.49, sizey:0.35};
  }
  abLayout.yaxis.domain = narrowChart.matches ? [0, 0.63] : [0, 1];
  abLayout.legend.traceorder = 'normal';
  abLayout.images = [{
    source:'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(equation)),
    xref:'paper', yref:'paper', xanchor:'left', yanchor:'top', sizing:'contain', layer:'above',
    ...boundaryPlacement(narrowChart.matches)
  }];
  abLayout.xaxis={range:[0,63],tickvals:[0,8,16,24,32,40,48,56,63],ticktext:[0,8,16,24,32,40,48,56,63].map(i=>a.time[i])};
  abLayout.yaxis.range=[0,Math.ceil(Math.max(...day,...a.high)/10)*10];
  const abTraces=[line('Lower limit',idx,a.low,'transparent',{showlegend:false,hoverinfo:'skip'}),
    line('Normal range (Lₜ–Uₜ)',idx,a.high,'#d3c395',{fill:'tonexty',fillcolor:'rgba(209,190,138,.35)',hoverinfo:'skip'}),
    line('Median delay (mₜ)',idx,a.median,'#44805b',{customdata:a.time,hovertemplate:'%{customdata} · %{y:.2f} s<extra>Median</extra>'}),
    observedLine(64),marks(64)];
  for (const [date,y] of Object.entries(a.weeks)) {
    if (date!==selectedDay) abTraces.push(line(date,idx,y,'#938d7b',{visible:'legendonly',customdata:a.time,hovertemplate:'%{customdata} · %{y:.2f} s'}));
  }
  Plotly.newPlot('ab-chart',abTraces,abLayout,config);
  narrowChart.addEventListener('change', event => {
    Plotly.relayout('ab-chart', {
      images:[{...abLayout.images[0], ...boundaryPlacement(event.matches)}],
      'yaxis.domain':event.matches ? [0, 0.63] : [0, 1]
    });
  });
  const slider=el('ab-time'), play=el('ab-play');
  let interval=null;
  function showTime(i) {
    const end=i+1, dots=marks(end);
    slider.value=i;
    Plotly.restyle('ab-chart',{x:[idx.slice(0,end),dots.x],y:[day.slice(0,end),dots.y],customdata:[a.time.slice(0,end),dots.customdata]},[3,4]);
    el('ab-value').textContent=a.time[i]+' · '+day[i].toFixed(1)+' s'+(a.flag[i]?' · flagged':'');
  }
  function pause() {clearInterval(interval);interval=null;play.textContent='Play day';}
  function startDay(){
    if(+slider.value===63)showTime(0);
    play.textContent='Pause';
    interval=setInterval(()=>{showTime(Math.min(63,Number(slider.value)+1));if(+slider.value===63)pause();},150);
  }
  let autoplayObserver;
  play.addEventListener('click',()=>{
    autoplayObserver?.disconnect();
    if(interval===null)startDay();else pause();
  });
  slider.addEventListener('input',()=>{autoplayObserver?.disconnect();pause();showTime(+slider.value);});
  el('ab-value').textContent=a.time[63]+' · '+day[63].toFixed(1)+' s';

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    autoplayObserver=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){
        autoplayObserver.disconnect();
        startDay();
      }
    },{threshold:0.25});
    autoplayObserver.observe(el('ab-chart'));
  }

  const type=document.createElement('select');
  for(const text of ['Radar','Lines']) type.add(new Option(text,text));
  const typeLabel=document.createElement('label');typeLabel.append('Chart ',type);el('result-chart').querySelector('.controls').append(typeLabel);
  // Model order and colors follow the accepted manuscript's radar plotting script.
  const palette = {
    DCRNN:'#F5A623', GraphWaveNet:'#9013FE', ASTGCN:'#4A90E2', 'Conv-LSTM':'#FF6B9D',
    STAEformer:'#50C878', STABC:'#00CED1', FaST:'#8B4513', TESTAM:'#708090',
    DualCast:'#E94B3C', 'ST-LINK':'#9ACD32', 'ST-LLM+':'#355C7D', AASTGCN:'#DC143C'
  };
  function horizons(){
    const target=el('h-target').value==='Delay'?'delay':'queue',metric=el('h-metric').value;
    const unit=metric==='MAPE'?'%':target==='delay'?'s':'m';
    const radar=type.value==='Radar', small=el('h-chart').clientWidth<590;
    const l=layout(metric+' ('+unit+')'), traces=[], ticks=[15,30,45,60];
    el('h-unit').textContent=metric+' ('+unit+') by forecast horizon (minutes)';
    l.annotations=[]; l.margin={l:33,r:28,t:37,b:60};
    l.height=small?895:435; l.showlegend=true;
    l.legend={orientation:'h',x:0,y:-.10,groupclick:'togglegroup',tracegroupgap:0,font:{size:12}};
    l.uirevision=target+metric+String(radar)+String(small);
    delete l.xaxis;delete l.yaxis;
    for(const [i,condition] of ['Overall','Normal','Abnormal'].entries()){
      const suffix=i?String(i+1):'', data=studyData.horizons[target][condition];
      const xd=small?[.12,.90]:[i/3+.035,(i+1)/3-.035];
      const yd=small?[.72-i*.34,.97-i*.34]:[.13,.92];
      const scale=Math.max(...Object.values(data).flatMap(model=>model[metric]))*1.09;
      l.annotations.push({xref:'paper',yref:'paper',x:(xd[0]+xd[1])/2,y:yd[1]+(small?.018:.08),
        xanchor:'center',yanchor:'bottom',text:'<b>'+condition+'</b>',showarrow:false});
      if(radar){
        l['polar'+suffix]={domain:{x:xd,y:yd},radialaxis:{range:[0,scale],nticks:4,tickfont:{size:10}},
          angularaxis:{direction:'clockwise',rotation:90,tickfont:{size:11}},bgcolor:'#fff'};
      }else{
        l['xaxis'+suffix]={domain:xd,anchor:'y'+suffix,tickvals:ticks,ticksuffix:'′',showgrid:false};
        l['yaxis'+suffix]={domain:yd,anchor:'x'+suffix,range:[0,scale],nticks:5,gridcolor:'#e2e5e8'};
      }
      for(const [name,color] of Object.entries(palette)){
        const y=data[name][metric], focus=name==='AASTGCN';
        const trace={name,mode:'lines+markers',line:{color,width:focus?3:1.5},marker:{size:focus?6:4},
          showlegend:i===0,legendgroup:name,customdata:radar?ticks.concat(15):ticks,
          hovertemplate:condition+' · %{customdata} min<br>'+metric+' %{'+(radar?'r':'y')+':.3f} '+unit+'<extra>'+name+'</extra>'};
        traces.push(radar?{...trace,type:'scatterpolar',subplot:'polar'+suffix,r:y.concat(y[0]),theta:['15′','30′','45′','60′','15′']}:
          {...trace,type:'scatter',xaxis:'x'+suffix,yaxis:'y'+suffix,x:ticks,y});
      }
    }
    el('h-chart').style.height=l.height+'px';
    Plotly.react('h-chart',traces,l,config);
  }
  let lastNarrow;
  new ResizeObserver(()=>{if(!el('result-chart').hidden){
    const narrow=el('h-chart').clientWidth<590;if(narrow!==lastNarrow){lastNarrow=narrow;horizons();}
  }}).observe(el('h-chart'));
  for(const select of el('result-chart').querySelectorAll('select'))select.addEventListener('change',horizons);
  function resultView(chart){
    el('result-chart').hidden=!chart;el('result-table').hidden=chart;
    el('result-table').nextElementSibling.hidden=chart;
    el('show-table').setAttribute('aria-pressed',String(!chart));el('show-chart').setAttribute('aria-pressed',String(chart));
    if(chart) horizons();
  }
  el('show-chart').addEventListener('click',()=>resultView(true));el('show-table').addEventListener('click',()=>resultView(false));

  function linkCase(){
    const delay=el('c-target').value==='Delay', data=studyData.cases[delay?'delay':'queue'];
    const unit=delay?'s':'m',rows=data.time.map((_,i)=>i).filter(i=>data.time[i].startsWith('2024-05-31'));
    const times=rows.map(i=>data.time[i]);
    const traces=['Observed','Only R','R + H','R + H + A'].map((name,k)=>
      line(name,times,rows.map(i=>data[name][i]),['black','#1f77b4','#2ca02c','#ff7f0e'][k],
        {hovertemplate:'%{y:.2f} '+unit}));
    const flagged=rows.filter(i=>data.flag[i]);
    traces.push({name:'Abnormal observation',type:'scatter',mode:'markers',x:flagged.map(i=>data.time[i]),
      y:flagged.map(i=>data.Observed[i]),marker:{color:'crimson',symbol:'x',size:7},hovertemplate:'%{y:.2f} '+unit});
    const l=layout(delay?'Delay (s)':'Queue length (m)');
    // The timestamps are local 15-minute bin starts. Keep gaps between flagged runs clear.
    l.shapes = [];
    for (const i of flagged) {
      const start = data.time[i];
      const date = new Date(start.replace(' ', 'T') + ':00Z');
      date.setUTCMinutes(date.getUTCMinutes() + 15);
      const end = date.toISOString().slice(0, 16).replace('T', ' ');
      const previous = l.shapes[l.shapes.length - 1];
      if (previous && previous.x1 === start) previous.x1 = end;
      else l.shapes.push({type:'rect', xref:'x', yref:'paper', x0:start, x1:end, y0:0, y1:1,
        layer:'below', fillcolor:'rgba(197,40,54,.14)', line:{width:0}});
    }
    l.xaxis={type:'date',tickformat:'%H:%M',hoverformat:'%H:%M',dtick:7200000,title:'Local time on 31 May',gridcolor:'#e7eaeb'};
    l.hovermode='x unified';Plotly.react('case-chart',traces,l,config);
  }
  el('c-target').addEventListener('change',linkCase);linkCase();
})();
