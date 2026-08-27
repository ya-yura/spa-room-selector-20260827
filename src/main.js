import './styles.css'

const WHATSAPP = 'https://wa.me/79154893505'
const TELEGRAM = 'https://t.me/+79154893505'
const YANDEX_MAPS = 'https://yandex.ru/maps/org/spa_room/116503036441/'
const DGIS = 'https://2gis.ru/krasnodar/firm/70000001075305227'

const branches = [
  {
    id: 'kongressnaya',
    label: 'Конгрессная, 29',
    address: 'Краснодар, Конгрессная улица, 29',
    note: 'Между Pandashop и «Авокадо», ЖК «Достояние»',
  },
  {
    id: 'peshkova',
    label: 'Пешкова, 14 к2',
    address: 'Краснодар, улица им. Героя Пешкова, 14, корпус 2',
    note: 'ЖК «Парк Победы»',
  },
]

const quickIntents = [
  ['Расслабиться и снять напряжение', 'Расслабление'],
  ['Спина, шея или плечи', 'Массаж конкретной зоны'],
  ['Массаж всего тела', 'Массаж всего тела'],
  ['Восстановиться после нагрузки', 'Восстановление после нагрузки'],
  ['Программа для тела', 'Программа для тела'],
  ['Ощущение отёчности', 'Программа для тела'],
  ['SPA для двоих', 'SPA для двоих'],
  ['Массаж лица', 'Уход за лицом'],
  ['Пусть специалист поможет', 'Пока не знаю, нужна помощь специалиста'],
]

const quizSteps = [
  {
    key: 'goal',
    eyebrow: 'Шаг 1',
    title: 'Что вы хотите получить?',
    hint: 'Можно выбрать самый близкий вариант — точный формат обсудите со специалистом.',
    options: ['Расслабление', 'Работа с напряжением', 'Массаж конкретной зоны', 'Массаж всего тела', 'Восстановление после нагрузки', 'Уход за лицом', 'Программа для тела', 'SPA для двоих', 'Пока не знаю, нужна помощь специалиста'],
  },
  {
    key: 'zone',
    eyebrow: 'Шаг 2',
    title: 'Какая зона важна?',
    hint: 'Это поможет администратору быстрее понять ваш запрос.',
    options: ['Спина', 'Шея и плечи', 'Ноги', 'Живот и бока', 'Всё тело', 'Лицо', 'Другая зона', 'Не знаю'],
  },
  {
    key: 'format',
    eyebrow: 'Шаг 3',
    title: 'Какой формат рассматриваете?',
    hint: 'Если не уверены в названии — так и отметьте.',
    options: ['Массаж', 'SPA-программа', 'Программа для тела', 'Массаж лица', 'Аппаратный формат', 'SPA для двоих', 'Пока не знаю'],
  },
  {
    key: 'visit',
    eyebrow: 'Шаг 4',
    title: 'Разовый визит или курс?',
    hint: 'Можно начать с одного визита и обсудить дальнейший формат лично.',
    options: ['Один визит', 'Хочу подобрать курс', 'Сначала хочу попробовать', 'Нужна рекомендация специалиста'],
  },
  {
    key: 'notes',
    eyebrow: 'Шаг 5',
    title: 'Что важно учесть?',
    hint: 'Чем больше контекста, тем проще специалисту сориентироваться.',
  },
  {
    key: 'branch',
    eyebrow: 'Шаг 6',
    title: 'Какой филиал удобнее?',
    hint: 'Если без разницы, администратор подскажет по доступности.',
    options: ['Конгрессная, 29', 'Пешкова, 14, корпус 2', 'Любой удобный филиал', 'Нужна помощь с выбором'],
  },
  {
    key: 'contact',
    eyebrow: 'Шаг 7',
    title: 'Куда ответить?',
    hint: 'Оставьте удобные ориентиры — сообщение откроется в WhatsApp, но не отправится без вашего нажатия.',
  },
]

