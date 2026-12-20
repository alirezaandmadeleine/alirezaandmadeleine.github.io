/* Guests' names in Persian letters, for the Persian invitation and the link maker.
   A name typed in Latin letters is looked up in a list of common Persian, German, Dutch and
   English names; a name that is not in the list is spelled out by sound. Persian text stays as it is. */
(function (root) {
  'use strict';
  var N = {
    /* Persian names, men */
    ali: 'علی', alireza: 'علیرضا', reza: 'رضا', mohammad: 'محمد', mohammed: 'محمد', muhammad: 'محمد', mohamad: 'محمد', mohamed: 'محمد',
    mohammadreza: 'محمدرضا', mohammadali: 'محمدعلی', mahmoud: 'محمود', mahmud: 'محمود', mahmood: 'محمود', ahmad: 'احمد', ahmed: 'احمد',
    hossein: 'حسین', hosein: 'حسین', hussein: 'حسین', husein: 'حسین', amirhossein: 'امیرحسین', hassan: 'حسن', hasan: 'حسن',
    mehdi: 'مهدی', mahdi: 'مهدی', amir: 'امیر', amirali: 'امیرعلی', mohsen: 'محسن', majid: 'مجید', hamid: 'حمید', hamidreza: 'حمیدرضا',
    saeed: 'سعید', saeid: 'سعید', said: 'سعید', saied: 'سعید', vahid: 'وحید', javad: 'جواد', jalal: 'جلال', kamran: 'کامران',
    kaveh: 'کاوه', kave: 'کاوه', kourosh: 'کوروش', kurosh: 'کوروش', koorosh: 'کوروش', cyrus: 'کوروش', dariush: 'داریوش', darioush: 'داریوش',
    daryoush: 'داریوش', arash: 'آرش', babak: 'بابک', bahram: 'بهرام', behnam: 'بهنام', behrouz: 'بهروز', behruz: 'بهروز', behrooz: 'بهروز',
    farhad: 'فرهاد', farid: 'فرید', farzad: 'فرزاد', hamed: 'حامد', hadi: 'هادی', iman: 'ایمان', kian: 'کیان', mahyar: 'مهیار',
    masoud: 'مسعود', masud: 'مسعود', masood: 'مسعود', milad: 'میلاد', mojtaba: 'مجتبی', morteza: 'مرتضی', mostafa: 'مصطفی', mustafa: 'مصطفی',
    navid: 'نوید', nima: 'نیما', omid: 'امید', payam: 'پیام', peyam: 'پیام', pedram: 'پدرام', peyman: 'پیمان', payman: 'پیمان',
    pouya: 'پویا', puya: 'پویا', pooya: 'پویا', ramin: 'رامین', saman: 'سامان', sasan: 'ساسان', shahram: 'شهرام', shahin: 'شاهین',
    siavash: 'سیاوش', siyavash: 'سیاوش', siavosh: 'سیاوش', sina: 'سینا', soroush: 'سروش', sorush: 'سروش', soroosh: 'سروش', yashar: 'یاشار',
    yousef: 'یوسف', yusuf: 'یوسف', yousof: 'یوسف', yusef: 'یوسف', youssef: 'یوسف', ehsan: 'احسان', erfan: 'عرفان', abbas: 'عباس',
    akbar: 'اکبر', asghar: 'اصغر', bijan: 'بیژن', bizhan: 'بیژن', ebrahim: 'ابراهیم', ibrahim: 'ابراهیم', esmaeil: 'اسماعیل', esmail: 'اسماعیل',
    ismail: 'اسماعیل', fereydoun: 'فریدون', fereydoon: 'فریدون', hooman: 'هومن', houman: 'هومن', keyvan: 'کیوان', kayvan: 'کیوان', keivan: 'کیوان',
    khosrow: 'خسرو', khosro: 'خسرو', mani: 'مانی', mehran: 'مهران', mehrdad: 'مهرداد', nader: 'نادر', parsa: 'پارسا', parham: 'پرهام',
    ramtin: 'رامتین', rostam: 'رستم', sohrab: 'سهراب', taha: 'طاها', arian: 'آرین', aryan: 'آرین', aria: 'آریا', arya: 'آریا', armin: 'آرمین',
    arman: 'آرمان', ashkan: 'اشکان', afshin: 'افشین', ardalan: 'اردلان', amin: 'امین', jamshid: 'جمشید', kasra: 'کسری', kia: 'کیا',
    mazyar: 'مازیار', maziar: 'مازیار', meysam: 'میثم', meisam: 'میثم', maysam: 'میثم', naser: 'ناصر', nasser: 'ناصر', pejman: 'پژمان', rasoul: 'رسول',
    rasool: 'رسول', saber: 'صابر', sadegh: 'صادق', sajjad: 'سجاد', sajad: 'سجاد', salar: 'سالار', shayan: 'شایان', sepehr: 'سپهر',
    shervin: 'شروین', yaser: 'یاسر', yasser: 'یاسر', hamzeh: 'حمزه', mahan: 'ماهان', aydin: 'آیدین', ayden: 'آیدین', borna: 'برنا',
    hesam: 'حسام', hessam: 'حسام', kamyar: 'کامیار', kambiz: 'کامبیز', manouchehr: 'منوچهر', mohammadhossein: 'محمدحسین',
    /* Persian names, women */
    maryam: 'مریم', mariam: 'مریم', zahra: 'زهرا', fatemeh: 'فاطمه', fateme: 'فاطمه', fatima: 'فاطمه', sara: 'سارا', sarah: 'سارا',
    mina: 'مینا', mana: 'مانا', shirin: 'شیرین', parisa: 'پریسا', nasrin: 'نسرین', leila: 'لیلا', leyla: 'لیلا', layla: 'لیلا', laila: 'لیلا',
    mahsa: 'مهسا', negar: 'نگار', niloufar: 'نیلوفر', nilufar: 'نیلوفر', niloofar: 'نیلوفر', roya: 'رویا', samira: 'سمیرا', somayeh: 'سمیه',
    elham: 'الهام', elnaz: 'الناز', ghazal: 'غزل', ghazaleh: 'غزاله', ghazale: 'غزاله', golnaz: 'گلناز', golnar: 'گلنار', hoda: 'هدی', bahar: 'بهار', behnaz: 'بهناز',
    azadeh: 'آزاده', azade: 'آزاده', azar: 'آذر', atefeh: 'عاطفه', fereshteh: 'فرشته', fereshte: 'فرشته', farzaneh: 'فرزانه', farzane: 'فرزانه',
    mahnaz: 'مهناز', marjan: 'مرجان', mitra: 'میترا', nazanin: 'نازنین', neda: 'ندا', nasim: 'نسیم', parvaneh: 'پروانه', parastoo: 'پرستو',
    parastu: 'پرستو', pegah: 'پگاه', raha: 'رها', sahar: 'سحر', sepideh: 'سپیده', sepide: 'سپیده', setareh: 'ستاره', setare: 'ستاره',
    shabnam: 'شبنم', shiva: 'شیوا', simin: 'سیمین', soheila: 'سهیلا', soheyla: 'سهیلا', tara: 'تارا', yasaman: 'یاسمن', yasamin: 'یاسمن',
    yasmin: 'یاسمین', yasmine: 'یاسمین', zeinab: 'زینب', zeynab: 'زینب', zainab: 'زینب', haleh: 'هاله', hanieh: 'هانیه', haniyeh: 'هانیه',
    kimia: 'کیمیا', mehrnaz: 'مهرناز', narges: 'نرگس', pouneh: 'پونه', roxana: 'رکسانا', saba: 'صبا', samaneh: 'سمانه', sanaz: 'ساناز',
    sima: 'سیما', taraneh: 'ترانه', tina: 'تینا', ava: 'آوا', aida: 'آیدا', ayda: 'آیدا', anahita: 'آناهیتا', arezoo: 'آرزو', arezu: 'آرزو',
    asal: 'عسل', darya: 'دریا', delaram: 'دلارام', donya: 'دنیا', fariba: 'فریبا', firouzeh: 'فیروزه', firoozeh: 'فیروزه', homa: 'هما',
    laleh: 'لاله', mahtab: 'مهتاب', mahin: 'مهین', maral: 'مرال', mojgan: 'مژگان', mozhgan: 'مژگان', nahid: 'ناهید', nastaran: 'نسترن',
    nooshin: 'نوشین', nushin: 'نوشین', parvin: 'پروین', shadi: 'شادی', shahrzad: 'شهرزاد', tahereh: 'طاهره', taranom: 'ترنم', vida: 'ویدا',
    ziba: 'زیبا', khadijeh: 'خدیجه', mahboubeh: 'محبوبه', masoumeh: 'معصومه', zohreh: 'زهره', farnaz: 'فرناز', melika: 'ملیکا',
    mahdieh: 'مهدیه', mahshid: 'مهشید', mehri: 'مهری', minoo: 'مینو', minu: 'مینو', nilou: 'نیلو', nioosha: 'نیوشا', niusha: 'نیوشا',
    paria: 'پریا', parya: 'پریا', rana: 'رعنا', rozhin: 'روژین', sahel: 'ساحل', sogand: 'سوگند', soudabeh: 'سودابه', tannaz: 'طناز',
    /* Persian family names */
    khoshghadam: 'خوش‌قدم', yousefi: 'یوسفی', yusefi: 'یوسفی', saki: 'ساکی', ahmadi: 'احمدی', mohammadi: 'محمدی', hosseini: 'حسینی',
    husseini: 'حسینی', rezaei: 'رضایی', rezaee: 'رضایی', rezai: 'رضایی', moradi: 'مرادی', karimi: 'کریمی', jafari: 'جعفری', jaafari: 'جعفری',
    rahimi: 'رحیمی', mousavi: 'موسوی', musavi: 'موسوی', moosavi: 'موسوی', hashemi: 'هاشمی', sadeghi: 'صادقی', ghasemi: 'قاسمی', qasemi: 'قاسمی',
    kazemi: 'کاظمی', ebrahimi: 'ابراهیمی', rostami: 'رستمی', asadi: 'اسدی', akbari: 'اکبری', bagheri: 'باقری', amiri: 'امیری', abbasi: 'عباسی',
    tehrani: 'تهرانی', shirazi: 'شیرازی', esfahani: 'اصفهانی', isfahani: 'اصفهانی', tabrizi: 'تبریزی', najafi: 'نجفی', nazari: 'نظری',
    habibi: 'حبیبی', alizadeh: 'علیزاده', hosseinzadeh: 'حسین‌زاده', mirzaei: 'میرزایی', mirzaee: 'میرزایی', zamani: 'زمانی', salehi: 'صالحی',
    ghorbani: 'قربانی', heidari: 'حیدری', heydari: 'حیدری', soltani: 'سلطانی', azizi: 'عزیزی', kamali: 'کمالی', jalali: 'جلالی',
    farahani: 'فراهانی', rahmani: 'رحمانی', taheri: 'طاهری', moghaddam: 'مقدم', moghadam: 'مقدم', safari: 'صفری', zarei: 'زارعی',
    kiani: 'کیانی', nouri: 'نوری', noori: 'نوری', khosravi: 'خسروی', bakhtiari: 'بختیاری', ghaffari: 'غفاری', mehrabi: 'مهرابی', mahmoudi: 'محمودی', hosseinpour: 'حسین‌پور', ansari: 'انصاری', shahidi: 'شهیدی', tavakoli: 'توکلی', golestani: 'گلستانی', naderi: 'نادری', bahrami: 'بهرامی', farahmand: 'فرهمند', ghaderi: 'قادری', mirzaie: 'میرزایی', zand: 'زند', sharifi: 'شریفی', yazdani: 'یزدانی', esmaeili: 'اسماعیلی', fazeli: 'فاضلی', nikzad: 'نیک‌زاد', pourmand: 'پورمند', vaziri: 'وزیری', mohammadzadeh: 'محمدزاده', sadri: 'صدری', samadi: 'صمدی',
    /* German, Dutch and English names */
    anna: 'آنا', anne: 'آنه', tom: 'تام', thomas: 'توماس', markus: 'مارکوس', marcus: 'مارکوس', mark: 'مارک', marc: 'مارک',
    andrea: 'آندرئا', andreas: 'آندرئاس', matthias: 'ماتیاس', mathias: 'ماتیاس', lea: 'لئا', leah: 'لئا', lasse: 'لاسه',
    charlotte: 'شارلوت', benjamin: 'بنیامین', maximilian: 'ماکسیمیلیان', max: 'ماکس', alexandra: 'الکساندرا', alexander: 'الکساندر',
    alex: 'الکس', sophie: 'سوفی', sofie: 'سوفی', sophia: 'سوفیا', sofia: 'سوفیا', peter: 'پتر', michael: 'میشائیل', julia: 'یولیا',
    laura: 'لاورا', david: 'داوید', daniel: 'دانیل', johannes: 'یوهانس', jan: 'یان', lukas: 'لوکاس', lucas: 'لوکاس', paul: 'پاول',
    felix: 'فلیکس', jonas: 'یوناس', leon: 'لئون', emma: 'اما', mia: 'میا', hannah: 'هانا', hanna: 'هانا', lena: 'لنا', marie: 'ماری',
    maria: 'ماریا', katharina: 'کاتارینا', christian: 'کریستیان', christina: 'کریستینا', stefan: 'اشتفان', stephan: 'اشتفان',
    martin: 'مارتین', frank: 'فرانک', klaus: 'کلاوس', claus: 'کلاوس', ute: 'اوته', petra: 'پترا', sabine: 'زابینه', monika: 'مونیکا',
    ursula: 'اورزولا', wolfgang: 'ولفگانگ', juergen: 'یورگن', jurgen: 'یورگن', hans: 'هانس', helga: 'هلگا', ingrid: 'اینگرید',
    gerhard: 'گرهارد', karl: 'کارل', carl: 'کارل', heinz: 'هاینتس', dieter: 'دیتر', manfred: 'مانفرد', bernd: 'برند', uwe: 'اووه',
    jens: 'ینس', sven: 'اِسوِن', lars: 'لارس', tim: 'تیم', niklas: 'نیکلاس', nicolas: 'نیکولاس', moritz: 'موریتس', florian: 'فلوریان',
    tobias: 'توبیاس', simon: 'زیمون', philipp: 'فیلیپ', philip: 'فیلیپ', sebastian: 'زباستیان', patrick: 'پاتریک', dominik: 'دومینیک',
    dominic: 'دومینیک', fabian: 'فابیان', julian: 'یولیان', luisa: 'لوئیزا', louisa: 'لوئیزا', clara: 'کلارا', klara: 'کلارا',
    johanna: 'یوهانا', nina: 'نینا', lisa: 'لیزا', sandra: 'ساندرا', nicole: 'نیکول', stefanie: 'اشتفانی', stephanie: 'اشتفانی',
    kathrin: 'کاترین', katrin: 'کاترین', susanne: 'زوزانه', birgit: 'بیرگیت', claudia: 'کلاودیا', anja: 'آنیا', jana: 'یانا', eva: 'اوا',
    ella: 'الا', ida: 'ایدا', greta: 'گرتا', frieda: 'فریدا', emil: 'امیل', oskar: 'اسکار', oscar: 'اسکار', anton: 'آنتون', theo: 'تئو',
    henry: 'هنری', liam: 'لیام', noah: 'نوآ', elias: 'الیاس', ben: 'بن', finn: 'فین', luca: 'لوکا', luka: 'لوکا', hendrik: 'هندریک',
    henrik: 'هنریک', jakob: 'یاکوب', jacob: 'یاکوب', joep: 'یوپ', pursey: 'پرسی', flore: 'فلوره', lonneke: 'لُنِکه', janneke: 'یانه‌که',
    sanne: 'سانه', femke: 'فمکه', bram: 'برام', daan: 'دان', sem: 'سم', lotte: 'لُته', anouk: 'آنوک', floor: 'فلور', tessa: 'تسا',
    ruben: 'روبن', thijs: 'تایس', joost: 'یوست', pieter: 'پیتر', willem: 'ویلم', madeleine: 'مَـدِلـیـن', inga: 'اینگا', irina: 'ایرینا',
    corinna: 'کورینا', eliane: 'الیانه', per: 'پِر', peer: 'پِر', karin: 'کارین', barbara: 'باربارا', elisabeth: 'الیزابت',
    elizabeth: 'الیزابت', gabriele: 'گابریله', gabriel: 'گابریل', robert: 'روبرت', richard: 'ریشارد', jonathan: 'یوناتان', marco: 'مارکو',
    mario: 'ماریو', marta: 'مارتا', martha: 'مارتا', victoria: 'ویکتوریا', viktoria: 'ویکتوریا', victor: 'ویکتور', viktor: 'ویکتور',
    olivia: 'اولیویا', oliver: 'الیور', amelie: 'آملی', josephine: 'ژوزفین', jasmin: 'یاسمین', vanessa: 'ونسا', vanesa: 'ونسا',
    lucia: 'لوچیا', simona: 'سیمونا', yuliya: 'یولیا', beatrice: 'بئاتریس', ferran: 'فران', karla: 'کارلا', meurer: 'مویرر',
    familie: 'خانواده', family: 'خانواده'
  };

  /* how a name not in the list is spelled out: two and more letters first, then single letters */
  var GROUPS = [['tsch', 'چ'], ['sch', 'ش'], ['tch', 'چ'], ['tth', 'ت'], ['sh', 'ش'], ['kh', 'خ'], ['gh', 'ق'], ['zh', 'ژ'], ['ph', 'ف'],
    ['th', 'ت'], ['ck', 'ک'], ['qu', 'کو'], ['tz', 'تس'], ['ng', 'نگ'], ['ch', 'خ']];
  var CONS = {b: 'ب', d: 'د', f: 'ف', g: 'گ', h: 'ه', j: 'ج', k: 'ک', l: 'ل', m: 'م', n: 'ن', p: 'پ', q: 'ک', r: 'ر', s: 'س', t: 'ت', v: 'و', w: 'و', x: 'کس', z: 'ز'};
  var isV = function (c) { return 'aeiouy'.indexOf(c) >= 0; };

  function spell(w) {
    var out = '', i = 0, n = w.length;
    while (i < n) {
      var first = i === 0, rest = w.slice(i), c = w[i], next = w[i + 1] || '', done = false;
      if (c === next && !isV(c)) { i++; continue; }
      if (first && rest.slice(0, 2) === 'ch') { out += /[rl]/.test(w[2] || '') ? 'ک' : 'ش'; i += 2; continue; }
      for (var g = 0; g < GROUPS.length; g++) {
        if (rest.slice(0, GROUPS[g][0].length) === GROUPS[g][0]) { out += GROUPS[g][1]; i += GROUPS[g][0].length; done = true; break; }
      }
      if (done) continue;
      var two = rest.slice(0, 2), last = i + 1 >= n;
      if (/^(ie|ee)$/.test(two)) { out += first ? 'ای' : 'ی'; i += 2; continue; }
      if (/^(ei|ai|ay|ey)$/.test(two)) { out += first ? 'آی' : 'ای'; i += 2; continue; }
      if (two === 'au') { out += first ? 'آو' : 'او'; i += 2; continue; }
      if (two === 'eu') { out += first ? 'اوی' : 'وی'; i += 2; continue; }
      if (/^(oo|ou|uu|oe|ue)$/.test(two)) { out += first ? 'او' : 'و'; i += 2; continue; }
      if (two === 'aa') { out += first ? 'آ' : 'ا'; i += 2; continue; }
      if (two === 'ae') { out += first ? 'ا' : ''; i += 2; continue; }
      if (two === 'ea' && !first) { out += 'ئا'; i += 2; continue; }
      if (c === 'a') out += first ? 'آ' : 'ا';
      else if (c === 'e') out += first ? 'ا' : (last ? 'ه' : (isV(next) ? 'ئ' : ''));
      else if (c === 'i') out += first ? 'ای' : 'ی';
      else if (c === 'o' || c === 'u') out += first ? 'او' : 'و';
      else if (c === 'y') out += 'ی';
      else if (c === 'c') out += /[eiy]/.test(next) ? 'س' : 'ک';
      else out += CONS[c] || c;
      i++;
    }
    return out;
  }

  function word(w) {
    var k = w.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '');
    if (!k) return w;
    return N[k] || spell(k);
  }

  function name(s) {
    return s.trim().split(/\s+/).map(function (part) {
      return /[A-Za-zÀ-ɏ]/.test(part) ? part.split('-').map(word).join(' ') : part;
    }).join(' ');
  }

  /* the whole line: names separated by commas, "and", "und" or "&" are joined the Persian way */
  function toPersianNames(text) {
    text = String(text || '').replace(/\s+/g, ' ').trim();
    if (!/[A-Za-zÀ-ɏ]/.test(text)) return text;
    var parts = text.split(/\s*(?:,|،|;|&|\s(?:and|und|en|et|و)\s)\s*/i).map(name).filter(Boolean);
    if (parts.length < 2) return parts[0] || '';
    return parts.slice(0, -1).join('، ') + ' و ' + parts[parts.length - 1];
  }

  root.toPersianNames = toPersianNames;
})(typeof window !== 'undefined' ? window : globalThis);
