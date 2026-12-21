// Screenshots of the hub's pages in headless Chrome at 390x700, 360x600 and 1440x900 (first screen and full page), with the checks that go with them:
// sideways scroll, requests that leave the site, page and console errors, the loops' state, the bytes each page loads.
// usage: node tools/check-pages.js [outdir]   (default /tmp/hub-shots). Serves this repo itself on a local port, as GitHub Pages would at the root.
// Not covered: a real iPhone (Safari, the safe areas, autoplay rules), link previews in Messages and other apps, real touch.
const fs=require('fs'),path=require('path'),http=require('http');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),OUT=process.argv[2]||'/tmp/hub-shots';fs.mkdirSync(OUT,{recursive:true});
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.mp4':'video/mp4','.txt':'text/plain; charset=utf-8'};
const server=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let f=path.join(root,u);if(u.endsWith('/'))f=path.join(f,'index.html');
  fs.stat(f,(e,st)=>{if(e||!st.isFile()){r.writeHead(404);return r.end();}const size=st.size,rg=q.headers.range&&/bytes=(\d*)-(\d*)/.exec(q.headers.range);
    const type=MIME[path.extname(f)]||'application/octet-stream';
    if(rg){const a=rg[1]?+rg[1]:0,b=rg[2]?+rg[2]:size-1;r.writeHead(206,{'content-type':type,'content-range':`bytes ${a}-${b}/${size}`,'accept-ranges':'bytes','content-length':b-a+1});fs.createReadStream(f,{start:a,end:b}).pipe(r);}
    else{r.writeHead(200,{'content-type':type,'accept-ranges':'bytes','content-length':size});fs.createReadStream(f).pipe(r);}});});
const PAGES=[['hub','/'],['temperance-lanes','/temperance-lanes/'],['presskit','/temperance-lanes/presskit/']];
const wait=ms=>new Promise(r=>setTimeout(r,ms));
server.listen(0,'127.0.0.1',async()=>{const port=server.address().port,base=`http://127.0.0.1:${port}`;
  const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--hide-scrollbars','--autoplay-policy=no-user-gesture-required']});
  for(const [name,url] of PAGES)for(const [w,h,dsf] of [[390,700,3],[360,600,2],[1440,900,1]]){
    const ctx=await b.createBrowserContext();const p=await ctx.newPage();
    await p.setViewport({width:w,height:h,deviceScaleFactor:dsf,isMobile:w<900,hasTouch:w<900});
    const errs=[],reqs=[];let bytes=0,firstBytes=0;const sizes={};
    p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});p.on('requestfailed',r=>{const t=(r.failure()||{}).errorText||'';if(r.resourceType()==='media'&&/ABORTED/.test(t))return;errs.push('failed '+r.url()+' '+t);});   // a video's first request is cut off by Chrome once it switches to range requests: not a failure
    p.on('request',r=>reqs.push(r.url()));
    p.on('response',async r=>{try{const l=+(r.headers()['content-length']||0);sizes[r.url()]=(sizes[r.url()]||0)+l;}catch(e){}});
    await p.goto(base+url,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await wait(900);
    firstBytes=Object.values(sizes).reduce((a,c)=>a+c,0);const firstList=Object.entries(sizes).map(([u,n])=>u.replace(base,'')+' '+n);
    await p.screenshot({path:`${OUT}/${name}-first-${w}x${h}.png`});
    const H=await p.evaluate(()=>document.documentElement.scrollHeight);
    for(let y=0;y<H;y+=h/2){await p.evaluate(y=>scrollTo(0,y),y);await wait(450);}
    await wait(900);
    const info=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,iw:innerWidth,H:document.documentElement.scrollHeight,
      vids:[...document.querySelectorAll('video')].map(v=>v.currentSrc.split('/').pop()+':'+v.readyState+':'+(v.paused?'paused':'playing')),
      imgs:[...document.querySelectorAll('img')].map(i=>i.currentSrc.split('/').pop()+':'+(i.complete&&i.naturalWidth?'ok':'NOT LOADED')),
      play:(e=>e?(r=>[Math.round(r.top),Math.round(r.bottom)])(e.getBoundingClientRect()):null)(document.querySelector('.play')),
      wide:[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth+1||r.left<-1)&&!e.closest('.sr,.stage,.hero canvas');}).slice(0,5).map(e=>e.tagName+'.'+e.className)}));
    await p.evaluate(()=>scrollTo(0,0));await wait(300);
    await p.screenshot({path:`${OUT}/${name}-full-${w}x${h}.png`,fullPage:true});
    bytes=Object.values(sizes).reduce((a,c)=>a+c,0);
    const ext=reqs.filter(u=>!u.startsWith(base)&&!u.startsWith('data:')&&!u.startsWith('blob:'));
    console.log(`${name} ${w}x${h}: scrollWidth ${info.sw}/${info.iw}${info.sw>info.iw?' SIDEWAYS SCROLL':''}; height ${info.H}; Play ${JSON.stringify(info.play)}; external requests ${ext.length?ext.join(', '):'none'}; first-load bytes ${firstBytes}; after scrolling ${bytes}`);
    if(w===390)console.log('  first load: '+firstList.join(' | '));
    if(info.vids.length)console.log('  videos '+info.vids.join(' '));if(info.imgs.length)console.log('  images '+info.imgs.join(' '));
    if(info.wide.length)console.log('  past the edge: '+info.wide.join(' '));if(errs.length)console.log('  ERRORS '+errs.join(' | '));
    await ctx.close();}
  // the QR code on the desktop screen, as an image for a decoder
  {const p=await b.newPage();await p.setViewport({width:1440,height:900,deviceScaleFactor:1});await p.goto(base+'/temperance-lanes/',{waitUntil:'load'});await wait(600);
    const el=await p.$('.qr');if(el){await el.screenshot({path:`${OUT}/qr-1440.png`});console.log('qr image '+OUT+'/qr-1440.png');}await p.close();}
  await b.close();server.close();});
