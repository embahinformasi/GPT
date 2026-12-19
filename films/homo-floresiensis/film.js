const W=1080,H=1920,DUR=120;
const canvas=document.querySelector("#film"),ctx=canvas.getContext("2d");
canvas.width=W;canvas.height=H;
const assets={cave:new Image(),inside:new Image(),cast:new Image()};
assets.cave.src="assets/liang-bua-cave.jpg";
assets.inside.src="assets/liang-bua-interior.jpg";
assets.cast.src="assets/lb1-cast.jpg";
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ease=v=>{v=clamp(v);return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2};
const mix=(a,b,p)=>a+(b-a)*p;
const scenes=[
{a:0,b:10,type:"hero",img:"cave",eyebrow:"ARSIP LAPANGAN  /  FLORES, INDONESIA",title:"JEJAK KECIL.\nPERTANYAAN BESAR.",body:"Di sebuah gua di Flores, sebuah penemuan mengubah cara kita memahami keragaman manusia purba.",tag:"LIANG BUA  •  2003",credit:"FOTO: ROSINO / WIKIMEDIA COMMONS"},
{a:10,b:23,type:"map",eyebrow:"LOKASI PENEMUAN",title:"DI MANA SEMUANYA\nBERMULA?",body:"Liang Bua berada di Pulau Flores, Nusa Tenggara Timur. Di sinilah tim Indonesia dan Australia menemukan fosil penting pada 2003.",tag:"8°32′03″ S  •  120°27′37″ E",credit:"KOORDINAT DARI METADATA FOTO SITUS"},
{a:23,b:38,type:"cave",img:"inside",eyebrow:"LIANG BUA  /  RUANG PENGGALIAN",title:"LAPISAN TANAH MENYIMPAN\nCERITA PANJANG.",body:"Gua ini bukan sekadar tempat berlindung. Lapisan endapannya menyimpan jejak aktivitas manusia dan fauna selama rentang waktu yang panjang.",tag:"DOKUMENTASI BAGIAN DALAM GUA",credit:"FOTO: FELIX DANCE / CC BY 2.0"},
{a:38,b:55,type:"specimen",img:"cast",eyebrow:"SPESIMEN  /  LB1",title:"INILAH LB1.",body:"Tengkorak yang dikenal sebagai LB1 berasal dari individu dewasa perempuan. Foto ini memperlihatkan replika museum, bukan fosil asli.",tag:"REPLIKA MUSEUM  •  BUKAN FOSIL ASLI",credit:"FOTO: RAMA / WIKIMEDIA COMMONS / CC BY-SA"},
{a:55,b:69,type:"measure",img:"cast",eyebrow:"PEMBACAAN ANATOMI",title:"BERTUBUH SANGAT KECIL.",body:"Tinggi tubuh LB1 diperkirakan sedikit di atas satu meter. Volume otaknya diperkirakan sekitar 400 sentimeter kubik.",tag:"ESTIMASI ILMIAH  /  LB1",credit:"SUMBER: SMITHSONIAN HUMAN ORIGINS"},
{a:69,b:82,type:"inside",img:"inside",eyebrow:"KONTEKS ARKEOLOGI",title:"BUKTI LAIN DI DALAM GUA.",body:"Selain fosil hominin, penggalian Liang Bua juga menghasilkan perkakas batu dan sisa fauna. Semua bukti perlu dibaca menurut lapisan dan konteksnya.",tag:"FOSIL  •  PERKAKAS BATU  •  FAUNA",credit:"FOTO GUA: FELIX DANCE / CC BY 2.0"},
{a:82,b:98,type:"timeline",eyebrow:"KRONOLOGI YANG DIREVISI",title:"WAKTUNYA TIDAK SEDERHANA.",body:"Penelitian kronologi yang diterbitkan pada 2016 memperkirakan fosil Homo floresiensis di Liang Bua berusia sekitar 100.000 hingga 60.000 tahun. Perkakas batunya memiliki rentang berbeda: sekitar 190.000 hingga 50.000 tahun.",tag:"DUA RENTANG BERBEDA  /  JANGAN DISAMAKAN",credit:"SUMBER: NATURE 2016"},
{a:98,b:110,type:"name",img:"cast",eyebrow:"PUBLIKASI ILMIAH  /  2004",title:"HOMO FLORESIENSIS.",body:"Pada 2004, nama spesies ini diperkenalkan dalam publikasi ilmiah. Julukan populer “Hobbit” kemudian melekat karena ukuran tubuhnya yang kecil.",tag:"NAMA SPESIES DIPUBLIKASIKAN  •  2004",credit:"SUMBER: SMITHSONIAN HUMAN ORIGINS"},
{a:110,b:120,type:"end",img:"cave",eyebrow:"ARSIP TETAP TERBUKA",title:"SATU GUA.\nBANYAK PERTANYAAN.",body:"Asal-usul dan hubungan Homo floresiensis dengan kerabat manusia lainnya masih diteliti. Penemuan di Flores mengingatkan kita: sejarah manusia jauh lebih beragam dari dugaan.",tag:"LIANG BUA  /  FLORES",credit:"DOKUMENTASI ARSIP • AKHIR CATATAN"}
];
function rect(x,y,w,h,fill,stroke=null,r=4){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.5;ctx.stroke();}}
function line(x1,y1,x2,y2,color="#899398",width=2){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
function txt(s,x,y,size,color="#20272b",font="500"){ctx.fillStyle=color;ctx.font=font+" "+size+"px 'IBM Plex Sans',Arial";ctx.fillText(s,x,y);}
function wrap(s,x,y,w,size=27,color="#424b50",lh=39){ctx.font="400 "+size+"px 'IBM Plex Sans',Arial";ctx.fillStyle=color;let yy=y,ln="";for(const word of s.split(" ")){let z=ln?ln+" "+word:word;if(ctx.measureText(z).width>w&&ln){ctx.fillText(ln,x,yy);ln=word;yy+=lh;}else ln=z;}if(ln)ctx.fillText(ln,x,yy);}
function image(im,x,y,w,h,t,scale=1.06,pan=0){
 if(!im.complete||!im.naturalWidth)throw Error("Foto arsip tidak termuat");
 const sc=Math.max(w/im.naturalWidth,h/im.naturalHeight)*scale,sw=w/sc,sh=h/sc;
 const px=(im.naturalWidth-sw)/2+pan*(im.naturalWidth-sw)*.5;
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
 ctx.drawImage(im,px,(im.naturalHeight-sh)/2,sw,sh,x,y,w,h);ctx.restore();
}
function base(t){
 ctx.fillStyle="#e8edef";ctx.fillRect(0,0,W,H);
 const g=ctx.createRadialGradient(550,780,80,550,780,1000);g.addColorStop(0,"#ffffff");g.addColorStop(1,"#d9e0e2");ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 // precision table grid and registration marks
 ctx.strokeStyle="rgba(87,104,111,.10)";ctx.lineWidth=1;
 for(let x=44;x<1080;x+=48){ctx.beginPath();ctx.moveTo(x,90);ctx.lineTo(x,1800);ctx.stroke();}
 for(let y=120;y<1800;y+=48){ctx.beginPath();ctx.moveTo(40,y);ctx.lineTo(1040,y);ctx.stroke();}
 rect(34,48,1012,1818,"rgba(248,250,249,.58)","#aab5b9",12);
 txt("LEMO OPUSCAR   /   ARCHIVE LIGHT TABLE",62,94,17,"#6e7a7f","600");
 txt("FIELD FILM  001",820,94,17,"#6e7a7f","500");
}
function header(s,t){txt(s.eyebrow,70,160,19,"#9a5b43","600");line(70,184,1010,184,"#aeb8bb",1.5);}
function photoPanel(key,x,y,w,h,t,scale=1.08){
 rect(x+10,y+12,w,h,"rgba(34,46,52,.10)",null,4);rect(x,y,w,h,"#fff","#aeb8bb",4);
 image(assets[key],x+10,y+10,w-20,h-20,t,scale,Math.sin(t*.11));
}
function label(s,x,y,w=300){rect(x,y,w,48,"#f5f6f3","#c3ccce",2);txt(s,x+14,y+31,15,"#59666c","600");}
function draw(t){
 const s=scenes.find(v=>t>=v.a&&t<v.b)||scenes.at(-1),p=ease((t-s.a)/(s.b-s.a));base(t);header(s,t);
 if(s.type==="hero"||s.type==="end"){
  ctx.save();ctx.globalAlpha=.25+.75*p;image(assets[s.img],62,230,956,970,t,1.10+.06*p, p*.4);ctx.restore();
  rect(86,1010,908,560,"rgba(249,250,248,.96)","#b7c1c4",4);
  txt(s.title.split("\n")[0],120,1115,56,"#20282c","600");
  if(s.title.includes("\n"))txt(s.title.split("\n")[1],120,1180,56,"#20282c","600");
  wrap(s.body,120,1280,800,29,"#3e494e",43);label(s.tag,120,1450,430);
 }else if(s.type==="map"){
  // designed geographic locator, explicitly schematic, not a surveyed map
  rect(75,250,930,980,"#f8f9f6","#b8c2c5",5);
  txt("INDONESIA TIMUR",110,310,18,"#7d898e","600");
  // island silhouettes as abstract locator marks, not cartographic boundary
  ctx.fillStyle="#d5dcda";ctx.beginPath();ctx.ellipse(370,650,130,32,-.16,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(630,720,95,28,.1,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#b5c3c3";ctx.beginPath();ctx.ellipse(765,600,82,210,.15,0,Math.PI*2);ctx.fill();
  txt("FLORES",690,875,22,"#4d5b60","600");line(770,610,880,470,"#9a5b43",3);
  ctx.beginPath();ctx.arc(770,610,12,0,Math.PI*2);ctx.fillStyle="#9a5b43";ctx.fill();
  label("LIANG BUA",805,420,160);txt("FLORES",110,1120,48,"#20282c","600");
  txt("NUSA TENGGARA TIMUR",110,1165,18,"#7d898e","500");
  txt("PETA LOKATOR SKEMATIS • BUKAN PETA SKALA",110,1198,14,"#899398","500");
  wrap(s.body,90,1340,880,27);label(s.tag,90,1510,550);
 }else if(s.type==="cave"||s.type==="inside"||s.type==="specimen"){
  photoPanel(s.img,72,245,936,940,t,1.07+.07*p);
  // loupe-like camera aperture: one moving illuminated scan window, not a static circle
  const xx=mix(240,830,p),yy=450+Math.sin(p*Math.PI)*140;
  ctx.save();ctx.beginPath();ctx.rect(xx-105,yy-85,210,170);ctx.clip();
  image(assets[s.img],72,245,936,940,t,1.35+.12*p,(xx-540)/500);
  ctx.restore();ctx.strokeStyle="#9a5b43";ctx.lineWidth=3;ctx.strokeRect(xx-105,yy-85,210,170);
  line(xx+110,yy,xx+190,yy-45,"#9a5b43",2);
  rect(88,1240,904,420,"rgba(249,250,248,.97)","#b7c1c4",4);
  txt(s.title,120,1320,39,"#20282c","600");wrap(s.body,120,1390,820,25);label(s.tag,120,1555,700);
 }else if(s.type==="measure"){
  photoPanel("cast",80,245,920,900,t,1.16);
  // measured annotation leaders and calibrated scale
  line(845,380,945,330,"#9a5b43",3);txt("LB1",930,310,24,"#9a5b43","600");
  line(135,1080,945,1080,"#69777c",2);for(let x=150;x<950;x+=40)line(x,1070,x,1090,"#69777c",2);
  rect(88,1170,904,480,"#f8f9f6","#b7c1c4",4);
  txt("≈ 1 METER",120,1270,60,"#20282c","600");txt("≈ 400 CM³",560,1270,60,"#20282c","600");
  line(120,1300,500,1300,"#9a5b43",3);line(560,1300,940,1300,"#9a5b43",3);
  wrap(s.body,120,1390,820,25);label(s.tag,120,1560,560);
 }else if(s.type==="timeline"){
  rect(80,250,920,1160,"#f8f9f6","#b7c1c4",4);
  txt("RENTANG PENANGGALAN",120,330,20,"#78858a","600");
  const bars=[{y:520,label:"FOSIL H. FLORESIENSIS",start:60,end:100,desc:"100.000–60.000 tahun"},{y:850,label:"PERKAKAS BATU",start:50,end:190,desc:"190.000–50.000 tahun"}];
  for(const b of bars){txt(b.label,120,b.y-80,22,"#39444a","600");line(140,b.y,920,b.y,"#d0d7d8",20);const x=140+(190-b.end)/190*780,w=(b.end-b.start)/190*780;rect(x,b.y-12,w,24,"#9a5b43",null,4);txt(b.desc,140,b.y+75,31,"#20282c","600");}
  txt("TAHUN LALU  ←  LEBIH TUA",120,1120,17,"#78858a","500");
  wrap(s.body,95,1500,880,23);label(s.tag,95,1630,720);
 }else if(s.type==="name"){
  photoPanel("cast",80,240,920,920,t,1.13);
  rect(92,1190,896,430,"rgba(248,249,246,.97)","#b7c1c4",4);
  txt("HOMO",125,1300,68,"#20282c","600");txt("FLORESIENSIS",125,1380,68,"#20282c","600");
  wrap(s.body,125,1470,800,24);label(s.tag,125,1580,620);
 }
 // provenance strip and progress
 line(70,1745,1010,1745,"#aeb8bb",1.5);
 txt(s.credit,72,1785,14,"#657278","500");
 txt("LIANG BUA  /  FLORES  /  INDONESIA",72,1825,16,"#4d5b60","600");
 txt(String(Math.floor(t)).padStart(3,"0")+" / 120 SEC",855,1825,16,"#4d5b60","600");
 rect(70,1850,940,5,"#d0d7d8");rect(70,1850,940*t/DUR,5,"#9a5b43");
}
window.DUR=DUR;window.READY=false;
Promise.all(Object.entries(assets).map(([k,im])=>new Promise((ok,fail)=>{im.onload=ok;im.onerror=()=>fail(Error("Asset "+k+" gagal"));}))).then(()=>window.READY=true).catch(e=>{window.__ASSET_ERROR=String(e);console.error(e);});
window.render=draw;window.TEXTS=()=>[];
