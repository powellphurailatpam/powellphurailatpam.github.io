'use strict';
const fmt = n => n.toLocaleString('en-US',{maximumFractionDigits:2});
const cash = n => (n <= -.005 ? '-' : '') + '$' + fmt(Math.abs(n));
const signed = n => (n >= .005 ? '+' : '') + cash(n);

function estimate({team,seat,rate,volume,saved,review,setup,upkeep,share}) {
  const minutes = saved - review;
  const perTask = minutes * (minutes > 0 ? share / 100 : 1) / 60;
  const hours = volume * perTask;
  const value = hours * rate;
  const cost = team * seat + upkeep + setup / 12;
  const net = value - cost;
  const threshold = cost / (perTask * rate);
  const tasks = !cost ? 0 : perTask * rate <= 0 ? null :
    Math.ceil(threshold - Number.EPSILON * threshold * 3);
  const roi = cost ? net / cost * 100 : null;
  return {net, cost, hours, value, tasks, roi};
}

function duration(hours) {
  const h = Math.abs(hours);
  if (h === 0) return '0 min';
  if (h < 1/60) return (h*3600 < 0.01 ? '<0.01' : fmt(h*3600))+' sec';
  return h < 1 ? fmt(h*60)+' min' : fmt(h)+' h';
}

function breakdown(r) {
  return [
    [r.hours < 0 ? 'Extra time required' : 'Usable time', duration(r.hours)],
    ['Productivity value', cash(r.value)],
    ['Monthly cost', cash(r.cost)],
    ['Break-even per month', r.tasks === null ? 'Unreachable' : fmt(r.tasks)+(r.tasks===1?' task':' tasks')],
    ['First-year cost', cash(12*r.cost)],
    ['First-year net value', signed(12*r.net)],
    ['ROI (month / year)', r.roi === null ? 'N/A' : fmt(r.roi)+'%']
  ];
}

// ASCII only. PDF cross-reference offsets below are byte positions.
function summaryPDF(r, inputs) {
  let stream='0.98 0.97 0.93 rg 0 0 595 842 re f\n0.07 0.25 0.24 rg 0 680 595 162 re f\n';
  function write(x,y,size,s,font='F1') {
    const safe=String(s).replace(/[^ -~]/g,' ').replace(/[()\\]/g,'\\$&');
    stream+='BT /'+font+' '+size+' Tf '+x+' '+y+' Td ('+safe+') Tj ET\n';
  }
  stream+='1 0.98 0.94 rg\n';
  write(42,801,12,'POWELL PHURAILATPAM     /     BUSINESS TOOLS');
  write(42,751,30,'AI Adoption Cost Calculator','F2');
  write(42,710,16,'Monthly net value    '+signed(r.net));
  stream+='0.07 0.25 0.24 rg\n';
  function table(y,title,rows) {
    write(42,y,19,title,'F2');
    for (const [key,val] of rows) {
      y-=25;
      write(42,y,12,key);
      write(316,y,12,val);
    }
  }
  table(641,'Estimated results in USD',breakdown(r));
  table(419,'Your assumptions',inputs);
  write(42,144,11,'Setup is spread over 12 months. First-year estimates assume constant monthly activity.');
  write(42,125,11,'Productivity value estimates staff capacity and may not translate into cash savings.');
  write(42,106,11,'ROI equals net value divided by cost. With no costs, ROI is undefined.');
  write(42,54,12,'powellphurailatpam.github.io/tools/ai-adoption-cost-calculator/');
  const objects=[
    '/Type /Catalog /Pages 2 0 R',
    '/Type /Pages /Kids [3 0 R] /Count 1',
    '/Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R',
    '/Type /Font /Subtype /Type1 /BaseFont /Helvetica',
    '/Type /Font /Subtype /Type1 /BaseFont /Times-Bold',
    '/Length '+stream.length+' >>\nstream\n'+stream+'endstream'
  ];
  let pdf='%PDF-1.4\n',ref='xref\n0 7\n0000000000 65535 f \n';
  objects.forEach((o,i)=>{
    ref+=String(pdf.length).padStart(10,'0')+' 00000 n \n';
    pdf+=(i+1)+' 0 obj\n<< '+o+(i===5?'':' >>')+'\nendobj\n';
  });
  return pdf+ref+'trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF\n';
}

const byId = id => document.getElementById(id);
const form = byId('inputs');
const download = byId('download');
const fields = Array.from(form.querySelectorAll('input'));
function update() {
  byId('percent').textContent=byId('share').value+'%';
  const invalid=fields.find(field=>!field.validity.valid);
  download.disabled=!!invalid;
  byId('details').replaceChildren();
  byId('compare').hidden=!!invalid;
  if (invalid) {
    byId('net').textContent='—';
    byId('message').textContent=invalid.labels[0].firstElementChild.textContent+'. '+invalid.validationMessage;
    return;
  }
  const r=estimate(Object.fromEntries(fields.map(field=>[field.name,field.valueAsNumber])));
  const total=signed(r.net);
  byId('net').textContent=total;
  byId('net').classList.toggle('long',total.length>9);
  byId('message').textContent='Estimated value of staff time after costs';
  for (const [label,value] of breakdown(r)) {
    const row=document.createElement('div');
    for (const [tag,text] of [['dt',label],['dd',value]]) {
      const el=document.createElement(tag);
      el.textContent=text;
      row.append(el);
    }
    byId('details').append(row);
  }
  const scale=Math.max(Math.abs(r.value),r.cost,1);
  for(const [name,num] of [['value',r.value],['cost',r.cost]]){
    byId(name+'Label').textContent=cash(num);
    byId(name+'Bar').style.width=(100*Math.abs(num)/scale)+'%';
  }
  byId('valueName').textContent=r.value<0?'Extra work':'Productivity value';
  return r;
}
form.addEventListener('input',update);
form.addEventListener('reset',()=>requestAnimationFrame(update));
download.addEventListener('click',()=>{
  const r=update();
  if (!r) return;
  const inputs=fields.map(field=>{
    if(field.name==='share') return ['Share of saved time put to use',field.value+'%'];
    const label=field.labels[0].firstElementChild.textContent;
    const unit=field.parentElement.textContent.trim();
    const n=field.valueAsNumber;
    return [label,unit==='$'?cash(n):fmt(n)+(unit?' '+unit:'')];
  });
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([summaryPDF(r,inputs)],{type:'application/pdf'}));
  a.download='AI-Adoption-Summary.pdf';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
});
update();
