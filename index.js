(function () {
  'use strict';
  const palettes = {green:['#192d3b','#104449','#087e65','#10a579','#29cca0'], blue:['#172554','#1e40af','#2563eb','#0ea5e9','#38bdf8'], purple:['#2e1065','#5b21b6','#7c3aed','#a78bfa','#c4b5fd'], gray:['#1e293b','#334155','#475569','#64748b','#94a3b8']};
  const options = {};
  const add = (key,label,section,type,def,extra={}) => options[key]={label,section,type,default:def,...extra};
  const select=(key,label,section,def,values)=>add(key,label,section,'string',def,{display:'select',values:Object.entries(values).map(([v,l])=>({[l]:v}))});
  const bool=(key,label,section,def=true)=>add(key,label,section,'boolean',def);
  const text=(key,label,section,def='')=>add(key,label,section,'string',def);
  const range=(key,label,section,def,min,max)=>add(key,label,section,'number',def,{display:'range',min,max,step:1});
  const color=(key,label,section,def)=>add(key,label,section,'array',[def],{display:'color'});
  text('title','Título','Cabeçalho','Funil de Atendimento no WhatsApp (Tags Dinâmicas)');
  text('subtitle','Subtítulo','Cabeçalho','Mapeamento da progressão das etapas do robô.');
  bool('showHeader','Exibir cabeçalho','Cabeçalho');
  select('stageField','Dimensão principal','Dados','',{'':'Automática'});
  select('volumeField','Métrica principal','Dados','',{'':'Automática'});
  select('positionField','Dimensão de posição (Lead Score)','Dados','',{'':'Nenhuma'});
  select('complementField','Dimensão complementar','Dados','',{'':'Nenhuma'});
  select('eventField','Evento de performance','Dados','',{'':'Nenhum'});
  select('positionScale','Escala da posição','Dados','100',{'100':'0 a 100','1':'0 a 1'});
  select('sortMode','Ordenação','Dados','query',{query:'Ordem da consulta',position:'Posição crescente',volume:'Maior volume',volumeAsc:'Menor volume',positionDesc:'Posição decrescente',alphabetical:'Ordem alfabética'});
  bool('useTableCalc','Usar primeiro cálculo de tabela para % inicial','Dados',false);
  select('nullMode','Tratamento de volumes nulos','Dados','ignore',{ignore:'Ignorar',zero:'Exibir como zero'});
  bool('showZero','Exibir etapas com volume zero','Dados');
  select('dropBase','Base de cálculo da quebra','Dados','previous',{previous:'Etapa anterior',top:'Etapa inicial',max:'Maior etapa'});
  select('paletteMode','Paleta','Cores','green',{green:'Colmeia',blue:'Ocean Blue',purple:'Purple',gray:'Monocromática',custom:'Personalizada'});
  add('customPalette','Cores personalizadas','Cores','array',palettes.green,{display:'colors'});
  bool('gradient','Gradiente nas etapas','Cores');
  color('background','Fundo','Cores','#FFFFFF'); color('textColor','Texto lateral e título','Cores','#1F2937'); color('innerColor','Valores internos','Cores','#FFFFFF'); color('mutedColor','Subtítulo','Cores','#64748B'); color('eventColor','Texto do evento','Cores','#047857'); color('eventBg','Fundo do evento','Cores','#ECFDF5'); color('lossColor','Texto da quebra','Cores','#B91C1C'); color('lossBg','Fundo da quebra','Cores','#FEE2E2'); color('gainColor','Texto do aumento','Cores','#047857'); color('borderColor','Borda','Cores','#E5E7EB');
  select('fontFamily','Fonte','Tipografia','Arial',{Arial:'Arial',Inter:'Inter',Roboto:'Roboto',Verdana:'Verdana',Georgia:'Georgia'});
  range('titleSize','Tamanho do título','Tipografia',16,10,32);range('subtitleSize','Tamanho do subtítulo','Tipografia',12,9,24);range('valueSize','Tamanho do volume','Tipografia',22,10,48);range('percentSize','Tamanho do percentual','Tipografia',12,8,28);range('labelSize','Tamanho da etapa','Tipografia',14,9,30);range('badgeSize','Tamanho dos selos','Tipografia',11,8,20);
  select('fontWeight','Peso dos valores','Tipografia','700',{'400':'Normal','600':'Semibold','700':'Bold'});
  select('labelPosition','Posição do identificador','Identificadores','right',{right:'Direita',left:'Esquerda',inside:'Dentro do funil',none:'Ocultar'});
  select('geometry','Geometria','Layout','linear',{linear:'Trapézio linear (mockup)',volume:'Proporcional ao volume'});
  range('funnelWidth','Largura do funil (%)','Layout',42,25,75);range('baseWidth','Largura mínima da base (%)','Layout',25,10,90);select('heightMode','Modo de altura','Layout','auto',{auto:'Automático (ajustar ao tile)',manual:'Manual (altura por etapa)'});range('rowHeight','Altura por etapa (manual)','Layout',82,24,160);range('gap','Espaçamento entre etapas','Layout',3,0,20);range('padding','Padding','Layout',20,0,48);range('radius','Arredondamento','Layout',16,0,32);bool('showBorder','Exibir borda','Layout');bool('shadow','Exibir sombra','Layout',false);
  bool('showInnerValues','Exibir volume','Identificadores');bool('showPercent','Exibir percentual','Identificadores');select('percentType','Base da porcentagem','Identificadores','top',{top:'% do valor inicial',max:'% do valor máximo',previous:'% da etapa anterior',total:'% do total',none:'Ocultar'});bool('showPosition','Exibir posição da etapa','Identificadores');
  select('valuePosition','Posição do valor','Identificadores','inside',{inside:'Dentro do funil',left:'Esquerda',right:'Direita',none:'Ocultar'});
  select('percentPosition','Posição da porcentagem','Identificadores','below',{inline:'Inline',below:'Abaixo do valor',above:'Acima do valor',label:'Junto ao identificador'});
  bool('allowOverlap','Permitir sobreposição de rótulos','Identificadores',false);
  bool('colorLabel','Rótulo de cor','Identificadores',false);
  bool('showComplement','Exibir dimensão complementar','Identificadores',false);
  text('tooltipTemplate','Dica personalizada ({name}, {value}, {percent}, {drop}, {event}, {position})','Identificadores');bool('showEvent','Exibir evento','Identificadores');bool('showDrop','Exibir quebra / aumento','Identificadores');bool('showTooltip','Exibir tooltip','Identificadores');range('decimals','Casas decimais do percentual','Dados',1,0,3);bool('useLookerFormat','Usar formatação do Looker para volume','Identificadores');
  bool('limitStages','Limitar quantidade de etapas','Etapas',false);
  add('maxStages','Quantidade máxima de etapas','Etapas','number',5);
  bool('showStageCount','Exibir quantidade de etapas','Etapas',true);
  select('heightDistribution','Distribuição da altura','Etapas','uniform',{uniform:'Uniforme',proportional:'Proporcional ao volume',adaptive:'Adaptativa'});
  bool('adaptiveLabels','Rótulos adaptativos','Etapas',true);
  const val=(row,key)=>row?.[key]?.value;
  const cellText=(row,key)=>{const c=row?.[key];if(!c||c.value==null)return ''; try {return String(typeof LookerCharts!=='undefined' && LookerCharts.Utils?.textForCell ? LookerCharts.Utils.textForCell(c) : c.rendered??c.value);}catch{return String(c.value);}};
  const number=v=>v===null||v===undefined||v===''?null:Number.isFinite(Number(v))?Number(v):null;
  const el=(tag,txt,style={})=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;Object.assign(e.style,style);return e;};
  const svg=(tag,attrs)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,String(v)));return e;};
  const getColor=(v,f)=>{v=Array.isArray(v)?v[0]:v;return typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)?v:f;};
  const tint=(hex)=>{const n=parseInt(hex.slice(1),16);return '#'+[16,8,0].map(s=>Math.round(((n>>s)&255)*.82).toString(16).padStart(2,'0')).join('');};
  let seq=0;
  const defaults=Object.fromEntries(Object.entries(options).map(([k,v])=>[k,v.default]));
  function prepare(data, fields, c){
    const dims=fields.dimensions||[], measures=fields.measures?.length?fields.measures:(fields.measure_like||[]), calcs=fields.table_calculations||[];
    const available=[...dims,...measures,...calcs];
    const resolve=(key,fallback)=>{const name=String(c[key]||'').trim();if(!name)return fallback;if(!available.some(f=>f.name===name))throw Error('Campo não selecionado na consulta: '+name);return name;};
    const stage=resolve('stageField',dims[0]?.name), volume=resolve('volumeField',measures[0]?.name), position=resolve('positionField',null), event=resolve('eventField',null), complement=resolve('complementField',null);
    if(!stage||!volume)throw Error('Selecione uma dimensão de etapa e uma medida de volume.');
    const calc=c.useTableCalc?calcs[0]?.name:null;
    const rows=data.flatMap((r,i)=>{let v=number(val(r,volume));if(v===null){if(c.nullMode==='zero')v=0;else return [];}if(v<0)throw Error('Volume negativo na linha '+(i+1)+'.');if(!c.showZero&&v===0)return []; const p=position?number(val(r,position)):null;return [{complement:complement?cellText(r,complement):'',name:cellText(r,stage)||'Não identificado',value:v,formatted:c.useLookerFormat?cellText(r,volume):'',position:p===null?null:p*(c.positionScale==='1'?100:1),event:event?cellText(r,event):'',calc:calc?cellText(r,calc):''}];});
    if(['position','positionDesc'].includes(c.sortMode)){if(!position||rows.some(r=>r.position===null))throw Error('Selecione um campo numérico de posição válido para ordenar.');rows.sort((a,b)=>(a.position-b.position)*(c.sortMode==='positionDesc'?-1:1));}else if(c.sortMode==='volume')rows.sort((a,b)=>b.value-a.value);else if(c.sortMode==='volumeAsc')rows.sort((a,b)=>a.value-b.value);else if(c.sortMode==='alphabetical')rows.sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));
    const maximum=rows.reduce((m,r)=>Math.max(m,r.value),0), total=rows.reduce((m,r)=>m+r.value,0);
    return rows.map((r,i)=>({...r,max:maximum>0?r.value/maximum:null,total:total>0?r.value/total:null,top:rows[0].value>0?r.value/rows[0].value:null,previous:i===0?(r.value>0?1:null):rows[i-1].value>0?r.value/rows[i-1].value:null}));
  }
  function render(root,rows,c){
    const totalStages=rows.length;
    if(!totalStages){root.replaceChildren();root.textContent='Sem dados após aplicar os filtros de visualização.';return;}
    const limit=Number(c.maxStages);
    if(c.limitStages) rows=rows.slice(0,Number.isFinite(limit)?Math.max(1,Math.floor(limit)):5);
    root.replaceChildren(); const col=(k)=>getColor(c[k],defaults[k][0]); const num=(k)=>Math.max(options[k].min,Math.min(options[k].max,Number.isFinite(Number(c[k]))?Number(c[k]):defaults[k]));
    const pct=v=>v===null?'—':new Intl.NumberFormat('pt-BR',{style:'percent',maximumFractionDigits:num('decimals')}).format(v);
    const fmt=r=>r.formatted||new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2}).format(r.value);
    Object.assign(root.style,{boxSizing:'border-box',width:'100%',height:'100%',overflowY:c.heightMode==='manual'?'auto':'hidden',overflowX:'hidden',padding:num('padding')+'px',borderRadius:num('radius')+'px',background:col('background'),color:col('textColor'),fontFamily:c.fontFamily+', Arial, sans-serif',border:c.showBorder?'1px solid '+col('borderColor'):'none',boxShadow:c.shadow?'inset 0 0 8px #00000015':'none',display:'flex',flexDirection:'column'});
    if(c.showHeader){const header=el('div',undefined,{marginBottom:'12px',flexShrink:'0'});header.append(el('div',c.title,{fontWeight:'700',fontSize:num('titleSize')+'px'}),el('div',c.subtitle,{fontSize:num('subtitleSize')+'px',color:col('mutedColor'),marginTop:'5px'}));root.append(header);}
    const palette=(c.paletteMode==='custom'&&Array.isArray(c.customPalette)?c.customPalette:palettes[c.paletteMode]||palettes.green).filter(x=>typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x));if(!palette.length)palette.push(...palettes.green);
    // Fit the real tile content box; do not impose a minimum stage height.
    const headerHeight=c.showHeader?(root.firstElementChild?.offsetHeight||num('titleSize')+num('subtitleSize')+8)+12:0;
    const footer=c.showStageCount&&c.limitStages?el('div',`Exibindo ${rows.length} de ${totalStages} etapas (${totalStages-rows.length} omitidas)`,{fontSize:'11px',lineHeight:'16px',marginTop:'6px',color:col('mutedColor'),flexShrink:'0'}):null;
    const available=Math.max(0,(root.clientHeight||root.parentElement?.clientHeight||650)-2*num('padding')-headerHeight-(footer?22:0)-(c.showBorder?2:0));
    const narrow=root.clientWidth<520;
    const auto=c.heightMode!=='manual';
    const gap=auto?Math.min(num('gap'),Math.max(0,Math.floor(available/rows.length/12))):num('gap');
    const weights=rows.map(r=>c.heightDistribution==='proportional'?r.value:c.heightDistribution==='adaptive'?Math.sqrt(r.value):1);
    // Reserve a tiny positive weight for zero-volume stages so they remain represented.
    const maximumWeight=weights.reduce((a,b)=>Math.max(a,b),0);
    const safeWeights=weights.map(w=>maximumWeight>0?Math.max(w,maximumWeight*0.0001):1);
    const weightSum=safeWeights.reduce((a,b)=>a+b,0);
    const budget=auto?Math.max(0,available-gap*(rows.length-1)):num('rowHeight')*rows.length;
    const heights=safeWeights.map(w=>budget*w/weightSum);
    const offsets=[0];heights.forEach(h=>offsets.push(offsets[offsets.length-1]+h));


    const area=el('div',undefined,{display:'flex',flexDirection:'column',flex:'0 0 auto',gap:gap+'px',minWidth:'0'});root.append(area);
    const max=rows.reduce((m,r)=>Math.max(m,r.value),1), min=num('baseWidth');
    const width=i=>c.geometry==='linear'?100-(100-min)*(budget>0?offsets[i]/budget:i/rows.length):Math.max(min,(rows[Math.min(i,rows.length-1)].value/max)*100);
    const left=c.labelPosition==='left'||(c.showInnerValues&&c.valuePosition==='left');
    const right=c.labelPosition==='right'||(c.showInnerValues&&c.valuePosition==='right');
    const labels=left||right;
    rows.forEach((r,i)=>{
      const rowHeight=heights[i];
      const compact=auto&&rowHeight<58;
      const dense=auto&&rowHeight<34;
      const fs=k=>auto&&c.adaptiveLabels&&!c.allowOverlap?Math.min(num(k),Math.max(0,Math.floor(dense?rowHeight*.82:rowHeight*(k==='valueSize'?.52:k==='percentSize'?.30:k==='badgeSize'?.30:.44)))):num(k);
      const line=el('div',undefined,{display:'grid',gridTemplateColumns:[left?'minmax(0,1fr)':null,labels?`${num('funnelWidth')}%`:'1fr',right?'minmax(0,1fr)':null].filter(Boolean).join(' '),alignItems:'stretch',columnGap:narrow?'8px':'18px',rowGap:'0',height:rowHeight+'px',minHeight:rowHeight+'px',flex:'0 0 auto',minWidth:'0'});
      const shape=el('div',undefined,{position:'relative',minHeight:'0',minWidth:'0',display:'flex',alignItems:'center',justifyContent:'center',overflow:'hidden'});
      const graphic=svg('svg',{viewBox:'0 0 100 100',preserveAspectRatio:'none','aria-hidden':'true'});Object.assign(graphic.style,{position:'absolute',inset:'0',width:'100%',height:'100%'});
      const paint=palette[Math.min(palette.length-1,Math.floor(i*palette.length/rows.length))];let fill=paint;
      if(c.gradient){const id='funnel-gradient-'+(++seq);const defs=svg('defs',{}),g=svg('linearGradient',{id,x1:'0%',y1:'0%',x2:'0%',y2:'100%'});g.append(svg('stop',{offset:'0%','stop-color':tint(paint)}),svg('stop',{offset:'100%','stop-color':paint}));defs.append(g);graphic.append(defs);fill='url(#'+id+')';}
      const a=width(i),b=width(i+1);graphic.append(svg('polygon',{points:`${50-a/2},0 ${50+a/2},0 ${50+b/2},100 ${50-b/2},100`,fill}));shape.append(graphic);
      const inner=el('div',undefined,{position:'relative',textAlign:'center',color:col('innerColor'),lineHeight:'1.05',display:dense?'flex':'block',alignItems:'center',gap:'4px',maxWidth:Math.min(a,b)+'%',whiteSpace:'nowrap',overflow:'hidden'});
      const shapeWidth=Math.max(0,root.clientWidth-2*num('padding'))*(labels?num('funnelWidth')/100:1)*Math.min(a,b)/100;
      const percentText=c.percentType==='top'?(r.calc||pct(r.top)):pct(r[c.percentType]??null);
      const deltaBase=r[c.dropBase];const delta=i>0&&deltaBase!=null?deltaBase-1:null;
      const showValue=c.showInnerValues&&c.valuePosition==='inside';
      const showPct=c.showPercent&&c.percentType!=='none'&&c.percentPosition!=='label'&&(c.valuePosition==='inside'||c.valuePosition==='none');
      const volumeText=fmt(r);
      const combined=(dense||c.percentPosition==='inline')&&showValue&&showPct?volumeText+' '+percentText:'';
      const innerSize=(k,t)=>Math.min(fs(k),Math.floor(Math.max(0,shapeWidth-4)/Math.max(1,t.length*.64)));
      const inlineBoth=combined&&innerSize('valueSize',combined)>=10;
      inner.style.display=inlineBoth?'flex':'block'; if(c.percentPosition==='above'&&!dense)inner.style.display='flex',inner.style.flexDirection='column-reverse';
      if(showValue&&innerSize('valueSize',inlineBoth?combined:volumeText)>=9)inner.append(el('div',volumeText,{fontSize:innerSize('valueSize',inlineBoth?combined:volumeText)+'px',fontWeight:c.fontWeight}));
      if(showPct&&(!dense||!showValue||inlineBoth)&&innerSize('percentSize',inlineBoth?combined:percentText)>=8)inner.append(el('div',percentText,{fontSize:innerSize('percentSize',inlineBoth?combined:percentText)+'px',marginTop:compact?'0':'4px'}));shape.append(inner);
      
      if(c.showTooltip)shape.title=`${r.name}\nVolume: ${volumeText}\nRetenção: ${pct(r.top)}\nConversão anterior: ${pct(r.previous)}\nQuebra / aumento: ${pct(delta)}${r.position!==null?'\nPosição: '+r.position+'%':''}${r.event?'\nEvento: '+r.event:''}`;
      const label=el('div',undefined,{display:'flex',flexDirection:dense?'row':'column',justifyContent:dense?(c.labelPosition==='left'?'flex-end':'flex-start'):'center',alignItems:dense?'center':c.labelPosition==='left'?'flex-end':'flex-start',minWidth:'0',minHeight:'0',padding:'0',overflow:'hidden',gap:dense?'6px':'0',lineHeight:'1.05'});
      if(fs('labelSize')>=9&&c.labelPosition!=='none')label.append(el('div',(c.showPosition&&r.position!==null?new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2}).format(r.position)+'% — ':'')+r.name+(c.showComplement&&r.complement?' — '+r.complement:'')+(c.percentPosition==='label'&&c.showPercent&&c.percentType!=='none'?' · '+percentText:''),{fontSize:fs('labelSize')+'px',fontWeight:'700',whiteSpace:'nowrap',maxWidth:'100%',overflow:'hidden',textOverflow:'ellipsis',flexShrink:'1',minWidth:'0'}));
      if(c.showTooltip&&c.tooltipTemplate){const tokens={name:r.name,value:volumeText,percent:percentText,drop:pct(delta),event:r.event,position:r.position??''};shape.title=c.tooltipTemplate.replace(/\{(name|value|percent|drop|event|position)\}/g,(_,k)=>tokens[k]);}
      if(c.showTooltip)label.title=shape.title;
      if(c.colorLabel&&c.labelPosition!=='none')label.append(el('span','●',{color:paint,fontSize:fs('labelSize')+'px'}));
      if(c.allowOverlap){label.style.overflow='visible';label.style.zIndex='1';label.style.position='relative';label.style.minHeight='max-content';} const badges=el('div',undefined,{display:'flex',maxWidth:dense?'55%':'100%',minHeight:'0',overflow:'hidden',flexWrap:'nowrap',gap:compact?'4px':'8px',marginTop:dense?'0':compact?'1px':'5px',flexShrink:dense?'0':'1',justifyContent:c.labelPosition==='left'?'flex-end':'flex-start'});
      const badge=(txt,fg,bg)=>el('span',txt,{fontSize:fs('badgeSize')+'px',background:bg,color:fg,borderRadius:'20px',padding:compact?'0 4px':'2px 7px',lineHeight:'1.15',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'});
      if(fs('badgeSize')>=8&&c.showEvent&&r.event)badges.append(badge((compact?'':'Evento de Performance: ')+r.event,col('eventColor'),col('eventBg')));
      if(fs('badgeSize')>=8&&c.showDrop&&i>0){badges.append(badge(delta===null?'Quebra: —':(delta>0?'+':'')+pct(delta)+' '+(delta>0?'aumento':'quebra'),delta>0?col('gainColor'):col('lossColor'),delta>0?col('eventBg'):col('lossBg')));}
      if(badges.childNodes.length)label.append(badges);
      const external=side=>{const wrap=el('div',undefined,{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:side==='left'?'flex-end':'flex-start',minWidth:'0',minHeight:'0',overflow:c.allowOverlap?'visible':'hidden'});
        if(c.labelPosition===side)wrap.append(label);
        if(c.showInnerValues&&c.valuePosition===side){const v=el('div',volumeText,{fontSize:fs('valueSize')+'px',fontWeight:c.fontWeight,whiteSpace:'nowrap'});const show=c.showPercent&&c.percentType!=='none'&&c.percentPosition!=='label';const p=el('div',percentText,{fontSize:fs('percentSize')+'px'});if(show&&c.percentPosition==='inline'){v.textContent+=' · '+percentText;wrap.append(v);}else if(show&&c.percentPosition==='above')wrap.append(p,v);else{wrap.append(v);if(show)wrap.append(p);}}
        return wrap;};
      if(c.labelPosition==='inside'){Object.assign(label.style,{position:'relative',color:col('innerColor'),maxWidth:Math.min(a,b)+'%',textAlign:'center',alignItems:'center'});shape.style.flexDirection='column';shape.append(label);}
      if(left)line.append(c.labelPosition==='left'&&c.valuePosition!=='left'?label:external('left'));line.append(shape);if(right)line.append(c.labelPosition==='right'&&c.valuePosition!=='right'?label:external('right'));area.append(line);
    });
    if(footer)root.append(footer);
  }
  Object.values(options).forEach((o,i)=>{o.order=i;});
  const states=new WeakMap();
  looker.plugins.visualizations.add({id:'recharts_custom_funnel',label:'Funil Recharts',options,
    create(element){
      states.get(element)?.observer?.disconnect();
      element.replaceChildren();
      element.append(el('div',undefined,{width:'100%',height:'100%',minHeight:'0',minWidth:'0'}));
      const state={registered:false,rows:null,config:null,width:null,height:null};
      states.set(element,state);
      if(typeof ResizeObserver!=='undefined'){
        state.observer=new ResizeObserver(()=>{
          const root=element.firstElementChild;
          if(!root||!state.rows)return;
          const w=element.clientWidth,h=element.clientHeight;
          if(w===state.width&&h===state.height)return;
          state.width=w;state.height=h;
          render(root,state.rows,state.config);
        });
        state.observer.observe(element);
      }
    },
    updateAsync(data,element,config,queryResponse,details,done){
      const root=element.firstElementChild||element;
      const state=states.get(element)||{registered:false};
      state.rows=null;
      try{
        this.clearErrors?.();root.replaceChildren();
        const fields=queryResponse?.fields||{};
        const dims=fields.dimensions||[], metrics=fields.measures?.length?fields.measures:(fields.measure_like||[]);
        const dynamic={...options};
        for(const [key,list,empty] of [['stageField',dims,'Automática'],['volumeField',metrics,'Automática'],['positionField',dims,'Nenhuma'],['complementField',dims,'Nenhuma'],['eventField',dims,'Nenhum']]){
          const choices=[{[empty]:''},...list.map(f=>({[f.label||f.label_short||f.name]:f.name}))];
          dynamic[key]={...options[key],values:choices};
        }
        const signature=JSON.stringify(dynamic);
        if(state.registered!==signature&&typeof this.trigger==='function'){state.registered=signature;this.trigger('registerOptions',dynamic);}
        if(queryResponse?.pivots?.length)throw Error('Pivôs não suportados.');
        if(!data?.length){root.textContent='Sem dados';return;}
        const c={...defaults,...config};
        const rows=prepare(data,queryResponse?.fields||{},c);
        render(root,rows,c);
        state.rows=rows;state.config=c;state.width=element.clientWidth;state.height=element.clientHeight;
      }catch(e){root.textContent='';this.addError?.({title:'Funil de performance',message:e.message});}finally{done();}
    }
  });
})();
