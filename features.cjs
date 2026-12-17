const {chromium}=require('playwright-core'),fs=require('fs'),lib=require('pdf-lib'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'msedge',headless:true})
try{
const p=await b.newPage({viewport:{width:1100,height:850},hasTouch:true})
p.setDefaultTimeout(5500)
p.on('pageerror',e=>console.log('ERROR',e.message))
p.on('console',m=>console.log(m.text().slice(0,180)))
p.on('dialog',d=>{console.log('dialog',d.message());d.accept()})
const click=async t=>p.getByRole('button',{name:t,exact:true}).click(),tap=id=>p.tap('#'+id),done=async()=>{await p.waitForSelector('#busy',{state:'hidden'});await p.waitForTimeout(180)}
await p.goto(require('url').pathToFileURL(require('path').resolve('./index.html')).href)
await p.waitForSelector('.active');await p.waitForTimeout(450);await p.screenshot({path:'home.png'})
await tap('smart');await p.selectOption('#content select','1');await click('Use preset')
await tap('plus');await p.waitForTimeout(700);await p.reload();await p.waitForSelector('.active')
assert.equal(await p.inputValue('#size'),'65');console.log('saved')
async function exportAs(fmt){
 await tap('save');await p.selectOption('#format',fmt);await p.selectOption('#quality','0')
 const [d]=await Promise.all([p.waitForEvent('download'),tap('download')])
 await d.saveAs(fmt+'.pdf');const x=await lib.PDFDocument.load(fs.readFileSync(fmt+'.pdf'));console.log(fmt,x.getPageCount(),x.getPage(0).getSize())
}
await exportAs('flow');await exportAs('roll');await exportAs('tall')
await tap('study');await click('☆ Collect');await p.selectOption('#content select >> nth=2','1').catch(()=>{})
await click('Create booklet');await done();console.log('booklet',await p.locator('#name').innerText())
await tap('organize');await click('+ Blank');await click('Create copy');await done();console.log('arranged',await p.locator('#page option').count())
await tap('organize');await click('Rotate 90°');await done()
await tap('files');await p.waitForTimeout(300);await p.screenshot({path:'shelf.png'});await tap('done')
const doc=await lib.PDFDocument.create()
for(let i=0;i<3;i++){const page=doc.addPage([595,842]);page.drawText('1. Solve for x [3]',{x:40,y:760});page.drawText('2. Explain your answer (6 marks)',{x:40,y:630})}
fs.writeFileSync('exam.pdf',await doc.save())
await p.setInputFiles('#file','exam.pdf');await done();await tap('smart');await p.getByLabel('Scan all pages').check();await click('Find questions');await done()
console.log('smart',await p.locator('.tag').allTextContents())
assert.equal(await p.locator('.tag').count(),2)
await tap('next');await done();assert.equal(await p.locator('.tag').count(),2)
await tap('organize');await p.waitForTimeout(500);await p.screenshot({path:'pages.png'});await click('Crop / remove rows')
const box=await p.locator('#cropBox').boundingBox()
await p.mouse.move(box.x+12,box.y+10);await p.mouse.down();await p.mouse.move(box.x+350,box.y+200);await p.mouse.up()
await click('Keep selection');await done();console.log('crop',await p.locator('#name').innerText())
await p.setInputFiles('#merge','exam.pdf');await done();console.log('merged',await p.locator('#page option').count())
await p.setInputFiles('#scheme','exam.pdf');await done();console.log('answers',await p.locator('#page option').count())
await tap('view');await click('Enter focus mode');await tap('leave')
await tap('mode');await p.waitForTimeout(500);await p.screenshot({path:'night.png'})
}finally{await b.close()}
})()


