'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');

test('Only three VIP houses are bookable; other houses are marked soon',()=>{
 const rows=[...html.matchAll(/^ \{id:'([^']+)',n:'([^']+)',cat:'([^']+)',name:'[^']+'.*?\},?$/gm)];
 assert.equal(rows.length,8,'eight house definitions');
 const available=rows.filter(r=>!r[0].includes('soon:true'));
 assert.equal(available.length,3,'only three houses currently bookable');
 assert.deepEqual(available.map(r=>r[0].match(/name:'([^']+)'/)[1]),['САПФИР','ИЗУМРУД','РУБИН']);
 assert.deepEqual(available.map(r=>r[2]),['01','02','03']);
 assert.ok(available.every(r=>r[3].includes('Vip')),'only VIP among open houses');
});

test('Only VIP is shown as a house category in the catalogue and booking',()=>{
 const catalogue=html.slice(html.indexOf('const filters=['),html.indexOf('const catalogComingSoon='));
 const booking=html.match(/const sortChips=.*$/m)[0];
 assert.match(catalogue,/id:'VIP'/);
 assert.match(booking,/\['vip','VIP'\]/);
 assert.doesNotMatch(catalogue+booking,/Standard|\['std'/);
});
