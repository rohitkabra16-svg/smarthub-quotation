/* Havells wire price lists - newest first. Every page of the app reads this file.
   catalog.js and quotation.html carry the newest list; the chooser swaps in another one.
   To add a list: put it at the top here, update catalog.js and quotation.html to match,
   and drop the oldest if it is no longer quoted. Standard wires have their own list and
   are not switched. 10/16/25 sq mm are the 100m roll rate (printed 1000m rate / 10). */
(function(){
var LISTS=[
{id:'2026-12-18',label:'18 Dec 2026',prices:{"WHFFDNA1X75":2110,"WHFFDNA11X0":2900,"WHFFDNA11X5":4250,"WHFFDNA12X5":6780,"WHFFDNA14X0":9900,"WHFFDNA16X0":14790,"WHFFDNG1010":31120,"WHFFDNG1016":49050,"WHFFDNG1025":77910,"WHFFFNA11X0":2995,"WHFFFNA11X5":4380,"WHFFFNA12X5":6985,"WHFFFNA14X0":10190,"WHFFFNA16X0":15240,"WHFFZNA11X0":3045,"WHFFZNA11X5":4465,"WHFFZNA12X5":7135,"WHFFZNA14X0":10380,"WHFFZNA16X0":15535,"WHFFDNL1X757":4775,"WHFFDNL11X07":6200,"WHFFDNL11X57":9080,"WHFFDNL12X57":14700,"WHFFDNL14X07":22595,"WHFFDNL16X07":33830,"WHFFFNL11X07":6395,"WHFFFNL11X57":9355,"WHFFFNL12X57":15140,"WHFFFNL14X07":23265,"WHFFFNL16X07":34845,"WHFFZNL11X07":6510,"WHFFZNL11X57":9540,"WHFFZNL12X57":15440,"WHFFZNL14X07":23700,"WHFFZNL16X07":35520,"WHFFDNF1X75":5480,"WHFFDNF11X0":7085,"WHFFDNF11X5":10385,"WHFFDNF12X5":16935,"WHFFDNF14X0":26075,"WHFFDNF16X0":39105,"WHFFFNF11X0":7285,"WHFFFNF11X5":10680,"WHFFFNF12X5":17415,"WHFFFNF14X0":26875,"WHFFFNF16X0":40275,"WHOJTDWACT31":3130,"WHOJTDWACT41":3490,"WHOJTDWRCT31":10585,"WHOJTDWRCT41":11835,"WHTTATEA1P40":980,"WHTTATEA2P40":1635,"WHTTATEA3P40":2410,"WHTTATEA4P40":3120,"WHTTATEA5P40":3900,"WHTTATEA1040":7420,"WHTTATEA2040":13825,"WHOJTTKARG06":3265,"WHOJTTKARG09":2075,"WHOJTTKERG06":11065,"WHOJTTKARG08":7020,"WHLJTTERCAT6":16260,"WHLJTTBRCAT6":16260,"WHLJTTYRCAT6":16260,"WHLJTAEBCAT6":5340,"WHLJTTKRCAT6":15225,"WHLJDSBRCAT6":15225,"WHLJDSYRCAT6":15225,"WHLJDSEBCAT6":4995,"WHPFDAWB2X50":2930,"WHPFDBWB2X75":4360,"WHPFDNWB21X0":5510,"WHPFDNWB21X5":7925}},
{id:'2026-11-27',label:'27 Nov 2026',prices:{"WHFFDNA1X75":2220,"WHFFDNA11X0":3050,"WHFFDNA11X5":4475,"WHFFDNA12X5":7135,"WHFFDNA14X0":10420,"WHFFDNA16X0":15570,"WHFFDNG1010":32420,"WHFFDNG1016":51100,"WHFFDNG1025":81160,"WHFFFNA11X0":3150,"WHFFFNA11X5":4610,"WHFFFNA12X5":7355,"WHFFFNA14X0":10725,"WHFFFNA16X0":16040,"WHFFZNA11X0":3205,"WHFFZNA11X5":4700,"WHFFZNA12X5":7510,"WHFFZNA14X0":10925,"WHFFZNA16X0":16350,"WHFFDNL1X757":4975,"WHFFDNL11X07":6460,"WHFFDNL11X57":9460,"WHFFDNL12X57":15310,"WHFFDNL14X07":23535,"WHFFDNL16X07":35240,"WHFFFNL11X07":6660,"WHFFFNL11X57":9745,"WHFFFNL12X57":15770,"WHFFFNL14X07":24235,"WHFFFNL16X07":36295,"WHFFZNL11X07":6780,"WHFFZNL11X57":9935,"WHFFZNL12X57":16085,"WHFFZNL14X07":24690,"WHFFZNL16X07":37000,"WHFFDNF1X75":5710,"WHFFDNF11X0":7380,"WHFFDNF11X5":10820,"WHFFDNF12X5":17640,"WHFFDNF14X0":27160,"WHFFDNF16X0":40735,"WHFFFNF11X0":7590,"WHFFFNF11X5":11125,"WHFFFNF12X5":18140,"WHFFFNF14X0":27995,"WHFFFNF16X0":41955,"WHOJTDWACT31":3260,"WHOJTDWACT41":3635,"WHOJTDWRCT31":11025,"WHOJTDWRCT41":12330,"WHTTATEA1P40":1020,"WHTTATEA2P40":1705,"WHTTATEA3P40":2510,"WHTTATEA4P40":3250,"WHTTATEA5P40":4060,"WHTTATEA1040":7730,"WHTTATEA2040":14400,"WHOJTTKARG06":3400,"WHOJTTKARG09":2160,"WHOJTTKERG06":11525,"WHOJTTKARG08":7310,"WHLJTTERCAT6":16940,"WHLJTTBRCAT6":16940,"WHLJTTYRCAT6":16940,"WHLJTAEBCAT6":5560,"WHLJTTKRCAT6":15860,"WHLJDSBRCAT6":15860,"WHLJDSYRCAT6":15860,"WHLJDSEBCAT6":5205,"WHPFDAWB2X50":3050,"WHPFDBWB2X75":4540,"WHPFDNWB21X0":5740,"WHPFDNWB21X5":8255}}
];
var KEY='sh_wirelist',cur=null,subs=[];
function by(id){for(var i=0;i<LISTS.length;i++)if(LISTS[i].id===id)return LISTS[i];return null;}
/* Kept for this app window only, so a fresh start is always on the newest list. */
function read(){try{return sessionStorage.getItem(KEY);}catch(e){return null;}}
cur=by(read())||LISTS[0];
function frames(){var out=[];try{var t=window.top;out.push(t);for(var i=0;i<t.frames.length;i++)out.push(t.frames[i]);}catch(e){}
 if(out.indexOf(window)<0)out.push(window);return out;}
window.SH_WL={
 lists:LISTS,
 cur:function(){return cur;},
 isNewest:function(){return cur===LISTS[0];},
 has:function(code){return LISTS[0].prices[code]!=null;},
 price:function(code){return cur.prices[code];},
 others:function(){return LISTS.filter(function(l){return l!==cur;});},
 on:function(fn){subs.push(fn);},
 _apply:function(id,reprice){var l=by(id);if(!l)return;cur=l;subs.forEach(function(f){f(reprice);});},
 /* reprice=true: wire lines already in the quotation move to this list as well */
 set:function(id,reprice){
  if(!by(id))return;
  try{sessionStorage.setItem(KEY,id);}catch(e){}
  frames().forEach(function(w){try{if(w.SH_WL)w.SH_WL._apply(id,!!reprice);}catch(e){}});},
 /* put the chosen list's rates on catalogue-style items {code,price,updated} */
 onItems:function(items){items.forEach(function(x){var p=cur.prices[x.code];
  if(x.source==='wire'&&p!=null){x.price=p;x.updated=cur.id;}});},
 buttons:function(cls){return LISTS.map(function(l,i){return '<button type="button" class="'+cls+(l===cur?' on':'')+
  '" aria-pressed="'+(l===cur)+'" onclick="SH_WL.set(\''+l.id+'\',true)">'+l.label+(i?' (old)':' (new)')+'</button>';}).join('');}
};
})();
