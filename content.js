/* ВСЁ СОДЕРЖИМОЕ САЙТА ЗДЕСЬ. Замени тексты в [скобках] на свои — для kk, ru и en.
   CONTENT lives only in this file; design is in styles.css. */
const CONTENT = {
ru:{
 meta:{title:"[Имя Фамилия] — студент KBTU",desc:"Персональный сайт студента KBTU: образование, проекты, цели."},
 brand:"[Имя Фамилия]",
 nav:{about:"Обо мне",education:"Образование",subjects:"Предметы",projects:"Проекты",interests:"Интересы",plans:"Планы",contact:"Контакты"},
 hero:{hi:"Привет, я",name:"[Имя Фамилия]",role:"Студент KBTU · [Специальность]",lead:"[Одно-два предложения о тебе: чем занимаешься и что хочешь создавать.]",alt:"Фото [Имя Фамилия]",cta1:"Мои проекты",cta2:"Связаться"},
 about:{title:"Обо мне",text:"[Короткий рассказ о себе: откуда ты, что тебя вдохновляет, почему выбрала эту специальность.]"},
 edu:{title:"Образование",items:[
  {when:"[2025 — сейчас]",title:"KBTU — [Специальность]",text:"[Курс, фокус обучения, что нравится больше всего.]"},
  {when:"[20XX — 2025]",title:"[Название школы]",text:"[Профиль, олимпиады, достижения.]"}]},
 subj:{title:"Пройденные предметы",items:["[Предмет 1]","[Предмет 2]","[Предмет 3]","[Предмет 4]"]},
 proj:{title:"Проекты",items:[
  {t:"[Название проекта]",d:"[Что это, какие технологии, твоя роль.]",link:""},
  {t:"[Название проекта]",d:"[Что это, какие технологии, твоя роль.]",link:""}]},
 int:{title:"Интересы и достижения",h1:"Хобби",h2:"Достижения и активности",hobbies:["[Хобби 1]","[Хобби 2]","[Хобби 3]"],ach:["[Достижение или клуб 1]","[Достижение или клуб 2]"]},
 plans:{title:"Планы на будущее",items:[{t:"[Ближайший год]",d:"[Цель]"},{t:"[Обучение]",d:"[Цель]"},{t:"[Карьера]",d:"[Цель]"}]},
 contact:{title:"Контакты",text:"Лучший способ связаться — написать на почту или в LinkedIn.",links:[{n:"Email",u:"mailto:[email]"},{n:"LinkedIn",u:"https://www.linkedin.com/in/[profile]"},{n:"GitHub",u:"https://github.com/[user]"}],
  ph:"Конфиденциальность",pt:"На сайте нет телефона, адреса, оценок и документов. Публикуются только сведения, которыми я сама решила поделиться. Сайт не собирает данные посетителей."},
 ui:{skip:"Перейти к содержимому",footer:"© 2026 [Имя Фамилия] · KBTU"}
},
kk:{
 meta:{title:"[Аты-жөні] — KBTU студенті",desc:"KBTU студентінің жеке сайты: білімі, жобалары, мақсаттары."},
 brand:"[Аты-жөні]",
 nav:{about:"Мен туралы",education:"Білім",subjects:"Пәндер",projects:"Жобалар",interests:"Қызығушылық",plans:"Жоспарлар",contact:"Байланыс"},
 hero:{hi:"Сәлем, мен",name:"[Аты-жөні]",role:"KBTU студенті · [Мамандық]",lead:"[Өзің туралы бір-екі сөйлем: немен айналысасың, не жасағың келеді.]",alt:"[Аты-жөні] фотосы",cta1:"Жобаларым",cta2:"Байланысу"},
 about:{title:"Мен туралы",text:"[Өзің туралы қысқаша: қайдансың, не шабыттандырады, мамандықты неге таңдадың.]"},
 edu:{title:"Білімі",items:[
  {when:"[2025 — қазір]",title:"KBTU — [Мамандық]",text:"[Курс, оқу бағыты, не ұнайды.]"},
  {when:"[20XX — 2025]",title:"[Мектеп атауы]",text:"[Бейін, олимпиадалар, жетістіктер.]"}]},
 subj:{title:"Оқыған пәндер",items:["[Пән 1]","[Пән 2]","[Пән 3]","[Пән 4]"]},
 proj:{title:"Жобалар",items:[
  {t:"[Жоба атауы]",d:"[Бұл не, қандай технологиялар, сенің рөлің.]",link:""},
  {t:"[Жоба атауы]",d:"[Бұл не, қандай технологиялар, сенің рөлің.]",link:""}]},
 int:{title:"Қызығушылықтар мен жетістіктер",h1:"Хобби",h2:"Жетістіктер мен белсенділік",hobbies:["[Хобби 1]","[Хобби 2]","[Хобби 3]"],ach:["[Жетістік немесе клуб 1]","[Жетістік немесе клуб 2]"]},
 plans:{title:"Болашаққа жоспарлар",items:[{t:"[Жақын жыл]",d:"[Мақсат]"},{t:"[Білім]",d:"[Мақсат]"},{t:"[Мансап]",d:"[Мақсат]"}]},
 contact:{title:"Байланыс",text:"Байланысудың ең жақсы жолы — электрондық пошта немесе LinkedIn.",links:[{n:"Email",u:"mailto:[email]"},{n:"LinkedIn",u:"https://www.linkedin.com/in/[profile]"},{n:"GitHub",u:"https://github.com/[user]"}],
  ph:"Құпиялылық",pt:"Сайтта телефон, мекенжай, бағалар және құжаттар жарияланбайды. Тек өзім бөлісуге шешім қабылдаған мәліметтер көрсетіледі. Сайт келушілердің деректерін жинамайды."},
 ui:{skip:"Мазмұнға өту",footer:"© 2026 [Аты-жөні] · KBTU"}
},
en:{
 meta:{title:"[Full Name] — KBTU student",desc:"Personal website of a KBTU student: education, projects and goals."},
 brand:"[Full Name]",
 nav:{about:"About",education:"Education",subjects:"Subjects",projects:"Projects",interests:"Interests",plans:"Plans",contact:"Contact"},
 hero:{hi:"Hi, I'm",name:"[Full Name]",role:"KBTU student · [Major]",lead:"[One or two sentences: what you work on and what you want to build.]",alt:"Photo of [Full Name]",cta1:"See my projects",cta2:"Get in touch"},
 about:{title:"About me",text:"[A short story: where you are from, what inspires you, why you chose this major.]"},
 edu:{title:"Education",items:[
  {when:"[2025 — present]",title:"KBTU — [Major]",text:"[Year, study focus, what you enjoy most.]"},
  {when:"[20XX — 2025]",title:"[High school name]",text:"[Profile, olympiads, achievements.]"}]},
 subj:{title:"Completed subjects",items:["[Subject 1]","[Subject 2]","[Subject 3]","[Subject 4]"]},
 proj:{title:"Projects",items:[
  {t:"[Project name]",d:"[What it is, technologies, your role.]",link:""},
  {t:"[Project name]",d:"[What it is, technologies, your role.]",link:""}]},
 int:{title:"Interests & achievements",h1:"Hobbies",h2:"Achievements and activities",hobbies:["[Hobby 1]","[Hobby 2]","[Hobby 3]"],ach:["[Achievement or club 1]","[Achievement or club 2]"]},
 plans:{title:"Future plans",items:[{t:"[Next year]",d:"[Goal]"},{t:"[Studies]",d:"[Goal]"},{t:"[Career]",d:"[Goal]"}]},
 contact:{title:"Contact",text:"The best way to reach me is by email or LinkedIn.",links:[{n:"Email",u:"mailto:[email]"},{n:"LinkedIn",u:"https://www.linkedin.com/in/[profile]"},{n:"GitHub",u:"https://github.com/[user]"}],
  ph:"Privacy",pt:"This site does not publish a phone number, address, grades or documents. Only details I chose to share appear here. The site does not collect visitor data."},
 ui:{skip:"Skip to content",footer:"© 2026 [Full Name] · KBTU"}
}};
