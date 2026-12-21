// Prints the inline SVG QR code for the Play link (qrcode-generator 1.4.4, MIT, Kazuhiko Arase; vendored beside this file).
// One path of 1x1 modules in a viewBox with a 4-module quiet zone; the page scales it by a whole number with crisp edges.
const qrcode=require('./qrcode-generator-1.4.4.js');
const url=process.argv[2]||'https://joshlitwin.github.io/bowl-rogue/play/';
const q=qrcode(0,'M');q.addData(url);q.make();
const n=q.getModuleCount(),Z=4,S=n+Z*2;let d='';
for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x+Z} ${y+Z}h1v1h-1z`;
console.log(`<svg class="qr" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}" role="img" aria-label="QR code for ${url}" shape-rendering="crispEdges"><rect width="${S}" height="${S}" fill="#f3e2b8"/><path fill="#1d100a" d="${d}"/></svg>`);
console.error('modules',n,'with quiet zone',S);
