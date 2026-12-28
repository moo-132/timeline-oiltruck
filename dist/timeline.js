(async()=>{
const host=document.getElementById('nativeTimeline');
host.innerHTML=`<div class="tl-title"><span class="truck">▰</span><div><h1>บันทึกการรับน้ำมันดีเซล โรงไฟฟ้าจะนะ</h1><p class="tl-report-meta">โรงไฟฟ้าจะนะ จ.สงขลา <span class="tl-report-date" id="tlReportDate">วันที่ —</span> <span class="tl-report-post">ป้อม 1</span></p></div><time id="tlVersion" class="tl-version">Build 20261228-01</time></div><div class="tl-tools"><div class="tl-tools-left"><label class="tl-date-wrap" title="เลือกวันที่"><svg class="tl-calendar-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7 3v4M17 3v4M3 10h18" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><select id="tlDateSelect" class="tl-date-select" aria-label="เลือกวันที่ข้อมูลใน Google Sheets" hidden></select><button type="button" id="tlCalendarButton" class="tl-calendar-button" aria-haspopup="dialog" aria-expanded="false" aria-controls="tlCalendarPanel">เลือกวันที่ ▾</button></label><div id="tlCalendarPanel" class="tl-calendar-panel" role="dialog" aria-label="เลือกวันที่จากปฏิทิน" hidden><div class="tl-cal-head"><button type="button" id="tlCalPrev" aria-label="เดือนก่อน">‹</button><strong id="tlCalMonth"></strong><button type="button" id="tlCalNext" aria-label="เดือนถัดไป">›</button></div><div id="tlCalGrid" class="tl-cal-grid"></div><div class="tl-cal-hint">วันที่มีข้อมูลเลือกได้ · วันเสาร์–อาทิตย์แสดงสีแยก</div></div></div><div class="tl-tools-right"><button id="tlRefresh" class="tl-icon-btn" title="รีเฟรชจาก Google Sheets" aria-label="รีเฟรชจาก Google Sheets"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.8 9a7 7 0 0 1 12.5-2L20 12M4 12l1.7 5A7 7 0 0 0 18.2 15"/></svg></button><button id="tlExportPng" class="tl-icon-btn" title="บันทึกภาพ PNG" aria-label="บันทึกภาพ PNG"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M6 16l4-4 3 3 3-4 3 5"/><circle cx="9" cy="9" r="1.3" fill="currentColor" stroke="none"/></svg></button><button id="tlExportTimelinePng" class="tl-icon-btn tl-export-timeline-btn" title="บันทึก PNG เฉพาะ Timeline (ไม่รวมกราฟ PCU)" aria-label="บันทึก PNG เฉพาะ Timeline ไม่รวม PCU"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M6 9h12M6 13h12M6 17h8"/></svg><span>PNG Timeline</span></button><button id="tlPrint" class="tl-icon-btn" title="พิมพ์กราฟ" aria-label="พิมพ์กราฟ"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M7 14h10v7H7zM17 11h1"/></svg></button><a id="tlOpenSheet" class="tl-icon-btn" href="https://docs.google.com/spreadsheets/d/1kaAYhEhTywYQEKrhFIqJDrcs4Zav0BhP97cl_sZ6Als/edit#gid=2062218599" target="_blank" rel="noopener noreferrer" title="เปิด Google Sheets" aria-label="เปิด Google Sheets"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 4h7v7M20 4l-9 9"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"/></svg></a></div></div><div class="tl-travel-controls"><label class="tl-travel-toggle"><input type="checkbox" id="tlShowTravel"><span>แสดงเส้นทางไป–กลับและเติมน้ำมันที่คลัง</span></label><span class="tl-travel-help" id="tlTravelHelp">ขามา / ขากลับ 60 นาที · ช่วงเติมที่คลังคำนวณจากเวลาระหว่างเที่ยว (ประมาณ)</span><div id="tlTravelSortControls" class="tl-travel-sort-controls"><label>เรียงรถตาม <select id="tlTravelSortKey" aria-label="เกณฑ์เรียงกลุ่มรถ"><option value="firstIn">Gate In เที่ยวแรก</option><option value="secondIn">Gate In เที่ยว 2</option><option value="secondOut">Gate Out เที่ยว 2</option><option value="unloading">เวลา Unloading</option></select></label><label>ลำดับ <select id="tlTravelSortDirection" aria-label="ทิศทางเรียงกลุ่มรถ"><option value="asc">ก่อนไปหลัง</option><option value="desc">หลังไปก่อน</option></select></label></div></div><p id="tlNote" class="muted">กำลังอ่าน Google Sheets…</p><div class="tl-summary-layout"><div id="tlKpis" class="tl-kpis"></div><div id="tlVehicleTypes" class="tl-vehicle-types"></div></div><div class="tl-legend"><b>สัญลักษณ์</b><span><i class="tl-swatch purple"></i>รถที่วิ่ง 3 รอบในวันเดียว</span><span><i class="tl-swatch teal"></i>รถที่วิ่ง 2 รอบในวันเดียว</span><span><i class="tl-swatch orange"></i>รถที่วิ่ง 1 รอบในวันเดียว</span><span>💧 เวลา Unloading (รับน้ำมันลงถัง)</span><span class="tl-travel-legend" hidden><i class="tl-swatch tl-swatch-in"></i>วิ่งมาจากคลัง 60 นาที</span><span class="tl-travel-legend" hidden><i class="tl-swatch tl-swatch-out"></i>กลับคลัง 60 นาที</span><span class="tl-travel-legend" hidden><i class="tl-swatch tl-swatch-depot"></i>ช่วงเติมที่คลัง (ประมาณ)</span><span id="tlReviewLegend" hidden>⚠ รอตรวจทะเบียน</span></div><div class="tl-overflow"><table class="tl-table"><thead><tr><th>ลำดับ<br><small id="tlOrderLabel">(ตามเวลา Unloading)</small></th><th>รอบที่</th><th>เลขทะเบียนรถ</th><th>เวลาเข้า</th><th>เวลา Unloading</th><th>เวลาออก</th><th>ปริมาณรับ<br><small>(ลิตร @86°F)</small></th><th class="tl-chart-head">ช่วงเวลาปฏิบัติงาน (เวลาเข้า – ออก ในโรงไฟฟ้า)<div id="tlAxis"></div></th></tr></thead><tbody id="tlBody"></tbody></table></div><section id="pcuCard" class="pcu-card" aria-label="กราฟปริมาณรถบรรทุกน้ำมันบนถนนสูงสุดรายชั่วโมง" hidden><div class="pcu-plot-wrap"><div class="pcu-graphic"><div class="pcu-sheet"><div id="fuelStockSlot"></div></div></div></div><div class="pcu-caption"><h2 class="pcu-title">ปริมาณรถบรรทุกน้ำมันบนถนนสูงสุดรายชั่วโมง (PCU)</h2><p class="pcu-subtitle">คำนวณรถพร้อมกันสูงสุดทุก 1 นาที · เวลาเดินทางขามาและขากลับ 60 นาที · รถบรรทุก 2.5 PCU/คัน · Safety Factor 1.10</p><div class="pcu-summary" aria-live="polite"></div></div><div class="pcu-hour-detail" aria-live="polite"></div><div class="pcu-legend"><span><i class="pcu-key pcu-key-normal"></i>ไม่เกินเกณฑ์</span><span><i class="pcu-key pcu-key-high"></i>มากกว่า 38 PCU</span><span><i class="pcu-key pcu-key-limit"></i>เส้นอ้างอิง 38 PCU</span></div><p class="pcu-footnote">แสดงจำนวนรถพร้อมกันสูงสุดที่แปลงเป็น PCU ไม่ใช่อัตราการไหลของจราจร (PCU/ชั่วโมง) และเส้น 38 PCU เป็นค่าอ้างอิงเพื่อบริหารรถ ไม่ใช่เกณฑ์ตัดสิน EIA โดยตรง</p></section><section class="fo-panel" id="foSummary" aria-label="สรุปการรับน้ำมันจากระบบ Fuel Oil"><div class="fo-head"><div><span class="fo-eyebrow">FUEL OIL · LIVE DATA</span><h2>สรุปการรับน้ำมันและแนวโน้มเชื้อเพลิง</h2></div><span class="fo-source" id="foSource">กำลังเชื่อมต่อ Fuel Oil…</span></div><div id="foContent" class="fo-content"><p class="fo-status">กำลังโหลดข้อมูลล่าสุดจาก Fuel Oil…</p></div></section>`;
const minutes=s=>{if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(s||''))throw Error('เวลาต้องเป็น HH:mm');return +s.slice(0,2)*60 + +s.slice(3)};

// Use a raster oil-drop marker so full-report PNG exports retain every marker.
function makeOilDropPng(){
 const cv=document.createElement('canvas');cv.width=48;cv.height=60;
 const g=cv.getContext('2d');g.save();g.scale(3,3);
 const p=new Path2D('M8 1 C6 4 2 8 2 12 A6 6 0 0 0 14 12 C14 8 10 4 8 1 Z');
 g.shadowColor='rgba(90,51,24,.45)';g.shadowBlur=2;g.shadowOffsetY=1.5;
 const fill=g.createLinearGradient(3,4,14,17);
 fill.addColorStop(0,'#f8dfb1');fill.addColorStop(.35,'#dbaf78');fill.addColorStop(.72,'#b37c48');fill.addColorStop(1,'#8d582f');
 g.fillStyle=fill;g.fill(p);g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetY=0;
 g.lineWidth=.85;g.strokeStyle='#fff2d8';g.stroke(p);
 g.beginPath();g.moveTo(6.3,6.5);g.quadraticCurveTo(4.1,9.4,5,11.2);
 g.strokeStyle='rgba(255,250,229,.92)';g.lineWidth=1.4;g.lineCap='round';g.stroke();
 g.restore();return cv.toDataURL('image/png');
}
const oilDropPng=makeOilDropPng();

function render(data,note){
if(!Array.isArray(data)||!data.length||data.length>1000)throw Error('ต้องเป็นข้อมูล 1–1,000 แถว');
const counts={},rounds={};let rows=data.map(r=>{const x={...r,plate:String(r.plate||''),province:String(r.province||''),date:String(r.date||'2026-11-16'),volume:Number(r.volume)||0};if(!x.plate)throw Error('ต้องมีทะเบียน');x.start=minutes(x.gateIn);x.finish=x.gateOut?minutes(x.gateOut):null;if(x.finish!==null&&x.finish<x.start)x.finish+=1440;const rawUnload=x.unloading?minutes(x.unloading):null;let candidate=rawUnload;if(candidate!==null&&x.finish!==null&&x.finish>=1440&&candidate<x.start)candidate+=1440;x.unload=(candidate!==null&&x.finish!==null&&candidate>=x.start&&candidate<=x.finish)?candidate:x.start;x.unloadFallback=(rawUnload===null||x.unload!==candidate);x.id=x.date+'|'+Fuel.normalize(x.plate)+'|'+Fuel.normalize(x.province);counts[x.id]=(counts[x.id]||0)+1;return x});
if(new Set(rows.map(r=>r.date)).size>1)throw Error('กรุณาเลือกข้อมูลครั้งละหนึ่งวัน');
const keys=new Set();for(const r of rows){const key=r.id+'|'+r.start;if(keys.has(key))throw Error('พบทะเบียนและเวลาเข้าซ้ำ');keys.add(key)}
rows.sort((a,b)=>a.start-b.start);for(const r of rows)r.round=rounds[r.id]=(rounds[r.id]||0)+1;
// Both views rank EVERY trip by Gate In, with Unloading as the tiebreak.
// Travel mode changes presentation only: rows of the same vehicle stay together.
rows.sort((a,b)=>a.start-b.start||a.unload-b.unload);
rows.forEach((item,index)=>{item.originalOrder=index+1});
const showTravel=document.getElementById('tlShowTravel').checked;
const travelSortControls=document.getElementById('tlTravelSortControls');
travelSortControls.hidden=true;
{
 const sortKey=document.getElementById('tlTravelSortKey').value;
 const direction=document.getElementById('tlTravelSortDirection').value==='desc'?-1:1;
 if(!showTravel&&['order','round','plate','firstIn','unloading','out','volume'].includes(sortKey)){
 const key=r=>({order:r.originalOrder,round:Number(r.trip)||r.round,plate:r.plate,firstIn:r.start,unloading:r.unload,out:r.finish,volume:r.volume})[sortKey];rows.sort((a,b)=>{const aa=key(a),bb=key(b);return aa==null?bb==null?0:1:bb==null?-1:direction*(typeof aa==='string'?aa.localeCompare(bb,'th',{numeric:true}):aa-bb)||a.originalOrder-b.originalOrder;});
 }else if(!showTravel&&sortKey==='unloading'){
  // Standard view: order individual trips by their unloading timestamp.
  rows.sort((a,b)=>direction*(a.unload-b.unload)||a.start-b.start||a.originalOrder-b.originalOrder);
 }else if(showTravel||sortKey!=='firstIn'||direction<0){
 // All trips remain on the first row for that plate. Sorting changes the
 // ordering of vehicle groups only, never the order of trips within a group.
 const cycles=new Map();
 for(const r of rows){
  const trips=cycles.get(r.id)||[];
  trips.push(r);cycles.set(r.id,trips);
 }
 const groupMeta=new Map();
 for(const [plate,trips] of cycles){
  const first=trips[0],second=trips[1];
  const chosen=sortKey==='order'?first.originalOrder:sortKey==='round'?(Number(first.trip)||first.round):sortKey==='plate'?first.plate:sortKey==='out'?first.finish:sortKey==='volume'?trips.reduce((n,t)=>n+t.volume,0):sortKey==='secondIn'?second?.start:sortKey==='secondOut'?second?.finish:sortKey==='unloading'?Math.min(...trips.map(t=>t.unload)):first.start;
  groupMeta.set(plate,{chosen:chosen??null,first:first.start,firstUnload:first.unload,firstOrder:first.originalOrder});
 }
 rows.sort((a,b)=>{
  const aa=groupMeta.get(a.id),bb=groupMeta.get(b.id);
  // Vehicles with no second trip (or without Gate Out) always appear last,
  // regardless of ascending / descending selection.
  if(aa.chosen===null&&bb.chosen!==null)return 1;
  if(bb.chosen===null&&aa.chosen!==null)return -1;
  const order=aa.chosen!==null&&bb.chosen!==null?direction*(typeof aa.chosen==='string'?aa.chosen.localeCompare(bb.chosen,'th',{numeric:true}):aa.chosen-bb.chosen):0;
  return order||aa.first-bb.first||aa.firstUnload-bb.firstUnload||aa.firstOrder-bb.firstOrder||a.start-b.start||a.unload-b.unload||a.originalOrder-b.originalOrder;
 });
 }
}
document.getElementById('tlOrderLabel').textContent=showTravel?'(ลำดับ Gate In · จัดกลุ่มตามทะเบียน)':'(เรียงตามเกณฑ์ที่เลือก · แสดงแยกเที่ยว)';
const byTruck=new Map();
const cyclesByTruck=new Map();
for(const row of [...rows].sort((a,b)=>a.start-b.start)){const cycles=cyclesByTruck.get(row.id)||[];cycles.push(row);cyclesByTruck.set(row.id,cycles)}
for(const r of [...rows].sort((a,b)=>a.start-b.start)){
 const prev=byTruck.get(r.id);
 // Depot dwell is inferred, not measured. Only display when the recorded gap can fit both 60-min drives.
 if(prev&&prev.finish!==null){
  const depotStart=prev.finish+60,depotEnd=r.start-60;
  if(depotEnd>=depotStart)r.depot={start:depotStart,end:depotEnd,previous:prev};
 }
 byTruck.set(r.id,r);
}
const baseMin=Math.min(...rows.map(r=>r.start)),baseMax=Math.max(...rows.map(r=>r.finish??r.start),...rows.map(r=>r.unload??r.start));
// Do not extend the chart axis earlier than 06:00, even if the modeled trip begins before that.
const min=6*60;
const max=Math.max(18*60,Math.ceil(Math.max(baseMax,...rows.map(r=>(r.finish??r.start)+60))/60)*60),span=max-min;
host.querySelectorAll('.tl-travel-legend').forEach(el=>{el.hidden=!showTravel});
const fmt=n=>String(Math.floor(n/60)%24).padStart(2,'0')+':'+String(n%60).padStart(2,'0')+(n>=1440?' +1 วัน':'');
const qty=rows.reduce((s,r)=>s+r.volume,0),durations=rows.filter(r=>r.finish!==null).map(r=>r.finish-r.start),avg=durations.length?Math.round(durations.reduce((a,b)=>a+b)/durations.length):null;
const values=[['↻','จำนวนรอบรวม',rows.length,'รอบ'],['◉','ปริมาณที่รับรวม',qty? (qty/1e6).toFixed(3):'—','ML'],['▤','ปริมาณเฉลี่ยต่อรอบ',qty?(qty/rows.length/1000).toFixed(2):'—','พันลิตร/รอบ'],['⇥','เข้าเร็วสุด',fmt(Math.min(...rows.map(r=>r.start))),'น.'],['⇤','ออกช้าสุด',durations.length?fmt(Math.max(...rows.filter(r=>r.finish!==null).map(r=>r.finish))):'—','น.'],['◷','เวลาเฉลี่ยในพื้นที่',avg===null?'—':Math.floor(avg/60)+':'+String(avg%60).padStart(2,'0'),'ชม.:นาที'],['▰','จำนวนรถบรรทุก',Object.keys(counts).length,'คัน']];
const kpis=document.getElementById('tlKpis');kpis.replaceChildren();for(const [icon,label,value,unit] of values){const card=document.createElement('div');card.className='tl-kpi';card.innerHTML='<div class="kpi-label"><i>'+icon+'</i>'+label+'</div><div class="kpi-value-line"><strong>'+value+'</strong><small>'+unit+'</small></div>';if(label==='จำนวนรถบรรทุก'||label==='จำนวนรอบรวม'){const total=label==='จำนวนรถบรรทุก'?Object.keys(counts).length:rows.length;const groups=[1,2,3,4].map(n=>({n,count:Object.values(counts).filter(v=>n===4?v>=4:v===n).reduce((a,v)=>a+(label==='จำนวนรถบรรทุก'?1:v),0)}));const bar=document.createElement('div');bar.className='kpi-stack';const labels=document.createElement('div');labels.className='kpi-stack-labels';groups.forEach(({n,count})=>{if(!count&&n===4)return;const seg=document.createElement('span');seg.style.flexGrow=count;seg.className='kpi-group-'+n;seg.textContent=count?String(count):'';seg.title=n+' รอบ: '+count;if(count)bar.append(seg);const tag=document.createElement('span');tag.className='kpi-group-'+n;tag.textContent=n+(n===4?'+':'')+'↻ '+count;labels.append(tag)});}kpis.append(card)}
const typeBox=document.getElementById('tlVehicleTypes');typeBox.replaceChildren();const maxByTruck=new Map();for(const r of rows)maxByTruck.set(r.id,Math.max(maxByTruck.get(r.id)||0,r.volume));const types=[{label:'4 ล้อ',axles:[12,43],body:28,count:0},{label:'6 ล้อ',axles:[12,48,57],body:43,count:0},{label:'รถ 10 ล้อ',axles:[12,58,70],body:53,count:0},{label:'รถบรรทุกกึ่งพ่วง',axles:[12,34,44,73,85],body:56,count:0},{label:'ไม่ทราบประเภท',axles:[12,48],body:38,count:0}];for(const v of maxByTruck.values()){const idx=v<1000?4:v<5000?0:v<12000?1:v<=22000?2:3;types[idx].count++}for(const [i,t] of types.entries()){if(!t.count&&i!==2)continue;const card=document.createElement('div');card.className='tl-type';const trailer=i===3;card.innerHTML=trailer?"<svg viewBox=\"0 0 140 46\" aria-hidden=\"true\"><g stroke=\"#25475d\" stroke-width=\"1.2\"><path d=\"M4 32V18L11 8H26V32Z\" fill=\"#42657a\"/><path d=\"M10 13H22V22H7Z\" fill=\"#dcecf4\"/><rect x=\"28\" y=\"5\" width=\"108\" height=\"25\" rx=\"12.5\" fill=\"#a8c4d0\"/><path d=\"M30 12H130\" stroke=\"#e4f0f5\" stroke-width=\"2\"/><path d=\"M4 32H57V36H4Z\" fill=\"#42657a\"/><path d=\"M36 30H136V34H36Z\" fill=\"#42657a\"/><path d=\"M39 34H51V36H39Z\" fill=\"#25475d\"/></g><circle cx=\"13\" cy=\"37\" r=\"5.5\" fill=\"#233849\"/><circle cx=\"13\" cy=\"37\" r=\"2.3\" fill=\"#b7c9d3\"/><circle cx=\"39\" cy=\"37\" r=\"5.5\" fill=\"#233849\"/><circle cx=\"39\" cy=\"37\" r=\"2.3\" fill=\"#b7c9d3\"/><circle cx=\"51\" cy=\"37\" r=\"5.5\" fill=\"#233849\"/><circle cx=\"51\" cy=\"37\" r=\"2.3\" fill=\"#b7c9d3\"/><circle cx=\"101\" cy=\"37\" r=\"5.5\" fill=\"#233849\"/><circle cx=\"101\" cy=\"37\" r=\"2.3\" fill=\"#b7c9d3\"/><circle cx=\"113\" cy=\"37\" r=\"5.5\" fill=\"#233849\"/><circle cx=\"113\" cy=\"37\" r=\"2.3\" fill=\"#b7c9d3\"/><circle cx=\"125\" cy=\"37\" r=\"5.5\" fill=\"#233849\"/><circle cx=\"125\" cy=\"37\" r=\"2.3\" fill=\"#b7c9d3\"/></svg>"+'<div><small>'+t.label+'</small><strong>'+t.count+'</strong> คัน</div>':'<svg viewBox="0 0 100 42" aria-hidden="true"><g fill="#42657a" stroke="#25475d" stroke-width="1.2"><path d="M3 29V17L10 8H21V29Z"/><rect x="9" y="13" width="9" height="8" rx="1" fill="#dcecf4"/><rect x="'+(trailer?49:23)+'" y="7" width="'+(trailer?46:t.body)+'" height="22" rx="11" fill="#a8c4d0"/><path d="M4 29H'+(trailer?96:23+t.body)+'V33H4Z"/>'+ (trailer?'<rect x="23" y="7" width="23" height="22" rx="9" fill="#a8c4d0"/><path d="M44 29H51V31H44Z"/>':'')+'</g>'+t.axles.map(cx=>'<circle cx="'+cx+'" cy="33" r="5" fill="#233849"/><circle cx="'+cx+'" cy="33" r="2" fill="#b7c9d3"/>').join('')+'</svg><div><small>'+t.label+'</small><strong>'+t.count+'</strong> คัน</div>';typeBox.append(card)}const roundPanel=document.createElement('div');roundPanel.className='tl-round-panel';const typeIndex=v=>v<1000?4:v<5000?0:v<12000?1:v<=22000?2:3;const activeTypes=types.map((t,i)=>({...t,i})).filter(t=>t.count||t.i===2);const typeCards=Array.from(typeBox.querySelectorAll('.tl-type'));const matrix=document.createElement('table');matrix.className='tl-round-matrix';const header=matrix.createTHead().insertRow();for(const [j,label] of ['รวม (คัน)','รอบ',...activeTypes.map(t=>t.label+' (คัน)')].entries()){const th=document.createElement('th');if(j>=2){const card=typeCards[j-2];if(card){th.append(card);card.classList.add('tl-type-header')}}else th.textContent=label;header.append(th)}const tbody=matrix.createTBody();for(let n=1;n<=Math.max(3,...Object.values(counts));n++){const tr=tbody.insertRow();const ids=Object.keys(counts).filter(id=>counts[id]===n);const cells=[ids.length,n,...activeTypes.map(t=>ids.filter(id=>typeIndex(maxByTruck.get(id))===t.i).length)];cells.forEach((v,j)=>{const td=tr.insertCell();td.innerHTML='<b>'+v+'</b><small>'+ (j===1?'รอบ':'คัน')+'</small>'; if(j===0)td.className='round-total';else if(j===1)td.className='round-chip kpi-group-'+Math.min(n,4);else{td.className='round-cell';td.style.setProperty('--share',(ids.length?v/ids.length*100:0)+'%');if(!v)td.classList.add('round-zero')}})}roundPanel.append(matrix);typeBox.append(roundPanel);
const axis=document.getElementById('tlAxis');axis.replaceChildren();for(let t=min;t<=max;t+=60){const tick=document.createElement('span');tick.style.left=(t-min)/span*100+'%';tick.textContent=fmt(t);axis.append(tick)}
const reviewLegend=document.getElementById('tlReviewLegend');if(reviewLegend)reviewLegend.hidden=!rows.some(r=>r.reviewRequired);
const body=document.getElementById('tlBody');body.replaceChildren();
const maxTripVolume=Math.max(0,...rows.map(r=>Number(r.volume)||0));
for(const [i,r] of rows.entries()){
 const tr=document.createElement('tr');
 if(showTravel&&r.round===1&&i>0)tr.classList.add('tl-truck-group-start');
 // Keep the original sheet-wide round identifier: e.g. round 21 remains 21,
 // even if this is the second trip made by a particular vehicle.
 const reportedRound=Number.isInteger(Number(r.trip))&&Number(r.trip)>0?Number(r.trip):r.round;
 for(const [column,v] of [r.originalOrder,reportedRound,r.plate+(r.reviewRequired?' ⚠ รอตรวจทะเบียน':''),r.gateIn,r.unloadFallback?r.gateIn:r.unloading,r.gateOut||'—',r.volume>0?r.volume.toLocaleString('th-TH',{maximumFractionDigits:2}):'—'].entries()){
  const td=document.createElement('td');td.textContent=v;
  if(column===0)td.classList.add('tl-seq-cell');
  if(column===6){
   td.classList.add('tl-volume-cell');
   const fill=document.createElement('span');fill.className='tl-volume-bar '+(counts[r.id]>=3?'purple':counts[r.id]===2?'teal':'orange');
   const share=maxTripVolume>0?Math.max(0,Math.min(100,r.volume/maxTripVolume*100)):0;
   fill.style.width=share+'%';
   td.title=r.volume>0?r.volume.toLocaleString('th-TH',{maximumFractionDigits:2})+' ลิตร ('+share.toFixed(1)+'% ของเที่ยวสูงสุด)':'ไม่มีข้อมูลปริมาณน้ำมัน';
   const label=document.createElement('span');label.className='tl-volume-label';label.textContent=v;
   td.replaceChildren(fill,label);
  }
  if(r.reviewRequired)td.title=r.sourceNote||'ต้องตรวจทาน';tr.append(td)
 }
 const cell=document.createElement('td');cell.className='tl-chart';cell.style.setProperty('--step',60/span*100+'%');
 if(showTravel&&r.round===1)cell.classList.add('tl-combined-chart');
 // When the checkbox is on, all runs of one plate are drawn along its first
 // row. Other rows retain real gate/unload/round figures, but no duplicate bars.
 const cycles=showTravel?(r.round===1?cyclesByTruck.get(r.id):[]):[r];
 const addSegment=(trip,start,end,cssClass,description,extra={})=>{
  if(!(end>start)||end<=min||start>=max)return null;
  const visibleStart=Math.max(start,min),visibleEnd=Math.min(end,max);
  const segment=document.createElement('div');
  segment.className=cssClass==='tl-unloading-dark'?'tl-unloading-dark '+(counts[trip.id]>=3?'purple':counts[trip.id]===2?'teal':'orange'):'tl-trip-segment '+cssClass;
  segment.style.left=(visibleStart-min)/span*100+'%';
  segment.style.width=(visibleEnd-visibleStart)/span*100+'%';
  segment.title=trip.plate+' · '+description+' · '+fmt(start)+'–'+fmt(end);
  for(const [name,value]of Object.entries(extra))segment.dataset[name]=value;
  cell.append(segment);return segment;
 };
 for(const trip of cycles){
  if(showTravel)addSegment(trip,trip.start-60,trip.start,'tl-trip-in','เดินทางจากคลังมายังโรงไฟฟ้า (ประมาณ 60 นาที)');
  const bar=document.createElement('div');
  bar.className='tl-bar '+(counts[trip.id]>=3?'purple':counts[trip.id]===2?'teal':'orange');
  const visibleStart=Math.max(min,trip.start),visibleEnd=Math.min(max,trip.finish??trip.start);
  bar.style.left=(visibleStart-min)/span*100+'%';
  bar.style.width=Math.max(.2,Math.max(0,visibleEnd-visibleStart)/span*100)+'%';
  if((trip.finish??trip.start)<=min||trip.start>=max)bar.style.display='none';
  const tripRound=Number.isInteger(Number(trip.trip))&&Number(trip.trip)>0?trip.trip:trip.round;
  bar.title=trip.plate+' รอบ '+tripRound+' | '+trip.gateIn+'–'+(trip.gateOut||'ยังไม่ออก');
  cell.append(bar);
  // Each visible bar displays its original row sequence, including when all
  // journeys of the same truck share a single timeline row.
  if(visibleEnd>min&&trip.start<max){
   const rank=document.createElement('span');
   rank.className='tl-bar-rank';
   rank.style.left=(visibleStart-min)/span*100+'%';
   rank.textContent=String(trip.originalOrder);
   rank.title='ลำดับรายการ '+trip.originalOrder+' · '+trip.plate;
   cell.append(rank);
  }
  // Highlight the nominal 50-minute unloading window without extending past GateOut.
  if(trip.unload!==null&&trip.finish!==null){
   const darkEnd=Math.min(trip.finish,trip.unload+50);
   if(darkEnd>trip.unload)addSegment(trip,trip.unload,darkEnd,'tl-unloading-dark','ช่วงหลังเริ่ม Unloading (ประมาณ '+(darkEnd-trip.unload)+' นาที)');
  }
  if(showTravel&&trip.finish!==null)addSegment(trip,trip.finish,trip.finish+60,'tl-trip-out','เดินทางจากโรงไฟฟ้ากลับคลัง (ประมาณ 60 นาที)');
  if(showTravel&&trip.depot){
   const dwell=Math.round(trip.depot.end-trip.depot.start);
   // Depot dwell is inferred from GateOut of prior cycle and next GateIn,
   // with two 60-minute drives subtracted. It is not measured fueling time.
   if(dwell>0){
    addSegment(trip,trip.depot.start,trip.depot.end,'tl-trip-depot','เวลาที่คลังโดยประมาณ '+Math.floor(dwell/60)+' ชม. '+String(dwell%60).padStart(2,'0')+' นาที');
    const depotLabel=document.createElement('span');depotLabel.className='tl-depot-duration';
    depotLabel.style.left=((Math.max(trip.depot.start,min)+Math.min(trip.depot.end,max))/2-min)/span*100+'%';
    if(trip.depot.end<=min||trip.depot.start>=max)depotLabel.hidden=true;
    depotLabel.textContent=Math.floor(dwell/60)+' ชม. '+String(dwell%60).padStart(2,'0')+' น.';
    depotLabel.title='เวลาที่คลังโดยประมาณ ไม่ใช่เวลาที่บันทึกการเติมน้ำมันจริง';cell.append(depotLabel);
   }
  }
  if(trip.unload!==null){
   const dot=document.createElement('img');dot.className='tl-drop';dot.src=oilDropPng;dot.alt='';
   dot.setAttribute('aria-label','เวลาเริ่มรับน้ำมันลงถัง');
   dot.style.left=(trip.unload-min)/span*100+'%';
   dot.title=trip.unloadFallback?'Unloading ใช้เวลาเข้าแทน ('+trip.gateIn+')':'Unloading '+trip.unloading;
   if(trip.unload>=min&&trip.unload<=max)cell.append(dot);
  }
 }
 tr.append(cell);body.append(tr);
}
try{if(typeof window.renderPcuChart==='function')window.renderPcuChart(data)}catch(pcuError){console.error('PCU chart',pcuError);const card=document.getElementById('pcuCard');if(card){card.hidden=false;card.querySelector('.pcu-summary').textContent='ไม่สามารถคำนวณกราฟ PCU: '+pcuError.message}}
document.getElementById('tlNote').textContent=note||'ข้อมูลจาก Google Sheets';
}
document.getElementById('tlPrint').onclick=()=>window.print();
const exportPngButton=document.getElementById('tlExportPng');
const exportTimelinePngButton=document.getElementById('tlExportTimelinePng');
exportPngButton.title='บันทึก PNG รวมกราฟ PCU';exportPngButton.setAttribute('aria-label','บันทึก PNG รวมกราฟ PCU');
let pngLibraryPromise=null;
function loadPngLibrary(){
 if(typeof window.html2canvas==='function')return Promise.resolve(window.html2canvas);
 if(pngLibraryPromise)return pngLibraryPromise;
 pngLibraryPromise=new Promise((resolve,reject)=>{
  const sources=['https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js','https://unpkg.com/html2canvas@1.4.1/dist/html2canvas.min.js'];
  function trySource(index){
   if(index>=sources.length){reject(Error('ไม่สามารถโหลดเครื่องมือสร้าง PNG ได้ กรุณาตรวจอินเทอร์เน็ต'));return}
   const script=document.createElement('script');script.src=sources[index];script.async=true;
   script.onload=()=>{if(typeof window.html2canvas==='function')resolve(window.html2canvas);else{script.remove();trySource(index+1)}};
   script.onerror=()=>{script.remove();trySource(index+1)};document.head.append(script);
  }
  trySource(0);
 }).catch(error=>{pngLibraryPromise=null;throw error});
 return pngLibraryPromise;
}
async function exportReportPng(includePcu,button){
 if(!document.querySelector('#tlBody tr')){window.alert('ยังไม่มีข้อมูล Timeline สำหรับบันทึกภาพ');return}
 const oldTitle=button.title;
 exportPngButton.disabled=true;exportTimelinePngButton.disabled=true;button.title='กำลังสร้างไฟล์ PNG';
 try{
  const html2canvas=await loadPngLibrary();
  const source=document.getElementById('nativeTimeline');
  await Promise.all([...source.querySelectorAll('img.tl-drop')].map(img=>img.decode().catch(()=>{})));
  const table=source.querySelector('.tl-table');
  const pcuSvg=includePcu?source.querySelector('.pcu-sheet > svg'):null;
  if(document.fonts?.ready)await document.fonts.ready;
  const captureWidth=Math.max(source.clientWidth,table?.scrollWidth||0,1500)+28;
  closeCalendar();
  const canvas=await html2canvas(source,{
   backgroundColor:'#ffffff',scale:2,useCORS:true,logging:false,
   width:captureWidth,windowWidth:captureWidth,scrollX:0,scrollY:0,
   onclone:async clonedDocument=>{
    const cloned=clonedDocument.getElementById('nativeTimeline');
    if(!includePcu){const slot=cloned.querySelector('#fuelStockSlot');if(slot){cloned.querySelector('.tl-summary-layout').append(slot);slot.style.position='static';slot.style.width='30%';}cloned.querySelector('#pcuCard')?.remove();cloned.querySelector('#foSummary')?.remove();}
    cloned.style.width=captureWidth+'px';cloned.style.maxWidth='none';cloned.style.margin='0';
    for(const selector of ['.tl-tools','#tlNote']){
     const element=cloned.querySelector(selector);if(element)element.style.display='none';
    }
    // Compact the PNG only: keep reconciliation inside the Lot card,
    // remove the tank form and avoid a full-width extra section at the bottom.
    if(includePcu){
     const fuelPanel=cloned.querySelector('#foSummary');
     const fuelContent=fuelPanel?.querySelector('.fo-content');
     const leftCard=fuelContent?.querySelector('.fo-lot-card');
     if(fuelContent){
      // PNG already has the Effective Stock and next-day forecast above the PCU graph.
      // Remove duplicated tall snapshot below Fuel Oil chart to avoid a long report.
      fuelContent.querySelector('.fo-snapshot')?.remove();
      const right=fuelContent.querySelector('.fo-right');
      if(right){right.style.setProperty('display','block','important');right.style.setProperty('height','auto','important');}
      const chartCard=right?.querySelector('.fo-chart-card');
      if(chartCard){chartCard.style.setProperty('height','auto','important');chartCard.style.setProperty('min-height','0','important');}
      fuelContent.style.setProperty('align-items','start','important');
      fuelContent.style.setProperty('grid-template-columns','minmax(0,43fr) minmax(0,57fr)','important');
     }
     if(leftCard){
      leftCard.style.setProperty('align-self','start','important');
      leftCard.style.setProperty('height','auto','important');
      leftCard.style.setProperty('min-height','0','important');
      const sections=[...leftCard.querySelectorAll(':scope > details.fo-reconcile')];
      const tankForm=sections.find(el=>el.querySelector('input'));
      if(tankForm)tankForm.remove();
      const compare=sections.find(el=>el.querySelector('table.fo-reconcile-table'));
      if(compare){
       compare.open=true;
       compare.style.cssText='display:block;box-sizing:border-box;width:100%;margin-top:9px;padding:8px 0 0;border-top:1px solid #dae6f2;background:transparent;overflow:visible';
       const summary=compare.querySelector('summary');
       if(summary)summary.style.cssText='display:block;font-size:13px;font-weight:800;color:#123c68;margin:0 0 5px';
       const wrap=compare.querySelector('.fo-reconcile-scroll');
       if(wrap)wrap.style.cssText='max-height:none!important;height:auto!important;overflow:visible!important;width:100%';
       const table=compare.querySelector('.fo-reconcile-table');
       if(table){
        const body=table.querySelector('tbody');
        if(body){
         const all=[...body.querySelectorAll('tr')];
         const dateKey=row=>{
          const match=(row.cells[0]?.textContent||'').match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
          return match?Number(match[3])*10000+Number(match[2])*100+Number(match[1]):0;
         };
         all.sort((a,b)=>dateKey(b)-dateKey(a));
         body.replaceChildren(...all.slice(0,5));
         if(summary)summary.textContent='ตรวจยอด · 5 วันล่าสุด';
        }
        // The status is indicated by the delta color; long prose is unnecessary in PNG.
        table.querySelectorAll('tr').forEach(row=>{if(row.cells.length>=5)row.cells[4].remove()});
        table.style.cssText='width:100%!important;table-layout:fixed;border-collapse:collapse;font-size:11px;line-height:1.3;margin:0';
        table.querySelectorAll('tr').forEach(row=>{
         [...row.cells].forEach((cell,i)=>{
          cell.style.cssText='position:static!important;white-space:nowrap!important;overflow:hidden;text-overflow:ellipsis;padding:5px 3px;border-bottom:1px solid #e5edf5;text-align:'+(i===0?'left':'right');
          if(i===0)cell.style.width='36%';
         });
        });
        table.querySelectorAll('thead th').forEach(th=>{th.style.background='#eef5fc';th.style.color='#123c68';th.style.fontWeight='750'});
       }
       compare.querySelector('.fo-reconcile-note')?.remove();
       // Do not move the reconciliation below the two-column dashboard.
      }
     }
    }
    const overflow=cloned.querySelector('.tl-overflow');
    if(overflow){overflow.style.overflow='visible';overflow.style.width='100%'}
    const clonedTable=cloned.querySelector('.tl-table');
    if(clonedTable){clonedTable.style.minWidth='0';clonedTable.style.width='100%'}
    const pcuGraphic=cloned.querySelector('.pcu-graphic');
    if(pcuGraphic){pcuGraphic.style.overflow='visible';pcuGraphic.style.width='100%'}
    const pcuSvg=cloned.querySelector('.pcu-sheet > svg');
    if(pcuSvg&&pcuGraphic){
     const card=cloned.querySelector('#pcuCard');
     card.style.padding='12px 0';card.style.minWidth='0';card.style.width='100%';
     pcuGraphic.style.margin='0';pcuGraphic.style.padding='0';pcuGraphic.style.border='0';pcuGraphic.style.boxSizing='border-box';pcuGraphic.style.overflow='visible';pcuGraphic.scrollLeft=0;
     overflow.scrollLeft=0;
     const axis=cloned.querySelector('#tlAxis');
     const vb=pcuSvg.getAttribute('viewBox').split(/\s+/).map(Number);
     const yAxis=pcuSvg.querySelector('.pcu-y-axis');
     const left=Number(yAxis?.getAttribute('x1')||44);
     const plot=axis.getBoundingClientRect();
     const graphic=pcuGraphic.getBoundingClientRect();
     const scale=plot.width/(vb[2]-left);
     const svgWidth=vb[2]*scale;
     pcuSvg.style.setProperty('width',svgWidth+'px','important');
     pcuSvg.style.setProperty('min-width','0','important');
     pcuSvg.style.setProperty('max-width','none','important');
     pcuSvg.style.setProperty('margin-left',(plot.left-graphic.left-left*scale)+'px','important');
     pcuSvg.style.setProperty('margin-right','0','important');
     pcuSvg.style.display='block';
     pcuSvg.setAttribute('preserveAspectRatio','none');
     const sheet=cloned.querySelector('.pcu-sheet');if(sheet){sheet.style.width=(plot.right-graphic.left)+'px';sheet.style.overflow='visible';}const slot=cloned.querySelector('#fuelStockSlot');if(slot){slot.style.width=Math.max(0,plot.left-graphic.left-left*scale-12)+'px';slot.style.display='flex';slot.style.visibility='visible';slot.style.overflow='visible';}
    }
    // Rasterize the chart at its exact export dimensions to prevent SVG intrinsic sizing in html2canvas.
    if(pcuSvg&&pcuGraphic){
     const sheet=cloned.querySelector('.pcu-sheet'),axis=cloned.querySelector('#tlAxis');
     const plot=axis.getBoundingClientRect(),base=sheet.getBoundingClientRect();
     const vb=pcuSvg.getAttribute('viewBox').split(/\s+/).map(Number);
     const left=Number(pcuSvg.querySelector('.pcu-y-axis').getAttribute('x1'));
     const w=plot.width*vb[2]/(vb[2]-left),h=source.querySelector('.pcu-sheet > svg').getBoundingClientRect().height||400,offset=plot.left-base.left-left*w/vb[2];
     const copy=pcuSvg.cloneNode(true);
     copy.setAttribute('xmlns','http://www.w3.org/2000/svg');
     copy.setAttribute('width',String(w));copy.setAttribute('height',String(h));copy.setAttribute('preserveAspectRatio','none');
     copy.removeAttribute('style');
     const originals=[pcuSvg,...pcuSvg.querySelectorAll('*')],copies=[copy,...copy.querySelectorAll('*')];
     originals.forEach((node,i)=>{const css=clonedDocument.defaultView.getComputedStyle(node);for(const prop of ['fill','stroke','stroke-width','stroke-dasharray','font-family','font-size','font-weight','opacity','text-anchor'])copies[i].style.setProperty(prop,css.getPropertyValue(prop));});
     const data='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(copy));
     const img=clonedDocument.createElement('img');img.src=data;await img.decode();
     const cv=clonedDocument.createElement('canvas');cv.width=Math.ceil(w*2);cv.height=Math.ceil(h*2);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
     img.src=cv.toDataURL('image/png');await img.decode();
     Object.assign(img.style,{position:'absolute',left:offset+'px',top:'0',width:w+'px',height:h+'px',maxWidth:'none',margin:'0',display:'block'});
     img.className='pcu-export-raster';pcuSvg.replaceWith(img);sheet.style.setProperty('position','relative','important');sheet.style.setProperty('width',(plot.right-base.left)+'px','important');sheet.style.setProperty('min-width','0','important');pcuGraphic.style.setProperty('overflow','visible','important');img.style.setProperty('left',offset+'px','important');img.style.setProperty('width',w+'px','important');img.style.setProperty('height',h+'px','important');img.style.setProperty('min-height',h+'px','important');img.style.setProperty('max-height','none','important');img.setAttribute('width',String(Math.round(w)));img.setAttribute('height',String(Math.round(h)));img.style.setProperty('max-width','none','important');sheet.style.setProperty('height',Math.max(h,cloned.querySelector('#fuelStockSlot .fuel-stock-card')?.scrollHeight+24||0)+'px','important');
    }
    // The export clone is wider than the live page. Keeping an old SVG viewBox
    // with its old fixed height makes preserveAspectRatio letterbox the graph
    // on the left, leaving a large empty region. Rasterize at the CLONED card width.
    const fuelHost=cloned.querySelector('.fo-chart-host');
    const fuelSvg=fuelHost?.querySelector('svg');
    if(fuelSvg){
     const boxWidth=Math.round(fuelHost.getBoundingClientRect().width);
     const vb=(fuelSvg.getAttribute('viewBox')||'0 0 600 300').trim().split(/[\s,]+/).map(Number);
     const viewW=vb[2]||600,viewH=vb[3]||300;
     if(boxWidth>100){
      // Size the PNG graph to fill the height of the Lot summary opposite it.
      // The right panel has no duplicate Stock card in the PNG.
      const chartCard=fuelHost.closest('.fo-chart-card');
      const leftCard=cloned.querySelector('#foSummary .fo-lot-card');
      const rightCol=fuelHost.closest('.fo-right');
      const sourceCardHeight=Math.round(chartCard?.getBoundingClientRect().height||0);
      const hostHeight=Math.round(fuelHost.getBoundingClientRect().height||0);
      const leftHeight=Math.round(leftCard?.getBoundingClientRect().height||0);
      const nonChartHeight=Math.max(65,sourceCardHeight-hostHeight);
      const graphW=boxWidth,graphH=leftHeight>nonChartHeight+180
       ?Math.max(260,leftHeight-nonChartHeight)
       :Math.max(260,Math.round(graphW*viewH/viewW));
      if(chartCard)chartCard.style.setProperty('height',(graphH+nonChartHeight)+'px','important');
      if(rightCol)rightCol.style.setProperty('height',(graphH+nonChartHeight)+'px','important');
      const copy=fuelSvg.cloneNode(true);
      copy.setAttribute('xmlns','http://www.w3.org/2000/svg');
      copy.setAttribute('width',String(graphW));
      copy.setAttribute('height',String(graphH));
      copy.setAttribute('preserveAspectRatio','none');
      copy.removeAttribute('style');
      const originals=[fuelSvg,...fuelSvg.querySelectorAll('*')],copies=[copy,...copy.querySelectorAll('*')];
      originals.forEach((node,i)=>{
       const css=clonedDocument.defaultView.getComputedStyle(node);
       for(const prop of ['fill','stroke','stroke-width','stroke-dasharray','font-family','font-size','font-weight','opacity','text-anchor']){
        copies[i].style.setProperty(prop,css.getPropertyValue(prop));
       }
      });
      const encoded='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(copy));
      const image=clonedDocument.createElement('img');
      image.src=encoded;
      await image.decode();
      const raster=clonedDocument.createElement('canvas');
      raster.width=graphW*2;raster.height=graphH*2;
      raster.getContext('2d').drawImage(image,0,0,raster.width,raster.height);
      image.src=raster.toDataURL('image/png');
      await image.decode();
      image.className='fo-chart-export-raster';
      image.setAttribute('width',String(graphW));
      image.setAttribute('height',String(graphH));
      image.style.cssText='display:block;width:100%!important;height:'+graphH+'px!important;max-width:none!important;max-height:none!important;min-height:0!important;object-fit:fill;margin:0';
      fuelHost.style.setProperty('width','100%','important');
      fuelHost.style.setProperty('height',graphH+'px','important');
      fuelSvg.replaceWith(image);
     }
    }
    // html2canvas may omit CSS repeating-linear-gradient on table cells.
    // Build actual hourly grid elements using the same positions as the X-axis ticks.
    const hourPositions=[...cloned.querySelectorAll('#tlAxis span')].map(tick=>tick.style.left).filter(Boolean);
    cloned.querySelectorAll('td.tl-chart').forEach(cell=>{
     cell.style.backgroundImage='none';
     for(const left of hourPositions){
      const line=clonedDocument.createElement('span');
      line.className='tl-export-hour-grid';
      Object.assign(line.style,{position:'absolute',left,top:'0',bottom:'0',width:'1px',backgroundColor:'#b8c6d5',opacity:'0.72',pointerEvents:'none',zIndex:'0'});
      cell.insertBefore(line,cell.firstChild);
     }
     cell.querySelectorAll('.tl-bar,.tl-drop').forEach(marker=>{
      marker.style.zIndex=marker.classList.contains('tl-drop')?'2':'1';
     });
    });
   }
  });
  const filename='CHN-Diesel-Timeline-'+(document.getElementById('tlDateSelect')?.value||'report')+(includePcu?'-with-PCU':'-Timeline-Only')+'.png';
  const blob=await new Promise((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(Error('ไม่สามารถสร้างไฟล์ PNG ได้')),'image/png'));
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
 }catch(error){console.error('PNG export failed',error);window.alert('บันทึก PNG ไม่สำเร็จ: '+error.message)}
 finally{exportPngButton.disabled=false;exportTimelinePngButton.disabled=false;button.title=oldTitle}
}
exportPngButton.onclick=()=>exportReportPng(true,exportPngButton);
exportTimelinePngButton.onclick=()=>exportReportPng(false,exportTimelinePngButton);
let sheetRows=[];let cachedFuelSummary=null;const select=document.getElementById('tlDateSelect');const refresh=document.getElementById('tlRefresh');
const calButton=document.getElementById('tlCalendarButton'),calPanel=document.getElementById('tlCalendarPanel');
const calGrid=document.getElementById('tlCalGrid'),calMonthLabel=document.getElementById('tlCalMonth');
let calYear=2026,calMonth=10;
const availableDays=()=>new Set([...select.options].map(option=>option.value));
const localDate=iso=>new Date(iso+'T12:00:00+07:00');
const pad2=n=>String(n).padStart(2,'0');
function drawCalendar(){
 const first=new Date(Date.UTC(calYear,calMonth,1));
 calMonthLabel.textContent=first.toLocaleDateString('th-TH',{month:'long',year:'numeric',timeZone:'UTC'});
 calGrid.replaceChildren();
 const weekdays=['อา','จ','อ','พ','พฤ','ศ','ส'];
 weekdays.forEach((day,i)=>{const node=document.createElement('span');node.className='tl-cal-weekday'+(i===0?' sunday':i===6?' saturday':'');node.textContent=day;calGrid.append(node)});
 const offset=first.getUTCDay(),days=new Date(Date.UTC(calYear,calMonth+1,0)).getUTCDate(),allowed=availableDays();
 for(let n=0;n<offset;n++){const blank=document.createElement('span');blank.className='tl-cal-empty';calGrid.append(blank)}
 for(let n=1;n<=days;n++){
  const date=calYear+'-'+pad2(calMonth+1)+'-'+pad2(n),weekday=new Date(Date.UTC(calYear,calMonth,n)).getUTCDay();
  const button=document.createElement('button');button.type='button';button.textContent=String(n);
  button.className='tl-cal-day'+(weekday===0?' sunday':weekday===6?' saturday':'')+(date===select.value?' selected':'');
  button.disabled=!allowed.has(date);
  button.setAttribute('aria-label',localDate(date).toLocaleDateString('th-TH',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Bangkok'}));
  button.setAttribute('aria-pressed',String(date===select.value));
  button.onclick=()=>{select.value=date;select.dispatchEvent(new Event('change',{bubbles:true}));closeCalendar()};
  calGrid.append(button);
 }
}
function closeCalendar(){calPanel.hidden=true;calButton.setAttribute('aria-expanded','false')}
calButton.onclick=()=>{if(!calPanel.hidden){closeCalendar();return}const d=select.value;if(d){calYear=+d.slice(0,4);calMonth=+d.slice(5,7)-1}drawCalendar();calPanel.hidden=false;calButton.setAttribute('aria-expanded','true')};
document.getElementById('tlCalPrev').onclick=()=>{const d=new Date(Date.UTC(calYear,calMonth-1,1));calYear=d.getUTCFullYear();calMonth=d.getUTCMonth();drawCalendar()};
document.getElementById('tlCalNext').onclick=()=>{const d=new Date(Date.UTC(calYear,calMonth+1,1));calYear=d.getUTCFullYear();calMonth=d.getUTCMonth();drawCalendar()};
document.addEventListener('pointerdown',event=>{if(!calPanel.hidden&&!event.target.closest('.tl-date-wrap,.tl-calendar-panel'))closeCalendar()});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeCalendar()});
document.getElementById('tlShowTravel').addEventListener('change',()=>{if(sheetRows.length&&select.value)showDay()});
for(const id of ['tlTravelSortKey','tlTravelSortDirection']){
 document.getElementById(id).addEventListener('change',()=>{if(sheetRows.length&&select.value)showDay()});
}

function showDay(){if(select.value){calButton.textContent=localDate(select.value).toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Bangkok'})+' ▾';calYear=+select.value.slice(0,4);calMonth=+select.value.slice(5,7)-1;if(!calPanel.hidden)drawCalendar()}const chosen=sheetRows.filter(r=>r.date===select.value);window.timelineStockInput={day:select.value,receipt:chosen.reduce((sum,r)=>sum+(Number(r.volume)||0),0)/1e6,complete:chosen.length>0&&chosen.every(r=>Number(r.volume)>0)};render(chosen,'อ่านจาก Google Sheets · '+new Date().toLocaleTimeString('th-TH',{timeZone:'Asia/Bangkok'})+' น.'+(chosen.some(r=>r.reviewRequired)?' · ⚠ รอตรวจทะเบียน':''));document.getElementById('tlReportDate').textContent='วันที่ '+new Date(select.value+'T12:00:00+07:00').toLocaleDateString('th-TH',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Bangkok'});window.dispatchEvent(new Event('timeline-stock-update'));}
async function refreshSheet(){refresh.disabled=true;document.getElementById('tlNote').textContent='กำลังอ่าน Google Sheets…';try{const result=await window.FuelSheet.load();const days=[...new Set(result.map(r=>r.date))].sort();if(!days.length)throw Error('ชีตยังไม่มีรายการรถ');const previous=select.value;sheetRows=result;window.fuelTripsAllRows=result;select.replaceChildren(...days.map(day=>{const o=document.createElement('option');o.value=day;o.textContent=day;return o}));select.value=days.includes(previous)?previous:days.at(-1);showDay();if(cachedFuelSummary)renderFuelSummary(cachedFuelSummary)}catch(e){document.getElementById('tlNote').textContent='อ่านชีตไม่สำเร็จ: '+e.message+(sheetRows.length?' · กราฟที่เห็นเป็นข้อมูลจากการโหลดครั้งก่อน':'')}finally{refresh.disabled=false}}
const sortSelect=document.getElementById('tlTravelSortKey'),sortDirection=document.getElementById('tlTravelSortDirection');for(const key of ['order','round','plate','out','volume'])sortSelect.add(new Option(key,key));document.querySelectorAll('.tl-table th:not(.tl-chart-head)').forEach((th,i)=>{const key=['order','round','plate','firstIn','unloading','out','volume'][i];th.tabIndex=0;th.style.cursor='pointer';const activate=()=>{sortDirection.value=sortSelect.value===key&&sortDirection.value==='asc'?'desc':'asc';sortSelect.value=key;document.querySelectorAll('.tl-table th').forEach(h=>h.removeAttribute('aria-sort'));th.setAttribute('aria-sort',sortDirection.value==='asc'?'ascending':'descending');showDay()};th.onclick=activate;th.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate()}}});document.querySelectorAll('.tl-table th')[3].setAttribute('aria-sort','ascending');select.onchange=showDay;refresh.onclick=()=>{refreshSheet();refreshFuelSummary()};await refreshSheet();
/* Fuel Oil summary is a read-only feed from the existing CHN Fuel Oil Apps Script.
   A failed request never interrupts the Timeline, PCU chart or PNG export. */
