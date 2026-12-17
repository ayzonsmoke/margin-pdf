const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8'),src='node_modules/pdfjs-dist/legacy/build/'
let s=read('template.txt').replace('LIBRARY',()=>read('node_modules/pdf-lib/dist/pdf-lib.min.js'))
for(let [key,f] of [['MAINCODE','pdf'],['WORKCODE','pdf.worker']])s=s.replace(key,()=>JSON.stringify(read(src+f+'.min.mjs')).replaceAll('<','\\u003c'))
fs.writeFileSync('./index.html',s)
fs.writeFileSync('./Notices.txt',read('node_modules/pdfjs-dist/LICENSE')+read('node_modules/pdf-lib/LICENSE.md'))

