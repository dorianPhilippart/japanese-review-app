const clozeSentences = [
  {"level":"N5","word":"飲む","ja":"のどが渇いたので、水を＿。","kana":"のどがかわいたので、みずを＿。","answer":"飲みます","reading":"のみます","distractors":["読みます","書きます","聞きます"],"fr":"J’ai soif, donc je bois de l’eau.","en":"I’m thirsty, so I’ll drink some water."},
  {"level":"N5","word":"読む","ja":"この本は面白いので、毎晩少しずつ＿。","kana":"このほんはおもしろいので、まいばんすこしずつ＿。","answer":"読みます","reading":"よみます","distractors":["買います","飲みます","歌います"],"fr":"Ce livre est intéressant, alors j’en lis un peu chaque soir.","en":"This book is interesting, so I read a little of it each night."},
  {"level":"N5","word":"買う","ja":"パンがないので、お金を持って店へ＿に行きます。","kana":"パンがないので、おかねをもってみせへ＿にいきます。","answer":"買い","reading":"かい","distractors":["読み","切り","帰り"],"fr":"Il n’y a plus de pain, alors je prends de l’argent et je vais en acheter.","en":"We’re out of bread, so I’ll take some money and go buy some."},
  {"level":"N5","word":"書く","ja":"手紙の最後に、自分の名前を＿。","kana":"てがみのさいごに、じぶんのなまえを＿。","answer":"書きます","reading":"かきます","distractors":["飲みます","歩きます","起きます"],"fr":"J’écris mon nom à la fin de la lettre.","en":"I write my name at the end of the letter."},
  {"level":"N5","word":"魚","ja":"海に住んでいて、水の中を泳ぐ動物です。たとえば、まぐろは＿です。","kana":"うみにすんでいて、みずのなかをおよぐどうぶつです。たとえば、まぐろは＿です。","answer":"魚","reading":"さかな","distractors":["鳥","犬","猫"],"fr":"C’est un animal qui vit dans la mer et nage dans l’eau. Par exemple, le thon est un poisson.","en":"It’s an animal that lives in the sea and swims in water. Tuna, for example, is a fish."},
  {"level":"N5","word":"朝","ja":"午前七時は、夜ではなく＿です。","kana":"ごぜんしちじは、よるではなく＿です。","answer":"朝","reading":"あさ","distractors":["昼","夕方","昨日"],"fr":"Sept heures du matin, c’est le matin.","en":"Seven a.m. is in the morning."},
  {"level":"N5","word":"駅","ja":"電車に乗るので、切符を買いに＿へ行きます。","kana":"でんしゃにのるので、きっぷをかいに＿へいきます。","answer":"駅","reading":"えき","distractors":["図書館","病院","台所"],"fr":"Je vais à la gare acheter un billet pour prendre le train.","en":"I’m going to the station to buy a ticket for the train."},
  {"level":"N5","word":"赤い","ja":"信号が＿ので、車は止まっています。","kana":"しんごうが＿ので、くるまはとまっています。","answer":"赤い","reading":"あかい","distractors":["青い","白い","黒い"],"fr":"Le feu est rouge, donc les voitures sont à l’arrêt.","en":"The light is red, so the cars are stopped."},
  {"level":"N4","word":"貸す","ja":"田中さんに本を＿。来週返してもらいます。","kana":"たなかさんにほんを＿。らいしゅうかえしてもらいます。","answer":"貸しました","reading":"かしました","distractors":["借りました","作りました","売りました"],"fr":"J’ai prêté un livre à M. Tanaka. Il me le rendra la semaine prochaine.","en":"I lent Mr. Tanaka a book. He’ll give it back next week."},
  {"level":"N4","word":"借りる","ja":"図書館で本を＿。来週、自分で図書館に返します。","kana":"としょかんでほんを＿。らいしゅう、じぶんでとしょかんにかえします。","answer":"借りました","reading":"かりました","distractors":["貸しました","作りました","売りました"],"fr":"J’ai emprunté un livre à la bibliothèque. Je l’y rendrai moi-même la semaine prochaine.","en":"I borrowed a book from the library. I’ll return it myself next week."},
  {"level":"N4","word":"開ける","ja":"部屋に新しい空気を入れたいので、窓を＿。","kana":"へやにあたらしいくうきをいれたいので、まどを＿。","answer":"開けます","reading":"あけます","distractors":["閉めます","借ります","着ます"],"fr":"Je veux faire entrer de l’air frais, alors j’ouvre la fenêtre.","en":"I want some fresh air, so I’ll open the window."},
  {"level":"N4","word":"閉める","ja":"雨が入らないように、開いている窓を＿。","kana":"あめがはいらないように、あいているまどを＿。","answer":"閉めます","reading":"しめます","distractors":["開けます","借ります","持ちます"],"fr":"Je ferme la fenêtre ouverte pour que la pluie n’entre pas.","en":"I’ll close the open window to keep the rain out."},
  {"level":"N4","word":"洗う","ja":"手が汚れたので、せっけんと水で＿。","kana":"てがよごれたので、せっけんとみずで＿。","answer":"洗います","reading":"あらいます","distractors":["歌います","送ります","考えます"],"fr":"J’ai les mains sales, alors je les lave à l’eau et au savon.","en":"My hands are dirty, so I’ll wash them with soap and water."},
  {"level":"N4","word":"送る","ja":"友達に荷物を届けたいので、郵便局から＿。","kana":"ともだちににもつをとどけたいので、ゆうびんきょくから＿。","answer":"送ります","reading":"おくります","distractors":["借ります","開けます","考えます"],"fr":"Je veux faire parvenir un colis à un ami, alors je l’envoie depuis la poste.","en":"I want a parcel to reach a friend, so I’ll send it from the post office."},
  {"level":"N4","word":"写真","ja":"海の景色をあとで見たいので、カメラで＿を撮りました。","kana":"うみのけしきをあとでみたいので、カメラで＿をとりました。","answer":"写真","reading":"しゃしん","distractors":["手紙","切手","財布"],"fr":"J’ai pris une photo pour revoir le paysage marin plus tard.","en":"I took a photo so I could see the view of the sea again later."},
  {"level":"N4","word":"薬","ja":"風邪をひいたので、薬局で＿を買いました。","kana":"かぜをひいたので、やっきょくで＿をかいました。","answer":"薬","reading":"くすり","distractors":["靴","切手","新聞"],"fr":"J’ai attrapé un rhume, alors j’ai acheté un médicament à la pharmacie.","en":"I caught a cold, so I bought some medicine at the pharmacy."},
  {"level":"N3","word":"確認","ja":"乗り遅れないように、もう一度、出発時刻を＿します。","kana":"のりおくれないように、もういちど、しゅっぱつじこくを＿します。","answer":"確認","reading":"かくにん","distractors":["参加","成功","遅刻"],"fr":"Je vérifie encore une fois l’heure de départ pour ne pas rater mon train.","en":"I’ll double-check the departure time so I don’t miss my train."},
  {"level":"N3","word":"遅刻","ja":"授業は九時からですが、九時十分に着いたので＿しました。","kana":"じゅぎょうはくじからですが、くじじゅっぷんについたので＿しました。","answer":"遅刻","reading":"ちこく","distractors":["確認","混雑","成功"],"fr":"Le cours commence à neuf heures, mais je suis arrivé à neuf heures dix, donc j’étais en retard.","en":"Class starts at nine, but I arrived at nine ten, so I was late."},
  {"level":"N3","word":"混雑","ja":"駅には人が多すぎて、前に進めないほど＿していました。","kana":"えきにはひとがおおすぎて、まえにすすめないほど＿していました。","answer":"混雑","reading":"こんざつ","distractors":["確認","参加","成功"],"fr":"La gare était si bondée qu’on n’arrivait plus à avancer.","en":"The station was so crowded that we couldn’t move forward."},
  {"level":"N3","word":"結果","ja":"試験に合格したか知りたくて、試験の＿を見ました。","kana":"しけんにごうかくしたかしりたくて、しけんの＿をみました。","answer":"結果","reading":"けっか","distractors":["環境","順番","印象"],"fr":"J’ai consulté les résultats de l’examen pour savoir si je l’avais réussi.","en":"I checked the exam results to see if I’d passed."},
  {"level":"N3","word":"順番","ja":"先に来た人から入ります。列に並んで、＿を待ってください。","kana":"さきにきたひとからはいります。れつにならんで、＿をまってください。","answer":"順番","reading":"じゅんばん","distractors":["変化","環境","印象"],"fr":"Les premiers arrivés entrent d’abord. Faites la queue et attendez votre tour.","en":"People go in in the order they arrive. Please line up and wait your turn."},
  {"level":"N3","word":"効果","ja":"薬を飲んだら頭痛が治りました。薬の＿があったようです。","kana":"くすりをのんだらずつうがなおりました。くすりの＿があったようです。","answer":"効果","reading":"こうか","distractors":["参加","印象","順番"],"fr":"Mon mal de tête est passé après avoir pris le médicament. On dirait qu’il a fait effet.","en":"My headache went away after I took the medicine. It seems to have worked."},
  {"level":"N3","word":"減る","ja":"引っ越して職場が近くなり、通勤時間が一時間から二十分に＿。","kana":"ひっこしてしょくばがちかくなり、つうきんじかんがいちじかんからにじゅっぷんに＿。","answer":"減りました","reading":"へりました","distractors":["増えました","続きました","始まりました"],"fr":"J’ai déménagé plus près de mon travail et mon trajet est passé d’une heure à vingt minutes.","en":"I moved closer to work and my commute went down from an hour to twenty minutes."},
  {"level":"N3","word":"印象","ja":"初めて会ったとき、明るくて話しやすい人だという＿を受けました。","kana":"はじめてあったとき、あかるくてはなしやすいひとだという＿をうけました。","answer":"印象","reading":"いんしょう","distractors":["参加","交通","順番"],"fr":"À notre première rencontre, j’ai eu l’impression que c’était une personne joyeuse avec qui il était facile de parler.","en":"When we first met, I got the impression that they were cheerful and easy to talk to."}
];

