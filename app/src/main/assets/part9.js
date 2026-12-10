(function(){
function ls(k){ try{ return localStorage.getItem(k) || ''; }catch(e){ return ''; } }
var NS = 'xmlns="http://www.w3.org/2000/svg"';
var CAP = '<p style="margin-top:6px;font-size:12px;opacity:.8">';

function timeline(title, rows){
  var X = function(a){ return 20 + (a - 8) * 28; };
  var rh = 46, top = 6, i, s;
  var ay = top + rows.length * rh + 6;
  var H = ay + 44;
  s = '<div class="card"><h2>' + title + '</h2><svg viewBox="0 0 340 ' + H + '" width="100%" ' + NS + ' style="display:block">';
  for(i = 0; i < rows.length; i++){
    var r = rows[i], y = top + i * rh;
    s += '<text x="20" y="' + (y + 14) + '" font-size="13" fill="currentColor">' + r[0] + '</text>';
    s += '<rect x="' + X(r[1]) + '" y="' + (y + 20) + '" width="' + ((r[2] - r[1]) * 28) + '" height="16" rx="8" fill="#0F8F85"/>';
    s += '<text x="' + (X(r[1]) + (r[2] - r[1]) * 14) + '" y="' + (y + 32) + '" font-size="11" fill="#fff" text-anchor="middle">' + r[3] + '</text>';
  }
  s += '<line x1="' + X(8) + '" y1="' + ay + '" x2="' + X(18) + '" y2="' + ay + '" stroke="currentColor" stroke-opacity="0.5"/>';
  var ages = [8, 10, 12, 14, 16, 18], dev = ['८', '१०', '१२', '१४', '१६', '१८'];
  for(i = 0; i < ages.length; i++){
    s += '<line x1="' + X(ages[i]) + '" y1="' + ay + '" x2="' + X(ages[i]) + '" y2="' + (ay + 5) + '" stroke="currentColor" stroke-opacity="0.5"/>';
    s += '<text x="' + X(ages[i]) + '" y="' + (ay + 18) + '" font-size="11" fill="currentColor" text-anchor="middle">' + dev[i] + '</text>';
  }
  s += '<text x="170" y="' + (ay + 34) + '" font-size="11" fill="currentColor" text-anchor="middle">वय (वर्षे)</text></svg>' +
       CAP + 'साधारण वयाची श्रेणी. प्रत्येकाचा वेग वेगळा असतो.</p></div>';
  return s;
}

var girlRows = [
  ['स्तन वाढ सुरू होते', 8, 13, '८–१३'],
  ['काखेत आणि खाजगी भागात केस', 9, 14, '९–१४'],
  ['उंचीची झपाट्याने वाढ', 9, 15, '९–१५'],
  ['पहिली मासिक पाळी', 10, 15, '१०–१५']
];
var boyRows = [
  ['वृषण मोठे होणे सुरू', 9, 14, '९–१४'],
  ['काखेत आणि खाजगी भागात केस', 10, 15, '१०–१५'],
  ['उंचीची झपाट्याने वाढ', 11, 16, '११–१६'],
  ['आवाज फुटणे', 12, 16, '१२–१६'],
  ['मिशा आणि दाढी', 13, 18, '१३–१८']
];

function cycle(){
  var d = 300 / 28, x0 = 20, y = 40;
  function seg(a, b, c){
    return '<rect x="' + (x0 + (a - 1) * d) + '" y="' + y + '" width="' + ((b - a + 1) * d) + '" height="24" fill="' + c + '"/>';
  }
  function lab(day, t){
    return '<text x="' + (x0 + (day - 0.5) * d) + '" y="' + (y + 40) + '" font-size="11" fill="currentColor" text-anchor="middle">' + t + '</text>';
  }
  function leg(yy, c, t){
    return '<rect x="20" y="' + yy + '" width="12" height="12" rx="2" fill="' + c + '"/>' +
           '<text x="40" y="' + (yy + 11) + '" font-size="12" fill="currentColor">' + t + '</text>';
  }
  return '<div class="card"><h2>पाळीचे चक्र (२८ दिवसांचे उदाहरण)</h2>' +
    '<svg viewBox="0 0 340 185" width="100%" ' + NS + ' style="display:block">' +
    '<text x="20" y="28" font-size="12" fill="currentColor">दिवस १ = पाळीचा पहिला दिवस</text>' +
    '<clipPath id="cyc"><rect x="20" y="40" width="300" height="24" rx="12"/></clipPath>' +
    '<g clip-path="url(#cyc)">' + seg(1, 5, '#e57373') + seg(6, 13, '#80cbc4') + seg(14, 14, '#ffb74d') + seg(15, 28, '#0F8F85') + '</g>' +
    lab(1, '१') + lab(5, '५') + lab(14, '१४') + lab(28, '२८') +
    leg(100, '#e57373', 'पाळी (दिवस १ ते ५)') +
    leg(118, '#80cbc4', 'अंडोत्सर्गापूर्वीचा काळ') +
    leg(136, '#ffb74d', 'अंडोत्सर्ग (साधारण १४ वा दिवस)') +
    leg(154, '#0F8F85', 'अंडोत्सर्गानंतरचा काळ') +
    '</svg>' + CAP + 'चक्र २१ ते ३५ दिवसांचे असू शकते. प्रत्येकीचे वेगळे असते.</p></div>';
}

var LN = ' stroke="currentColor" stroke-opacity="0.6" stroke-width="1"';
function T(x, y, t){ return '<text x="' + x + '" y="' + y + '" font-size="13" fill="currentColor">' + t + '</text>'; }
function LI(x1, y1, x2, y2){ return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + LN + '/>'; }

function female(){
  return '<div class="card"><h2>स्त्री प्रजनन संस्था (योजनाबद्ध चित्र)</h2>' +
    '<svg viewBox="0 0 340 260" width="100%" ' + NS + ' style="display:block">' +
    '<g fill="rgba(15,143,133,0.18)" stroke="#0F8F85" stroke-width="2" stroke-linejoin="round">' +
    '<path d="M155 150 L148 240 L192 240 L185 150 Z"/>' +
    '<rect x="158" y="132" width="24" height="20" rx="4"/>' +
    '<path d="M140 80 C140 58 200 58 200 80 L190 134 L150 134 Z"/>' +
    '<ellipse cx="70" cy="105" rx="20" ry="12"/>' +
    '<ellipse cx="270" cy="105" rx="20" ry="12"/></g>' +
    '<g fill="none" stroke="#0F8F85" stroke-width="3" stroke-linecap="round">' +
    '<path d="M143 76 C118 66 98 80 84 96"/><path d="M197 76 C222 66 242 80 256 96"/></g>' +
    T(10, 62, 'अंडाशय') + LI(40, 66, 62, 96) +
    T(232, 46, 'अंडवाहिनी') + LI(240, 52, 227, 73) +
    T(10, 130, 'गर्भाशय') + LI(62, 126, 147, 112) +
    T(222, 155, 'गर्भाशयग्रीवा') + LI(220, 152, 184, 142) +
    T(222, 205, 'योनिमार्ग') + LI(220, 201, 188, 201) +
    '</svg>' + CAP + 'योजनाबद्ध चित्र (सोपे केलेले). अभ्यासासाठी पाठ्यपुस्तकातील चित्र पहा.</p></div>';
}

function male(){
  return '<div class="card"><h2>पुरुष प्रजनन संस्था (योजनाबद्ध चित्र)</h2>' +
    '<svg viewBox="0 0 340 260" width="100%" ' + NS + ' style="display:block">' +
    '<g fill="rgba(15,143,133,0.18)" stroke="#0F8F85" stroke-width="2" stroke-linejoin="round">' +
    '<ellipse cx="170" cy="48" rx="30" ry="22"/>' +
    '<ellipse cx="170" cy="98" rx="18" ry="12"/>' +
    '<ellipse cx="136" cy="86" rx="14" ry="7"/>' +
    '<ellipse cx="204" cy="86" rx="14" ry="7"/>' +
    '<path d="M158 108 L158 188 Q170 200 182 188 L182 108 Z"/>' +
    '<ellipse cx="118" cy="218" rx="18" ry="26"/>' +
    '<ellipse cx="222" cy="218" rx="18" ry="26"/></g>' +
    '<g fill="none" stroke="#0F8F85" stroke-width="3" stroke-linecap="round">' +
    '<path d="M118 192 C100 150 110 100 140 92"/><path d="M222 192 C240 150 230 100 200 92"/>' +
    '<path d="M170 110 L170 192" stroke-width="2"/></g>' +
    T(10, 40, 'मूत्राशय') + LI(60, 40, 140, 46) +
    T(232, 60, 'शुक्राशय') + LI(234, 64, 212, 82) +
    T(225, 112, 'पुरस्थ ग्रंथी') + LI(223, 108, 188, 100) +
    T(225, 150, 'मूत्रमार्ग') + LI(223, 147, 172, 147) +
    T(10, 130, 'शुक्रवाहिनी') + LI(78, 127, 108, 128) +
    T(225, 185, 'शिश्न') + LI(223, 182, 182, 175) +
    T(258, 222, 'वृषण') + LI(256, 220, 240, 218) +
    '</svg>' + CAP + 'योजनाबद्ध चित्र (सोपे केलेले). अभ्यासासाठी पाठ्यपुस्तकातील चित्र पहा.</p></div>';
}

HM.pages.girl = timeline('मुलींमधील बदल (वयानुसार चित्र)', girlRows) + cycle() + HM.pages.girl;
HM.pages.boy = timeline('मुलांमधील बदल (वयानुसार चित्र)', boyRows) + HM.pages.boy;

var baseSexual = HM.pages.sexual;
Object.defineProperty(HM.pages, 'sexual', {
  get: function(){
    var g = ls('hm_gender'), d = '';
    if(g === 'F' || g === 'O'){ d += female(); }
    if(g === 'M' || g === 'O'){ d += male(); }
    return d + baseSexual;
  },
  configurable: true,
  enumerable: true
});
})();
