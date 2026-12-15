// Hizkuntza / idioma: es | eu
(function(){
var lang='es';
try{lang=localStorage.getItem('lang')||'';}catch(e){}
if(!lang)lang=(navigator.language||'').toLowerCase().indexOf('eu')===0?'eu':'es';
window.LANG=lang;
window.setLang=function(l){try{localStorage.setItem('lang',l)}catch(e){}location.reload()};

var page=(location.pathname.split('/').pop()||'index.html').replace('.html','');
var K='<div class="key">';
var STD='<p>Pertsona bakoitzak bere aita goian eta bere ama behean ditu. Berdez dauden izenek eta urteek bataio-agiria irekitzen dute; «∞» ikurrak ezkontza.</p>'+K+'<span><i class="k1"></i>Agiria loturik edo datu ezaguna</span><span><i class="k2"></i>Izena bakarrik ezagutzen da</span><span>∞ bikotearen ezkontza</span></div>';
var SRC='Iturriak: Euskadiko Artxibo Historikoko sakramentu-erregistroen bilatzailea (Bizkaiko Elizaren Histori Artxiboaren aurkibidea), 2026ko abenduan kontsultatua';
var H={
'antepasados-ander':['Ander aititeren arbasoak','<p>Goian, bere aita Andrés Aguirre Ysasiren adarra (Arrieta, Busturia, Mungia, Urdaibai); behean, bere amarena, María del Pilar Aguirre Belandia, bere aitaren lehengusina (Bilbo, Ugao, Aiara, Arrigorriaga).</p>'+STD,SRC+'; M. de Garayren Garay familiaren koadroa (2016). 2026ko Gabon Zaharra.'],
'antepasados-maria-angeles':['María Ángeles Garai amamaren arbasoak','<p>Goian, bere aita Andrés Garay Abandoren adarra (Laukiz, Gatika, Urduliz, Mungia, Plentzia); behean, bere ama María Ángela Miotarena (Atxondo eta Durangaldea).</p>'+STD,SRC+'; M. de Garayren Garay familiaren koadroa (2016). 2026ko Gabon Zaharra.'],
'antepasados-pedro-felix':['Pedro Félix Unzueta aititeren arbasoak','<p>Goian, Unzueta lerroa Sondikatik (1595) Bilbo, Derio, Abadiño eta Berriztik Gallartaraino; behean, bere amama Polonia Zaballaren adarra, Orozko eta Zeberiokoa.</p>'+STD,SRC+'; Julián Unzueta osabaren «Genealogía Unzueta-Irazola 1685 1683» liburua (1988). 2026ko Gabon Zaharra.'],
'antepasados-juanita':['Juanita Crespo amamaren arbasoak','<p>Goian, bere aita Esteban Cresporen adarra: Durango eta Mañariako Aguirretarrak eta Ugao eta Aiarako Belandia-Otaolatarrak; behean, bere ama María Salaberríarena, Etxebarria eta Bolibarkoa.</p>'+STD,SRC+'. 2026ko Gabon Zaharra.'],
'belandia-otaola':['Belandia-Otaolatarrak: Ander eta Elvirarengan elkartzen diren bi bide','<p>Francisco Antonio Belandiak eta Dominga Otaolak Ugaon, Aiaran eta Arrankudiagan izan zituzten seme-alabak, 1802 eta 1820 artean. Horietako batek, Agirre familiatik, Ander aititerengana darama; beste batek, Crespo eta Unzueta familietatik, Juanita amamarengana. Bi lerroak Ander Agirre Garai eta Elvira Unzueta Crespo bikotearen ezkontzan elkartzen dira berriro.</p><p>Berdez dauden izenek eta urteek agiria irekitzen dute; «∞» ikurrak ezkontza. Eskuineko lerroa oso litekeena den ondorio batean oinarritzen da: Juan Francisco bikote honen semea zela baieztatzen duen agiria falta da. Gainera, ezkerretik, Ander aititeren gurasoak, Andrés eta María del Pilar, lehengusu-lehengusinak ziren: biak Arrietako Juan Pedro Aguirre eta María Antonia Zubiaurren bilobak.</p>',SRC+', eta familiaren datuak 1900etik aurrera. 2026ko Gabon Zaharra.'],
'agirre-garai':['Ander Agirre eta María Ángeles Garairen familia','<p>Ezkerrean, Ander aititeren arbasoak, Arrietakoak; eskuinean, María Ángeles amamarenak, Laukiz, Mungia eta Atxondokoak. Bikote bakoitzean, aita ezkerrean eta ama eskuinean. Behean, seme-alabak eta bilobak.</p><p class="ded">2026ko Gabon Zaharra</p>'+K+'<span><i class="k1"></i>Agiria loturik</span><span><i class="k1"></i>Miota adarra: M. de Garayren koadroaren arabera (2016)</span><span><i class="k2"></i>Daturik ez</span><span>∞ ezkontza</span></div>',SRC+'; M. de Garayk egindako Garay familiaren koadro genealogikoa (2016ko apirila); Wikipedia euskaraz («María Ángeles Garai»). 1928tik aurrerako datuak familiarenak dira.'],
'juanita':['Juanita Cresporen familia','<p>Juanita (Cristina Juana Crespo Salaberria) erdian. Gainean, gurasoak, aitite-amamak, birraitite-amamak eta herenaitite-amamak: bikote bakoitzaren ezkerrean aita, eskuinean ama. Behean, Pedro Félix Unzuetarekin izandako seme-alabak, bilobak eta birbilobak.</p><p class="ded">2026ko Gabon Zaharra</p>'+K+'<span><i class="k2"></i>Agiria aurkitua</span><span><i class="k3"></i>Litekeena, baieztatzeke</span><span>∞ ezkontza · izenek eta urteek agiria irekitzen dute</span></div>',SRC+'. 1899tik aurrera, datuak familiarenak dira.'],
'unzueta-crespo':['Pedro Félix Unzueta eta Juanita Cresporen familia','<p>Ezkerrean, Pedro Félixen Unzueta arbasoak 1617tik, anai-arrebak alboetan. Eskuinean, Juanitaren arbasoak. Erdian ezkontzaz elkartzen dira, eta behean seme-alabak, bilobak eta birbilobak.</p><p class="ded">2026ko Gabon Zaharra</p>'+K+'<span><i class="k1"></i>Pedro Félixen arbaso zuzenak</span><span><i class="k2"></i>Anai-arrebak, seme-alabak eta bilobak</span><span>∞ ezkontza · † heriotza · * 2. ezkontzako seme-alabak</span><span>Izenek eta urteek agiria irekitzen dute</span><span><i class="k3"></i>Litekeena, baieztatzeke</span></div>',SRC+', eta Julián Unzueta osabaren «Genealogía Unzueta-Irazola 1685 1683» liburua (Basauri, 1988). 1900etik aurrerako datuak liburu horretatik eta familiatik datoz.'],
'unzueta':['Pedro Félix Unzuetaren familia','<p>Hamabi belaunaldi arbaso, 1617an Sondikan ezkondu zen Pedro de Unzuetatik Pedro Félixeraino (1921), eta behean bere seme-alabak, bilobak eta birbilobak. Erdian behera bere arbaso zuzenak; alboetan, anai-arrebak: zaharrenak ezkerrean eta gazteenak eskuinean.</p><p class="ded">2026ko Gabon Zaharra</p>'+K+'<span><i class="k1"></i>Pedro Félixen arbaso zuzenak</span><span><i class="k2"></i>Anai-arrebak, seme-alabak eta bilobak</span><span>∞ ezkontza · † heriotza · * 2. ezkontzako seme-alabak</span><span>Izenek eta urteek agiria irekitzen dute</span></div>',SRC+', eta Julián Unzueta osabaren «Genealogía Unzueta-Irazola 1685 1683» liburua (Basauri, 1988). 1914tik aurrerako datuak liburu horretatik eta familiatik datoz.']
};
var FULL={'nacerá en 2027':'2027an jaioko da',
'Aita y ama':'Aita eta ama','Aitite y amama':'Aitite eta amama','Bisabuelos':'Birraitite-amamak','Tatarabuelos':'Herenaitite-amamak',
'Ama de Pedro Félix':'Pedro Félixen ama','Bilbao, diciembre de 1923':'Bilbo, 1923ko abendua',
'Camino de la familia Agirre':'Agirre familiaren bidea','Camino de la familia Crespo':'Crespo familiaren bidea',
'Hijos: Manuel 1949, Juan Antonio 1950 (hijo Julen 1976), José Julio 1956. Nieta: María 1983':'Seme-alabak: Manuel 1949, Juan Antonio 1950 (semea: Julen 1976), José Julio 1956. Biloba: María 1983',
'Padres de Juan Crespo':'Juan Cresporen gurasoak','Primera andereño de la primera ikastola de Bizkaia (1957)':'Bizkaiko lehen ikastolako lehen andereñoa (1957)',
'Ugao, probable':'Ugao, litekeena','aquí se unen las dos líneas':'hemen elkartzen dira bi lerroak','ama del aitite Ander':'Ander aititeren ama','bautizado 1595, Sondika (probable)':'bataiatua 1595, Sondika (litekeena)',
'hermano de José María Carlos: sus padres son Juan Pedro y María Antonia, arriba':'José María Carlosen anaia: bere gurasoak Juan Pedro eta María Antonia dira, goian',
'hijo probable de Francisco Antonio y Dominga':'Francisco Antonio eta Domingaren seme litekeena','hijo probable':'seme litekeena',
'origen sin datos':'jatorria ezezaguna','origen sin localizar':'jatorria aurkitu gabe','padres probables':'guraso litekeenak',
'prima hermana de Andrés':'Andrésen lehengusina','probable':'litekeena','probable, falta confirmarlo':'litekeena, baieztatzeke',
'sin bautismo':'bataiorik ez','sin datos':'daturik ez','sin partida indexada':'agiririk ez aurkibidean','su bautismo no aparece en el índice':'bere bataioa ez dago aurkibidean'
};
var SUB=[[' · y su hermano Asier, 1991',' · eta bere anaia Asier, 1991'],[' · hermano de José María Carlos',' · José María Carlosen anaia'],[' · prima de Andrés',' · Andrésen lehengusina'],[' · autor del libro de 1988',' · 1988ko liburuaren egilea'],[', su primo',', bere lehengusua'],[' · h. ',' · ing. '],['h. 18','ing. 18'],['h. 19','ing. 19'],['probable, falta confirmarlo','litekeena, baieztatzeke'],[' (probable)',' (litekeena)'],['Bilbao','Bilbo']];
function tr(s){var t=s.trim();if(FULL[t]!==undefined)return s.replace(t,FULL[t]);var m=t.match(/^(\d+)\.º abuelos$/);if(m)return s.replace(t,m[1]+'. mailako arbasoak');for(var i=0;i<SUB.length;i++)s=s.split(SUB[i][0]).join(SUB[i][1]);return s}
window.applyEU=function(){
 document.documentElement.lang='eu';
 var h=H[page],hd=document.querySelector('header');
 if(h&&hd){hd.innerHTML='<h1>'+h[0]+'</h1>'+h[1];document.title=h[0];var f=document.querySelector('footer');if(f)f.textContent=h[2]}
 var root=document.getElementById('tree');if(!root)return;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n,L=[];while(n=w.nextNode())L.push(n);
 L.forEach(function(n){var v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v});
 document.querySelectorAll('#tree [title]').forEach(function(e){e.title=tr(e.title)});
 window.dispatchEvent(new Event('beforeprint'));
};
if(lang==='eu'&&document.getElementById('tree'))window.applyEU();
})();
