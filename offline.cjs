const {chromium}=require('playwright-core'),fs=require('fs'),http=require('http'),assert=require('node:assert/strict')
const files={'/':'index.html','/index.html':'index.html','/sw.js':'sw.js','/manifest.webmanifest':'manifest.webmanifest','/192.png':'192.png','/512.png':'512.png'}
const server=http.createServer((req,res)=>{
const f=files[req.url];if(!f){res.writeHead(404);res.end();return}
res.setHeader('Content-Type',f.endsWith('html')?'text/html; charset=utf-8':f.endsWith('.js')?'application/javascript':f.endsWith('png')?'image/png':'application/manifest+json')
res.end(fs.readFileSync(f))
})
server.listen(0,'127.0.0.1',async()=>{
const b=await chromium.launch({channel:'msedge',headless:true})
try{
 const p=await b.newPage({viewport:{width:820,height:1100},hasTouch:true})
 p.setDefaultTimeout(8000);p.on('pageerror',e=>console.log(e.message));p.on('console',m=>console.log(m.text().slice(0,150)))
 p.on('dialog',d=>{console.log(d.message());d.accept(d.defaultValue())})
 await p.goto('http://127.0.0.1:'+server.address().port+'/')
 await p.waitForSelector('.active')
 await p.evaluate(async()=>{await navigator.serviceWorker.ready})
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller);await p.waitForTimeout(800);console.log(await p.evaluate(async()=>await caches.keys()));await p.context().setOffline(true);await p.reload();console.log(await p.title(),(await p.locator('body').innerText()).slice(0,200));await p.waitForSelector('.active')
 console.log('offline ok')
 await p.setInputFiles('#file','tall.pdf')
 await p.waitForFunction(()=>document.querySelector('#name').textContent==='tall.pdf')
 await p.tap('#smart');await p.getByRole('button',{name:'Find questions'}).tap()
 await p.waitForTimeout(900)
 console.log('questions in vector',await p.locator('.gap').count());assert.equal(await p.locator('.gap').count(),5)
 await p.setInputFiles('#file','exam.pdf');await p.waitForFunction(()=>document.querySelector('#name').textContent==='exam.pdf')
 await p.setInputFiles('#scheme','exam.pdf');await p.waitForFunction(()=>document.querySelector('#name').textContent==='Worksheet with answers.pdf')
 assert.equal(await p.locator('#page option').count(),6)
 await p.tap('#next');await p.waitForTimeout(800);await p.reload();await p.waitForSelector('#page option',{state:'attached'});console.log('restored',await p.inputValue('#page'))
 await p.tap('#files');await p.locator('.fileRow').first().getByText('Trash').tap();await p.waitForTimeout(450)
 await p.tap('#files');await p.selectOption('#sort','trash');await p.getByRole('button',{name:'Restore'}).tap();await p.selectOption('#sort','recent');console.log('restored trash',await p.locator('.fileRow').count());await p.tap('#done')
 await p.tap('#mode');await p.waitForTimeout(450);await p.screenshot({path:'tablet4.png'})
}finally{server.close();await b.close()}
})



