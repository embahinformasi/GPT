const beats = [
  {title:"PENEMUAN DI FLORES",caption:"Tahun 2003. Di Gua Liang Bua, Flores, tim arkeologi menemukan sisa kerangka manusia purba yang mengejutkan dunia.",tag:"LIANG BUA • FLORES • 2003",image:"skull"},
  {title:"SOSOK LB1",caption:"Temuan yang kemudian dikenal sebagai LB1 adalah individu dewasa perempuan. Tingginya sedikit di atas satu meter.",tag:"SPESIMEN • LB1",image:"skeleton"},
  {title:"UKURAN YANG TAK BIASA",caption:"Perkiraan volume otaknya sekitar 400 sentimeter kubik. Ukuran tubuh dan tengkoraknya menjadi bahan kajian penting.",tag:"ESTIMASI OTAK • ±400 CM³",image:"skull"},
  {title:"NAMA BARU DALAM SAINS",caption:"Pada 2004, para peneliti memperkenalkan spesies Homo floresiensis. Julukan populernya: manusia Hobbit.",tag:"HOMO FLORESIENSIS • 2004",image:"skull"},
  {title:"BUKAN HANYA TENGKORAK",caption:"Di gua yang sama ditemukan bagian kerangka lain, perkakas batu, serta sisa fauna yang membantu membaca kehidupan masa lalu.",tag:"BUKTI ARKEOLOGI • LIANG BUA",image:"skeleton"},
  {title:"KAPAN MEREKA HIDUP?",caption:"Penanggalan yang diterbitkan pada 2016 memperkirakan sisa Homo floresiensis di Liang Bua berusia sekitar 100 ribu hingga 60 ribu tahun.",tag:"PENANGGALAN • 2016",image:"skull"},
  {title:"JEJAK PERKAKAS BATU",caption:"Perkakas batu dari situs itu memiliki rentang usia sekitar 190 ribu hingga 50 ribu tahun. Hubungan tepatnya dengan manusia Hobbit terus diteliti.",tag:"PERKAKAS BATU • 190–50 RIBU TAHUN",image:"skeleton"},
  {title:"MISTERI YANG TERSISA",caption:"Apakah Homo floresiensis pernah hidup sezaman dengan manusia modern? Pertanyaan itu belum sepenuhnya terjawab.",tag:"PERTANYAAN TERBUKA",image:"skull"}
];
const duration = 123;
window.renderAt = (seconds) => {
  const t = Math.max(0, Math.min(.9999, seconds / duration));
  const index = Math.min(beats.length - 1, Math.floor(t * beats.length));
  const beat = beats[index];
  const local = (t * beats.length) % 1;
  document.querySelector("#title").textContent = beat.title;
  document.querySelector("#caption").textContent = beat.caption;
  document.querySelector("#tag").textContent = beat.tag;
  document.querySelector("#image-skull").classList.toggle("active", beat.image === "skull");
  document.querySelector("#image-skeleton").classList.toggle("active", beat.image === "skeleton");
  document.querySelector("#frame-no").textContent = String(index + 1).padStart(2,"0") + " / 08";
  document.querySelector("#progress").style.width = (t * 100) + "%";
  const active = document.querySelector(".specimen.active img");
  active.style.transform = `scale(${1.02 + local * .13}) translate(${local * -1.2}%, ${local * -1.0}%)`;
};