const services = [
  ['Аппаратный массаж', 'Когда ищут', 'хочется рассмотреть аппаратный формат для тела', 'Обсудить с администратором актуальность программы, зону и ограничения.'],
  ['Детский массаж', 'Когда ищут', 'нужен формат для ребёнка', 'Возраст, задачу и все важные особенности обязательно уточнить до записи.'],
  ['Китайский массаж', 'Когда ищут', 'интересен восточный формат массажа', 'Желаемую интенсивность, зону и ожидания от визита.'],
  ['Лечебный массаж', 'Когда ищут', 'ищут формат с таким названием в перечне услуг', 'Не ставить диагноз самостоятельно — специалист уточнит запрос и ограничения.'],
  ['Японский массаж', 'Когда ищут', 'хочется попробовать японскую технику', 'Зону, чувствительность и желаемую интенсивность.'],
  ['Массаж лица', 'Когда ищут', 'важны лицо, шея и мягкий уход', 'Чувствительность кожи и актуальные ограничения.'],
  ['Оздоровительный массаж', 'Когда ищут', 'хочется уделить внимание общему самочувствию', 'Точный запрос и особенности самочувствия в живом общении.'],
  ['SPA-программы', 'Когда ищут', 'нужен цельный ритуал для отдыха', 'Повод, желаемый темп и удобный филиал.'],
  ['SPA для двоих', 'Когда ищут', 'хочется прийти вдвоём', 'Повод, состав участников, желаемую длительность и филиал.'],
  ['Обёртывания', 'Когда ищут', 'интересна программа для тела', 'Задачу, чувствительность и важные ограничения.'],
  ['Кедровая бочка', 'Когда ищут', 'хочется добавить тёплый SPA-формат', 'Самочувствие, чувствительность и комфортную нагрузку.'],
  ['Релаксирующий массаж', 'Когда ищут', 'нужно выдохнуть и переключиться', 'Какая зона устала и насколько мягким должен быть формат.'],
  ['Антицеллюлитный массаж', 'Когда ищут', 'интересует программа для тела', 'Цель, желаемую интенсивность и ограничения.'],
  ['Лимфодренажный массаж', 'Когда ищут', 'хочется обсудить мягкий формат для тела', 'Ощущения, зону и противопоказания со специалистом.'],
  ['LPG-массаж', 'Когда ищут', 'рассматривают аппаратный вариант для тела', 'Актуальность программы, зону и индивидуальные ограничения.'],
]

const state = {
  step: 0,
  answers: { goal: '', zone: '', format: '', visit: '', notes: '', branch: '', name: '', time: '', comment: '', consent: false },
  spaBranch: 'kongressnaya',
}

const app = document.querySelector('#app')

function track(event, details = {}) {
  const payload = { event, ...details }
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(payload)
  window.dispatchEvent(new CustomEvent(`spa_room:${event}`, { detail: payload }))
}

function escapeHtml(value = '') {
  return value.replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' })[char])
}

function optionMarkup(step) {
  return step.options.map((option) => {
    const selected = state.answers[step.key] === option ? ' selected' : ''
    return `<button class="quiz-option${selected}" type="button" data-quiz-option="${escapeHtml(option)}"><span>${escapeHtml(option)}</span><span class="option-check">✓</span></button>`
  }).join('')
}

