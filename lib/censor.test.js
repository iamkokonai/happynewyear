const { censor } = require('./censor.js');
const no = ['fuck you', 'f u c k', 'sh1t', 'you are stupid', 'I hate you', 'бля', 'с у к а', 'xyй', 'пиздец', 'ёбаный', 'иди нахуй', 'ты дебил', 'мудак', 'cykа', 'котакбас', 'сиктир', 'fuuuck', 'п.и.д.о.р', 'сукааа', 'заебал'];
const yes = ['Счастья и здоровья тебе!', 'Ты себе даже не представляешь, как я тебя люблю', 'Пусть небо будет мирным', 'Команда, с Новым годом!', 'Мудрости и тепла', 'Хорошей учёбы и побед', 'Не потребуется ничего, кроме радости', 'Merry Christmas, dear grandma', 'I wish you a classic, peaceful holiday', 'Жаңа жыл құтты болсын!', 'Обнимаю обеих', 'Диетолог и студент', 'A cocktail by the fire', 'Skill and luck in 2027', 'Оберегай себя', 'Пусть сбудется всё, о чём мечтаешь'];
const fail = [...no.filter(t => !censor.bad(t)).map(t => 'passed: ' + t), ...yes.filter(t => censor.bad(t)).map(t => 'blocked: ' + t)];
if (!censor.check({ to: 'a', text: 'visit spam.com now' }).error) fail.push('link passed');
console.log(fail.length ? fail.join('\n') : 'all ' + (no.length + yes.length + 1) + ' checks passed');
