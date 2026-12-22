// Проверка пожеланий. Один файл для страницы и для сервера.
(function (root) {
  const RU = /^(?:на|по|за|вы|от|у|при|про|раз|рас|об|из|ис|до|пере|ни|о)?(?:ху[йяеию]|пизд|пезд|бля(?:$|д|т)|еб(?:а|у|и|л|н|о|ы|т|ет|$)|ёб|муд(?:ак|ач|ил|озв)|пид[оа]р|педик|гандон|гондон|манд(?:а$|у$|ой$|авош)|залуп|дроч|шлюх|шалав|сук(?:а|и|у|ой|ин|ины)?$|суч(?:ка|ара|онок)|мраз|ублюд|гнид|тварь|долбо|чмо|дебил|идиот|урод|сдохни|тупиц|тупой|тупая|ненавиж)|^(?:съеб|въеб|объеб|подъеб)/;
  const EN = /^(?:(?:mother)?fuc?k|fck|(?:bull)?shit|bitch|cunt|asshole|dick(?:head)?s?$|cocks?(?:ucker)?$|puss(?:y|ies)$|whore|slut|nigg|fag(?:got)?s?$|retard|bastard|porn|rape[ds]?$|kys$|idiot|stupid|moron|ugly$|die$|kill|hate)/;
  const KZ = /^(?:қотақ|котак|котакбас|сігей|сигей|сікт|сиктир|қаншық|каншык|жәлеп|жалеп|амыңд|амынды)/;
  const LINK = /https?:|www\.|[a-zа-я0-9-]+\.(?:com|ru|kz|net|org|io|me|ly|xyz)(?![a-zа-я])|@\w{3,}|(?:\d[\s()+-]*){7,}/i;
  const CYR = { a: 'а', b: 'в', c: 'с', e: 'е', h: 'н', k: 'к', m: 'м', o: 'о', p: 'р', t: 'т', x: 'х', y: 'у', u: 'и', n: 'п', '0': 'о', '3': 'з', '4': 'ч', '6': 'б' };
  const LAT = { '@': 'a', '$': 's', '0': 'o', '1': 'i', '!': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', 'а': 'a', 'с': 'c', 'е': 'e', 'о': 'o', 'р': 'p', 'х': 'x', 'у': 'y', 'к': 'k' };
  const swap = (word, map) => [...word].map(ch => map[ch] || ch).join('');
  function words(text) {
    const parts = text.toLowerCase().replace(/ё/g, 'е').replace(/[\u200b-\u200f\u00ad\ufeff]/g, '').split(/[^\p{L}\p{N}@$!]+/u).map(w => w.replace(/!+$/, '')).filter(Boolean);
    const out = [...parts];
    let run = '';
    for (const p of [...parts, '  ']) { // буквы через пробел или точки склеиваются
      if ([...p].length === 1) run += p;
      else { if (run.length > 2) out.push(run); run = ''; }
    }
    return out;
  }
  function bad(text) {
    return words(String(text)).some(word => [word, word.replace(/(.)\1+/gu, '$1')].some(w => {
      const cyr = /[а-яәіңғүұқөһ]/.test(w) ? swap(w, CYR) : '';
      return RU.test(cyr) || KZ.test(cyr) || KZ.test(w) || EN.test(swap(w, LAT));
    }));
  }
  function check(wish) {
    const clean = (v, max) => String(v || '').replace(/\s+/g, ' ').trim().slice(0, max);
    const to = clean(wish.to, 40), text = clean(wish.text, 200), from = clean(wish.from, 40);
    if (!to || text.length < 3) return { error: 'Write who it is for and a few warm words.' };
    const all = [to, text, from].join(' \n ');
    if (LINK.test(all)) return { error: 'No links, handles or phone numbers, please.' };
    if ([to, text, from].some(bad)) return { error: 'Only kind words here. Please rephrase your wish.' };
    return { wish: { to, text, from } };
  }
  root.censor = { bad, check };
})(typeof module === 'object' ? module.exports : self);