function renderQuiz() {
  const step = quizSteps[state.step]
  const progress = ((state.step + 1) / quizSteps.length) * 100
  let content = ''

  if (step.options) {
    content = `<div class="quiz-options">${optionMarkup(step)}</div>`
  } else if (step.key === 'notes') {
    content = `<textarea class="field field-textarea" id="quiz-notes" placeholder="Например: чувствительность, ограничения, беременность, прошлые травмы, желаемая интенсивность или другие особенности">${escapeHtml(state.answers.notes)}</textarea><div class="notice"><span class="notice-mark">i</span><span>Не ставьте диагноз самостоятельно. Специалист уточнит детали и поможет выбрать подходящий формат.</span></div>`
  } else {
    content = `<div class="contact-fields"><label class="field-label">Имя<input class="field" id="quiz-name" type="text" autocomplete="name" placeholder="Как к вам обращаться?" value="${escapeHtml(state.answers.name)}"></label><label class="field-label">Удобное время для связи<input class="field" id="quiz-time" type="text" placeholder="Например, сегодня после 18:00" value="${escapeHtml(state.answers.time)}"></label><label class="field-label">Комментарий<textarea class="field field-textarea field-textarea-small" id="quiz-comment" placeholder="Что ещё важно знать администратору?">${escapeHtml(state.answers.comment)}</textarea></label><label class="consent-row"><input id="quiz-consent" type="checkbox" ${state.answers.consent ? 'checked' : ''}><span>Соглашаюсь на обработку персональных данных для ответа на мой запрос.</span></label></div>`
  }

  document.querySelector('#quiz-content').innerHTML = `<div class="quiz-head"><div><div class="eyebrow">${step.eyebrow}</div><h3>${step.title}</h3><p>${step.hint}</p></div><div class="step-count">${state.step + 1}<span>/07</span></div></div><div class="progress-track"><span style="width:${progress}%"></span></div>${content}<div class="quiz-actions"><button class="button button-ghost" type="button" data-quiz-back ${state.step === 0 ? 'disabled' : ''}>← Назад</button><button class="button button-dark" type="button" data-quiz-next>${state.step === quizSteps.length - 1 ? 'Сформировать запрос' : 'Дальше'} <span>→</span></button></div>`

  document.querySelectorAll('[data-quiz-option]').forEach((button) => button.addEventListener('click', () => {
    state.answers[step.key] = button.dataset.quizOption
    if (step.key === 'goal') track('goal_selected', { goal: 'selected' })
    if (step.key === 'branch') track('branch_selected', { branch: 'selected' })
    renderQuiz()
    window.setTimeout(nextQuizStep, 180)
  }))

  document.querySelector('[data-quiz-back]')?.addEventListener('click', () => { state.step = Math.max(0, state.step - 1); renderQuiz() })
  document.querySelector('[data-quiz-next]')?.addEventListener('click', () => nextQuizStep())
  document.querySelector('#quiz-notes')?.addEventListener('input', (event) => { state.answers.notes = event.target.value })
  document.querySelector('#quiz-name')?.addEventListener('input', (event) => { state.answers.name = event.target.value })
  document.querySelector('#quiz-time')?.addEventListener('input', (event) => { state.answers.time = event.target.value })
  document.querySelector('#quiz-comment')?.addEventListener('input', (event) => { state.answers.comment = event.target.value })
  document.querySelector('#quiz-consent')?.addEventListener('change', (event) => { state.answers.consent = event.target.checked })
}

function nextQuizStep() {
  const current = quizSteps[state.step]
  if (current.options && !state.answers[current.key]) {
    showToast('Выберите один вариант, чтобы продолжить')
    return
  }
  if (current.key === 'contact' && !state.answers.consent) {
    showToast('Нужно согласиться на обработку данных, чтобы сформировать запрос')
    return
  }
  if (state.step === quizSteps.length - 1) {
    renderResult()
    return
  }
  state.step += 1
  track('quiz_step_completed', { step: state.step })
  renderQuiz()
}

function buildMessage() {
  const a = state.answers
  return `Здравствуйте! Хочу подобрать массаж или SPA в Spa&room.\n\nМоя цель: ${a.goal || 'пока не определился(лась)'}\nЗона: ${a.zone || 'не знаю'}\nПредпочтительный формат: ${a.format || 'нужна рекомендация'}\nРазовый визит или курс: ${a.visit || 'нужна рекомендация'}\nФилиал: ${a.branch || 'нужна помощь с выбором'}\nВажные особенности: ${a.notes || 'расскажу специалисту в переписке'}\nИмя: ${a.name || 'не указано'}\nУдобное время для связи: ${a.time || 'обсудим'}\nКомментарий: ${a.comment || 'нет'}\n\nПомогите, пожалуйста, выбрать подходящую программу.`
}

