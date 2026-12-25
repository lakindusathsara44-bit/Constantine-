(function(){
  'use strict';
  const pages=[
    {file:'HomeC.html',title:'Home',short:'Cover'},
    {file:'contents.html',title:'Table of Contents',short:'Contents'},
    {file:'Jesus.html',title:'Jesus Christ',short:'Christ'},
    {file:'htaa.html',title:'The Holy Trinity & Angels',short:'Trinity & Angels'},
    {file:'catholicsaints.html',title:'Catholic Saints',short:'Saints'},
    {file:'Miracles.html',title:'Miracles',short:'Miracles'},
    {file:'Kings.html',title:'Kings & Rulers',short:'Kings'},
    {file:'vog.html',title:'Prophets',short:'Prophets'},
    {file:'resp.html',title:'Respected Across Faiths',short:'Respected People'},
    {file:'Quotes.html',title:'Bible Quotes & Reflections',short:'Scripture'},
    {file:'SeparatedChurches.html',title:'Separated Churches',short:'Church Divisions'},
    {file:'HereticalFigures.html',title:'Heretical Figures',short:'Historical Figures'},
    {file:'PrayerWall.html',title:'Global Prayer Wall',short:'Prayer Wall'}
  ];
  const current=(location.pathname.split('/').pop()||'HomeC.html').toLowerCase();
  const index=pages.findIndex(p=>p.file.toLowerCase()===current);
  if(index<0)return;
  const top=document.createElement('div');
  top.className='book-topline';
  top.innerHTML='<span>CONSTANTINE</span><span aria-hidden="true">✦</span><a href="contents.html">THE DIGITAL BOOK</a>';
  document.body.insertBefore(top,document.body.firstChild);
  const nav=document.createElement('nav');
  nav.className='book-navigation';
  nav.setAttribute('aria-label','Book page navigation');
  const previous=pages[index-1];
  const next=pages[index+1];
  nav.innerHTML=
    '<a href="'+(previous?previous.file:'#')+'" '+(!previous?'aria-disabled="true" tabindex="-1"':'')+' aria-label="Previous page">← <span>Previous</span></a>'+
    '<span class="book-page-count">PAGE '+String(index+1).padStart(2,'0')+' / '+String(pages.length).padStart(2,'0')+'<span class="book-page-label">'+pages[index].short.toUpperCase()+'</span></span>'+
    '<a href="contents.html" aria-label="Open table of contents">☷ <span>Contents</span></a>'+
    '<a href="'+(next?next.file:'#')+'" '+(!next?'aria-disabled="true" tabindex="-1"':'')+' aria-label="Next page"><span>Next</span> →</a>';
  document.body.appendChild(nav);
})();