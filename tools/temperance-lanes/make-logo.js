// The neon wordmark as PNG files for the press kit, drawn by the page's own nameFrame() (the cover's glyph code), scaled by a whole number, nearest-neighbour.
// usage: node tools/temperance-lanes/make-logo.js [scale]   (default 8). Writes temperance-lanes/presskit/logo/ : transparent, and on the page's dark (#1f1009) with a margin.
const path=require('path'),fs=require('fs');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const S=+(process.argv[2]||8),DIR=path.join(__dirname,'..','..','temperance-lanes');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
  const p=await b.newPage();await p.goto('file://'+path.join(DIR,'index.html'),{waitUntil:'load'});
  const out=await p.evaluate(S=>{const a=nameFrame(false),src=document.createElement('canvas');src.width=a.W;src.height=a.H;src.getContext('2d').putImageData(a.img,0,0);
    // trimmed to the glow's own edges (nameFrame leaves room below for the page)
    let x0=a.W,y0=a.H,x1=-1,y1=-1;for(let y=0;y<a.H;y++)for(let x=0;x<a.W;x++)if(a.img.data[(y*a.W+x)*4+3]){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}
    const w=x1-x0+1,h=y1-y0+1;
    const mk=(pad,bg)=>{const c=document.createElement('canvas');c.width=(w+2*pad)*S;c.height=(h+2*pad)*S;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
      if(bg){g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);}g.drawImage(src,x0,y0,w,h,pad*S,pad*S,w*S,h*S);return c.toDataURL('image/png');};
    return{w,h,clear:mk(0,null),dark:mk(12,'#1f1009')};},S);
  fs.mkdirSync(path.join(DIR,'presskit/logo'),{recursive:true});
  for(const k of ['clear','dark']){const f=path.join(DIR,'presskit/logo',`temperance-lanes-logo-${k==='clear'?'transparent':'on-dark'}.png`);fs.writeFileSync(f,Buffer.from(out[k].split(',')[1],'base64'));console.log(f);}
  console.log('wordmark',out.w+'x'+out.h,'art px, at',S+'x');await b.close();})();