const fuelSummaryUrl='https://script.google.com/macros/s/AKfycbzDvnbDYotfXf4_5FkYZ1WK0sy-BYOxPlgu594uu-NX9xM_ZUDfucU57kDMqdvk5mXF/exec';
function loadFuelSummary(){
 return new Promise((resolve,reject)=>{
  const callback='chnOilSummary_'+Date.now()+'_'+Math.floor(Math.random()*1e5);
  const script=document.createElement('script');let timer;
  function done(){clearTimeout(timer);script.remove();delete window[callback]}
  window[callback]=data=>{done();if(!data||data.ok!==true)reject(Error('Fuel Oil ไม่ส่งข้อมูลสรุป'));else resolve(data)};
  script.onerror=()=>{done();reject(Error('ไม่สามารถเชื่อมต่อ Fuel Oil ได้'))};
  timer=setTimeout(()=>{done();reject(Error('หมดเวลารอข้อมูล Fuel Oil'))},18000);
  script.src=fuelSummaryUrl+'?action=oilTruckSummary&callback='+callback+'&_='+Date.now();
  document.head.append(script);
 });
}

/* Reconcile Fuel Oil summary against the verified gate/receipt records.
   Each delivery is counted once by date and assigned to the corresponding Lot.
   Never add the two systems' cumulative amounts together. */
