const STATE_KEY_PREFIX = 'spb-trip-quiz-';
let SPB = { places: [] };

function slugFromBody() {
  return document.body.dataset.page || 'index';
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function navHtml(currentId) {
  const links = SPB.places.map(p => {
    const active = p.id === currentId ? 'text-yellow-600 font-semibold' : 'hover:text-yellow-600';
    return `<a href="${p.file}" class="${active} whitespace-nowrap">${p.emoji} ${p.title}</a>`;
  }).join('');
  return `
    <nav class="bg-white/95 backdrop-blur shadow-md sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <a href="index.html" class="flex items-center gap-3 text-xl sm:text-2xl font-bold text-yellow-600 shrink-0">
          <i class="fa-solid fa-heart"></i>
          <span>Ивановы в СПб</span>
        </a>
        <div class="flex gap-4 md:gap-6 text-sm md:text-base overflow-x-auto pb-1 hide-scrollbar">
          <a href="index.html" class="${currentId === 'index' ? 'text-yellow-600 font-semibold' : 'hover:text-yellow-600'} whitespace-nowrap">Главная</a>
          ${links}
        </div>
      </div>
    </nav>`;
}

function footerHtml() {
  return `
    <footer class="bg-slate-950 text-white py-12 text-center mt-12">
      <p class="text-lg sm:text-xl">С любовью для семьи Ивановых • 2026</p>
    </footer>`;
}

function heroHtml(title, subtitle, emoji, hero, extra = '') {
  return `
    <header class="hero-bg h-[72vh] flex items-center text-white" style="background-image: linear-gradient(rgba(0,0,0,.52), rgba(0,0,0,.52)), url('${hero}');">
      <div class="max-w-5xl mx-auto px-6 text-center">
        <div class="text-6xl sm:text-7xl mb-4">${emoji}</div>
        <h1 class="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight">${title}</h1>
        <p class="text-lg sm:text-2xl mt-4 max-w-3xl mx-auto">${subtitle}</p>
        ${extra}
      </div>
    </header>`;
}

function indexCard(place) {
  return `
    <a href="${place.file}" class="group bg-white rounded-3xl overflow-hidden shadow-xl hover:-translate-y-1 transition transform duration-300">
      <div class="overflow-hidden">
        <img src="${place.hero}" alt="${escapeHtml(place.title)}" class="w-full h-64 object-cover group-hover:scale-105 transition duration-500">
      </div>
      <div class="p-6">
        <div class="text-5xl">${place.emoji}</div>
        <h2 class="text-2xl font-bold mt-3">${place.title}</h2>
        <p class="text-gray-600 mt-2">${place.subtitle}</p>
        <p class="text-yellow-600 mt-4 font-semibold">Открыть страницу →</p>
      </div>
    </a>`;
}

function galleryHtml(images) {
  return `
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      ${images.map(img => `<img src="${img}" alt="" class="rounded-2xl shadow-lg w-full h-52 object-cover">`).join('')}
    </div>`;
}

function highlightHtml(item) {
  return `
    <article class="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
      <img src="${item.image}" alt="${escapeHtml(item.title)}" class="w-full h-56 object-cover">
      <div class="p-5">
        <h3 class="text-xl font-bold">${item.title}</h3>
        <p class="text-slate-600 mt-2 leading-7">${item.text}</p>
      </div>
    </article>`;
}

function renderIndex() {
  const app = document.getElementById('app');
  const places = SPB.places;
  app.innerHTML = `
    ${navHtml('index')}
    ${heroHtml(
      'Наша семейная экскурсия по Петербургу',
      'Фонтаны, дворцы, острова, арт-пространства, форт и тихая природа — всё в одном маршруте для семьи.',
      '❤️',
      'https://upload.wikimedia.org/wikipedia/commons/4/4c/Winter_Palace_Petersburg.jpg',
      `<div class="mt-8 inline-flex bg-white/90 text-slate-900 px-5 py-3 rounded-full font-semibold shadow-lg">Начать путешествие ниже ↓</div>`
    )}
    <main class="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <section class="bg-white rounded-3xl shadow-xl p-6 sm:p-10 mb-12">
        <h2 class="text-3xl sm:text-4xl font-bold text-slate-900">О проекте</h2>
        <p class="text-lg text-slate-700 mt-4 leading-8">
          Это семейный гид по Санкт-Петербургу с отдельными страницами локаций, фотографиями, фактами и квестами.
          На каждой странице есть, что увидеть, что сделать и что узнать.
        </p>
      </section>

      <section>
        <div class="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 class="text-3xl sm:text-4xl font-black">Локации маршрута</h2>
            <p class="text-slate-600 mt-2">Нажимай на карточку, чтобы открыть подробную страницу.</p>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          ${places.map(indexCard).join('')}
        </div>
      </section>
    </main>
    ${footerHtml()}
  `;
}

function renderPlace(place) {
  const app = document.getElementById('app');
  const prevIndex = (SPB.places.findIndex(p => p.id === place.id) - 1 + SPB.places.length) % SPB.places.length;
  const nextIndex = (SPB.places.findIndex(p => p.id === place.id) + 1) % SPB.places.length;
  const prev = SPB.places[prevIndex];
  const next = SPB.places[nextIndex];
  app.innerHTML = `
    ${navHtml(place.id)}
    ${heroHtml(
      place.title,
      place.subtitle,
      place.emoji,
      place.hero,
      `<div class="mt-8 flex flex-wrap justify-center gap-3">
        <a href="${prev.file}" class="bg-white/90 text-slate-900 px-5 py-3 rounded-full font-semibold shadow-lg">← ${prev.title}</a>
        <a href="index.html" class="bg-white/90 text-slate-900 px-5 py-3 rounded-full font-semibold shadow-lg">Главная</a>
        <a href="${next.file}" class="bg-white/90 text-slate-900 px-5 py-3 rounded-full font-semibold shadow-lg">${next.title} →</a>
      </div>`
    )}
    <main class="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">

      <section class="grid lg:grid-cols-[1.2fr_.8fr] gap-8 items-start">
        <div class="bg-white rounded-3xl shadow-xl p-6 sm:p-8">
          <h2 class="text-3xl font-black">Кратко о месте</h2>
          <p class="text-lg text-slate-700 mt-4 leading-8">${place.description}</p>
          <div class="mt-6 flex flex-wrap gap-3">
            <a href="${place.map}" target="_blank" class="inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-3 rounded-full font-semibold">🗺️ Яндекс.Карта</a>
            <a href="index.html" class="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-900 px-5 py-3 rounded-full font-semibold">⬅ Вернуться к карте маршрута</a>
          </div>
        </div>
        <div class="bg-slate-900 text-white rounded-3xl shadow-xl p-6 sm:p-8">
          <h3 class="text-2xl font-bold">Что важно здесь запомнить</h3>
          <ul class="mt-5 space-y-3 text-slate-100 leading-7">
            ${place.facts.slice(0,4).map(f => `<li>• ${f}</li>`).join('')}
          </ul>
        </div>
      </section>

      <section>
        <div class="flex items-end justify-between gap-4 mb-5">
          <div>
            <h2 class="text-3xl sm:text-4xl font-black">Фотогалерея</h2>
            <p class="text-slate-600 mt-2">Фото помогают увидеть место до прогулки и на месте.</p>
          </div>
        </div>
        ${galleryHtml(place.gallery)}
      </section>

      <section class="grid lg:grid-cols-2 gap-8 items-start">
        <div>
          <h2 class="text-3xl sm:text-4xl font-black mb-5">Что увидеть</h2>
          <div class="grid sm:grid-cols-2 gap-5">${place.highlights.map(highlightHtml).join('')}</div>
        </div>
        <div class="space-y-8">
          <div class="bg-white rounded-3xl shadow-xl p-6 sm:p-8">
            <h2 class="text-3xl font-black">Что сделать</h2>
            <ul class="mt-5 space-y-3 text-lg leading-8 text-slate-700">
              ${place.do.map(item => `<li>• ${item}</li>`).join('')}
            </ul>
          </div>
          <div class="bg-white rounded-3xl shadow-xl p-6 sm:p-8">
            <h2 class="text-3xl font-black">Факты</h2>
            <ul class="mt-5 space-y-3 text-lg leading-8 text-slate-700">
              ${place.facts.map(item => `<li>• ${item}</li>`).join('')}
            </ul>
          </div>
        </div>
      </section>

      <section class="grid lg:grid-cols-2 gap-8 items-start">
        <div class="bg-white rounded-3xl shadow-xl p-6 sm:p-8">
          <h2 class="text-3xl sm:text-4xl font-black">Квест: ${place.title}</h2>
          <p class="text-slate-600 mt-2">В каждом шаге — факт и вопрос по этому факту.</p>
          <div id="quest-${place.id}" class="mt-6"></div>
        </div>
        <div class="bg-yellow-50 rounded-3xl shadow-xl p-6 sm:p-8 border border-yellow-100">
          <h2 class="text-3xl sm:text-4xl font-black">Как проходить</h2>
          <ol class="mt-5 space-y-3 text-lg leading-8 text-slate-700 list-decimal list-inside">
            <li>Сначала посмотрите галерею и найдите объекты вживую.</li>
            <li>Потом прочитайте «Что увидеть» и «Что сделать».</li>
            <li>После этого проходите квест: 10 вопросов по месту.</li>
            <li>Если хотите, можно отвечать всей семьёй по очереди.</li>
          </ol>
        </div>
      </section>
    </main>
    ${footerHtml()}
  `;
  renderQuest(place);
}

function renderQuest(place) {
  const container = document.getElementById(`quest-${place.id}`);
  if (!container) return;
  const key = `${STATE_KEY_PREFIX}${place.id}`;
  const currentStep = Number(localStorage.getItem(key) || '0');
  const q = place.quest[currentStep];
  if (!q) {
    container.innerHTML = `
      <div class="text-center py-10">
        <div class="text-5xl mb-4">🎉</div>
        <h3 class="text-2xl font-black">Квест пройден!</h3>
        <p class="text-slate-600 mt-3">Вы завершили локацию ${place.title}.</p>
        <button onclick="localStorage.setItem('${key}','0'); location.reload();" class="mt-6 bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-full font-semibold">Пройти заново</button>
      </div>`;
    return;
  }

  container.innerHTML = `
    <div class="flex items-center justify-between gap-3 mb-4">
      <div class="inline-flex bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-bold">Вопрос ${currentStep + 1} из ${place.quest.length}</div>
      <div class="text-sm text-slate-500">${Math.round((currentStep / place.quest.length) * 100)}%</div>
    </div>
    <div class="h-2 bg-slate-100 rounded-full overflow-hidden mb-6"><div class="h-full bg-yellow-500" style="width:${(currentStep / place.quest.length) * 100}%"></div></div>
    <p class="text-lg font-bold text-yellow-700 mb-4 leading-8">${escapeHtml(q.fact)}</p>
    <p class="text-xl font-black mb-5 leading-8">${escapeHtml(q.question)}</p>
    <div class="space-y-3" id="opts-${place.id}">
      ${q.options.map((opt, i) => `<button class="w-full text-left p-4 sm:p-5 rounded-2xl border-2 border-slate-200 hover:border-yellow-500 hover:bg-yellow-50 transition" onclick="window.spbChoose('${place.id}', ${i})">${escapeHtml(opt)}</button>`).join('')}
    </div>
    <div class="mt-5 min-h-16" id="feedback-${place.id}"></div>
  `;
}

window.spbChoose = function(placeId, answerIndex) {
  const place = SPB.places.find(p => p.id === placeId);
  const key = `${STATE_KEY_PREFIX}${placeId}`;
  const currentStep = Number(localStorage.getItem(key) || '0');
  const q = place.quest[currentStep];
  const feedback = document.getElementById(`feedback-${placeId}`);
  const options = document.querySelectorAll(`#opts-${placeId} button`);
  options.forEach(btn => btn.disabled = true);
  if (answerIndex === q.correct) {
    feedback.innerHTML = `<div class="bg-green-100 text-green-800 p-4 rounded-2xl font-semibold">✅ Верно! ${escapeHtml(q.fact)}</div>`;
    localStorage.setItem(key, String(currentStep + 1));
    setTimeout(() => renderQuest(place), 900);
  } else {
    feedback.innerHTML = `<div class="bg-red-100 text-red-800 p-4 rounded-2xl font-semibold">❌ Попробуй ещё раз. Подсказка уже в факте выше.</div>`;
    setTimeout(() => {
      options.forEach(btn => btn.disabled = false);
    }, 500);
  }
};

async function boot() {
  try {
    const res = await fetch('./data.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    SPB = await res.json();
    const page = slugFromBody();
    if (page === 'index') {
      renderIndex();
      return;
    }
    const place = SPB.places.find(p => p.id === page);
    if (!place) {
      document.getElementById('app').innerHTML = `
        ${navHtml('index')}
        <main class="max-w-4xl mx-auto px-6 py-16">
          <div class="bg-white rounded-3xl shadow-xl p-8">
            <h1 class="text-3xl font-black">Страница не найдена</h1>
            <p class="mt-4 text-slate-600">Проверьте имя файла или ссылку на локацию.</p>
            <a href="index.html" class="inline-block mt-6 bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-full font-semibold">На главную</a>
          </div>
        </main>
        ${footerHtml()}
      `;
      return;
    }
    document.title = `${place.title} • Семейная экскурсия Ивановых`;
    renderPlace(place);
  } catch (err) {
    document.getElementById('app').innerHTML = `
      <main class="max-w-4xl mx-auto px-6 py-16">
        <div class="bg-white rounded-3xl shadow-xl p-8">
          <h1 class="text-3xl font-black">Ошибка загрузки</h1>
          <p class="mt-4 text-slate-600">Не удалось загрузить data.json. Проверьте, что файл лежит в корне сайта рядом с index.html.</p>
          <pre class="mt-6 p-4 bg-slate-100 rounded-2xl overflow-auto text-sm">${escapeHtml(err.stack || err.message)}</pre>
        </div>
      </main>`;
    console.error(err);
  }
}

boot();
