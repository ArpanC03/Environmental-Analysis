const ctx=document.getElementById('chart').getContext('2d');
const chart=new Chart(ctx,{type:'line',data:{labels:[],datasets:[
{label:'Temperature',data:[],borderColor:'red'},
{label:'Humidity',data:[],borderColor:'blue'},
{label:'Gas',data:[],borderColor:'black'},
{label:'Relative',data:[],borderColor:'green'}]}});
async function load(){
const url=`https://api.thingspeak.com/channels/${CHANNEL_ID}/feeds.json?api_key=${READ_API_KEY}&results=20`;
const r=await fetch(url); const j=await r.json();
if(!j.feeds)return;
const f=j.feeds[j.feeds.length-1];
document.getElementById('temp').textContent=f.field1+' °C';
document.getElementById('hum').textContent=f.field2+' %';
document.getElementById('gas').textContent=f.field3;
document.getElementById('rel').textContent=f.field5;
let rel=parseFloat(f.field5||0),q='GOOD';
if(rel>350)q='DANGEROUS'; else if(rel>220)q='POOR'; else if(rel>130)q='MODERATE';
document.getElementById('quality').textContent=q;
chart.data.labels=j.feeds.map(x=>new Date(x.created_at).toLocaleTimeString());
chart.data.datasets[0].data=j.feeds.map(x=>x.field1);
chart.data.datasets[1].data=j.feeds.map(x=>x.field2);
chart.data.datasets[2].data=j.feeds.map(x=>x.field3);
chart.data.datasets[3].data=j.feeds.map(x=>x.field5);
chart.update();
}
load(); setInterval(load,REFRESH_MS);
