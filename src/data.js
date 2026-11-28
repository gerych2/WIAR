// Весь текст сайта — здесь. Меняйте значения в [скобках] на настоящие.
const base = import.meta.env.BASE_URL;

export const site = {
  name: 'WIAR',
  tagline: 'Хореографический коллектив',
  place: '[город, вуз]',
  instagram: 'https://www.instagram.com/wiar.grsu/',
  instagramLabel: 'instagram.com/wiar.grsu',
};

export const about = {
  lead: '[ЗАГЛУШКА: кто вы и чем занимаетесь — одно-два предложения обычным языком, как сказали бы другу.]',
  text: '[ЗАГЛУШКА: история коллектива, руководитель, атмосфера, чем гордитесь.]',
};

export const styles = [
  { title: '[Направление]', text: '[Коротко, что это и для кого]' },
  { title: '[Направление]', text: '[Коротко, что это и для кого]' },
  { title: '[Направление]', text: '[Коротко, что это и для кого]' },
  { title: '[Направление]', text: '[Коротко, что это и для кого]' },
];

export const shows = [
  { date: '[дд.мм.гггг]', title: '[Название]', place: '[Место / результат]' },
  { date: '[дд.мм.гггг]', title: '[Название]', place: '[Место / результат]' },
  { date: '[дд.мм.гггг]', title: '[Название]', place: '[Место / результат]' },
  { date: '[дд.мм.гггг]', title: '[Название]', place: '[Место / результат]' },
];

// size: 'wide' — на две колонки, 'tall' — на две строки
export const photos = [
  { src: `${base}photos/6.jpg`, alt: 'WIAR танцуют в поле', size: 'wide' },
  { src: `${base}photos/5.jpg`, alt: 'Участницы коллектива', size: 'tall' },
  { src: `${base}photos/1.jpg`, alt: 'Круг из танцовщиц, вид сверху' },
  { src: `${base}photos/2.jpg`, alt: 'Участницы на траве' },
  { src: `${base}photos/4.jpg`, alt: 'Съёмка под водой' },
  { src: `${base}photos/3.jpg`, alt: 'Танец в движении', size: 'wide' },
];

export const join = {
  title: 'Хочешь танцевать с нами?',
  text: '[ЗАГЛУШКА: кого берём, нужен ли опыт, когда отбор, сколько стоит / бесплатно.]',
};

export const contacts = [
  { title: 'Связь', lines: [{ text: site.instagramLabel, href: site.instagram }, { text: '[телефон / Telegram]' }] },
  { title: 'Репетиции', lines: [{ text: '[адрес]' }, { text: '[дни и время]' }] },
  { title: 'Руководитель', lines: [{ text: '[имя]' }] },
];

export const video = { src: `${base}hero.mp4`, poster: `${base}hero-poster.jpg` };