function reconcileFuelReceipts(data){
 const lots=Array.isArray(data.lots)?data.lots:[];
 const dateRe=/^\d{4}-\d{2}-\d{2}$/;
 const trend=Array.isArray(data.trend)?data.trend:[];
 const sourceByDay=new Map(trend.filter(x=>dateRe.test(String(x.day))).map(x=>[x.day,x]));
 const timeLineByDay=new Map();
 for(const row of sheetRows){
  if(!dateRe.test(String(row.date)))continue;
  const group=timeLineByDay.get(row.date)||{day:row.date,litres:0,trips:0,complete:true};
  group.trips++;
  const litres=Number(row.volume);
  if(!Number.isFinite(litres)||litres<=0||row.reviewRequired)group.complete=false;
  else group.litres+=litres;
  timeLineByDay.set(row.date,group);
 }
 const assigned=new Map();
 const lotForDay=(day)=>{
  const matches=lots.filter(l=>dateRe.test(String(l.startDate))&&day>=l.startDate&&(!dateRe.test(String(l.endDate))||day<=l.endDate));
  return matches.sort((a,b)=>String(b.startDate).localeCompare(String(a.startDate)))[0]||null;
 };
 for(const [day,g] of timeLineByDay){
  const lot=lotForDay(day);
  if(lot)assigned.set(day,{...g,lotNo:String(lot.lotNo),ml:g.litres/1e6});
 }
 const getJdaForLot=(point,lot)=>{
  if(!point)return null;
  const allocations=point.receiptByLot;
  if(allocations&&typeof allocations==='object'){
   const entry=Object.entries(allocations).find(([k])=>String(k).trim().toLowerCase()===String(lot.lotNo).trim().toLowerCase());
   if(entry){const n=Number(entry[1]);return Number.isFinite(n)?n:null}
   // The explicit receipt-by-Lot allocation does not contain this Lot.
   if(Object.keys(allocations).length)return 0;
  }
  const matches=lots.filter(l=>dateRe.test(String(l.startDate))&&point.day>=l.startDate&&(!dateRe.test(String(l.endDate))||point.day<=l.endDate));
  const n=Number(point.receipt);
  return matches.length===1&&point.receipt!==null&&point.receipt!==undefined&&Number.isFinite(n)?n:null;
 };
 const rows=[],overrides=new Map(),adjustedLots=[];
 const addDay=(s,days)=>new Date(Date.parse(s+'T00:00:00Z')+days*86400000).toISOString().slice(0,10);
 for(const lot of lots){
  const lotNo=String(lot.lotNo),start=String(lot.startDate||'');
  if(!dateRe.test(start)){adjustedLots.push({...lot});continue}
  const tracked=[...assigned.values()].filter(x=>x.lotNo===lotNo);
  const knownSourceDays=[...sourceByDay.keys()].filter(day=>day>=start&&(!dateRe.test(String(lot.endDate))||day<=lot.endDate));
  const endCandidates=[...tracked.map(x=>x.day),...knownSourceDays,String(data.day||'')].filter(date=>dateRe.test(date)&&date>=start);
  if(!endCandidates.length){adjustedLots.push({...lot});continue}
  const endLimit=dateRe.test(String(lot.endDate))?lot.endDate:'9999-12-31';
  const end=endCandidates.sort().at(-1)<endLimit?endCandidates.at(-1):endLimit;
  const collected=[];let completeCoverage=true;
  for(let day=start,index=0;day<=end&&index<366;day=addDay(day,1),index++){
   const gate=assigned.get(day);
   const timeline=gate?.lotNo===lotNo?gate:null;
   const jda=getJdaForLot(sourceByDay.get(day),lot);
   const timelineOk=Boolean(timeline?.complete);
   const selected=timelineOk?timeline.ml:jda;
   if(selected===null)completeCoverage=false;
   // The daily preference is Timeline, with JDA as fallback (not addition).
   if(timeline||jda!==null){
    const delta=timelineOk&&jda!==null?timeline.ml-jda:null;
    const status=timeline&&!timelineOk?'Timeline ยังไม่ครบ ใช้ JDA':timelineOk?(jda===null?'ใช้ Timeline':Math.abs(delta)<=.001?'ยอดตรงกัน':'ยอดต่าง ใช้ Timeline'):'ใช้ JDA';
    collected.push({day,lotNo,ml:timeline?.ml??null,sourceAmount:jda,selected,delta,
     origin:timelineOk?'Timeline':'JDA',review:Boolean(timeline&&!timelineOk),status});
   }
  }
  if(addDay(start,366)<=end)completeCoverage=false;
  const base=Number(lot.received)||0;
  let total=base,method='jda-baseline';
  if(completeCoverage){
   total=collected.reduce((sum,r)=>sum+(r.selected||0),0);method='daily-reconciled';
  }else{
   // Protect historical JDA totals if its daily feed is truncated:
   // adjust only matched dates and append newer Timeline-only receipts.
   const jdaThrough=dateRe.test(String(data.day))?String(data.day):'9999-12-31';
   for(const row of collected){
    if(row.origin!=='Timeline')continue;
    if(row.sourceAmount!==null)total+=row.ml-row.sourceAmount;
    else if(row.day>jdaThrough)total+=row.ml;
   }
   if(total!==base)method='adjusted-baseline';
  }
  if(method!=='jda-baseline')overrides.set(lotNo,total);
  adjustedLots.push({...lot,received:total,remaining:Math.max(0,(Number(lot.target)||0)-total),
   receiptMethod:method,verifiedFromFuelTrips:method==='daily-reconciled'});
  rows.push(...collected);
 }
 const oldTotal=lots.reduce((s,l)=>s+(Number(l.received)||0),0);
 const newTotal=adjustedLots.reduce((s,l)=>s+(Number(l.received)||0),0);
 return {lots:adjustedLots,receivedTotal:(Number(data.receivedTotal)||oldTotal)+(newTotal-oldTotal),
  daily:rows.sort((a,b)=>b.day.localeCompare(a.day)||b.lotNo.localeCompare(a.lotNo)),overrides};
}

