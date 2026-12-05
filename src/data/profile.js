// =====================================================================
// Все тексты, ссылки и фото сайта — только в этом файле.
// Чтобы что-то поменять на сайте, достаточно отредактировать его.
// =====================================================================

const profile = {
  name: 'Zikriolloh',
  surname: 'Sharipov',
  fullName: 'Zikriolloh Sharipov',
  role: 'Frontend-разработчик на React',
  lead: 'Делаю быстрые, удобные и понятные интерфейсы на React и Next.js.',
  location: 'Душанбе, Таджикистан',

  photo: {
    src: '/images/image copy 3.png',
    webp: '/images/optimized/zikriolloh.webp',
    alt: 'Zikriolloh Sharipov',
    width: 960,
    height: 1280,
  },

  cv: {
    href: '/images/CV/cv-sharipov-zikriolloh.pdf',
    fileName: 'CV_Sharipov_Zikriolloh.pdf',
  },

  about: [
    'Меня зовут Zikriolloh, мне 21 год. Я frontend-разработчик с годом опыта в создании веб-приложений.',
    'Делаю сайты и интерфейсы с помощью современных технологий: React, Next.js, Tailwind CSS.',
    'Я начал с основ веб-разработки и с тех пор постоянно учусь новому. Мне нравится делать красивые, удобные и понятные интерфейсы.',
  ],

  facts: [
    { label: 'Опыт', value: '1+ год' },
    { label: 'Возраст', value: '21' },
    { label: 'Проектов', value: '10+' },
  ],

  skills: [
    { group: 'Frontend', items: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript', 'React', 'Next.js'] },
    { group: 'Состояние', items: ['Redux', 'Zustand'] },
    { group: 'Инструменты', items: ['Git', 'GitHub'] },
    { group: 'Операционные системы', items: ['Windows'] },
  ],

  experience: [],

  projects: [
    {
      title: 'Todo List',
      text: 'Список задач с категориями, поиском и фильтром выполненных.',
      image: {
        src: '/images/image.png',
        webp: '/images/optimized/project-todo.webp',
        alt: 'Скриншот приложения Todo List',
        width: 1764,
        height: 869,
      },
      stack: ['JavaScript', 'HTML', 'CSS'],
      demo: 'https://todo-list-six-alpha-20.vercel.app/',
      code: 'https://github.com/zikriolloh-05/Table-User',
    },
    {
      title: 'User List',
      text: 'Таблица пользователей с фильтрами по статусу и городу, поиском и тёмной темой.',
      image: {
        src: '/images/image copy 2.png',
        webp: '/images/optimized/project-user-list.webp',
        alt: 'Скриншот приложения User List',
        width: 1836,
        height: 877,
      },
      stack: ['JavaScript', 'HTML', 'CSS'],
      demo: 'https://table-user-2.vercel.app/',
      code: 'https://github.com/zikriolloh-05/Table-User-2',
    },
    {
      title: 'Customer Table',
      text: 'Таблица клиентов: добавление, редактирование, удаление и поиск записей.',
      image: {
        src: '/images/image copy.png',
        webp: '/images/optimized/project-customers.webp',
        alt: 'Скриншот приложения Customer Table',
        width: 1722,
        height: 874,
      },
      stack: ['JavaScript', 'HTML', 'CSS'],
      demo: 'https://table-user-three.vercel.app/',
      code: 'https://github.com/zikriolloh-05/Table-User',
    },
  ],

  contactLead: 'Ищу интересные задачи во frontend. Напишите удобным способом — отвечу быстро.',
  contacts: {
    email: 'sharipovzikriolloh28@gmail.com',
    links: [
      { icon: 'telegram', name: 'Telegram', handle: '@Zikriolloh_05', url: 'https://t.me/Zikriolloh_05' },
      { icon: 'whatsapp', name: 'WhatsApp', handle: '+992 887 990 088', url: 'https://wa.me/992887990088' },
      { icon: 'github', name: 'GitHub', handle: '@zikriolloh-05', url: 'https://github.com/zikriolloh-05' },
    ],
  },
};

export default profile;
