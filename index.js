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
  select('paletteMode','Paleta','Cores','green',{green:'Emerald',blue:'Ocean Blue',purple:'Purple',gray:'Monocromática',custom:'Personalizada'});
  add('customPalette','Cores personalizadas','Cores','array',palettes.green,{display:'colors'});
  bool('gradient','Gradiente nas etapas','Cores');
  color('background','Fundo','Cores','#FFFFFF'); color('textColor','Texto lateral e título','Cores','#1F2937'); color('innerColor','Valores internos','Cores','#FFFFFF'); color('mutedColor','Subtítulo','Cores','#64748B'); color('eventColor','Texto do evento','Cores','#047857'); color('eventBg','Fundo do evento','Cores','#ECFDF5'); color('lossColor','Texto da quebra','Cores','#B91C1C'); color('lossBg','Fundo da quebra','Cores','#FEE2E2'); color('gainColor','Texto do aumento','Cores','#047857'); color('borderColor','Borda','Cores','#E5E7EB');
  select('fontFamily','Fonte','Tipografia','Arial',{Arial:'Arial',Inter:'Inter',Roboto:'Roboto',Verdana:'Verdana',Georgia:'Georgia'});
  range('titleSize','Tamanho do título','Tipografia',16,8,40);range('subtitleSize','Tamanho do subtítulo','Tipografia',12,9,24);range('valueSize','Tamanho do volume','Tipografia',22,8,80);range('percentSize','Tamanho do percentual','Tipografia',12,8,40);range('labelSize','Tamanho da etapa','Tipografia',14,8,48);range('badgeSize','Tamanho dos selos','Tipografia',11,8,40);
  select('fontWeight','Espessura do valor absoluto','Tipografia','700',{'400':'Normal','500':'Medium','600':'Semibold','700':'Negrito'});
  select('fontMode','Ajuste do tamanho das fontes','Tipografia','legacy',{legacy:'Padrão anterior',fixed:'Fixo — respeitar tamanhos',adaptive:'Adaptativo — reduzir se necessário',auto:'Automático — ajustar ao tile'});
  range('minFontSize','Tamanho mínimo de fonte no ajuste (px)','Tipografia',8,8,24);
  range('eventSize','Tamanho do selo de evento (0 = tamanho dos selos)','Tipografia',0,0,40);
  range('dropSize','Tamanho do selo de quebra (0 = tamanho dos selos)','Tipografia',0,0,40);
  range('stageCountSize','Tamanho do contador de etapas (px)','Tipografia',11,8,32);
  select('titleWeight','Espessura do título','Tipografia','700',{'400':'Normal','500':'Medium','600':'Semibold','700':'Negrito'});
  select('labelWeight','Espessura do nome da etapa','Tipografia','700',{'400':'Normal','500':'Medium','600':'Semibold','700':'Negrito'});
  select('percentWeight','Espessura do percentual','Tipografia','400',{'400':'Normal','500':'Medium','600':'Semibold','700':'Negrito'});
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
  select('labelStrategy','Estratégia dos identificadores','Identificadores','smart',{smart:'Inteligente',all:'Todos',manual:'Manual'});
  select('labelPriority','Prioridade dos identificadores','Identificadores','volume',{volume:'Maior volume',query:'Ordem da consulta',position:'Maior posição (Lead Score)'});
  add('maxLabels','Máximo de identificadores (manual; 0 = sem limite)','Identificadores','number',12);
  range('labelGap','Distância mínima entre identificadores','Identificadores',6,0,30);
  bool('repositionLabels','Reposicionar identificadores','Identificadores');
  bool('showConnectors','Exibir linhas conectoras','Identificadores');
  color('connectorColor','Cor das linhas','Identificadores','#94A3B8');
  add('connectorWidth','Espessura das linhas','Identificadores','number',1);
  select('connectorStyle','Estilo das linhas','Identificadores','solid',{solid:'Contínua',dashed:'Tracejada'});
  select('labelWrap','Ajuste de texto','Identificadores','truncate',{truncate:'Truncamento',wrap:'Quebra de linha'});
  bool('preserveEndpoints','Priorizar primeira e última etapa','Identificadores',false);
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
    const fixed=c.fontMode==='fixed';
    const legacy=c.fontMode==='legacy';
    const fontScale=c.fontMode==='auto'?Math.max(.7,Math.min(1.5,(root.clientWidth||900)/900)):1;
    const font=k=>Math.max(1,Math.round((num(k)||num('badgeSize'))*fontScale));
    const minValue=legacy?9:Math.min(font('valueSize'),num('minFontSize'));
    const minPercent=legacy?8:Math.min(font('percentSize'),num('minFontSize'));
    const pct=v=>v===null?'—':new Intl.NumberFormat('pt-BR',{style:'percent',maximumFractionDigits:num('decimals')}).format(v);
    const fmt=r=>r.formatted||new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2}).format(r.value);
    Object.assign(root.style,{boxSizing:'border-box',width:'100%',height:'100%',minWidth:'0',minHeight:'0',position:'absolute',inset:'0',overflowY:c.heightMode==='manual'?'auto':'hidden',overflowX:'hidden',padding:num('padding')+'px',borderRadius:num('radius')+'px',background:col('background'),color:col('textColor'),fontFamily:c.fontFamily+', Arial, sans-serif',border:c.showBorder?'1px solid '+col('borderColor'):'none',boxShadow:c.shadow?'inset 0 0 8px #00000015':'none',display:'flex',flexDirection:'column'});
    if(c.showHeader){const header=el('div',undefined,{marginBottom:'12px',flexShrink:'0'});header.append(el('div',c.title,{fontWeight:c.titleWeight,fontSize:font('titleSize')+'px'}),el('div',c.subtitle,{fontSize:font('subtitleSize')+'px',color:col('mutedColor'),marginTop:'5px'}));root.append(header);}
    const palette=(c.paletteMode==='custom'&&Array.isArray(c.customPalette)?c.customPalette:palettes[c.paletteMode]||palettes.green).filter(x=>typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x));if(!palette.length)palette.push(...palettes.green);
    // Fit the real tile content box; do not impose a minimum stage height.
    const headerHeight=c.showHeader?(root.firstElementChild?.offsetHeight||font('titleSize')+font('subtitleSize')+8)+12:0;
    const footer=c.showStageCount&&c.limitStages?el('div',`Exibindo ${rows.length} de ${totalStages} etapas (${totalStages-rows.length} omitidas)`,{fontSize:font('stageCountSize')+'px',lineHeight:Math.ceil(font('stageCountSize')*1.45)+'px',marginTop:'6px',color:col('mutedColor'),flexShrink:'0'}):null;
    const available=Math.max(0,(root.clientHeight||root.parentElement?.clientHeight||650)-2*num('padding')-headerHeight-(footer?Math.ceil(font('stageCountSize')*1.45)+6:0)-(c.showBorder?2:0));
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


    const area=el('div',undefined,{position:'relative',display:'flex',flexDirection:'column',flex:'0 0 auto',gap:gap+'px',minWidth:'0',overflow:auto?'hidden':'visible'});root.append(area);
    const max=rows.reduce((m,r)=>Math.max(m,r.value),1), min=num('baseWidth');
    const width=i=>c.geometry==='linear'?100-(100-min)*(budget>0?offsets[i]/budget:i/rows.length):Math.max(min,(rows[Math.min(i,rows.length-1)].value/max)*100);
    const left=c.labelPosition==='left'||(c.showInnerValues&&c.valuePosition==='left');
    const right=c.labelPosition==='right'||(c.showInnerValues&&c.valuePosition==='right');
    const labels=left||right;
    const smart=auto&&labels&&c.labelStrategy!=='all'&&!c.allowOverlap;
    const candidates=[];
    const plotHeight=budget+gap*(rows.length-1);
    const horizontalGap=narrow?8:18;
    const contentWidth=Math.max(0,root.clientWidth-2*num('padding')-(c.showBorder?2:0));
    const funnelPixels=labels?contentWidth*num('funnelWidth')/100:contentWidth;
    const sidePixels=Math.max(0,(contentWidth-funnelPixels-horizontalGap*(Number(left)+Number(right)))/Math.max(1,Number(left)+Number(right)));
    const measuredText=(text,size,weight='400')=>{try{const ctx=document.createElement('canvas').getContext('2d');ctx.font=`${weight} ${size}px ${c.fontFamily}, Arial, sans-serif`;return ctx.measureText(text).width;}catch{return String(text).length*size*.64;}};
    rows.forEach((r,i)=>{
      const rowHeight=heights[i];
      const compact=auto&&rowHeight<58;
      const dense=auto&&rowHeight<34;
      const fs=k=>!fixed&&auto&&(legacy?c.adaptiveLabels:true)&&!c.allowOverlap?Math.min(font(k),Math.max(0,Math.floor(dense?rowHeight*.82:rowHeight*(k==='valueSize'?.52:k==='percentSize'?.30:['badgeSize','eventSize','dropSize'].includes(k)?.30:.44)))):font(k);
      const line=el('div',undefined,{position:'relative',display:'grid',gridTemplateRows:'minmax(0,1fr)',gridTemplateColumns:[left?'minmax(0,1fr)':null,labels?`${num('funnelWidth')}%`:'1fr',right?'minmax(0,1fr)':null].filter(Boolean).join(' '),alignItems:'stretch',columnGap:narrow?'8px':'18px',rowGap:'0',height:rowHeight+'px',minHeight:rowHeight+'px',flex:'0 0 auto',minWidth:'0'});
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
      const showPct=c.showPercent&&c.percentType!=='none'&&(c.percentPosition!=='label'||c.labelPosition==='none'||c.valuePosition==='inside')&&(c.valuePosition==='inside'||c.valuePosition==='none');
      const volumeText=fmt(r);
      // Volume and percentage are an atomic pair whenever both are enabled.
      const pair=showValue&&showPct;
      let innerPercent=null;
      const fitWidth=Math.max(0,shapeWidth-6);
      const valueFont=fixed?font('valueSize'):Math.min(font('valueSize'),Math.floor(rowHeight/1.15));
      const percentFont=fixed?font('percentSize'):Math.min(font('percentSize'),Math.floor(rowHeight/1.15));
      let vf=valueFont,pf=percentFont;
      let inline=dense||c.percentPosition==='inline';
      const fits=(sideBySide,v,p)=>sideBySide?Math.max(v,p)*1.15<=rowHeight&&measuredText(volumeText,v,c.fontWeight)+measuredText(percentText,p)+4<=fitWidth:(v+p)*1.15+2<=rowHeight&&Math.max(measuredText(volumeText,v,c.fontWeight),measuredText(percentText,p))<=fitWidth;
      let pairFits=false;
      if(pair){
        for(const mode of [inline,!inline]){let v=valueFont,p=percentFont;while(v>=minValue&&p>=minPercent){if(fits(mode,v,p)){vf=v;pf=p;inline=mode;pairFits=true;break;}if(fixed)break;if(v/Math.max(1,p)>font('valueSize')/font('percentSize'))v--;else if(p>minPercent)p--;else v--; }if(pairFits)break;}
        if(pairFits){inner.style.display='flex';inner.style.flexDirection=inline?'row':c.percentPosition==='above'?'column-reverse':'column';inner.style.gap=inline?'4px':'2px';innerPercent=el('div',percentText,{fontSize:pf+'px',fontWeight:c.percentWeight});inner.append(el('div',volumeText,{fontSize:vf+'px',fontWeight:c.fontWeight}),innerPercent);}
      }else{
        const fitSingle=(key,t)=>fixed?(font(key)*1.15<=rowHeight&&measuredText(t,font(key))<=fitWidth?font(key):0):Math.min(fs(key),Math.floor(fitWidth/Math.max(1,measuredText(t,1))));
        if(showValue&&fitSingle('valueSize',volumeText)>=minValue)inner.append(el('div',volumeText,{fontSize:fitSingle('valueSize',volumeText)+'px',fontWeight:c.fontWeight}));
        if(showPct&&fitSingle('percentSize',percentText)>=minPercent)inner.append(el('div',percentText,{fontSize:fitSingle('percentSize',percentText)+'px',fontWeight:c.percentWeight}));
      }
      const fallbackPair=pair&&!pairFits&&smart;
      shape.append(inner);
      shape.setAttribute('aria-label',`${r.name}: ${volumeText}, ${percentText}`);
      shape.setAttribute('data-stage-index',i);
      if(c.showTooltip)shape.setAttribute('tabindex','0');
      if(c.showTooltip)shape.title=`${r.name}\nVolume: ${volumeText}\nPercentual selecionado: ${percentText}\nRetenção: ${pct(r.top)}\nConversão anterior: ${pct(r.previous)}\nQuebra / aumento: ${pct(delta)}${r.position!==null?'\nPosição: '+r.position+'%':''}${r.event?'\nEvento: '+r.event:''}`;
      const labelFs=k=>smart&&c.labelPosition!=='inside'?font(k):fs(k);
      const labelDense=!smart&&dense;
      const label=el('div',undefined,{display:'flex',flexDirection:labelDense?'row':'column',justifyContent:labelDense?(c.labelPosition==='left'?'flex-end':'flex-start'):'center',alignItems:labelDense?'center':c.labelPosition==='left'?'flex-end':'flex-start',minWidth:'0',maxWidth:'100%',minHeight:'0',padding:'0',overflow:'hidden',gap:labelDense?'6px':'0',lineHeight:'1.05'});
      if(labelFs('labelSize')>=9&&c.labelPosition!=='none')label.append(el('div',(c.showPosition&&r.position!==null?new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2}).format(r.position)+'% — ':'')+r.name+(c.showComplement&&r.complement?' — '+r.complement:''),{fontSize:labelFs('labelSize')+'px',fontWeight:c.labelWeight,whiteSpace:smart&&c.labelWrap==='wrap'?'normal':'nowrap',overflowWrap:'anywhere',maxWidth:'100%',overflow:'hidden',textOverflow:'ellipsis',flexShrink:'0',minWidth:'0'}));
      const separatePct=c.percentPosition==='label'&&c.showPercent&&c.percentType!=='none'&&c.labelPosition!=='none'&&labelFs('labelSize')>=9;
      if(separatePct)label.append(el('div',percentText,{fontSize:labelFs('percentSize')+'px',fontWeight:c.percentWeight,whiteSpace:'nowrap',flexShrink:'0'}));
      if(c.showTooltip&&c.tooltipTemplate){const tokens={name:r.name,value:volumeText,percent:percentText,drop:pct(delta),event:r.event,position:r.position??''};shape.title=c.tooltipTemplate.replace(/\{(name|value|percent|drop|event|position)\}/g,(_,k)=>tokens[k]);}
      if(c.showTooltip)label.title=shape.title;
      if(c.colorLabel&&c.labelPosition!=='none')label.append(el('span','●',{color:paint,fontSize:labelFs('labelSize')+'px'}));
      if(c.allowOverlap){label.style.overflow='visible';label.style.zIndex='1';label.style.position='relative';label.style.minHeight='max-content';} const badges=el('div',undefined,{display:'flex',maxWidth:labelDense?'55%':'100%',minHeight:'0',overflow:'hidden',flexWrap:smart?'wrap':'nowrap',gap:compact?'4px':'8px',marginTop:labelDense?'0':compact?'1px':'5px',flexShrink:labelDense?'0':'1',justifyContent:c.labelPosition==='left'?'flex-end':'flex-start'});
      const badge=(txt,fg,bg,key)=>el('span',txt,{fontSize:labelFs(key)+'px',background:bg,color:fg,borderRadius:'20px',padding:compact?'0 4px':'2px 7px',lineHeight:'1.15',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'});
      if(labelFs('eventSize')>=8&&c.showEvent&&r.event)badges.append(badge((compact&&!smart?'':'Evento de Performance: ')+r.event,col('eventColor'),col('eventBg'),'eventSize'));
      if(labelFs('dropSize')>=8&&c.showDrop&&i>0){badges.append(badge(delta===null?'Quebra: —':(delta>0?'+':'')+pct(delta)+' '+(delta>0?'aumento':'quebra'),delta>0?col('gainColor'):col('lossColor'),delta>0?col('eventBg'):col('lossBg'),'dropSize'));}
      if(badges.childNodes.length)label.append(badges);
      const fallbackSide=c.labelPosition==='left'||c.labelPosition==='right'?c.labelPosition:left?'left':'right';
      const external=side=>{const wrap=el('div',undefined,{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:side==='left'?'flex-end':'flex-start',minWidth:'0',minHeight:'0',overflow:c.allowOverlap?'visible':'hidden'});
        if(c.labelPosition===side)wrap.append(label);
        if(c.showInnerValues&&c.valuePosition===side){const v=el('div',volumeText,{fontSize:labelFs('valueSize')+'px',fontWeight:c.fontWeight,whiteSpace:'normal',overflowWrap:'anywhere'});const show=c.showPercent&&c.percentType!=='none'&&(!separatePct||c.percentPosition!=='label'||!smart);const p=el('div',percentText,{fontSize:labelFs('percentSize')+'px',fontWeight:c.percentWeight});if(show&&(c.percentPosition==='inline'||(!smart&&rowHeight<(labelFs('valueSize')+labelFs('percentSize'))*1.2+2))){v.textContent+=' · '+percentText;wrap.append(v);}else if(show&&c.percentPosition==='above')wrap.append(p,v);else{wrap.append(v);if(show)wrap.append(p);}}
        if(fallbackPair&&side===fallbackSide)wrap.append(el('div',volumeText+' · '+percentText,{fontSize:font('labelSize')+'px',fontWeight:c.fontWeight,whiteSpace:'normal',overflowWrap:'anywhere',maxWidth:'100%'}));
        return wrap;};
      if(c.labelPosition==='inside'){Object.assign(label.style,{position:'relative',color:col('innerColor'),maxWidth:Math.min(a,b)+'%',textAlign:'center',alignItems:'center'});shape.style.flexDirection='column';shape.append(label);}
      const sides=[];
      if(left){const e=smart||c.valuePosition==='left'?external('left'):label;line.append(e);sides.push({side:'left',node:e});}line.append(shape);
      if(right){const e=smart||c.valuePosition==='right'?external('right'):label;line.append(e);sides.push({side:'right',node:e});}area.append(line);
      if(smart){
        // Keep lateral labels out of the segment-height constraint; measure their natural block height.
        for(const {node} of sides){Object.assign(node.style,{alignSelf:'start',height:'auto',maxHeight:'none',width:'100%',boxSizing:'border-box',overflow:'visible',position:'relative',zIndex:'1',lineHeight:'1.2'});}
        const fallbackHeight=font('labelSize')*1.25+(c.showDrop&&i>0||c.showEvent&&r.event?Math.max(font('eventSize'),font('dropSize'))*1.3+5:0)+(fallbackPair?font('labelSize')*1.25:0)+(c.showInnerValues&&['left','right'].includes(c.valuePosition)?font('valueSize')*1.2+font('percentSize')*1.2:0);
        const measured=Math.max(...sides.map(({node})=>node.offsetHeight||node.scrollHeight||0));
        candidates.push({i,r,line,sides,innerPercent,separatePct,center:offsets[i]+gap*i+rowHeight/2,height:Math.max(1,Math.ceil(measured||fallbackHeight)),edge:width(i)/2+width(i+1)/2});
      }

    });
    if(smart&&candidates.length){
      const spacing=num('labelGap');
      const priority=[...candidates].sort((a,b)=>{
        const endpoint=x=>c.preserveEndpoints&&(x.i===0||x.i===rows.length-1)?1:0;
        return endpoint(b)-endpoint(a)||(c.labelPriority==='query'?a.i-b.i:c.labelPriority==='position'?(b.r.position??-Infinity)-(a.r.position??-Infinity):b.r.value-a.r.value)||a.i-b.i;
      });
      const requested=Number(c.maxLabels);
      const maxLabels=c.labelStrategy==='manual'&&Number.isFinite(requested)&&requested>0?Math.floor(requested):candidates.length;
      let used=0;const chosen=[];
      for(const item of priority){if(chosen.length>=maxLabels)break;if(used+item.height+(chosen.length?spacing:0)>plotHeight)continue;chosen.push(item);used+=item.height+(chosen.length>1?spacing:0);}
      chosen.sort((a,b)=>a.i-b.i);
      const accepted=[];
      if(c.repositionLabels){
        let cursor=0;for(const item of chosen){item.y=Math.max(item.center-item.height/2,cursor);cursor=item.y+item.height+spacing;}
        cursor=plotHeight;for(let j=chosen.length-1;j>=0;j--){const item=chosen[j];item.y=Math.min(item.y,cursor-item.height);cursor=item.y-spacing;}accepted.push(...chosen);
      }else{
        for(const item of priority){if(!chosen.includes(item))continue;item.y=item.center-item.height/2;if(item.y<0||item.y+item.height>plotHeight||accepted.some(x=>item.y<x.y+x.height+spacing&&item.y+item.height+spacing>x.y))continue;accepted.push(item);}
      }
      const selected=new Set(accepted.map(x=>x.i));
      // A single, clipped overlay for connectors, outside the row grid layout.
      const connector=svg('svg',{viewBox:`0 0 ${Math.max(1,contentWidth)} ${Math.max(1,plotHeight)}`,'aria-hidden':'true','data-funnel-connectors':'true',preserveAspectRatio:'none'});
      Object.assign(connector.style,{position:'absolute',inset:'0',width:'100%',height:plotHeight+'px',pointerEvents:'none',overflow:'hidden'});

      for(const item of candidates){
        if(!selected.has(item.i)){for(const {node} of item.sides)Object.assign(node.style,{visibility:'hidden',height:'0px',overflow:'hidden'});continue;}
        if(item.separatePct&&item.innerPercent&&['left','right'].includes(c.labelPosition))item.innerPercent.style.display='none';
        const dy=item.y+item.height/2-item.center;
        for(const {side,node} of item.sides){
          node.style.transform=`translateY(${item.y-offsets[item.i]-gap*item.i}px)`;node.style.height=item.height+'px';node.style.justifyContent='center';
          if(!c.showConnectors||Math.abs(dy)<2)continue;
          const w=contentWidth, shapeStart=left?sidePixels+horizontalGap:0;
          const half=funnelPixels*item.edge/200;
          const x1=shapeStart+funnelPixels/2+(side==='left'?-half:half);
          const x2=side==='left'?Math.max(0,shapeStart-horizontalGap):Math.min(w,shapeStart+funnelPixels+horizontalGap);
          const path=svg('path',{d:`M${x1} ${item.center} L${x2} ${item.y+item.height/2}`,fill:'none',stroke:col('connectorColor'),'stroke-width':Math.max(.25,Math.min(5,Number(c.connectorWidth)||1)),'stroke-dasharray':c.connectorStyle==='dashed'?'4 3':'none'});
          connector.append(path);
        }
      }
      if(connector.childNodes.length)area.append(connector);
    }
    if(footer)root.append(footer);
  }
  Object.values(options).forEach((o,i)=>{o.order=i;});
  const states=new WeakMap();
  function initialize(element){
    const old=states.get(element);
    if(old){old.active=false;old.observer?.disconnect();}
    if(typeof getComputedStyle!=='function'||getComputedStyle(element).position==='static')element.style.position='relative';
    element.style.overflow='hidden';
    const root=el('div',undefined,{width:'100%',height:'100%',minHeight:'0',minWidth:'0',position:'absolute',inset:'0',overflow:'hidden',boxSizing:'border-box'});
    root.setAttribute('data-funnel-root','true');
    element.replaceChildren(root);
    // append fallback for DOM implementations without replaceChildren arguments.
    if(!Array.from(element.childNodes).includes(root))element.append(root);
    const state={root,active:true,registered:false,rows:null,config:null,width:null,height:null,rendering:false,revision:0};
    states.set(element,state);
    if(typeof ResizeObserver!=='undefined'){
      state.observer=new ResizeObserver(()=>{
        if(!state.active||states.get(element)!==state||state.rendering||!state.rows||!Array.from(element.childNodes).includes(root))return;
        const w=element.clientWidth,h=element.clientHeight;
        if(w<=0||h<=0||(w===state.width&&h===state.height))return;
        state.width=w;state.height=h;state.rendering=true;
        try{render(root,state.rows,state.config);}catch(e){state.width=null;state.height=null;root.replaceChildren();root.textContent='Funil de performance: '+(e.message||String(e));state.context?.addError?.({title:'Funil de performance',message:e.message||String(e)});}finally{state.rendering=false;}
      });
      state.observer.observe(element);
    }
    return state;
  }
  looker.plugins.visualizations.add({id:'recharts_custom_funnel',label:'Funil Recharts',options,
    create(element){initialize(element);},
    updateAsync(data,element,config,queryResponse,details,done){
      const state=states.get(element)||initialize(element);
      const root=state.root;
      const revision=++state.revision;
      state.rows=null;state.context=this;
      try{
        this.clearErrors?.();
        if(!Array.from(element.childNodes).includes(root))element.replaceChildren(root);
        root.replaceChildren();
        const fields=queryResponse?.fields||{};
        const dims=fields.dimensions||[], metrics=fields.measures?.length?fields.measures:(fields.measure_like||[]);
        const dynamic={...options};
        for(const [key,list,empty] of [['stageField',dims,'Automática'],['volumeField',metrics,'Automática'],['positionField',dims,'Nenhuma'],['complementField',dims,'Nenhuma'],['eventField',dims,'Nenhum']]){
          const choices=[{[empty]:''},...list.map(f=>({[f.label||f.label_short||f.name]:f.name}))];
          dynamic[key]={...options[key],values:choices};
        }
        const signature=JSON.stringify(dynamic);
        if(state.registered!==signature&&typeof this.trigger==='function'){state.registered=signature;this.trigger('registerOptions',dynamic);}
        if(!state.active||states.get(element)!==state||revision!==state.revision)return;
        if(queryResponse?.pivots?.length)throw Error('Pivôs não suportados.');
        if(!data?.length){root.textContent='Sem dados';return;}
        const c={...defaults,...Object.fromEntries(Object.entries(config||{}).filter(([,v])=>v!==null&&v!==undefined))};
        if(!['legacy','fixed','adaptive','auto'].includes(c.fontMode))c.fontMode='legacy';
        const rows=prepare(data,queryResponse?.fields||{},c);
        state.rendering=true;
        render(root,rows,c);
        state.rows=rows;state.config=c;state.width=element.clientWidth;state.height=element.clientHeight;
      }catch(e){if(revision===state.revision){root.replaceChildren();root.textContent='Funil de performance: '+(e.message||String(e));this.addError?.({title:'Funil de performance',message:e.message||String(e)});}}finally{if(revision===state.revision)state.rendering=false;done();}
    }
  });
})();