function renderResult() {
  const encodedMessage = encodeURIComponent(buildMessage())
  document.querySelector('#quiz-content').innerHTML = `<div class="result-view"><div class="result-icon">✓</div><div class="eyebrow">Запрос готов</div><h3>Осталось открыть WhatsApp</h3><p>Проверьте вводные и отправьте сообщение администратору. Оно уже собрано в понятном формате.</p><div class="message-preview">${escapeHtml(buildMessage()).replace(/\n/g, '<br>')}</div><div class="result-actions"><a class="button button-accent" id="final-whatsapp" href="${WHATSAPP}?text=${encodedMessage}" target="_blank" rel="noopener">Отправить запрос в WhatsApp <span>↗</span></a><button class="button button-ghost" type="button" id="copy-message">Скопировать текст</button></div><button class="text-button" type="button" id="restart-quiz">Изменить ответы</button></div>`
  track('quiz_completed')
  document.querySelector('#final-whatsapp')?.addEventListener('click', () => track('whatsapp_request_sent'))
  document.querySelector('#copy-message')?.addEventListener('click', async () => { await navigator.clipboard?.writeText(buildMessage()); showToast('Текст запроса скопирован') })
  document.querySelector('#restart-quiz')?.addEventListener('click', () => { state.step = 0; renderQuiz() })
}

function showToast(message) {
  const toast = document.querySelector('#toast')
  toast.textContent = message
  toast.classList.add('is-visible')
  window.clearTimeout(showToast.timeout)
  showToast.timeout = window.setTimeout(() => toast.classList.remove('is-visible'), 2600)
}

