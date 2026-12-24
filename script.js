// Грибная тропа — сайт игры
(function () {
  'use strict';

  // ---------- данные грибов (из js/species.js игры) ----------
  var HAB = { spruce: 'ель', pine: 'сосна', birch: 'берёза', oak: 'дуб', aspen: 'осина', moss: 'мох', glade: 'поляны', stump: 'пни', swamp: 'болото', water: 'у воды', bush: 'кусты' };
  var CAT = { edible: 'съедобный', inedible: 'несъедобный', poison: 'ядовитый', berry: 'ягода' };
  var S = [
    ['boletus_edulis', 'edible', 'Белый гриб', 'Boletus edulis', 'spruce oak birch pine'],
    ['leccinum_aurantiacum', 'edible', 'Подосиновик красный', 'Leccinum aurantiacum', 'aspen birch'],
    ['leccinum_scabrum', 'edible', 'Подберёзовик', 'Leccinum scabrum', 'birch swamp'],
    ['cantharellus_cibarius', 'edible', 'Лисичка настоящая', 'Cantharellus cibarius', 'spruce birch pine moss'],
    ['armillaria_mellea', 'edible', 'Опёнок осенний', 'Armillaria mellea', 'stump'],
    ['suillus_luteus', 'edible', 'Маслёнок обыкновенный', 'Suillus luteus', 'pine spruce moss'],
    ['lactarius_deliciosus', 'edible', 'Рыжик сосновый', 'Lactarius deliciosus', 'pine'],
    ['lactarius_resimus', 'edible', 'Груздь настоящий', 'Lactarius resimus', 'birch'],
    ['agaricus_campestris', 'edible', 'Шампиньон обыкновенный', 'Agaricus campestris', 'glade'],
    ['pleurotus_ostreatus', 'edible', 'Вешенка устричная', 'Pleurotus ostreatus', 'stump'],
    ['xerocomus_subtomentosus', 'edible', 'Моховик жёлто-бурый', 'Xerocomus subtomentosus', 'moss spruce oak'],
    ['imleria_badia', 'edible', 'Польский гриб', 'Imleria badia', 'pine spruce'],
    ['russula_vesca', 'edible', 'Сыроежка пищевая', 'Russula vesca', 'oak birch'],
    ['lactarius_torminosus', 'edible', 'Волнушка розовая', 'Lactarius torminosus', 'birch'],
    ['morchella_conica', 'edible', 'Сморчок конический', 'Morchella conica', 'aspen glade'],
    ['lactarius_necator', 'edible', 'Груздь чёрный', 'Lactarius necator', 'birch spruce'],
    ['macrolepiota_procera', 'edible', 'Зонтик пёстрый', 'Macrolepiota procera', 'glade'],
    ['lepista_nuda', 'edible', 'Рядовка фиолетовая', 'Lepista nuda', 'spruce oak'],
    ['hydnum_repandum', 'edible', 'Ежовик жёлтый', 'Hydnum repandum', 'spruce moss'],
    ['kuehneromyces_mutabilis', 'edible', 'Опёнок летний', 'Kuehneromyces mutabilis', 'stump'],
    ['amanita_phalloides', 'poison', 'Бледная поганка', 'Amanita phalloides', 'oak birch'],
    ['amanita_muscaria', 'poison', 'Мухомор красный', 'Amanita muscaria', 'birch spruce'],
    ['amanita_pantherina', 'poison', 'Мухомор пантерный', 'Amanita pantherina', 'oak pine'],
    ['amanita_virosa', 'poison', 'Мухомор вонючий', 'Amanita virosa', 'spruce birch'],
    ['hypholoma_fasciculare', 'poison', 'Ложноопёнок серно-жёлтый', 'Hypholoma fasciculare', 'stump'],
    ['hypholoma_lateritium', 'inedible', 'Ложноопёнок кирпично-красный', 'Hypholoma lateritium', 'stump'],
    ['galerina_marginata', 'poison', 'Галерина окаймлённая', 'Galerina marginata', 'stump'],
    ['paxillus_involutus', 'poison', 'Свинушка тонкая', 'Paxillus involutus', 'birch oak pine swamp'],
    ['tylopilus_felleus', 'inedible', 'Жёлчный гриб', 'Tylopilus felleus', 'spruce pine'],
    ['rubroboletus_satanas', 'poison', 'Сатанинский гриб', 'Rubroboletus satanas', 'oak'],
    ['clitocybe_dealbata', 'poison', 'Говорушка восковатая', 'Clitocybe dealbata', 'glade'],
    ['inocybe_erubescens', 'poison', 'Волоконница Патуйяра', 'Inocybe erubescens', 'oak glade'],
    ['cortinarius_orellanus', 'poison', 'Паутинник оранжево-красный', 'Cortinarius orellanus', 'oak birch'],
    ['entoloma_sinuatum', 'poison', 'Энтолома ядовитая', 'Entoloma sinuatum', 'oak'],
    ['tricholoma_pardinum', 'poison', 'Рядовка тигровая', 'Tricholoma pardinum', 'spruce pine'],
    ['russula_emetica', 'poison', 'Сыроежка жгуче-едкая', 'Russula emetica', 'spruce pine moss swamp'],
    ['mutinus_caninus', 'inedible', 'Мутинус собачий', 'Mutinus caninus', 'spruce oak'],
    ['phallus_impudicus', 'inedible', 'Весёлка обыкновенная', 'Phallus impudicus', 'oak birch'],
    ['scleroderma_citrinum', 'poison', 'Ложнодождевик обыкновенный', 'Scleroderma citrinum', 'birch oak moss'],
    ['coprinopsis_atramentaria', 'inedible', 'Навозник серый', 'Coprinopsis atramentaria', 'glade stump'],
    ['gyromitra_esculenta', 'poison', 'Строчок обыкновенный', 'Gyromitra esculenta', 'pine'],
    ['raspberry', 'berry', 'Малина', 'Rubus idaeus', 'bush'],
    ['blackberry', 'berry', 'Ежевика', 'Rubus caesius', 'bush'],
    ['blueberry', 'berry', 'Черника', 'Vaccinium myrtillus', 'bush'],
    ['strawberry', 'berry', 'Земляника', 'Fragaria vesca', 'water']
  ];

  var SHOTS = [
    'Старт: тропа у домика в утреннем тумане',
    'Сторожевая башня на холме',
    'Хижина лесника',
    'Медведь! Бегите в укрытие',
    'Журнал лесника: звери нашего леса',
    'Кампания: шесть миссий',
    'Карта леса'
  ];

  // ---------- языки ----------
  // Каждый язык — своя страница: index.html (английский) и index_<код>.html,
  // их собирает tools/build_site.js. Тексты страницы уже переведены, здесь только
  // карточки грибов и подписи скриншотов.
  var lang = document.documentElement.lang || 'en';
  // выбор языка по браузеру, ?lang= и куке mt_lang делает скрипт в <head> (tools/build_site.js)
  var RU = { cat: CAT, hab: HAB, shots: SHOTS, names: {} };
  S.forEach(function (s) { RU.names[s[0]] = s[2]; });
  var EXT = window.LANG || {}, NAMES = window.LANG_NAMES || {};
  var EN = EXT.en || RU;
  var L = lang === 'ru' ? RU : EXT[lang] || EN, curCat = 'all';

  // нет строки в языке страницы — берём английскую, затем русскую
  function T(k) { return L[k] != null ? L[k] : EN[k] != null ? EN[k] : RU[k]; }
  function spName(id) {
    return (L.names && L.names[id]) || (NAMES[lang] && NAMES[lang][id]) || (lang === 'ru' ? RU.names[id] : EN.names && EN.names[id]) || RU.names[id];
  }

  // выпадающий список языков: ссылки на страницы языков (разметку пишет сборка)
  document.querySelectorAll('[data-langs]').forEach(function (box) {
    var tg = box.querySelector('.lang-toggle'), ls = box.querySelector('.lang-list');
    if (!tg || !ls) return;
    tg.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = ls.hidden;
      closeLangs();
      ls.hidden = !open; tg.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // ручной выбор запоминаем в куке mt_lang (на год); остаёмся в том же разделе
    ls.addEventListener('click', function (e) {
      var a = e.target.closest('a[hreflang]');
      if (!a) return;
      if (window.mtSetLang) window.mtSetLang(a.getAttribute('hreflang'));
      if (!location.hash) return;
      e.preventDefault();
      location.href = a.getAttribute('href') + location.hash;
    });
  });
  function closeLangs() {
    document.querySelectorAll('.lang-list').forEach(function (l) { l.hidden = true; });
    document.querySelectorAll('.lang-toggle').forEach(function (t) { t.setAttribute('aria-expanded', 'false'); });
  }
  document.addEventListener('click', closeLangs);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLangs(); });

  // ---------- карточки грибов ----------
  var cards = document.getElementById('cards');
  function renderCards(cat) {
    curCat = cat;
    var html = '';
    S.forEach(function (s) {
      if (cat === 'all' ? s[1] === 'berry' : s[1] !== cat) return;
      var name = spName(s[0]);
      var habs = T('hab'), cats = T('cat');
      var hab = s[4].split(' ').map(function (h) { return habs[h]; }).join(', ');
      html += '<div class="card"><img src="img/thumbs/' + s[0] + '.png" alt="' + name + '" loading="lazy">' +
        '<div class="name">' + name + '</div><div class="lat">' + s[3] + '</div>' +
        '<span class="cat ' + s[1] + '">' + cats[s[1]] + '</span><div class="hab">' + hab + '</div></div>';
    });
    cards.innerHTML = html;
  }
  document.getElementById('filters').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
    renderCards(b.dataset.cat);
  });

  // ---------- скриншоты ----------
  var shotsEl = document.getElementById('shots');
  var shotItems = [];
  // подписи новых скриншотов: [меню, малина, муравейник, справочник, корзина]
  var CAPS = {
    ru: ['Главное меню', 'Малину можно собирать', 'Муравейник: не тревожьте муравьёв', 'Справочник грибов', 'Корзина с грибами'],
    uk: ['Головне меню', 'Малину можна збирати', 'Мурашник: не тривожте мурах', 'Довідник грибів', 'Кошик із грибами'],
    en: ['Main menu', 'Raspberries you can pick', 'An anthill: don\'t disturb the ants', 'Mushroom guide', 'The basket with your mushrooms'],
    de: ['Hauptmenü', 'Himbeeren zum Pflücken', 'Ein Ameisenhaufen: Ameisen nicht stören', 'Pilzführer', 'Der Korb mit deinen Pilzen'],
    fr: ['Menu principal', 'Des framboises à cueillir', 'Une fourmilière : ne dérangez pas les fourmis', 'Guide des champignons', 'Le panier et vos champignons'],
    it: ['Menu principale', 'Lamponi da raccogliere', 'Un formicaio: non disturbare le formiche', 'Guida ai funghi', 'Il cestino con i tuoi funghi'],
    es: ['Menú principal', 'Frambuesas para recoger', 'Un hormiguero: no molestes a las hormigas', 'Guía de setas', 'La cesta con tus setas'],
    pt: ['Menu principal', 'Framboesas para colher', 'Um formigueiro: não perturbe as formigas', 'Guia de cogumelos', 'A cesta com seus cogumelos'],
    pl: ['Menu główne', 'Maliny do zebrania', 'Mrowisko: nie niepokój mrówek', 'Atlas grzybów', 'Koszyk z grzybami'],
    cs: ['Hlavní nabídka', 'Maliny na sběr', 'Mraveniště: neruš mravence', 'Atlas hub', 'Košík s houbami'],
    sk: ['Hlavné menu', 'Maliny na zber', 'Mravenisko: nerušte mravce', 'Atlas húb', 'Košík s hubami'],
    ro: ['Meniul principal', 'Zmeură de cules', 'Un furnicar: nu deranja furnicile', 'Atlasul ciupercilor', 'Coșul cu ciupercile tale'],
    zh: ['主菜单', '可以采摘的覆盆子', '蚁丘：请勿打扰蚂蚁', '蘑菇图鉴', '装满蘑菇的篮子'],
    ja: ['メインメニュー', '摘み取れるラズベリー', 'アリ塚：アリを驚かさないで', 'キノコ図鑑', 'キノコの入ったかご'],
    ko: ['메인 메뉴', '딸 수 있는 산딸기', '개미집: 개미를 건드리지 마세요', '버섯 도감', '버섯이 담긴 바구니'],
    tr: ['Ana menü', 'Toplanabilen ahududular', 'Karınca yuvası: karıncaları rahatsız etmeyin', 'Mantar rehberi', 'Mantarlarla dolu sepet'],
    'zh-Hant': ['主選單', '可以採摘的覆盆子', '蟻丘：請勿打擾螞蟻', '蘑菇圖鑑', '裝滿蘑菇的籃子'],
    hi: ['मुख्य मेनू', 'रसभरी जिसे आप तोड़ सकते हैं', 'चींटियों का टीला: चींटियों को परेशान न करें', 'मशरूम गाइड', 'मशरूमों से भरी टोकरी'],
    ar: ['القائمة الرئيسية', 'توت العليق الذي يمكنك قطفه', 'بيت النمل: لا تزعج النمل', 'دليل الفطر', 'سلة الفطر']
  };
  // файл скриншота и подпись: номер строки в словаре shots, вид гриба (название на текущем языке) или ['c', номер в CAPS]
  var GALLERY = [['menu', ['c', 0]], ['start', 0], ['porcini', 'boletus_edulis'], ['amanita', 'amanita_muscaria'],
    ['honey', 'armillaria_mellea'], ['raspberry', ['c', 1]], ['anthill', ['c', 2]], ['guide', ['c', 3]],
    ['basket', ['c', 4]], ['tower', 1], ['hut', 2], ['bear', 3]];
  function renderShots() {
    var caps = T('shots'), extra = CAPS[lang] || CAPS.en;
    shotItems = GALLERY.map(function (g) {
      var c = g[1];
      var cap = typeof c === 'number' ? caps[c] : typeof c === 'string' ? spName(c) : extra[c[1]];
      return { src: 'img/shots/' + g[0] + '.jpg', thumb: 'img/shots/' + g[0] + '_s.jpg', cap: cap };
    });
    shotsEl.innerHTML = shotItems.map(function (s, i) {
      return '<button class="shot" data-n="' + i + '"><img src="' + s.thumb + '" alt="' + s.cap + '" loading="lazy"><span>' + s.cap + '</span></button>';
    }).join('');
  }

  var lb = document.getElementById('lightbox'), lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap');
  var list = [], cur = 0;
  function openLb(items, i) { list = items; cur = i; showLb(); lb.hidden = false; document.body.style.overflow = 'hidden'; }
  function showLb() { lbImg.src = list[cur].src; lbImg.alt = lbCap.textContent = list[cur].cap; }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; }
  function step(d) { cur = (cur + d + list.length) % list.length; showLb(); }

  shotsEl.addEventListener('click', function (e) {
    var b = e.target.closest('.shot');
    if (b) openLb(shotItems, +b.dataset.n);
  });
  document.querySelectorAll('.photo img').forEach(function (img) {
    img.addEventListener('click', function () { openLb([{ src: img.src, cap: img.alt }], 0); });
  });

  renderCards(curCat);
  renderShots();
  lb.addEventListener('click', function (e) {
    var a = e.target.dataset.lb;
    if (a === 'close' || e.target === lb) closeLb();
    else if (a === 'prev') step(-1);
    else if (a === 'next') step(1);
  });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });
  // свайп в просмотре
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50 && list.length > 1) step(dx < 0 ? 1 : -1);
  });

  // ---------- скачивание Windows-версии ----------
  // при клике асинхронно стучимся в счётчик (d.php сам пишет в stat.log дату, IP, реферер и браузер),
  // скачивание файла по ссылке не ждёт ответа
  var DL_STAT = 'https://shishkaproject.ua/download/d.php';
  document.querySelectorAll('[data-dl-win]').forEach(function (a) {
    a.addEventListener('click', function () {
      try {
        fetch(DL_STAT, { method: 'GET', mode: 'no-cors', cache: 'no-store', keepalive: true,
          referrerPolicy: 'no-referrer-when-downgrade' }).catch(function () {});
      } catch (e) { /* старый браузер без fetch — просто скачиваем */ }
    });
  });

  // ---------- Android: кнопки Google Play ----------
  // ANDROID_TEST = true — тестовый режим: кнопки ведут не в Google Play, а на скачивание APK с сайта.
  // Когда игра выйдет в Google Play, поставить false — вернутся ссылки на магазин.
  var ANDROID_TEST = true;
  var ANDROID_APK = 'downloads/MushroomTrail.apk';
  // при клике асинхронно стучимся в счётчик Android-скачиваний, переход по ссылке ответа не ждёт
  var GP_STAT = 'https://shishkaproject.com/www/download/a.php';
  document.querySelectorAll('a.btn-gp').forEach(function (a) {
    if (ANDROID_TEST) {
      a.setAttribute('href', ANDROID_APK);
      a.setAttribute('download', '');
      a.removeAttribute('target');
      a.removeAttribute('rel');
    }
    a.addEventListener('click', function () {
      try {
        fetch(GP_STAT, { method: 'GET', mode: 'no-cors', cache: 'no-store', keepalive: true,
          referrerPolicy: 'no-referrer-when-downgrade' }).catch(function () {});
      } catch (e) { /* старый браузер без fetch — просто переходим по ссылке */ }
    });
  });

  // ---------- навигация ----------
  var topbar = document.getElementById('topbar'), nav = document.getElementById('nav'),
      burger = document.getElementById('burger'), toTop = document.getElementById('toTop');

  function closeNav() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  // меню в одну строку, а если кнопки не помещаются — сворачиваем в ☰
  function fitNav() {
    closeNav();
    topbar.classList.remove('compact');
    var tight = window.innerWidth <= 960 || topbar.scrollWidth > topbar.clientWidth + 1 || nav.scrollWidth > nav.clientWidth + 1;
    topbar.classList.toggle('compact', tight);
  }
  fitNav();
  window.addEventListener('resize', fitNav);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitNav);
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  // плавный переход по секциям
  document.querySelectorAll('[data-go]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      var t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      closeNav();
      t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', id === '#top' ? location.pathname : id);
    });
  });
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  function onScroll() {
    var past = window.scrollY > window.innerHeight * 0.6;
    topbar.classList.toggle('show', past);
    toTop.classList.toggle('show', past);
    if (!past) closeNav();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // подсветка текущей секции в меню
  var links = {};
  nav.querySelectorAll('a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].classList.toggle('on', k === en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main .section').forEach(function (s) { io.observe(s); });
  }
})();