/* Continue the stock series from the last genuine source reading using verified
   FuelTrips receipts. Forecast values are explicitly labelled, never actuals. */
function extendFuelStock(data){
 const validDay=x=>/^\d{4}-\d{2}-\d{2}$/.test(String(x||''));
 const valid=x=>x!==null&&x!==undefined&&x!==''&&Number.isFinite(Number(x));
 const trend=(Array.isArray(data.trend)?data.trend:[]).filter(x=>validDay(x.day)).map(x=>({...x})).sort((a,b)=>a.day.localeCompare(b.day));
 const anchored=trend.filter(x=>valid(x.stock));
 const reported=validDay(data.day)&&valid(data.stock)?{day:String(data.day),stock:Number(data.stock)}:null;
 const lastTrend=anchored.at(-1);
 const anchor=reported&&(!lastTrend||reported.day>=lastTrend.day)?reported:lastTrend;
 if(!anchor)return {...data,stockProjectionUnavailable:true};
 const verified=new Map();
 for(const row of sheetRows){
  if(!validDay(row.date))continue;
  const entry=verified.get(row.date)||{count:0,litres:0,complete:true};
  entry.count++;
  const n=Number(row.volume);
  if(!Number.isFinite(n)||n<=0||row.reviewRequired)entry.complete=false;
  else entry.litres+=n;
  verified.set(row.date,entry);
 }
 const newest=[...verified.keys()].sort().at(-1);
 if(!newest||newest<=anchor.day)return {...data,stockEstimated:false,stockProjectionUnavailable:false};
 const dayMs=86400000;
 const daysBetween=(a,b)=>Math.round((Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/dayMs);
 const gap=daysBetween(anchor.day,newest);
 if(gap>120)return {...data,stockProjectionUnavailable:true,stockProjectionIssue:'ข้อมูลตั้งต้นเก่าเกิน 120 วัน ไม่สามารถคำนวณต่ออย่างน่าเชื่อถือ'};
 const source=new Map(trend.map(x=>[x.day,x]));
 // Business rule: absent upstream consumption means zero use; never infer it from history.
 const fallbackUse=0;
 let stock=Number(anchor.stock),lastReceipt=0,lastUse=fallbackUse,missingReceipts=0,assumedUse=0;
 const additions=[];
 for(let k=1;k<=gap;k++){
  const day=new Date(Date.parse(anchor.day+'T00:00:00Z')+k*dayMs).toISOString().slice(0,10);
  const src=source.get(day);
  // An explicit later source Stock reading always replaces an estimate.
  if(src&&valid(src.stock)){stock=Number(src.stock);continue}
  const row=verified.get(day);
  const sourceReceipt=src&&valid(src.receipt)?Number(src.receipt):null;
  let receipt=0,unverified=false;
  if(row?.complete){receipt=row.litres/1e6}
  else if(sourceReceipt!==null){receipt=sourceReceipt}
  else{unverified=true;missingReceipts++}
  const actualUse=src&&valid(src.consumption)?Number(src.consumption):null;
  const use=actualUse!==null?actualUse:fallbackUse;
  if(actualUse===null)assumedUse++;
  stock+=receipt-use;
  lastReceipt=receipt;lastUse=use;
  // Attribute verified truck receipts by the active contract delivery window.
  // Only allocate automatically if exactly one Lot covers the date.
  const matchingLots=(Array.isArray(data.lots)?data.lots:[]).filter(l=>validDay(l.startDate)&&day>=l.startDate&&(!validDay(l.endDate)||day<=l.endDate));
  const receiptByLot=row?.complete&&matchingLots.length===1
   ?{[String(matchingLots[0].lotNo)]:receipt}
   :row?.complete?{'ไม่ระบุ Lot':receipt}:src?.receiptByLot;
  additions.push({...(src||{}),day,stock,receipt,consumption:use,estimated:true,receiptUnverified:unverified,receiptByLot});
 }
 const byDate=new Map(trend.map(x=>[x.day,x]));
 for(const row of additions)byDate.set(row.day,row);
 return {...data,day:newest,stock,receipt:lastReceipt,consumption:lastUse,trend:[...byDate.values()].sort((a,b)=>a.day.localeCompare(b.day)),
  stockEstimated:true,stockProjectionUnavailable:false,stockAnchorDay:anchor.day,stockAnchorValue:Number(anchor.stock),
  estimateMissingReceiptDays:missingReceipts,estimateUseDays:assumedUse,estimateDefaultUse:fallbackUse};
}

/* A per-tank roll-forward needs a measured opening inventory and explicit
   filling/withdrawal allocation. Never invent a split from aggregate trips. */
function renderTankProjection(container,raw,projected){
 const dateRe=/^\d{4}-\d{2}-\d{2}$/;
 const line=document.createElement('details');line.className='fo-reconcile';
 const title=document.createElement('summary');title.textContent='คำนวณระดับน้ำมันแยกถัง Tank 1 / 2 / 3';line.append(title);
 const note=document.createElement('p');note.className='fo-reconcile-note';note.textContent='ข้อมูลรถบอกยอดรับรวม แต่ไม่บอกว่าลงถังใด ต้องระบุยอดตั้งต้นและสัดส่วนรับเข้า/ใช้ออกจากแต่ละถัง จึงจะคำนวณแยกถังได้ (ตัวเลขที่ได้เป็นประมาณการ ไม่ใช่ระดับวัดจริง)';
 line.append(note);
 const input=(label,value,type='number')=>{const wrap=document.createElement('label');wrap.style.cssText='display:flex;flex-direction:column;gap:3px;font-size:12px;color:#315572';wrap.textContent=label;const el=document.createElement('input');el.type=type;el.value=value??'';el.style.cssText='padding:8px;border:1px solid #b9cadd;border-radius:7px;min-width:0;width:100%;font:inherit';if(type==='number'){el.step='.001';el.min='0'}wrap.append(el);return {wrap,el}};
 const grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0';
 let cfg={};try{cfg=JSON.parse(localStorage.getItem('chnTimelineTankProjectionV1')||'{}')||{}}catch(_){}
 const date=input('วันที่ Stock ตั้งต้น',cfg.day||raw.day||'','date');
 date.wrap.style.gridColumn='1 / -1';grid.append(date.wrap);
 const opening=[0,1,2].map(i=>input('Tank '+(i+1)+' ตั้งต้น (ML)',cfg.open?.[i]));
 const receives=[0,1,2].map(i=>input('Tank '+(i+1)+' รับเข้า (%)',cfg.inPct?.[i]));
 const uses=[0,1,2].map(i=>input('Tank '+(i+1)+' ใช้งาน (%)',cfg.outPct?.[i]));
 for(const group of [opening,receives,uses])for(const it of group)grid.append(it.wrap);
 line.append(grid);
 const save=document.createElement('button');save.type='button';save.className='fo-chart-period';save.textContent='คำนวณแยกถัง';save.style.cssText='padding:8px 12px;cursor:pointer;border:1px solid #b9cadd;border-radius:8px;background:#e9f4ff;color:#194d78;font-weight:700';
 const result=document.createElement('p');result.className='fo-reconcile-note';result.style.whiteSpace='pre-line';
 line.append(save,result);container.append(line);
 function calc(){
  const day=date.el.value,open=opening.map(x=>Number(x.el.value)),inPct=receives.map(x=>Number(x.el.value)),outPct=uses.map(x=>Number(x.el.value));
  if(!dateRe.test(day)||opening.some(x=>x.el.value==='')||receives.some(x=>x.el.value==='')||uses.some(x=>x.el.value==='')){result.textContent='กรอกวันที่ ยอดตั้งต้นทั้ง 3 ถัง และสัดส่วนรับเข้า/ใช้งานให้ครบ';return}
  if(day>projected.day){result.textContent='วันที่ตั้งต้นต้องไม่ใหม่กว่าวันที่คำนวณ';return}
  const sum=x=>x.reduce((a,b)=>a+b,0);
  if([...open,...inPct,...outPct].some(v=>!Number.isFinite(v)||v<0)||Math.abs(sum(inPct)-100)>.01||Math.abs(sum(outPct)-100)>.01){result.textContent='สัดส่วนรับเข้าและใช้งานแต่ละชุดต้องรวม 100% และทุกค่าต้องไม่ติดลบ';return}
  const cap=[13,13,1.1];
  if(open.some((v,i)=>v>cap[i]+.001)){result.textContent='ยอดตั้งต้นเกินความจุที่ตั้งไว้ (Tank 1/2 = 13 ML, Tank 3 = 1.1 ML)';return}
  try{localStorage.setItem('chnTimelineTankProjectionV1',JSON.stringify({day,open,inPct,outPct}))}catch(_){}
  const points=new Map((projected.trend||[]).filter(x=>dateRe.test(x.day)).map(x=>[x.day,x]));
  const v=[...open];let gaps=0,assumptions=0;
  for(let t=Date.parse(day+'T00:00:00Z')+86400000;t<=Date.parse(projected.day+'T00:00:00Z');t+=86400000){
   const d=new Date(t).toISOString().slice(0,10),p=points.get(d);
   const rec=p?.receipt!=null&&Number.isFinite(Number(p.receipt))?Number(p.receipt):0;
   const use=p?.consumption!==null&&p?.consumption!==undefined&&p?.consumption!==''&&Number.isFinite(Number(p.consumption))?Number(p.consumption):0;
   if(!p)gaps++;
   if(p?.estimated||!p)assumptions++;
   for(let i=0;i<3;i++)v[i]+=(rec*inPct[i]-use*outPct[i])/100;
  }
  const bad=v.some((x,i)=>x<-.001||x>cap[i]+.001);
  const anchorWarning=day===raw.day&&raw.stock!=null&&Math.abs(sum(open)-Number(raw.stock))>.05?' ⚠ ผลรวมตั้งต้นไม่ตรงกับ Stock รวมต้นทาง':'';
  result.textContent='ประมาณการ ณ '+projected.day+'\n'+v.map((x,i)=>'Tank '+(i+1)+' ≈ '+x.toFixed(3)+' ML').join('\n')+'\nรวม ≈ '+sum(v).toFixed(3)+' ML'+(bad?'\n⚠ มีถังต่ำกว่า 0 หรือเกินความจุ ต้องแก้สัดส่วน/ข้อมูลตั้งต้น':'')+(gaps?'\n⚠ วันไม่มีข้อมูลต้นทาง '+gaps+' วัน':'')+(assumptions?'\nใช้ค่าประมาณการ '+assumptions+' วัน':'')+anchorWarning;
 }
 save.onclick=calc;
 if(cfg.day&&Array.isArray(cfg.open)&&Array.isArray(cfg.inPct)&&Array.isArray(cfg.outPct)){line.open=true;calc()}
}

function renderFuelSummary(data){
 const host=document.getElementById('foContent'),source=document.getElementById('foSource');
 const number=value=>Number.isFinite(Number(value))?Number(value).toLocaleString('th-TH',{minimumFractionDigits:3,maximumFractionDigits:3}):'—';
 const text=(tag,cls,value)=>{const node=document.createElement(tag);if(cls)node.className=cls;node.textContent=String(value);return node};
 const date=iso=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(String(iso)))return String(iso||'—');const [y,m,d]=iso.split('-');return d+'/'+m+'/'+String(Number(y)+543).slice(-2)};
 const rawData=data;window.fuelOilLiveTrend=Array.isArray(rawData.trend)?rawData.trend:[];data=extendFuelStock(data);
 const reconciled=reconcileFuelReceipts(data);
 // Forecast only from verified deliveries and the remaining contractual amount.
 // Daily expected receipt cannot exceed either the latest verified daily receipt
 // or the unreceived contract balance; missing future consumption is zero.
 const verifiedDays=new Map();
 for(const trip of sheetRows){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(String(trip.date)))continue;
  const daily=verifiedDays.get(trip.date)||{litres:0,count:0,complete:true};
  daily.count++;
  if(trip.reviewRequired||!(Number(trip.volume)>0))daily.complete=false;
  else daily.litres+=Number(trip.volume);
  verifiedDays.set(trip.date,daily);
 }
 const latestDay=[...verifiedDays.keys()].sort().at(-1)||null;
 const recent=latestDay?verifiedDays.get(latestDay):null;
 const latestReceipt=recent?.complete&&recent.litres>0?recent.litres/1e6:null;
 const eligibleLots=reconciled.lots.filter(l=>latestDay&&/^\d{4}-\d{2}-\d{2}$/.test(String(l.startDate||''))&&String(l.startDate)<=latestDay&&(!/^\d{4}-\d{2}-\d{2}$/.test(String(l.endDate||''))||latestDay<=String(l.endDate)));
 eligibleLots.sort((a,b)=>String(b.startDate).localeCompare(String(a.startDate)));
 const forecastLot=eligibleLots[0]||null;
 const remaining=forecastLot&&forecastLot.remaining!==null&&forecastLot.remaining!==undefined&&Number.isFinite(Number(forecastLot.remaining))?Math.max(0,Number(forecastLot.remaining)):null;
 const nextDay=latestDay?new Date(Date.parse(latestDay+'T00:00:00Z')+86400000).toISOString().slice(0,10):null;
 window.fuelNextDayPlan=nextDay&&latestReceipt!==null&&remaining!==null?{baseDay:latestDay,day:nextDay,lotNo:String(forecastLot.lotNo),latestReceipt,remaining,receipt:Math.min(latestReceipt,remaining),consumption:0}:null;
 window.dispatchEvent(new Event('timeline-stock-update'));
 source.textContent=(data.stockEstimated?'ประมาณการ Stock ต่อจาก Fuel Oil '+date(data.stockAnchorDay)+' → '+date(data.day):'Fuel Oil '+date(data.day))+' · เทียบยอด FuelTrips ล่าสุด'+(reconciled.overrides.size?' · ปรับยอดรับจริงจากรายการที่ยืนยันแล้ว':'');
 const lots=reconciled.lots;
 const lotPalette=['#2baf91','#3799d0','#9776ca','#ee9a3b'];
 const lotColor=lotNo=>{const n=Number(String(lotNo).match(/\d+/)?.[0]);return Number.isInteger(n)&&n>0?lotPalette[(n-1)%lotPalette.length]:'#8a98a8'};
 const trend=(Array.isArray(data.trend)?data.trend:[]).filter(p=>/^\d{4}-\d{2}-\d{2}$/.test(String(p.day)));
 const main=text('div','fo-lot-card','');main.textContent='';
 const title=text('div','fo-card-heading','สรุปการรับน้ำมันตามสัญญา');main.append(title);
 const activeLots=lots.filter(lot=>/^\d{4}-\d{2}-\d{2}$/.test(String(lot.startDate||''))&&String(lot.startDate)<=String(data.day)&&(!lot.endDate||String(lot.endDate)>=String(data.day)));
 const currentLot=activeLots.sort((a,b)=>String(b.startDate).localeCompare(String(a.startDate)))[0]||null;
 const currentRemaining=currentLot?Math.max(0,Number(currentLot.remaining)||0):null;
 const tiles=document.createElement('div');tiles.className='fo-metrics';
 for(const [caption,value,cls] of [['รับแล้วรวม',reconciled.receivedTotal,'received'],['คงเหลือสัญญาปัจจุบัน'+(currentLot?' ('+currentLot.lotNo+')':''),currentRemaining,'remaining'],['รวมตามสัญญา',data.targetTotal,'target']]){
  const box=text('div','fo-metric '+cls,'');box.append(text('small','',caption),text('strong','',(value===null?'—':number(value)+' ML')));tiles.append(box)
 }
 main.append(tiles);
 const pct=Number(data.targetTotal)>0?Math.min(100,Number(reconciled.receivedTotal)/Number(data.targetTotal)*100):0;
 const progress=text('div','fo-progress','');const fill=text('span','','');fill.style.width=pct.toFixed(2)+'%';progress.append(fill);
 main.append(progress,text('div','fo-pct','รับแล้ว '+pct.toFixed(1)+'% ของสัญญา'));
 const grid=document.createElement('div');grid.className='fo-lots';
 const head=text('div','fo-lot-row fo-lot-label','');for(const t of ['Lot / ช่วงรับน้ำมัน','รับจริง','คงเหลือ','สัญญา'])head.append(text('span','',t));grid.append(head);
 for(const lot of lots){
  const row=text('div','fo-lot-row','');row.style.setProperty('--fo-lot-color',lotColor(lot.lotNo));
  const label=text('span','fo-lot-name','');label.append(text('b','',lot.lotNo),text('small','',date(lot.startDate)+' – '+date(lot.endDate)));row.append(label);
  const target=Number(lot.target)||0,receipt=Number(lot.received)||0,remaining=Number(lot.remaining)||0;
  for(const [value,kind] of [[receipt,'received'],[remaining,'remaining'],[target,'target']]){
   const cell=text('span','fo-lot-cell '+kind,'');const bar=text('i','fo-heat','');
   bar.style.width=(target>0?Math.min(100,value/target*100):0).toFixed(2)+'%';
   cell.append(bar,text('b','',number(value)));row.append(cell);
  }
  grid.append(row);
 }
 if(!lots.length)grid.append(text('p','fo-status','ไม่มีข้อมูล Lot จาก Fuel Oil'));
 main.append(grid);
 renderTankProjection(main,rawData,data);
 const comparison=document.createElement('details');comparison.className='fo-reconcile';
 const titleCompare=document.createElement('summary');
 const mismatches=reconciled.daily.filter(x=>x.review||x.sourceAmount===null||Math.abs(x.delta)>0.001).length;
 titleCompare.textContent='ตรวจสอบยอดรายวัน Fuel Oil ↔ FuelTrips ('+reconciled.daily.length+' วัน'+(mismatches?' · ต้องเทียบ '+mismatches+' วัน':'')+')';
 comparison.append(titleCompare);
 if(mismatches)comparison.open=true;
 const scroll=text('div','fo-reconcile-scroll','');
 const table=document.createElement('table');table.className='fo-reconcile-table';
 const header=document.createElement('thead');const hr=document.createElement('tr');
 for(const h of ['วันที่','Fuel Oil (ML)','FuelTrips (ML)','ผลต่าง','สถานะ'])hr.append(text('th','',h));
 header.append(hr);table.append(header);
 const body=document.createElement('tbody');
 for(const line of reconciled.daily){
  const tr=document.createElement('tr');
  const delta=line.delta;
  const statusLine=line.status;
  const values=[date(line.day)+' · '+line.lotNo,line.sourceAmount===null?'—':number(line.sourceAmount),line.ml===null?'—':number(line.ml),delta===null?'—':(delta>0?'+':'')+number(delta),statusLine];
  for(let i=0;i<values.length;i++)tr.append(text('td',i===4?(statusLine==='ตรงกัน'?'fo-reconcile-ok':'fo-reconcile-alert'):'',values[i]));
  body.append(tr);
 }
 table.append(body);scroll.append(table);comparison.append(scroll);
 comparison.append(text('div','fo-reconcile-note','ยอดรายวันเลือก Timeline ก่อน ถ้าไม่มีหรือข้อมูลไม่ครบ ใช้ JDA; คำนวณ Lot จากยอดรายวันที่มีครบ ถ้าข้อมูลเก่าขาดช่วงจะปรับส่วนต่างกับยอดสะสม JDA โดยไม่บวกซ้ำ'));
 if(reconciled.daily.length)main.append(comparison);
 const right=text('div','fo-right','');const panel=text('div','fo-chart-card','');panel.append(text('div','fo-card-heading','Effective Stock / Consumption / Receipts'));
 const legend=text('div','fo-chart-legend','');for(const [label,color] of [['Effective Stock','stock'],['Consumption','use']])legend.append(text('span',color,'● '+label));
 for(const lot of lots){const item=text('span','fo-lot-legend','● '+lot.lotNo);item.style.color=lotColor(lot.lotNo);legend.append(item)}
 if(trend.some(p=>p.receiptByLot&&Number(p.receiptByLot['ไม่ระบุ Lot'])>0))legend.append(text('span','fo-unallocated','● ไม่ระบุ Lot (ไม่มีช่วง Lot ที่ตรงกัน)'));
 panel.append(legend);
 const svgHost=text('div','fo-chart-host','');panel.append(svgHost);
 const status=text('div','fo-chart-note','');
 panel.append(status);
 let currentChartPeriod=0;
 const makeChart=(period)=>{
  currentChartPeriod=period;
  const shown=period===0?trend:trend.slice(-period);
  svgHost.replaceChildren();
  if(!shown.length){svgHost.append(text('p','fo-status','ยังไม่มีข้อมูลกราฟแนวโน้ม'));return}
  const ns='http://www.w3.org/2000/svg';
  const S=(tag,attr={})=>{const el=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attr))el.setAttribute(k,String(v));return el};
  // Use the actual live card width, not the SVG intrinsic width (300px) or a stale off-DOM measurement.
  const cardWidth=Math.round(panel.getBoundingClientRect().width);
  const hostWidth=Math.round(svgHost.getBoundingClientRect().width);
  const W=Math.max(320,Math.round(Math.max(hostWidth,cardWidth-28)||600)),H=Math.max(270,Math.min(370,Math.round(W*.45))),L=46,R=46,T=22,B=48,pw=W-L-R,ph=H-T-B;
  const valid=shown.filter(p=>Number.isFinite(Number(p.stock))&&p.stock!==null);
  const maxStock=Math.max(18,...valid.map(p=>Number(p.stock)))*1.05;
  const maxFlow=Math.max(1.6,...shown.map(p=>Math.max(Number(p.receipt)||0,Number(p.consumption)||0)))*1.12;
  const x=i=>L+(shown.length<=1?pw/2:i*pw/(shown.length-1));
  const ys=v=>T+ph*(1-Math.max(0,Number(v))/maxStock);
  const yf=v=>T+ph*(1-Math.max(0,Number(v))/maxFlow);
  const svg=S('svg',{viewBox:'0 0 '+W+' '+H,width:W,height:H,preserveAspectRatio:'xMinYMin meet',role:'img','aria-label':'กราฟแนวโน้ม Stock, Consumption และ Receipts'});
  // Explicit layout width is also respected by JPG/PNG DOM capture.
  svg.style.cssText='display:block;width:100%!important;max-width:100%!important;height:auto;min-height:270px';
  const ticks=4;for(let i=0;i<=ticks;i++){let y=T+i*ph/ticks;svg.append(S('line',{x1:L,y1:y,x2:W-R,y2:y,stroke:'#e7edf5','stroke-width':1}));const txt=S('text',{x:L-8,y:y+4,'text-anchor':'end',class:'fo-axis'});txt.textContent=(maxStock*(1-i/ticks)).toFixed(0);svg.append(txt)}
  for(const [limit,color] of [[5,'#d9aa33'],[2,'#e06b74']]){let y=ys(limit);svg.append(S('line',{x1:L,y1:y,x2:W-R,y2:y,stroke:color,'stroke-dasharray':'5 5','stroke-width':1.2,opacity:.75}))}
  const barwidth=Math.min(9,Math.max(2,pw/Math.max(25,shown.length)/3));
  const stockParts=[],consumptionParts=[];
  shown.forEach((p,i)=>{
   const xx=x(i),actual=Number(p.stock),hasStock=p.stock!==null&&p.stock!==undefined&&Number.isFinite(actual);
   const used=Number(p.consumption);
   const hasConsumption=p.consumption!==null&&p.consumption!==undefined&&p.consumption!==''&&Number.isFinite(used);
   if(hasConsumption)consumptionParts.push((!i||shown[i-1].consumption===null||shown[i-1].consumption===undefined||shown[i-1].consumption===''?'M':'L')+xx.toFixed(1)+' '+yf(used).toFixed(1));
   // Each daily receipt is a stacked bar with the same Lot colors as its summary row.
   const portions=p.receiptByLot&&typeof p.receiptByLot==='object'?p.receiptByLot:{};
   let accum=0;
   for(const [lotNo,raw] of Object.entries(portions)){
    const amount=Math.max(0,Number(raw)||0);if(!amount)continue;
    const base=yf(accum),top=yf(accum+amount);
    const color=lotNo==='ไม่ระบุ Lot'?'#8a98a8':lotColor(lotNo);
    const rect=S('rect',{x:xx+1,y:top,width:barwidth,height:Math.max(0,base-top),rx:1,fill:color,class:'fo-receipt-lot-bar','data-lot':lotNo});
    const title=S('title');title.textContent=p.day+' · '+lotNo+' รับ '+number(amount)+' ML';rect.append(title);svg.append(rect);
    accum+=amount;
   }
   // Older production feeds do not include per-Lot daily allocation: mark
   // unsplit receipt explicitly rather than inventing a Lot split.
   if(!Object.keys(portions).length&&Number(p.receipt)>0){const value=Number(p.receipt),rect=S('rect',{x:xx+1,y:yf(value),width:barwidth,height:Math.max(0,yf(0)-yf(value)),fill:'#8a98a8',class:'fo-receipt-unallocated'});
    const title=S('title');title.textContent=p.day+' · รับ '+number(value)+' ML · ยังไม่มีข้อมูลแยก Lot';rect.append(title);svg.append(rect)}
   if(hasStock)stockParts.push((i===0||shown[i-1].stock===null?'M':'L')+xx.toFixed(1)+' '+ys(actual).toFixed(1));
   if(hasStock&&(i===shown.length-1||i%Math.max(1,Math.floor(shown.length/12))===0)){let c=S('circle',{cx:xx,cy:ys(actual),r:2.3,fill:'#1773c8'});const title=S('title');title.textContent=p.day+' · Stock '+number(actual)+' ML';c.append(title);svg.append(c)}
  });
  // Consumption is a green line; only fuel receipts remain as Lot-colored bars.
  svg.append(S('path',{d:consumptionParts.join(' '),fill:'none',stroke:'#20aa98','stroke-width':2.5,'stroke-linecap':'round','stroke-linejoin':'round',class:'fo-consumption-line'}));
  shown.forEach((p,i)=>{
   const used=Number(p.consumption);
   if(p.consumption===null||p.consumption===undefined||p.consumption===''||!Number.isFinite(used))return;
   if(i===shown.length-1||i%Math.max(1,Math.floor(shown.length/12))===0){
    const point=S('circle',{cx:x(i),cy:yf(used),r:2.6,fill:'#20aa98',stroke:'#fff','stroke-width':.8});
    const title=S('title');title.textContent=p.day+' · ใช้ '+number(used)+' ML';point.append(title);svg.append(point);
   }
  });
  svg.append(S('path',{d:stockParts.join(' '),fill:'none',stroke:'#1773c8','stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round'}));
  const step=Math.max(1,Math.ceil(shown.length/8));
  shown.forEach((p,i)=>{if(i%step!==0&&i!==shown.length-1)return;const tick=S('text',{x:x(i),y:H-18,'text-anchor':'middle',class:'fo-axis'});tick.textContent=date(p.day).slice(0,5);svg.append(tick)});
  svgHost.append(svg);
  status.textContent='สีการรับน้ำมันจัดสรรตามสัดส่วน Lot ในแผน Fuel Oil · Stock ML (ซ้าย) · ใช้/รับ ML/วัน (ขวา) · '+date(shown[0].day)+' – '+date(shown[shown.length-1].day)+(data.gapDetected?' · ข้อมูล Stock ขาดช่วง':'');
 };
 const choices=text('div','fo-chart-period','');for(const [label,days] of [['30 วัน',30],['60 วัน',60],['ทั้งหมด',0]]){const btn=text('button','',''+label);btn.type='button';if(days===0)btn.classList.add('active');btn.onclick=()=>{choices.querySelectorAll('button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');makeChart(days)};choices.append(btn)}panel.querySelector('.fo-card-heading').append(choices);right.append(panel);
 const snapshot=text('div','fo-snapshot','');snapshot.append(text('div','fo-card-heading',(data.stockEstimated?'ประมาณการจากยอดเติม · ':'สถานะล่าสุด · ')+date(data.day)));
 if(data.stockEstimated)snapshot.append(text('p','fo-reconcile-note','ยอดประมาณ: ใช้ยอดรับจาก FuelTrips; วันที่ต้นทางไม่บันทึกการใช้น้ำมันให้นับเป็น 0 ML · วันไม่ทราบยอดรับ '+data.estimateMissingReceiptDays+' วัน · วันต้นทางไม่มีข้อมูลใช้ '+data.estimateUseDays+' วัน · ไม่ใช่ค่าระดับถังที่วัดจริง'));
 if(data.stockProjectionUnavailable)snapshot.append(text('p','fo-reconcile-note',data.stockProjectionIssue||'ยังไม่มีค่า Stock ตั้งต้นสำหรับคำนวณต่อ'));
 for(const [label,value,unit,kind] of [['Effective Stock',data.stock,'ML','stock'],['รับวันนี้',data.receipt,'ML','receipt'],['ใช้วันนี้',data.consumption,'ML','use']]){
  const stat=text('div','fo-snapshot-stat '+kind,'');stat.append(text('span','',label),text('strong','',number(value)+' '+unit));snapshot.append(stat);
 }
 const nextPlan=window.fuelNextDayPlan;
 if(nextPlan&&String(data.day)===nextPlan.baseDay&&data.stock!==null&&Number.isFinite(Number(data.stock))){
  const future=text('div','fo-snapshot-stat forecast','');
  future.style.cssText='margin-top:8px;padding:12px;background:#eaf4ff;border:1px solid #bfdcf5;border-radius:10px;display:flex;flex-direction:column;gap:4px';
  future.append(text('span','','คาดการณ์ Effective Stock วันที่ '+date(nextPlan.day)));
  const predicted=Number(data.stock)+nextPlan.receipt;
  const total=text('strong','',number(predicted)+' ML');total.style.cssText='font-size:26px;color:#114c83;font-weight:850';future.append(total);
  future.append(text('small','','Stock ล่าสุด '+number(data.stock)+' + รับคาดการณ์ '+number(nextPlan.receipt)+' − ใช้ 0.000 ML'));
  future.append(text('small','','รับล่าสุด '+number(nextPlan.latestReceipt)+' ML · ยอดรับคงเหลือ '+number(nextPlan.remaining)+' ML ('+nextPlan.lotNo+')'));
  snapshot.append(future);
 }
 right.append(snapshot);
 host.replaceChildren(main,right);
 // Re-measure on the next paint, after CSS grid lays out the two-column Fuel Oil section.
 if(host._foChartObserver)host._foChartObserver.disconnect();
 let lastChartWidth=0;
 const drawAtFullWidth=()=>{
  if(!svgHost.isConnected)return;
  const width=Math.round(panel.getBoundingClientRect().width);
  if(width<80)return;
  if(Math.abs(width-lastChartWidth)>1||!svgHost.firstChild){
   lastChartWidth=width;makeChart(currentChartPeriod);
  }
 };
 requestAnimationFrame(()=>requestAnimationFrame(drawAtFullWidth));
 if(typeof ResizeObserver!=='undefined'){
  const observer=new ResizeObserver(()=>requestAnimationFrame(drawAtFullWidth));
  observer.observe(panel);
  host._foChartObserver=observer;
 }
}
async function refreshFuelSummary(){
 const source=document.getElementById('foSource'),area=document.getElementById('foContent');
 try{const data=await loadFuelSummary();cachedFuelSummary=data;try{localStorage.setItem('chnTimelineLastFuelFeed',JSON.stringify(data))}catch(_){}renderFuelSummary(data)}
 catch(err){let saved=null;try{saved=JSON.parse(localStorage.getItem('chnTimelineLastFuelFeed')||'null')}catch(_){}if(saved?.ok===true){cachedFuelSummary=saved;renderFuelSummary(saved);source.textContent+=' · ใช้ข้อมูลต้นทางล่าสุดที่เก็บในเครื่อง (ออฟไลน์)';return}source.textContent='ไม่สามารถเชื่อมต่อ Fuel Oil';area.replaceChildren();const msg=document.createElement('p');msg.className='fo-status fo-error';msg.textContent='ยังโหลดข้อมูล Fuel Oil ไม่สำเร็จ · '+err.message;const a=document.createElement('a');a.href='https://effchn-jda.web.app/';a.target='_blank';a.rel='noopener noreferrer';a.textContent='เปิดระบบ Fuel Oil';area.append(msg,a)}
}
refreshFuelSummary();


})();
