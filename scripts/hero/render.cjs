const { chromium } = require('/home/casanova/Dokumente/Noah/Business/Projekte/AI Influencer/produkte/node_modules/playwright');
(async()=>{const [,,q,w,h,out]=process.argv;const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:+w,height:+h}});p.on('console',m=>console.log(m.text()));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/scene.html?'+q+'&w='+w+'&h='+h);await p.waitForFunction(()=>document.title==='done',null,{timeout:120000});
await p.screenshot({path:out});await b.close();})();
