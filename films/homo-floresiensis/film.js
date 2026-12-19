const W=1080,H=1920,DUR=120;
const canvas=document.querySelector("#film"),ctx=canvas.getContext("2d");
canvas.width=W;canvas.height=H;
const skull=new Image(),cave=new Image();
skull.src="assets/lb1-cast.jpg"; cave.src="assets/liang-bua-cave.jpg";
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const ease=x=>{x=clamp(x);return 1-Math.pow(1-x,3)};
const scenes=[
 {a:0,b:12,k:"LIANG BUA / FLORES",title:"SEBUAH PENEMUAN YANG MENGUBAH SEJARAH",body:"Di sebuah gua di Pulau Flores, para peneliti menemukan jejak manusia purba yang tak biasa.",img:"cave",focus:"SITUS ARKEOLOGI • FLORES, INDONESIA",id:"ARSIP 01"},
 {a:12,b:26,k:"CATATAN LAPANGAN / 2003",title:"TENGKORAK YANG MUNCUL DARI TANAH",body:"Tahun 2003, tim penggalian menemukan tengkorak yang kemudian dikenal sebagai LB1.",img:"cave",focus:"LIANG BUA • PENEMUAN 2003",id:"ARSIP 02"},
 {a:26,b:42,k:"SPESIMEN / LB1",title:"BUKAN ANAK-ANAK",body:"LB1 ternyata individu dewasa perempuan. Fosilnya menjadi spesimen paling lengkap Homo floresiensis yang ditemukan di Liang Bua.",img:"skull",focus:"LB1 • SPESIMEN DEWASA PEREMPUAN",id:"ARSIP 03"},
 {a:42,b:56,k:"PEMBACAAN ANATOMI",title:"TINGGI SEDIKIT DI ATAS SATU METER",body:"Perkiraan tinggi tubuhnya sedikit di atas satu meter. Volume otaknya diperkirakan sekitar empat ratus sentimeter kubik.",img:"skull",focus:"TINGGI ±1 M • OTAK ±400 CM³",id:"ARSIP 04"},
 {a:56,b:70,k:"IDENTIFIKASI / 2004",title:"NAMA BARU: HOMO FLORESIENSIS",body:"Pada 2004, para peneliti memperkenalkan nama Homo floresiensis. Dunia kemudian mengenalnya dengan julukan Hobbit.",img:"skull",focus:"HOMO FLORESIENSIS • 2004",id:"ARSIP 05"},
 {a:70,b:86,k:"BUKTI DI DALAM GUA",title:"BUKAN HANYA SATU FOSIL",body:"Sisa kerangka, perkakas batu, dan tulang fauna membantu ilmuwan menyusun gambaran kehidupan purba di Flores.",img:"cave",focus:"KONTEKS ARKEOLOGI • LIANG BUA",id:"ARSIP 06"},
 {a:86,b:103,k:"KRONOLOGI / PENANGGALAN",title:"JEJAK WAKTU YANG PANJANG",body:"Penanggalan yang diterbitkan pada 2016 memperkirakan fosil Homo floresiensis di Liang Bua berusia sekitar seratus ribu hingga enam puluh ribu tahun. Perkakas batu memiliki rentang yang lebih tua.",img:"cave",focus:"FOSIL: 100–60 RIBU TAHUN • ALAT BATU: 190–50 RIBU",id:"ARSIP 07"},
 {a:103,b:120,k:"PERTANYAAN YANG TERSISA",title:"SIAPA KERABAT MEREKA?",body:"Asal-usul dan hubungan Homo floresiensis dengan manusia modern masih menjadi bahan penelitian. Dari sebuah gua di Flores, muncul pertanyaan besar tentang keragaman keluarga manusia.",img:"skull",focus:"ARSIP TERBUKA • PENELITIAN BERLANJUT",id:"ARSIP 08"}
];
function cover(im,x,y,w,h,t,scale=1){
 if(!im.complete||!im.naturalWidth) throw new Error("Aset arsip gagal dimuat; render dihentikan.");
 const iw=im.naturalWidth,ih=im.naturalHeight,sc=Math.max(w/iw,h/ih)*scale;
 const sw=w/sc,sh=h/sc,pan=(1-smooth(t))*0.02;
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
 ctx.drawImage(im,(iw-sw)/2+pan*iw,(ih-sh)/2,sw,sh,x,y,w,h);
 ctx.restore();
}
function text(s,x,y,size,color="#20262b",font="500 26px 'IBM Plex Sans',Arial"){
 ctx.fillStyle=color;ctx.font=font.replace("26px",size+"px");ctx.fillText(s,x,y);
}
function wrap(str,x,y,maxWidth,lineH,size=30,color="#252b30"){
 ctx.font=`400 ${size}px 'IBM Plex Sans',Arial`;ctx.fillStyle=color;
 let words=str.split(" "),line="",yy=y;
 for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,yy);line=word;yy+=lineH;}else line=test;}
 if(line)ctx.fillText(line,x,yy);
}
function roundRect(x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}}
function draw(t){
 ctx.fillStyle="#101316";ctx.fillRect(0,0,W,H);
 // backlit archival table
 const g=ctx.createLinearGradient(0,120,0,1760);g.addColorStop(0,"#dce2e4");g.addColorStop(.5,"#f3f4f1");g.addColorStop(1,"#cbd2d5");
 roundRect(32,90,1016,1738,24,g,"#727d82");
 ctx.fillStyle="rgba(255,255,255,.35)";ctx.fillRect(54,112,972,1694);
 // soft table light pool
 const glow=ctx.createRadialGradient(540,820,100,540,820,780);glow.addColorStop(0,"rgba(255,255,255,.52)");glow.addColorStop(1,"rgba(255,255,255,0)");
 ctx.fillStyle=glow;ctx.fillRect(54,112,972,1694);
 const sc=scenes.find(s=>t>=s.a&&t<s.b)||scenes[scenes.length-1],p=clamp((t-sc.a)/(sc.b-sc.a));
 // archival sheet with true image, loupe landing then magnified detail
 ctx.save();ctx.translate(540,850);ctx.rotate(-.018+Math.sin(t*.18)*.002);ctx.translate(-540,-850);
 roundRect(115,300,850,1050,8,"#fbfaf5","#aeb6b8");
 text(sc.id,160,365,20,"#65727a","500 20px monospace");
 text(sc.k,160,415,24,"#30383d","500 24px monospace");
 const im=sc.img==="skull"?skull:cave;
 const zoom=1.0+0.035*smooth(p);
 cover(im,160,455,760,610,t/120,zoom);
 ctx.fillStyle="rgba(255,255,255,.82)";ctx.fillRect(160,1085,760,2);
 text(sc.focus,160,1135,18,"#7a4b39","500 18px monospace");
 ctx.restore();
 // loupe travels from title/record to image detail
 const lx=540+Math.sin(p*Math.PI*2)*120,ly=760+Math.cos(p*Math.PI*2)*100;
 const r=210*(.3+.7*smooth(clamp((p-.05)/.25)))*(1-.75*smooth(clamp((p-.83)/.15)));
 if(r>8){
  ctx.save();ctx.beginPath();ctx.arc(lx,ly,r,0,Math.PI*2);ctx.clip();
  const im=sc.img==="skull"?skull:cave;
  cover(im,lx-r,ly-r,r*2,r*2,t/120,1.35);
  ctx.fillStyle="rgba(255,255,255,.06)";ctx.fillRect(lx-r,ly-r,r*2,r*2);
  ctx.restore();
  ctx.beginPath();ctx.arc(lx,ly,r,0,Math.PI*2);ctx.strokeStyle="#66747b";ctx.lineWidth=13;ctx.stroke();
  ctx.beginPath();ctx.arc(lx,ly,r-9,0,Math.PI*2);ctx.strokeStyle="rgba(255,255,255,.85)";ctx.lineWidth=3;ctx.stroke();
 }
 // film editorial typography
 roundRect(58,1450,964,320,10,"rgba(248,249,247,.96)","#c0c8ca");
 text("FIELD NOTE  /  "+String(Math.floor(t)).padStart(3,"0")+" SEC",92,1505,19,"#9a5b43","500 19px monospace");
 text(sc.title,92,1570,34,"#1e2529","600 34px 'IBM Plex Sans',Arial");
 wrap(sc.body,92,1635,875,43,25,"#414a4f");
 // subtitles as discreet dark strip
 roundRect(58,1780,964,60,5,"rgba(16,20,23,.92)");
 text("HOMO FLORESIENSIS  •  LIANG BUA  •  FLORES",82,1818,17,"#f2f3f0","500 17px monospace");
 // signal line, catalogue ticks
 ctx.fillStyle="#9a5b43";ctx.fillRect(58,1854,964*Math.min(1,t/DUR),5);
 ctx.fillStyle="#68747a";ctx.font="500 16px monospace";ctx.fillText("ARCHIVE LIGHT TABLE   /   24 FPS",62,1888);
 ctx.fillText("LEMO OPUSCAR",835,1888);
}
window.DUR=DUR;
window.READY=false;
Promise.all([new Promise((ok,fail)=>{skull.onload=ok;skull.onerror=()=>fail(new Error('LB1 cast image failed to load'));}),new Promise((ok,fail)=>{cave.onload=ok;cave.onerror=()=>fail(new Error('Liang Bua archive image failed to load'));})]).then(()=>{window.READY=true;}).catch(e=>{window.__ASSET_ERROR=String(e);console.error(e);});
window.render=draw;
window.TEXTS=(t)=>[];
