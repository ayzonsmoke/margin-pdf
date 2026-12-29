const {chromium}=require('playwright-core'),fs=require('fs'),lib=require('pdf-lib'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',headless:true})
try{
const p=await b.newPage({viewport:{width:1130,height:900},hasTouch:true})
p.setDefaultTimeout(5500)
const errors=[]
p.on('pageerror',e=>{errors.push(e.message);console.log('ERROR',e.message)})
p.on('dialog',d=>{console.log(d.message());d.accept()})
const tap=id=>p.tap('#'+id),pause=async()=>p.waitForTimeout(350),btn=name=>p.locator('#content').getByRole('button',{name,exact:true}).tap()
async function download(id,name){
const [d]=await Promise.all([p.waitForEvent('download'),tap(id)]);await d.saveAs(name);console.log('download',name,fs.statSync(name).size)
}
await p.goto(require('url').pathToFileURL(require('path').resolve('./index.html')).href)
await p.waitForSelector('.active')
await tap('rule');assert.equal(await p.innerText('#rows'),'7 lines')
await p.selectOption('#pitch','10');await tap('more');assert.equal(await p.innerText('#rows'),'7 lines')
await tap('fewer');await tap('ruleAll');assert.equal(await p.locator('.gap.lines').count(),5)
const original=await p.inputValue('#size')
const size=mm=>p.locator('#size').evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input'))},mm)
await p.selectOption('#pitch','8')
await size(152)
await p.tap('[data-times="2"]')
assert.equal(await p.innerText('#rows'),'38 lines')
for(const [id,n] of [['fewer',37],['more',38]]){
 assert(await p.isEnabled('#'+id))
 await tap(id)
 assert.equal(await p.innerText('#rows'),n+' lines')
}
await size(300)
await p.tap('[data-times="4"]')
assert.equal(await p.innerText('#rows'),'150 lines')
assert(await p.isDisabled('#more'))
await p.tap('[data-times="1"]')
await size(original)
await p.selectOption('#pitch','10')
await tap('write')
const first='3x + 7 = 22\n3x = 22 − 7\n3x = 15\nx = 5'
await p.fill('#reply',first);await p.selectOption('#answerSize','2');await pause()
await p.screenshot({path:'typing.png'})
await btn('Next');await p.fill('#reply','5x − 2x = 12 + 9\n3x = 21\nx = 7')
await btn('Previous');assert.equal(await p.inputValue('#reply'),first)
await btn('Done');await pause();assert.equal(await p.locator('.filled').count(),2)
await p.evaluate(()=>{scrollTo(0,0);document.querySelector('aside').scrollTop=0})
await p.waitForTimeout(350);await p.screenshot({path:'answers.png'})
await tap('preview');assert.equal(await p.locator('.ink').count(),2)
await tap('preview')
await tap('undo');assert.equal(await p.locator('.filled').count(),1)
await tap('redo');assert.equal(await p.locator('.filled').count(),2)
await pause();await p.reload();await p.waitForSelector('.filled')
await tap('write');assert.equal(await p.inputValue('#reply'),first);await btn('Done');await pause()
await download('project','answers.margin')
await p.setInputFiles('#file','answers.margin')
await p.waitForFunction(()=>document.querySelector('#name').textContent==='answers.pdf')
assert.equal(await p.locator('.filled').count(),2)
await download('instant','filled.pdf')
await tap('save');await p.check('#emptyCopy');await download('download','blank.pdf')
await tap('write');await p.fill('#reply',('Long answer with π and √ and biology. ').repeat(110));await btn('Done');await pause()
console.log('auto',await p.innerText('#help'));assert((await p.innerText('#help')).includes('Expanded'))
await download('instant','long.pdf')
await tap('undo');await tap('copy');await tap('paste');assert.equal(await p.locator('.filled').count(),0)
await tap('undo');assert.equal(await p.locator('.filled').count(),2)
for(const name of ['filled.pdf','blank.pdf']){
await p.setInputFiles('#file',name);await p.waitForFunction(x=>document.querySelector('#name').textContent===x,name)
const blue=await p.locator('#paper canvas').first().evaluate(c=>{let pixels=c.getContext('2d').getImageData(0,Math.ceil(c.width*156/595),c.width,Math.floor(c.width*160/595)).data,n=0;for(let i=0;i<pixels.length;i+=4)if(pixels[i+2]-pixels[i]>65&&pixels[i]<90)n++;return n})
console.log(name,blue)
if(name==='filled.pdf'){assert(blue>100);await p.screenshot({path:'readback.png'})}else assert(blue<100)
}
assert.equal(errors.length,0);console.log('answers OK')
}finally{await b.close()}
})()



