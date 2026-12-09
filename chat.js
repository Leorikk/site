/* Чат «Доктор Поль». Текст вопросов и ответов — из прототипа маршрута, без правок. */
(function () {
  'use strict';
  if (window.__drPaul) return; window.__drPaul = true;
  var AVATAR = 'images/Pol1.png';

  var css = '\
  .paul-fab{position:fixed;right:24px;bottom:24px;z-index:9990;display:flex;align-items:center;gap:10px;padding:10px 20px 10px 10px;border-radius:999px;border:2px solid #FF4111;background:#0E3440;color:#fff;cursor:pointer;box-shadow:0 16px 40px -16px rgba(14,52,64,.7);font:600 16px/1 "Manrope","Inter",sans-serif;transition:transform .24s}\
  .paul-fab:hover{transform:translateY(-2px)}\
  .paul-fab:focus-visible,.paul-btn:focus-visible,.paul-chip:focus-visible,.paul-x:focus-visible,.paul-answers-toggle:focus-visible{outline:3px solid #3EB8CF;outline-offset:3px}\
  .paul-fab.noface{padding:16px 24px}\
  .paul-face{width:46px;height:46px;border-radius:50%;background:#E6F1F2;overflow:hidden;display:grid;place-items:center;flex:none;box-shadow:0 0 0 2px rgba(255,255,255,.9)}\
  .paul-face img{width:100%;height:100%;object-fit:cover;object-position:center 38%;display:block;transform:scale(1.15);transform-origin:center 38%}\
  .paul-panel{position:fixed;right:24px;bottom:92px;z-index:9991;width:min(420px,calc(100vw - 32px));max-height:calc(100vh - 180px);display:none;flex-direction:column;background:#F4F8F8;border-radius:32px 40px 28px 36px;box-shadow:0 30px 80px -30px rgba(14,52,64,.6);overflow:hidden;font-family:"Inter",sans-serif;color:#1E2A2D}\
  .paul-panel.open{display:flex;animation:paulIn .5s cubic-bezier(.22,.8,.26,1) both}\
  @keyframes paulIn{from{opacity:0;transform:translateY(16px)}}\
  @media (prefers-reduced-motion:reduce){.paul-panel.open{animation:none}.paul-fab{transition:none}}\
  .paul-head{display:flex;align-items:center;gap:12px;padding:16px 16px 16px 20px;background:#0E3440;color:#fff;flex:none}\
  .paul-head .paul-face{width:48px;height:48px;box-shadow:0 0 0 2px rgba(255,255,255,.35)}\
  .paul-head b{font:600 18px/1.2 "Manrope","Inter",sans-serif;display:block}\
  .paul-head span.s{font-size:14px;color:#A9CBD2}\
  .paul-x{margin-left:auto;width:44px;height:44px;border-radius:50%;border:0;background:transparent;color:#fff;font-size:24px;cursor:pointer}\
  .paul-x:hover{background:rgba(255,255,255,.12)}\
  .paul-log{flex:1 1 auto;min-height:0;overflow:auto;padding:18px 18px 8px;display:flex;flex-direction:column;gap:10px}\
  .paul-hello{display:flex;align-items:flex-end;gap:12px}\
  .paul-hello img{width:84px;height:auto;flex:none;filter:drop-shadow(0 10px 12px rgba(14,52,64,.14))}\
  .paul-msg{max-width:88%;padding:12px 16px;border-radius:20px 20px 20px 6px;background:#fff;font-size:15px;line-height:1.45;box-shadow:0 1px 2px rgba(14,52,64,.06),0 8px 24px -12px rgba(14,52,64,.14)}\
  .paul-hello .paul-msg{margin-bottom:6px}\
  .paul-msg.me{align-self:flex-end;background:#16697A;color:#fff;border-radius:20px 20px 6px 20px}\
  .paul-msg p{margin:0 0 8px}\
  .paul-msg p:last-child{margin-bottom:0}\
  .paul-msg .paul-k{font-weight:700}\
  .paul-list{margin:8px 0 0;padding-left:18px}\
  .paul-list li{margin:0 0 6px}\
  .paul-msg a.paul-btn{display:inline-flex;margin:10px 8px 0 0;min-height:40px;padding:8px 18px;border-radius:999px;border:1.5px solid #CFE5E9;background:#fff;color:#16697A;font:700 15px/1.2 "Manrope","Inter",sans-serif;text-decoration:none}\
  .paul-msg a.paul-btn.pri{background:#FF4111;border-color:#FF4111;color:#fff}\
  .paul-msg a.paul-btn:hover{border-color:#3EB8CF}\
  .paul-msg pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;margin:0}\
  .paul-answers{flex:none;display:flex;flex-direction:column}\
  .paul-answers[hidden]{display:none}\
  .paul-answers-toggle{align-self:center;width:44px;height:28px;margin:2px 0 0;padding:0;border:0;border-radius:8px;background:transparent;color:#16697A;cursor:pointer;display:grid;place-items:center}\
  .paul-answers-toggle:hover{background:#E6F1F2}\
  .paul-answers-toggle svg{display:block;transition:transform .2s}\
  .paul-answers.is-collapsed .paul-answers-toggle svg{transform:rotate(180deg)}\
  .paul-answers.is-collapsed .paul-chips{display:none}\
  .paul-chips{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:4px 18px 12px;overflow:visible}\
  .paul-chip{min-height:40px;height:auto;padding:8px 12px;border-radius:16px;border:1.5px solid #CFE5E9;background:#fff;color:#1E2A2D;font:500 15px/1.3 "Inter",sans-serif;cursor:pointer;text-align:left;white-space:normal;max-width:100%}\
  .paul-chip.wide{grid-column:1 / -1}\
  .paul-chip:hover{border-color:#3EB8CF}\
  .paul-chip.on{background:#E6F1F2;border-color:#16697A;color:#0E3440}\
  .paul-note{padding:8px 18px 12px;background:#fff;font-size:13px;color:#56686D;line-height:1.4;flex:none}\
  .paul-note[hidden]{display:none}\
  @media (max-width:600px){.paul-fab{right:12px;bottom:12px;padding:8px 16px 8px 8px}.paul-panel{right:8px;bottom:76px;width:calc(100vw - 16px)}}';

  var cases = [
    { id: 'rash', label: 'Сыпь', match: /сып|высып|пятн/iu, why: 'Врач выяснит, связана ли сыпь с аллергией, и подскажет, какие обследования нужны.' },
    { id: 'hives', label: 'Зудящие волдыри', match: /волдыр|крапивниц|как после крапивы/iu, why: 'Врач разберётся, почему повторяются зудящие волдыри и что может их провоцировать.' },
    { id: 'swelling', label: 'Отёк губ или лица', match: /от[её]к|опух|припух/iu, why: 'Врач поможет разобраться в причинах отёка и оценить риск повторной реакции.' },
    { id: 'cough', label: 'Кашель или свист', match: /кашл|кашел|свист|хрип/iu, why: 'Врач оценит, может ли кашель быть связан с аллергией или астмой.' },
    { id: 'nose', label: 'Насморк и чихание', match: /насмор|чих|слез|слёз|залож.{0,10}нос|нос.{0,10}залож|ринит|поллиноз|пыльц/iu, why: 'Врач оценит связь симптомов с сезоном цветения или другими возможными аллергенами.' },
    { id: 'skin', label: 'Сухая и зудящая кожа', match: /сух.{0,16}кож|кож.{0,16}сух|мокнет|экзем|дерматит|зуд|чешется/iu, why: 'Врач уточнит, может ли реакция кожи быть связана с аллергией.' },
    { id: 'food', label: 'Реакция на еду', match: /после (?:еды|обеда|ужина|завтрака)|на (?:еду|продукт)|съел|поел|пищев/iu, why: 'Врач сопоставит симптомы со временем реакции и выяснит, мог ли её вызвать продукт.' },
    { id: 'medicine', label: 'Реакция на лекарство', match: /лекарств|препарат|таблет|антибиотик|укол|анестези/iu, why: 'Врач оценит обстоятельства реакции и подскажет, как уточнить её причину.' },
    { id: 'sting', label: 'Реакция на ужаление или укус', match: /укус|ужал|пчел|пчёл|насеком|после осы/iu, why: 'Врач оценит характер реакции на ужаление или укус и риск её повторения.' },
    { id: 'infection', label: 'Частые или затяжные инфекции', match: /часто.{0,18}боле|постоянно.{0,18}боле|частые.{0,18}инфек|затяжн|иммунитет|рецидив.{0,15}инфек/iu, why: 'Если инфекции необычно частые, тяжёлые или затяжные, врач оценит, нужно ли обследовать иммунитет.' },
    { id: 'lab', label: 'Анализ IgE или эозинофилы', match: /ige|иге|иммуноглобулин|эозинофил|анализ/iu, why: 'Врач сопоставит показатели с жалобами и историей болезни. По одному числу нельзя подтвердить аллергию.' },
    { id: 'follow', label: 'Повторный приём или АСИТ', match: /асит|повторн.{0,12}при[её]м|контрольн.{0,12}при[её]м|аллергенами/iu, why: 'На повторном приёме лечащий аллерголог-иммунолог оценит, как идёт лечение, и обсудит дальнейший план.' },
    { id: 'other', label: 'Другое или не уверен(а)' }
  ];
  var additional = [
    { id: 'rash-spreading', label: 'Сыпь сейчас быстро распространяется', cases: ['rash'] },
    { id: 'wheezing', label: 'Появился новый свист при дыхании', cases: ['cough'] },
    { id: 'more-hives', label: 'Появляются новые зудящие волдыри', cases: ['hives'] },
    { id: 'wide-rash', label: 'После ужаления сыпь появилась по телу', cases: ['sting'] },
    { id: 'after-asit', label: 'Симптомы после АСИТ появились сегодня или сохраняются', cases: ['follow'] }
  ];
  var titles = {
    planned: 'Аллерголог-иммунолог',
    soon: 'Аллерголог-иммунолог на ближайший приём',
    today: 'Нужен очный осмотр сегодня',
    treatment: 'Свяжитесь с лечащим аллергологом-иммунологом сегодня',
    clarify: 'Уточните маршрут в клинике',
    emergency: 'Позвоните в скорую сейчас'
  };
  var tags = {
    planned: 'Плановая консультация',
    soon: 'Ближайший приём',
    today: 'Осмотр сегодня',
    treatment: 'Связь с врачом сегодня',
    clarify: 'Уточнение маршрута',
    emergency: 'Экстренная помощь'
  };
  var priority = ['follow', 'medicine', 'food', 'sting', 'swelling', 'hives', 'rash', 'skin', 'cough', 'nose', 'infection', 'lab'];
  var branches = [
    { city: 'Владивосток', number: '+7 (423) 292-02-90', tel: '+74232920290' },
    { city: 'Уссурийск', number: '+7 (4234) 30-04-70', tel: '+74234300470' }
  ];
  var samples = [
    { label: 'Сыпь', sample: 'У меня сыпь' },
    { label: 'Кашель', sample: 'У меня кашель' },
    { label: 'Реакция на еду', sample: 'После еды появились зудящие пятна' },
    { label: 'Анализ IgE', sample: 'В анализе общий IgE 240 МЕ/мл' },
    { label: 'Частые болезни', sample: 'Ребёнок часто болеет' }
  ];
  var alerts = [
    'Трудно дышать, дыхание шумное или трудно сказать целую фразу.',
    'Опух язык, сдавливает горло, трудно глотать или внезапно осип голос на фоне реакции.',
    'Резкая слабость, сильное головокружение или обморок. Ребёнок внезапно побледнел и обмяк.',
    'Внезапный кашель, который не проходит, или свист при дыхании вместе с сыпью или отёком либо вскоре после еды, лекарства, ужаления или АСИТ.',
    'Сыпь по телу или отёк вместе с сильной болью в животе или повторной рвотой после возможного контакта с аллергеном.',
    'Сильная боль в животе или повторная рвота вскоре после ужаления. Либо сыпь с болезненными пузырями, отслаиванием кожи или язвочками во рту.'
  ];
  var directEmergency = /^(?:(?:у меня|мне|реб[её]нку|я|реб[её]нок)\s+)?(?:трудно дышать|задыхаюсь|задыхается|не могу дышать|не может дышать|опух язык|от[её]к языка|отекает горло)[.!…]*$/iu;

  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }
  function p(parent, text, cls) { var n = el('p', cls); n.textContent = text; parent.appendChild(n); return n; }

  function build() {
    var st = el('style'); st.textContent = css; document.head.appendChild(st);
    var face = function (n) { return AVATAR ? '<span class="paul-face" aria-hidden="true"><img src="' + AVATAR + '" alt="" width="' + n + '" height="' + n + '"></span>' : ''; };
    var fab = el('button', 'paul-fab' + (AVATAR ? '' : ' noface'));
    fab.type = 'button'; fab.innerHTML = face(46) + 'Доктор Поль';
    fab.setAttribute('aria-controls', 'paulPanel'); fab.setAttribute('aria-expanded', 'false');

    var panel = el('div', 'paul-panel');
    panel.id = 'paulPanel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Доктор Поль');
    panel.innerHTML = '<div class="paul-head">' + face(48) + '<div><b>Доктор Поль</b><span class="s" id="paulStep">Шаг 1 из 3</span></div><button class="paul-x" type="button" aria-label="Закрыть">×</button></div>' +
      '<div class="paul-log" aria-live="polite"></div><div class="paul-answers" hidden><button type="button" class="paul-answers-toggle" aria-expanded="true" aria-label="Скрыть варианты ответа"><svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 8.5 9 1.5 17 8.5"/></svg></button><div class="paul-chips"></div></div>' +
      '<p class="paul-note" id="paulNote"></p>';
    document.body.appendChild(panel); document.body.appendChild(fab);

    var log = panel.querySelector('.paul-log');
    var answers = panel.querySelector('.paul-answers');
    var chips = panel.querySelector('.paul-chips');
    var answersToggle = panel.querySelector('.paul-answers-toggle');
    var note = panel.querySelector('#paulNote');
    var stepEl = panel.querySelector('#paulStep');
    note.textContent = 'Если трудно дышать, опух язык или случился обморок, сразу звоните 103 или 112.';

    var step = 'intake';
    var lastInput = '';
    var previousScreen = 'details';
    var age = '';
    var ids = [];
    var timing = '';
    var extras = [];
    var picked = [];

    function setProgress(n) { stepEl.textContent = n ? ('Шаг ' + n + ' из 3') : ''; }
    function scroll() { log.scrollTop = log.scrollHeight; }
    function say(node) { log.appendChild(node); scroll(); }
    function me(text) { var m = el('div', 'paul-msg me'); m.textContent = text; say(m); }
    function bot() {
      var m = el('div', 'paul-msg');
      if (!log.children.length && AVATAR) {
        var wrap = el('div', 'paul-hello');
        var img = el('img');
        img.src = AVATAR; img.alt = 'Доктор Поль'; img.width = 84; img.height = 110;
        wrap.appendChild(img); wrap.appendChild(m); say(wrap);
      } else say(m);
      return m;
    }
    function clearChips() {
      chips.innerHTML = '';
      answers.hidden = true;
      answers.classList.remove('is-collapsed');
      answersToggle.setAttribute('aria-expanded', 'true');
      answersToggle.setAttribute('aria-label', 'Скрыть варианты ответа');
    }
    function addChip(label, fn, on) {
      var b = el('button', 'paul-chip' + (on ? ' on' : ''));
      b.type = 'button'; b.textContent = label;
      if (label.length > 36) b.classList.add('wide');
      b.addEventListener('click', fn);
      chips.appendChild(b);
      answers.hidden = false;
      return b;
    }
    answersToggle.addEventListener('click', function () {
      var collapsed = answers.classList.toggle('is-collapsed');
      answersToggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      answersToggle.setAttribute('aria-label', collapsed ? 'Показать варианты ответа' : 'Скрыть варианты ответа');
    });
    function choose(label, fn) { addChip(label, function () { me(label); fn(); }); }
    function guessTopics(text) {
      var matches = cases.filter(function (entry) { return entry.match && entry.match.test(text); }).map(function (entry) { return entry.id; });
      if (matches.indexOf('skin') !== -1 && matches.some(function (id) { return id === 'rash' || id === 'hives' || id === 'food'; }) && !/сух|мокнет|экзем|дерматит/iu.test(text)) {
        return matches.filter(function (id) { return id !== 'skin'; });
      }
      return matches;
    }
    function visibleExtras() {
      return additional.filter(function (extra) { return extra.cases.some(function (id) { return ids.indexOf(id) !== -1; }); });
    }
    function needsCombination() {
      return ids.indexOf('cough') !== -1 && ids.some(function (id) { return id === 'rash' || id === 'hives' || id === 'swelling'; });
    }
    function decide(extraIds) {
      var known = ids.filter(function (id) { return id !== 'other'; });
      if (!known.length || timing === 'unsure') return 'clarify';
      if (extraIds.indexOf('after-asit') !== -1) return 'treatment';
      var active = timing === 'new' || timing === 'worse';
      var onlyLab = known.length === 1 && known[0] === 'lab';
      if (onlyLab && active) return 'clarify';
      if (extraIds.length) return 'today';
      if (!active) return 'planned';
      if (known.some(function (id) { return id === 'swelling' || id === 'food' || id === 'medicine'; }) || timing === 'worse') return 'today';
      return 'soon';
    }

    function showIntake() {
      step = 'intake'; setProgress(1); note.hidden = false; clearChips();
      var m = bot();
      p(m, 'Опишите симптомы или напишите, какой анализ вас беспокоит. Сайт подскажет, когда нужен аллерголог-иммунолог и как быстро обратиться за помощью.');
      p(m, 'Что вас беспокоит?', 'paul-k');
      samples.forEach(function (item) {
        addChip(item.label, function () { submitIntake(item.sample); });
      });
    }
    function showSafety() {
      step = 'safety'; setProgress(2); note.hidden = false; clearChips();
      var m = bot();
      p(m, 'Сначала проверим срочность', 'paul-k');
      p(m, 'Отметьте, есть ли сейчас или было в последние несколько часов что-то из списка.');
      var ul = el('ul', 'paul-list');
      alerts.forEach(function (item) { var li = el('li'); li.textContent = item; ul.appendChild(li); });
      m.appendChild(ul);
      p(m, 'Есть хотя бы один из этих признаков?');
      choose('Да, есть или недавно был', function () { previousScreen = 'safety'; renderResult({ kind: 'emergency', unsure: false }); });
      choose('Нет, ничего из списка', showAge);
      choose('Не уверен(а)', function () { previousScreen = 'safety'; renderResult({ kind: 'emergency', unsure: true }); });
      addChip('Назад', function () { showIntake(); });
    }
    function showAge() {
      step = 'age'; setProgress(3); clearChips();
      var m = bot();
      p(m, 'Уточните жалобу', 'paul-k');
      p(m, 'Кому нужна помощь?');
      choose('Взрослому', function () { age = 'adult'; showCategories(); });
      choose('Ребёнку', function () { age = 'child'; showCategories(); });
      addChip('Назад', showSafety);
    }
    function showCategories() {
      step = 'categories'; setProgress(3); clearChips();
      var guesses = guessTopics(lastInput);
      picked = guesses.slice();
      var found = cases.filter(function (entry) { return guesses.indexOf(entry.id) !== -1; });
      var m = bot();
      p(m, 'Что вас беспокоит?', 'paul-k');
      p(m, found.length ? 'Отметили по вашему описанию. Проверьте и при необходимости измените.' : 'Уточните по списку. Можно выбрать несколько вариантов.');
      cases.forEach(function (entry) {
        addChip(entry.label, function () {
          var btn = chips.querySelector('[data-id="' + entry.id + '"]');
          var has = picked.indexOf(entry.id) !== -1;
          if (entry.id === 'other') {
            picked = has ? [] : ['other'];
          } else {
            picked = picked.filter(function (id) { return id !== 'other'; });
            if (has) picked = picked.filter(function (id) { return id !== entry.id; });
            else picked.push(entry.id);
          }
          [].forEach.call(chips.querySelectorAll('[data-id]'), function (chip) {
            chip.classList.toggle('on', picked.indexOf(chip.getAttribute('data-id')) !== -1);
          });
        }, guesses.indexOf(entry.id) !== -1);
        chips.lastChild.setAttribute('data-id', entry.id);
      });
      addChip('Далее', function () {
        if (!picked.length) { var err = bot(); p(err, 'Выберите жалобу или вариант «Другое».'); return; }
        ids = picked.slice();
        me(cases.filter(function (entry) { return ids.indexOf(entry.id) !== -1; }).map(function (entry) { return entry.label; }).join(', '));
        showTiming();
      });
      addChip('Назад', showAge);
    }
    function showTiming() {
      step = 'timing'; clearChips();
      var m = bot();
      p(m, 'Что происходит сейчас?');
      [
        ['Симптомы появились недавно', 'new'],
        ['Симптомы сейчас усиливаются', 'worse'],
        ['Симптомы повторяются, состояние обычное', 'stable'],
        ['Симптомы прошли или сейчас жалоб нет', 'past'],
        ['Затрудняюсь ответить', 'unsure']
      ].forEach(function (pair) {
        choose(pair[0], function () { timing = pair[1]; afterTiming(); });
      });
      addChip('Назад', showCategories);
    }
    function afterTiming() {
      if (needsCombination()) showCombination();
      else afterCombination(null);
    }
    function showCombination() {
      step = 'combination'; clearChips();
      var m = bot();
      p(m, 'Как начались сыпь и кашель?');
      choose('Вместе с сыпью или отёком внезапно начался кашель, который не проходит, либо появился свист при дыхании', function () { previousScreen = 'details'; renderResult({ kind: 'emergency', unsure: false }); });
      choose('Такого сочетания не было', function () { afterCombination('no'); });
      choose('Не уверен(а)', function () { previousScreen = 'details'; renderResult({ kind: 'emergency', unsure: true }); });
      addChip('Назад', showTiming);
    }
    function afterCombination() {
      var list = visibleExtras();
      if (list.length) showExtras(list);
      else if (ids.indexOf('lab') !== -1) showLab();
      else finish([]);
    }
    function showExtras(list) {
      step = 'extras'; clearChips();
      var chosen = [];
      var m = bot();
      p(m, 'Что ещё подходит?');
      list.forEach(function (extra) {
        addChip(extra.label, function () {
          var btn = chips.querySelector('[data-id="' + extra.id + '"]');
          var has = chosen.indexOf(extra.id) !== -1;
          if (has) chosen = chosen.filter(function (id) { return id !== extra.id; });
          else chosen.push(extra.id);
          btn.classList.toggle('on', chosen.indexOf(extra.id) !== -1);
        });
        chips.lastChild.setAttribute('data-id', extra.id);
      });
      addChip(ids.indexOf('lab') !== -1 ? 'Далее' : 'Посмотреть маршрут', function () {
        extras = chosen.slice();
        if (chosen.length) me(list.filter(function (extra) { return chosen.indexOf(extra.id) !== -1; }).map(function (extra) { return extra.label; }).join(', '));
        if (ids.indexOf('lab') !== -1) showLab();
        else finish(extras);
      });
      addChip('Назад', needsCombination() ? showCombination : showTiming);
    }
    function showLab() {
      step = 'lab'; clearChips();
      var m = bot();
      p(m, 'Что указано в бланке анализа?');
      p(m, 'По желанию. Врач оценит результат вместе с жалобами и историей болезни.');
      addChip('Посмотреть маршрут', function () { finish(extras); });
      addChip('Назад', function () { var list = visibleExtras(); if (list.length) showExtras(list); else if (needsCombination()) showCombination(); else showTiming(); });
    }
    function finish(extraIds) {
      var kind = decide(extraIds);
      var lab = '';
      if (ids.indexOf('lab') !== -1 && /\d/.test(lastInput)) lab = lastInput;
      previousScreen = 'details';
      renderResult({ kind: kind, ids: ids, child: age === 'child', lab: lab, extraIds: extraIds });
    }
    function box(parent, label, title, text) {
      if (label) { var s = el('p'); s.textContent = label; parent.appendChild(s); }
      if (title) p(parent, title, 'paul-k');
      if (text) p(parent, text);
    }
    function renderResult(route) {
      step = 'result'; setProgress(0); clearChips();
      var urgent = route.kind === 'emergency';
      note.hidden = urgent;
      var m = bot();
      p(m, tags[route.kind]);
      p(m, titles[route.kind], 'paul-k');
      if (urgent) {
        p(m, route.unsure ? 'Если вы сомневаетесь, есть ли опасный признак, опишите ситуацию диспетчеру. Он подскажет, что делать дальше.' : 'Сообщите диспетчеру, какие симптомы были и когда начались, даже если сейчас стало легче. Следуйте его указаниям.');
        ['103', '112'].forEach(function (number) {
          var a = el('a', 'paul-btn pri');
          a.href = 'tel:' + number; a.textContent = number; a.setAttribute('aria-label', 'Позвонить ' + number);
          m.appendChild(a);
        });
      } else {
        var profile = route.child ? 'Аллерголог-иммунолог, который принимает детей' : 'Аллерголог-иммунолог';
        var leadId = priority.filter(function (id) { return route.ids.indexOf(id) !== -1; })[0];
        var found = cases.filter(function (entry) { return entry.id === leadId; })[0];
        var reason = (found && found.why) || 'По вопросам аллергии или иммунитета в клинике подскажут, когда обратиться к этому врачу.';
        if (route.kind === 'today') {
          var first = route.child ? 'педиатра' : 'терапевта';
          p(m, 'Обратитесь за очной помощью сегодня. Подойдёт приём аллерголога-иммунолога в тот же день. Если записи нет, обратитесь к ' + first + ' или в службу неотложной помощи.');
          box(m, 'После оценки текущего состояния', profile, reason);
        } else if (route.kind === 'clarify') {
          var who = route.child ? 'педиатра' : 'терапевта';
          p(m, 'Уточните у клиники, к кому записаться с вашим описанием. Если симптомы новые или усиливаются, обратитесь за очной помощью сегодня, например к ' + who + '.');
          box(m, 'По вопросам аллергии и иммунитета', profile, reason);
        } else {
          var heading = route.kind === 'treatment' ? 'Лечащий аллерголог-иммунолог' : profile;
          if (route.kind === 'treatment') p(m, 'Сообщите врачу или медработнику клиники, какие симптомы появились после АСИТ и когда. Если симптомы усиливаются и связаться с клиникой не удаётся, обратитесь за очной помощью сегодня.');
          box(m, route.child ? 'Для ребёнка' : 'Для взрослого', heading, reason);
          if (route.kind === 'soon') {
            var alternate = route.child ? 'педиатр' : 'терапевт';
            p(m, 'Если запись к аллергологу-иммунологу доступна позже, начальный осмотр может провести ' + alternate + '.');
          }
        }
        if (route.lab) {
          var cap = el('p'); cap.textContent = 'Возьмите результат на приём'; m.appendChild(cap);
          var pre = el('pre'); pre.textContent = route.lab; m.appendChild(pre);
        }
        p(m, 'При появлении опасных признаков звоните 103 или 112.');
        var label = route.kind === 'treatment' ? 'Связаться с лечащим врачом' : route.kind === 'clarify' ? 'Связаться с клиникой' : 'Записаться к аллергологу-иммунологу';
        var description = { today: 'Выберите филиал и уточните у администратора, есть ли приём сегодня.', treatment: 'Выберите филиал и попросите связать вас с лечащим врачом или медработником клиники.', clarify: 'Выберите филиал, чтобы уточнить, к какому врачу обратиться.' }[route.kind] || 'Выберите филиал и позвоните в регистратуру для записи.';
        p(m, label, 'paul-k');
        p(m, description);
        branches.forEach(function (branch) {
          var a = el('a', 'paul-btn');
          a.href = 'tel:' + branch.tel; a.textContent = branch.city + ' · ' + branch.number;
          m.appendChild(a);
        });
      }
      addChip('Начать заново', reset);
      addChip('Вернуться к ответам', function () {
        if (previousScreen === 'intake') showIntake();
        else if (previousScreen === 'safety') showSafety();
        else showAge();
      });
    }
    function reset() {
      lastInput = ''; age = ''; ids = []; timing = ''; extras = []; picked = [];
      log.innerHTML = ''; showIntake();
    }
    function submitIntake(text) {
      me(text);
      if (text !== lastInput) { age = ''; ids = []; timing = ''; extras = []; picked = []; }
      lastInput = text;
      if (directEmergency.test(text)) { previousScreen = 'intake'; renderResult({ kind: 'emergency', unsure: false }); }
      else showSafety();
    }

    showIntake();
    function fitPanel() {
      var header = document.querySelector('.fixed-header-wrapper');
      var topLimit = 16;
      if (header) {
        var box = header.getBoundingClientRect();
        var fixed = getComputedStyle(header).position === 'fixed';
        if (fixed && box.height > 0) topLimit = Math.ceil(box.bottom) + 12;
      }
      var bottom = parseFloat(getComputedStyle(panel).bottom) || 0;
      panel.style.maxHeight = Math.max(240, window.innerHeight - bottom - topLimit) + 'px';
    }
    function toggle(open) {
      var o = open == null ? !panel.classList.contains('open') : open;
      if (o) fitPanel();
      panel.classList.toggle('open', o); fab.setAttribute('aria-expanded', String(o));
      if (!o) fab.focus();
    }
    fitPanel();
    window.addEventListener('resize', fitPanel);
    var headerHost = document.getElementById('headerbar');
    if (headerHost && window.MutationObserver) new MutationObserver(fitPanel).observe(headerHost, { childList: true, subtree: true });
    fab.addEventListener('click', function () { toggle(); });
    panel.querySelector('.paul-x').addEventListener('click', function () { toggle(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('open')) toggle(false); });
    document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-paul]'); if (b) { e.preventDefault(); toggle(true); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