function startQuiz(prefill = '') {
  if (prefill) state.answers.goal = prefill
  state.step = 0
  renderQuiz()
  track('quiz_started')
  document.querySelector('#quiz')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function spaMessage() {
  const occasion = document.querySelector('#spa-occasion').value
  const duration = document.querySelector('#spa-duration').value
  const format = document.querySelector('#spa-format').value
  const branch = document.querySelector('#spa-branch').value
  const time = document.querySelector('#spa-time').value
  return `Здравствуйте! Хочу подобрать SPA для двоих в Spa&room.\n\nПовод: ${occasion || 'пока не определились'}\nЖелаемая длительность: ${duration || 'подскажите варианты'}\nПредпочтение: ${format || 'нужна рекомендация'}\nФилиал: ${branch || 'любой удобный'}\nУдобное время: ${time || 'обсудим'}\n\nПодскажите, пожалуйста, доступные варианты для двоих.`
}

function initApp() {
  app.innerHTML = `<header class="site-header"><div class="container header-inner"><a class="brand" href="#top" aria-label="Spa&room — на главную"><span class="brand-mark">S<span>&</span>R</span><span><strong>Spa&room</strong><small>СТУДИЯ МАССАЖА И SPA</small></span></a><nav class="desktop-nav"><a href="#quiz">Подбор</a><a href="#services">Направления</a><a href="#locations">Филиалы</a></nav><a class="header-contact" href="${WHATSAPP}" target="_blank" rel="noopener" data-track="whatsapp">WhatsApp <span>↗</span></a></div></header><main id="top"><section class="hero"><div class="hero-glow"></div><div class="container hero-grid"><div class="hero-copy"><div class="eyebrow light">Краснодар · ежедневно 09:00—23:00</div><h1>Подберём массаж<br>или <em>SPA</em> под вашу задачу</h1><p>Ответьте на несколько простых вопросов — специалист Spa&room поможет сориентироваться по формату, зоне и филиалу.</p><div class="hero-actions"><button class="button button-accent" type="button" data-start-quiz>Подобрать программу <span>→</span></button><a class="button button-light" href="${WHATSAPP}" target="_blank" rel="noopener" data-track="whatsapp">Написать в WhatsApp</a></div><div class="hero-meta"><span>Без сложных названий</span><span>Живой подбор специалистом</span></div></div><div class="hero-visual"><div class="hero-image"><img src="./assets/interior-spa-room-2.jpg" alt="Атмосфера студии Spa&room" fetchpriority="high"><div class="hero-image-note"><span class="pulse-dot"></span><span>Пространство для<br>перезагрузки</span></div></div><div class="hero-stamp"><strong>4.9</strong><span>рейтинг в 2ГИС</span></div></div></div></section><section class="quick-section section-pad"><div class="container"><div class="section-intro compact"><div><div class="eyebrow">С чего начнём?</div><h2>Выберите, чего хочется сейчас</h2></div><p>Это не диагноз и не автоматическое назначение. Просто удобная точка входа в разговор.</p></div><div class="quick-grid">${quickIntents.map(([label, value], index) => `<button class="quick-card${index === 0 ? ' quick-card-featured' : ''}" type="button" data-quick-value="${value}"><span class="quick-number">0${index + 1}</span><span>${label}</span><b>↗</b></button>`).join('')}</div></div></section><section class="quiz-section section-pad" id="quiz"><div class="container"><div class="section-intro"><div><div class="eyebrow">Персональный подбор</div><h2>Понятный запрос<br>вместо длинного списка</h2></div><p>7 шагов, чтобы администратору было проще сразу понять вашу задачу и предложить подходящие варианты.</p></div><div class="quiz-card" id="quiz-card"><div class="quiz-side"><span class="side-label">SPA&ROOM / SELECTOR</span><div class="side-line"></div><p>Окончательный формат специалист подбирает в живом общении с вами.</p><span class="side-index">01 — 07</span></div><div class="quiz-main" id="quiz-content"></div></div></div></section><section class="services-section section-pad" id="services"><div class="container"><div class="section-intro"><div><div class="eyebrow">Направления</div><h2>С чем можно прийти</h2></div><p>Названия собраны по открытой карточке студии. Актуальный формат, длительность и стоимость лучше уточнить у администратора.</p></div><div class="services-grid">${services.map((service, index) => `<article class="service-card"><button type="button" class="service-trigger" data-service="${index}"><span class="service-index">${String(index + 1).padStart(2, '0')}</span><span class="service-name">${service[0]}</span><span class="service-plus">+</span></button><div class="service-details"><div><small>${service[1]}</small><p>${service[2]}</p></div><div><small>Важно сообщить</small><p>${service[3]}</p></div><a href="${WHATSAPP}?text=${encodeURIComponent(`Здравствуйте! Хочу уточнить формат «${service[0]}» в Spa&room.`)}" target="_blank" rel="noopener" data-track="whatsapp">Уточнить в WhatsApp ↗</a></div></article>`).join('')}</div></div></section><section class="couple-section section-pad"><div class="container"><div class="couple-card"><div class="couple-copy"><div class="eyebrow light">Особенный повод или просто выдохнуть</div><h2>SPA<br><em>для двоих</em></h2><p>Выберите повод, желаемую длительность и удобный филиал — специалист подскажет доступные варианты для двоих.</p><div class="couple-points"><span>01 <b>Повод</b></span><span>02 <b>Формат</b></span><span>03 <b>Филиал</b></span></div></div><div class="couple-form"><div class="form-heading"><span>01 / 05</span><strong>Соберём ваш запрос</strong></div><label class="field-label">Повод<select class="field" id="spa-occasion"><option value="">Выберите повод</option><option>Свидание</option><option>Подарок</option><option>Праздник</option><option>Просто отдохнуть</option></select></label><div class="form-row"><label class="field-label">Желаемая длительность<select class="field" id="spa-duration"><option value="">Подскажите варианты</option><option>До 1,5 часов</option><option>Около 2 часов</option><option>Больше 2 часов</option></select></label><label class="field-label">Предпочтение<select class="field" id="spa-format"><option value="">Пока не знаю</option><option>Массаж</option><option>SPA</option></select></label></div><div class="form-row"><label class="field-label">Филиал<select class="field" id="spa-branch"><option>Конгрессная, 29</option><option>Пешкова, 14, корпус 2</option><option>Любой удобный филиал</option></select></label><label class="field-label">Удобное время<input class="field" id="spa-time" type="text" placeholder="Например, в выходные"></label></div><a class="button button-accent" id="spa-submit" href="${WHATSAPP}" target="_blank" rel="noopener">Подобрать SPA для двоих <span>↗</span></a><small class="form-footnote">Запрос откроется в WhatsApp. Вы отправляете его сами.</small></div></div></div></section><section class="steps-section section-pad"><div class="container steps-layout"><div class="steps-sticky"><div class="eyebrow">Как это работает</div><h2>Меньше сомнений.<br><em>Больше ясности.</em></h2><p>Страница помогает начать разговор с понятных вводных — а дальше подключается специалист.</p><a class="text-button" href="#quiz">Начать подбор <span>→</span></a></div><div class="steps-list">${[['01','Вы выбираете цель','Расслабиться, уделить внимание зоне или просто попросить помощи.'],['02','Указываете зону и особенности','Можно написать всё, что важно учесть в живом общении.'],['03','Выбираете филиал','Конгрессная или Пешкова — либо оставляете выбор администратору.'],['04','Запрос уходит в WhatsApp','Сообщение формируется автоматически, но отправляется только вами.'],['05','Специалист помогает подобрать','Формат и время уточняются лично, без автоматических обещаний.']].map(([number,title,text]) => `<div class="step-row"><span class="step-number">${number}</span><div><h3>${title}</h3><p>${text}</p></div><span class="step-arrow">↘</span></div>`).join('')}</div></div></section><section class="trust-section section-pad"><div class="container"><div class="trust-card"><div class="trust-photo"><img src="./assets/interior-spa-room.jpg" alt="Интерьер Spa&room с зоной чая" loading="lazy"><span>Атмосфера<br>Spa&room</span></div><div class="trust-copy"><div class="eyebrow">О студии</div><h2>Место, где можно<br><em>переключиться</em></h2><p>У Spa&room два филиала в Краснодаре, ежедневный график и несколько массажных и SPA-направлений. Если точное название процедуры неочевидно — это нормально.</p><div class="trust-stats"><div><strong>4.9</strong><span>рейтинг в 2ГИС</span></div><div><strong>97</strong><span>оценок</span></div><div><strong>91</strong><span>отзыв</span></div><div><strong>2</strong><span>филиала</span></div></div><div class="trust-links"><a href="${DGIS}" target="_blank" rel="noopener">Смотреть карточку 2ГИС ↗</a><a href="https://www.instagram.com/spa_massaj_room/" target="_blank" rel="noopener" data-track="instagram">Instagram ↗</a></div></div></div></div></section><section class="gallery-section section-pad"><div class="container"><div class="section-intro"><div><div class="eyebrow">Пространство</div><h2>Так выглядит<br><em>ваша пауза</em></h2></div><p>Фотографии из публичных материалов Spa&room. Перед публикацией владелец подтверждает актуальность и право использования.</p></div><div class="gallery-grid"><figure class="gallery-large"><img src="./assets/interior-spa-room-2.jpg" alt="Пространство Spa&room" loading="lazy"><figcaption>Пространство студии</figcaption></figure><figure><img src="./assets/aquarium-spa-room.jpg" alt="Аквариум в пространстве Spa&room" loading="lazy"><figcaption>Детали атмосферы</figcaption></figure><figure><img src="./assets/tea-spa-room.jpg" alt="Чайная зона Spa&room" loading="lazy"><figcaption>Чайная пауза</figcaption></figure><figure><img src="./assets/gift-spa-room.jpg" alt="Подарок с символикой Spa&room" loading="lazy"><figcaption>Знак внимания</figcaption></figure><figure><img src="./assets/interior-spa-room.jpg" alt="Интерьер с чайной зоной Spa&room" loading="lazy"><figcaption>Тёплый свет</figcaption></figure></div></div></section><section class="locations-section section-pad" id="locations"><div class="container"><div class="section-intro"><div><div class="eyebrow">Где нас найти</div><h2>Два адреса<br>в Краснодаре</h2></div><p>Выберите филиал, который ближе. Если не уверены — оставьте этот выбор специалисту.</p></div><div class="location-layout"><div class="locations-column"><div class="branch-tabs">${branches.map((branch, index) => `<button class="branch-tab${index === 0 ? ' active' : ''}" type="button" data-branch-tab="${branch.id}"><span>0${index + 1}</span>${branch.label}</button>`).join('')}</div><div id="branch-detail"></div><div class="location-social"><a href="${WHATSAPP}" target="_blank" rel="noopener" data-track="whatsapp"><span>WhatsApp</span> Написать администратору ↗</a><a href="${TELEGRAM}" target="_blank" rel="noopener" data-track="telegram"><span>Telegram</span> Открыть контакт ↗</a><a href="tel:+79154893505" data-track="phone"><span>Телефон</span> +7 915 489-35-05 ↗</a></div></div><div class="map-frame"><iframe src="${YANDEX_MAPS}" title="Spa&room на Яндекс Картах" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe><div class="map-fallback"><span>Яндекс Карты</span><a href="${YANDEX_MAPS}" target="_blank" rel="noopener">Открыть карту ↗</a></div></div></div></div></section><section class="faq-section section-pad"><div class="container faq-layout"><div><div class="eyebrow">Вопросы</div><h2>Спокойно<br><em>разобраться</em></h2><p>Необязательно знать точное название процедуры — для этого и нужен разговор со специалистом.</p></div><div class="faq-list">${[['Как понять, какой массаж мне подходит?','Начните с цели и зоны в квизе. Специалист уточнит детали и подскажет доступные варианты.'],['Можно ли начать с одного визита?','Да, можно запросить разовый визит и уже после него обсудить дальнейший формат.'],['Можно ли подобрать курс?','Да, отметьте это в квизе — администратор передаст запрос специалисту.'],['Чем отличаются разные виды массажа?','Техники, интенсивность и задачи различаются. Точный формат лучше обсудить лично.'],['Можно ли выбрать SPA для двоих?','Да, для этого есть отдельная форма с поводом, форматом и филиалом.'],['Нужно ли заранее сообщать об ограничениях?','Да. Укажите важные особенности в запросе, чтобы специалист мог учесть их в разговоре.'],['Можно ли выбрать филиал?','Да, доступны Конгрессная, 29 и Пешкова, 14, корпус 2.'],['Можно ли записаться через WhatsApp?','Да, сайт формирует понятный запрос, а время и запись подтверждает администратор.'],['Нужно ли знать точное название процедуры?','Нет. Можно выбрать «Пока не знаю» и описать, чего хочется.'],['Заменяет ли квиз консультацию специалиста?','Нет. Страница только помогает собрать вводные. Окончательный формат специалист подбирает в живом общении с вами.']].map(([q,a]) => `<details><summary>${q}<span>+</span></summary><p>${a}</p></details>`).join('')}</div></div></section><section class="final-cta section-pad"><div class="container"><div class="final-card"><div><div class="eyebrow light">Когда хочется не выбирать из каталога</div><h2>Расскажите, что важно.<br><em>Остальное уточним вместе.</em></h2></div><button class="button button-accent" type="button" data-start-quiz>Подобрать программу <span>→</span></button></div></div></section></main><footer class="site-footer"><div class="container footer-main"><div class="footer-brand"><div class="brand"><span class="brand-mark">S<span>&</span>R</span><span><strong>Spa&room</strong><small>СТУДИЯ МАССАЖА И SPA</small></span></div><p>Массаж и SPA в Краснодаре.<br>Два филиала · ежедневно 09:00—23:00</p></div><div class="footer-nav"><a href="#quiz">Подобрать программу</a><a href="#services">Направления</a><a href="#locations">Адреса и маршруты</a><a href="#privacy">Политика конфиденциальности</a></div><div class="footer-contact"><a href="tel:+79154893505">+7 915 489-35-05</a><a href="${WHATSAPP}" target="_blank" rel="noopener" data-track="whatsapp">WhatsApp ↗</a><a href="${TELEGRAM}" target="_blank" rel="noopener" data-track="telegram">Telegram ↗</a></div></div><div class="container footer-bottom"><span>© ${new Date().getFullYear()} Spa&room</span><span id="privacy">Используя сайт, вы соглашаетесь с политикой обработки персональных данных.</span></div></footer><div class="mobile-whatsapp"><a href="${WHATSAPP}" target="_blank" rel="noopener" data-track="whatsapp"><span class="wa-dot">◌</span>Написать в WhatsApp <b>↗</b></a></div><div class="toast" id="toast" role="status" aria-live="polite"></div>`

  renderQuiz()
  renderBranch('kongressnaya')

  document.querySelectorAll('[data-start-quiz]').forEach((button) => button.addEventListener('click', () => startQuiz()))
  document.querySelectorAll('[data-quick-value]').forEach((button) => button.addEventListener('click', () => startQuiz(button.dataset.quickValue)))
  document.querySelectorAll('[data-service]').forEach((button) => button.addEventListener('click', () => button.closest('.service-card').classList.toggle('open')))
  document.querySelectorAll('.branch-tab').forEach((button) => button.addEventListener('click', () => { document.querySelectorAll('.branch-tab').forEach((tab) => tab.classList.remove('active')); button.classList.add('active'); renderBranch(button.dataset.branchTab); track('branch_selected', { branch: 'selected' }) }))
  document.querySelector('#spa-submit').addEventListener('click', (event) => { event.currentTarget.href = `${WHATSAPP}?text=${encodeURIComponent(spaMessage())}`; track('couple_spa_selected') })
  document.querySelectorAll('[data-track]').forEach((link) => link.addEventListener('click', () => track(`${link.dataset.track}_clicked`)))
  const heroObserver = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { track('hero_viewed'); heroObserver.disconnect() } }, { threshold: 0.45 })
  heroObserver.observe(document.querySelector('.hero'))
}