function selectSentenceCards() {
  const byWord = new Map(items.map(item => [item.word, item]));
  const questions = clozeSentences.filter(question =>
    byWord.has(question.word) && (preferences.level === 'all' || preferences.level === question.level)
  ).map(question => ({ ...question, vocabulary: byWord.get(question.word) }));
  return shuffle(questions).slice(0, Number(preferences.length) || 5);
}

function sentenceText(question, answered) {
  return question.ja.split('＿').map(escapeHtml).join(answered
    ? `<strong class="sentence-answer">${escapeHtml(question.answer)}</strong>`
    : `<span class="sentence-gap" aria-label="${t('Mot manquant')}">＿＿</span>`);
}

function playSentence(question, answered) {
  speakJapanese(question.kana.replace('＿', answered ? question.reading : '……'));
}

function renderSentenceQuestion(area, question) {
  const options = shuffle([question.answer, ...question.distractors]);
  area.innerHTML = `<div class="prompt-card sentence-prompt">
    <span class="prompt-label">${t('Choisis le mot ou le verbe qui complète la phrase.')}</span>
    <p class="sentence-text" lang="ja">${sentenceText(question, false)}</p>
    <button type="button" class="sound-button" id="sentenceAudio">♪ ${t('Réécouter la phrase')}</button>
  </div>
  <div class="choices">${options.map((option, index) =>
    `<button type="button" class="choice sentence-option" data-option="${index}" lang="ja">${escapeHtml(option)}</button>`).join('')}</div>
  <div class="feedback" aria-live="polite"></div>
  <button type="button" class="primary full-button" id="sentenceNext" hidden>${t('Suivant')}</button>`;

  const text = area.querySelector('.sentence-text');
  const feedback = area.querySelector('.feedback');
  const next = area.querySelector('#sentenceNext');
  const buttons = area.querySelectorAll('[data-option]');
  area.querySelector('#sentenceAudio').addEventListener('click', () => playSentence(question, session.answered));
  next.addEventListener('click', () => {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    nextQuestion();
  });
  buttons.forEach(button => button.addEventListener('click', () => {
    if (session.answered) return;
    session.answered = true;
    const correct = options[Number(button.dataset.option)] === question.answer;
    if (!correct) button.classList.add('wrong');
    buttons.forEach(option => {
      option.disabled = true;
      if (options[Number(option.dataset.option)] === question.answer) option.classList.add('correct');
    });
    text.innerHTML = sentenceText(question, true);
    feedback.classList.add(correct ? 'good' : 'bad');
    const message = correct ? t('正解！ Bonne réponse.') : `${t('Réponse')} : ${question.answer}`;
    feedback.innerHTML = `<div>${escapeHtml(message)}</div>
      <p class="sentence-translation">${escapeHtml(question[appLanguage])}</p>`;
    record(question.vocabulary, correct);
    next.hidden = false;
    next.focus({ preventScroll: true });
    if (automaticAudio) playSentence(question, true);
  }));
  if (automaticAudio) playSentence(question, false);
}
