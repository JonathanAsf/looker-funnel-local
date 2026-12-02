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
  text('stageField','Campo da etapa (nome técnico; vazio = primeira dimensão)','Dados');
  text('volumeField','Campo do volume (vazio = primeira medida)','Dados');
  text('positionField','Campo da posição numérica (opcional)','Dados');
  text('eventField','Campo do evento (opcional)','Dados');
  select('positionScale','Escala da posição','Dados','100',{'100':'0 a 100','1':'0 a 1'});
  select('sortMode','Ordenação','Dados','query',{query:'Ordem da consulta',position:'Posição crescente',volume:'Volume decrescente'});
  bool('useTableCalc','Usar primeiro cálculo de tabela para retenção (legado)','Dados',true);
  select('paletteMode','Paleta','Cores','green',{green:'Colmeia',blue:'Ocean Blue',purple:'Purple',gray:'Monocromática',custom:'Personalizada'});
  add('customPalette','Cores personalizadas','Cores','array',palettes.green,{display:'colors'});
  bool('gradient','Gradiente nas etapas','Cores');
  color('background','Fundo','Cores','#FFFFFF'); color('textColor','Texto lateral e título','Cores','#1F2937'); color('innerColor','Valores internos','Cores','#FFFFFF'); color('mutedColor','Subtítulo','Cores','#64748B'); color('eventColor','Texto do evento','Cores','#047857'); color('eventBg','Fundo do evento','Cores','#ECFDF5'); color('lossColor','Texto da quebra','Cores','#B91C1C'); color('lossBg','Fundo da quebra','Cores','#FEE2E2'); color('gainColor','Texto do aumento','Cores','#047857'); color('borderColor','Borda','Cores','#E5E7EB');
  select('fontFamily','Fonte','Tipografia','Arial',{Arial:'Arial',Inter:'Inter',Roboto:'Roboto',Verdana:'Verdana',Georgia:'Georgia'});
  range('titleSize','Tamanho do título','Tipografia',16,10,32);range('subtitleSize','Tamanho do subtítulo','Tipografia',12,9,24);range('valueSize','Tamanho do volume','Tipografia',22,10,48);range('percentSize','Tamanho do percentual','Tipografia',12,8,28);range('labelSize','Tamanho da etapa','Tipografia',14,9,30);range('badgeSize','Tamanho dos selos','Tipografia',11,8,20);
  select('fontWeight','Peso dos valores','Tipografia','700',{'400':'Normal','600':'Semibold','700':'Bold'});
  select('labelPosition','Posição dos rótulos','Layout','right',{right:'Direita',left:'Esquerda',none:'Ocultar'});
  select('geometry','Geometria','Layout','linear',{linear:'Trapézio linear (mockup)',volume:'Proporcional ao volume'});
  range('funnelWidth','Largura do funil (%)','Layout',42,25,75);range('baseWidth','Largura mínima da base (%)','Layout',25,10,90);select('heightMode','Modo de altura','Layout','auto',{auto:'Automático (ajustar ao tile)',manual:'Manual (altura por etapa)'});range('rowHeight','Altura por etapa (manual)','Layout',82,24,160);range('gap','Espaçamento entre etapas','Layout',3,0,20);range('padding','Padding','Layout',20,0,48);range('radius','Arredondamento','Layout',16,0,32);bool('showBorder','Exibir borda','Layout');bool('shadow','Exibir sombra','Layout',false);
  bool('showInnerValues','Exibir volume','Rótulos');bool('showPercent','Exibir percentual','Rótulos');select('percentType','Base da porcentagem','Rótulos','top',{top:'Em relação ao topo',previous:'Em relação à etapa anterior',none:'Ocultar'});bool('showPosition','Exibir posição da etapa','Rótulos');bool('showEvent','Exibir evento','Rótulos');bool('showDrop','Exibir quebra / aumento','Rótulos');bool('showTooltip','Exibir tooltip','Rótulos');range('decimals','Casas decimais do percentual','Rótulos',1,0,3);bool('useLookerFormat','Usar formatação do Looker para volume','Rótulos');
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
    const dims=fields.dimensions||[], measures=fields.measures||[], calcs=fields.table_calculations||[];
    const available=[...dims,...measures,...calcs];
    const resolve=(key,fallback)=>{const name=String(c[key]||'').trim();if(!name)return fallback;if(!available.some(f=>f.name===name))throw Error('Campo não selecionado na consulta: '+name);return name;};
    const stage=resolve('stageField',dims[0]?.name), volume=resolve('volumeField',measures[0]?.name), position=resolve('positionField',null), event=resolve('eventField',null);
    if(!stage||!volume)throw Error('Selecione uma dimensão de etapa e uma medida de volume.');
    const calc=c.useTableCalc?calcs[0]?.name:null;
    const rows=data.map((r,i)=>{const v=number(val(r,volume));if(v===null||v<0)throw Error('Volume nulo, negativo ou inválido na linha '+(i+1)+'.'); const p=position?number(val(r,position)):null;return {name:cellText(r,stage)||'Não identificado',value:v,formatted:c.useLookerFormat?cellText(r,volume):'',position:p===null?null:p*(c.positionScale==='1'?100:1),event:event?cellText(r,event):'',calc:calc?cellText(r,calc):''};});
    if(c.sortMode==='position'){if(!position||rows.some(r=>r.position===null))throw Error('Selecione um campo numérico de posição válido para ordenar.');rows.sort((a,b)=>a.position-b.position);}else if(c.sortMode==='volume')rows.sort((a,b)=>b.value-a.value);
    return rows.map((r,i)=>({...r,top:rows[0].value>0?r.value/rows[0].value:null,previous:i===0?(r.value>0?1:null):rows[i-1].value>0?r.value/rows[i-1].value:null}));
  }
  function render(root,rows,c){
    const totalStages=rows.length;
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
    const labels=c.labelPosition!=='none';
    rows.forEach((r,i)=>{
      const rowHeight=heights[i];
      const compact=auto&&rowHeight<58;
      const dense=auto&&rowHeight<34;
      const fs=k=>auto&&c.adaptiveLabels?Math.min(num(k),Math.max(0,Math.floor(dense?rowHeight*.82:rowHeight*(k==='valueSize'?.52:k==='percentSize'?.30:k==='badgeSize'?.30:.44)))):num(k);
      const line=el('div',undefined,{display:'grid',gridTemplateColumns:!labels?'1fr':c.labelPosition==='left'?`minmax(0,1fr) ${num('funnelWidth')}%`:`${num('funnelWidth')}% minmax(0,1fr)`,alignItems:'stretch',columnGap:narrow?'8px':'18px',rowGap:'0',height:rowHeight+'px',minHeight:rowHeight+'px',flex:'0 0 auto',minWidth:'0'});
      const shape=el('div',undefined,{position:'relative',minHeight:'0',minWidth:'0',display:'flex',alignItems:'center',justifyContent:'center',overflow:'hidden'});
      const graphic=svg('svg',{viewBox:'0 0 100 100',preserveAspectRatio:'none','aria-hidden':'true'});Object.assign(graphic.style,{position:'absolute',inset:'0',width:'100%',height:'100%'});
      const paint=palette[Math.min(palette.length-1,Math.floor(i*palette.length/rows.length))];let fill=paint;
      if(c.gradient){const id='funnel-gradient-'+(++seq);const defs=svg('defs',{}),g=svg('linearGradient',{id,x1:'0%',y1:'0%',x2:'0%',y2:'100%'});g.append(svg('stop',{offset:'0%','stop-color':tint(paint)}),svg('stop',{offset:'100%','stop-color':paint}));defs.append(g);graphic.append(defs);fill='url(#'+id+')';}
      const a=width(i),b=width(i+1);graphic.append(svg('polygon',{points:`${50-a/2},0 ${50+a/2},0 ${50+b/2},100 ${50-b/2},100`,fill}));shape.append(graphic);
      const inner=el('div',undefined,{position:'relative',textAlign:'center',color:col('innerColor'),lineHeight:'1.05',display:dense?'flex':'block',alignItems:'center',gap:'4px',maxWidth:Math.min(a,b)+'%',whiteSpace:'nowrap',overflow:'hidden'});
      const shapeWidth=Math.max(0,root.clientWidth-2*num('padding'))*(labels?num('funnelWidth')/100:1)*Math.min(a,b)/100;
      const percentText=c.percentType==='previous'?pct(r.previous):(r.calc||pct(r.top));
      const showValue=c.showInnerValues;
      const showPct=c.showPercent&&c.percentType!=='none';
      const volumeText=fmt(r);
      const combined=dense&&showValue&&showPct?volumeText+' '+percentText:'';
      const innerSize=(k,t)=>Math.min(fs(k),Math.floor(Math.max(0,shapeWidth-4)/Math.max(1,t.length*.64)));
      const inlineBoth=combined&&innerSize('valueSize',combined)>=10;
      if(showValue&&innerSize('valueSize',inlineBoth?combined:volumeText)>=9)inner.append(el('div',volumeText,{fontSize:innerSize('valueSize',inlineBoth?combined:volumeText)+'px',fontWeight:c.fontWeight}));
      if(showPct&&(!dense||!showValue||inlineBoth)&&innerSize('percentSize',inlineBoth?combined:percentText)>=8)inner.append(el('div',percentText,{fontSize:innerSize('percentSize',inlineBoth?combined:percentText)+'px',marginTop:compact?'0':'4px'}));shape.append(inner);
      const delta=i>0&&r.previous!==null?r.previous-1:null;
      if(c.showTooltip)shape.title=`${r.name}\nVolume: ${volumeText}\nRetenção: ${pct(r.top)}\nConversão anterior: ${pct(r.previous)}\nQuebra / aumento: ${pct(delta)}${r.position!==null?'\nPosição: '+r.position+'%':''}${r.event?'\nEvento: '+r.event:''}`;
      const label=el('div',undefined,{display:'flex',flexDirection:dense?'row':'column',justifyContent:dense?(c.labelPosition==='left'?'flex-end':'flex-start'):'center',alignItems:dense?'center':c.labelPosition==='left'?'flex-end':'flex-start',minWidth:'0',minHeight:'0',padding:'0',overflow:'hidden',gap:dense?'6px':'0',lineHeight:'1.05'});
      if(fs('labelSize')>=9)label.append(el('div',(c.showPosition&&r.position!==null?new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2}).format(r.position)+'% — ':'')+r.name,{fontSize:fs('labelSize')+'px',fontWeight:'700',whiteSpace:'nowrap',maxWidth:'100%',overflow:'hidden',textOverflow:'ellipsis',flexShrink:'1',minWidth:'0'}));
      label.title=c.showTooltip?shape.title:r.name+(r.event?' — '+r.event:''); const badges=el('div',undefined,{display:'flex',maxWidth:dense?'55%':'100%',minHeight:'0',overflow:'hidden',flexWrap:'nowrap',gap:compact?'4px':'8px',marginTop:dense?'0':compact?'1px':'5px',flexShrink:dense?'0':'1',justifyContent:c.labelPosition==='left'?'flex-end':'flex-start'});
      const badge=(txt,fg,bg)=>el('span',txt,{fontSize:fs('badgeSize')+'px',background:bg,color:fg,borderRadius:'20px',padding:compact?'0 4px':'2px 7px',lineHeight:'1.15',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'});
      if(fs('badgeSize')>=8&&c.showEvent&&r.event)badges.append(badge((compact?'':'Evento de Performance: ')+r.event,col('eventColor'),col('eventBg')));
      if(fs('badgeSize')>=8&&c.showDrop&&i>0){const delta=r.previous===null?null:r.previous-1;badges.append(badge(delta===null?'Quebra: —':(delta>0?'+':'')+pct(delta)+' '+(delta>0?'aumento':'quebra'),delta>0?col('gainColor'):col('lossColor'),delta>0?col('eventBg'):col('lossBg')));}
      if(badges.childNodes.length)label.append(badges);
      if(labels&&c.labelPosition==='left')line.append(label,shape);else {line.append(shape);if(labels)line.append(label);}area.append(line);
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
        if(!state.registered&&typeof this.trigger==='function'){
          state.registered=true;
          this.trigger('registerOptions',options);
        }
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