function renderBranch(id) {
  const branch = branches.find((item) => item.id === id) || branches[0]
  document.querySelector('#branch-detail').innerHTML = `<div class="branch-detail"><div class="eyebrow">Филиал ${branch.id === 'kongressnaya' ? '01' : '02'}</div><h3>${branch.address}</h3><p>${branch.note}</p><div class="branch-hours"><span>График</span><strong>Ежедневно · 09:00—23:00</strong></div><div class="branch-actions"><a class="button button-dark" href="${YANDEX_MAPS}" target="_blank" rel="noopener" data-route>Построить маршрут <span>↗</span></a><a class="button button-ghost" href="${WHATSAPP}" target="_blank" rel="noopener" data-track="whatsapp">Написать в WhatsApp</a></div></div>`
  document.querySelector('[data-route]')?.addEventListener('click', () => track('route_clicked'))
}

initApp()

const galleryNote = document.querySelector('.gallery-section .section-intro > p')
if (galleryNote) galleryNote.textContent = 'Фотографии из публичных материалов Spa&room.'
const privacyLink = document.querySelector('.footer-nav a[href="#privacy"]')
if (privacyLink) privacyLink.href = './privacy.html'
document.querySelectorAll('.service-details').forEach((details) => {
  const serviceName = details.closest('.service-card')?.querySelector('.service-name')?.textContent || 'этот формат'
  const who = document.createElement('div')
  who.innerHTML = `<small>Кому может подойти</small><p>Тем, кто рассматривает «${serviceName}» для своей задачи.</p>`
  details.insertBefore(who, details.children[1])
})
const yandexWidget = 'https://yandex.ru/map-widget/v1/?ll=38.959827%2C45.10795&mode=search&oid=116503036441&ol=biz&z=16.3'
const mapFrame = document.querySelector('.map-frame iframe')
if (mapFrame) mapFrame.src = yandexWidget
