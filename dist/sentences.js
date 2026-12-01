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
  {"level":"N3","word":"印象","ja":"初めて会ったとき、明るくて話しやすい人だという＿を受けました。","kana":"はじめてあったとき、あかるくてはなしやすいひとだという＿をうけました。","answer":"印象","reading":"いんしょう","distractors":["参加","交通","順番"],"fr":"À notre première rencontre, j’ai eu l’impression que c’était une personne joyeuse avec qui il était facile de parler.","en":"When we first met, I got the impression that they were cheerful and easy to talk to."},
  {"level":"N5","word":"起きる","ja":"朝七時に目覚ましが鳴ったので、ベッドから＿。","kana":"あさしちじにめざましがなったので、ベッドから＿。","answer":"起きました","reading":"おきました","distractors":["寝ました","入りました","飲みました"],"fr":"Le réveil a sonné à sept heures, alors je me suis levé.","en":"The alarm went off at seven, so I got up."},
  {"level":"N5","word":"寝る","ja":"もう夜の十一時です。眠いので、ベッドで＿。","kana":"もうよるのじゅういちじです。ねむいので、ベッドで＿。","answer":"寝ます","reading":"ねます","distractors":["起きます","走ります","立ちます"],"fr":"Il est onze heures du soir. J’ai sommeil, alors je vais me coucher.","en":"It’s eleven at night. I’m sleepy, so I’m going to bed."},
  {"level":"N5","word":"見る","ja":"地図を＿と、駅の場所がわかります。","kana":"ちずを＿と、えきのばしょがわかります。","answer":"見る","reading":"みる","distractors":["食べる","洗う","飲む"],"fr":"En regardant la carte, tu trouveras où est la gare.","en":"Look at the map and you’ll see where the station is."},
  {"level":"N5","word":"聞く","ja":"好きな歌をイヤホンで＿。","kana":"すきなうたをイヤホンで＿。","answer":"聞きます","reading":"ききます","distractors":["書きます","読みます","買います"],"fr":"J’écoute ma chanson préférée avec des écouteurs.","en":"I listen to my favorite song through earphones."},
  {"level":"N5","word":"明日","ja":"今日は水曜日です。＿は木曜日です。","kana":"きょうはすいようびです。＿はもくようびです。","answer":"明日","reading":"あした","distractors":["昨日","一昨日","来月"],"fr":"Aujourd’hui, nous sommes mercredi. Demain, ce sera jeudi.","en":"Today is Wednesday. Tomorrow is Thursday."},
  {"level":"N5","word":"電車","ja":"線路の上を走り、駅に止まる乗り物です。＿に乗ります。","kana":"せんろのうえをはしり、えきにとまるのりものです。＿にのります。","answer":"電車","reading":"でんしゃ","distractors":["船","自転車","飛行機"],"fr":"Je prends le train, le véhicule qui roule sur des rails et s’arrête en gare.","en":"I take the train, the vehicle that runs on tracks and stops at stations."},
  {"level":"N5","word":"名前","ja":"「山田花子」といいます。これが私の＿です。","kana":"「やまだはなこ」といいます。これがわたしの＿です。","answer":"名前","reading":"なまえ","distractors":["住所","年","電話"],"fr":"Je m’appelle Hanako Yamada. C’est mon nom.","en":"I’m Hanako Yamada. That’s my name."},
  {"level":"N5","word":"火曜日","ja":"月曜日の次に来るのは＿です。","kana":"げつようびのつぎにくるのは＿です。","answer":"火曜日","reading":"かようび","distractors":["水曜日","日曜日","金曜日"],"fr":"Le jour qui suit le lundi est le mardi.","en":"The day after Monday is Tuesday."},
  {"level":"N5","word":"白い","ja":"このシャツは雪と同じ色なので、＿シャツです。","kana":"このシャツはゆきとおなじいろなので、＿シャツです。","answer":"白い","reading":"しろい","distractors":["黒い","青い","赤い"],"fr":"Cette chemise est de la même couleur que la neige. Elle est blanche.","en":"This shirt is the color of snow, so it’s white."},
  {"level":"N5","word":"小さい","ja":"この箱は手のひらに乗るほど＿です。","kana":"このはこはてのひらにのるほど＿です。","answer":"小さい","reading":"ちいさい","distractors":["大きい","長い","広い"],"fr":"Cette boîte est si petite qu’elle tient dans la paume de la main.","en":"This box is small enough to fit in the palm of my hand."},
  {"level":"N5","word":"安い","ja":"これなら百円で買えます。千円のものより＿です。","kana":"これならひゃくえんでかえます。せんえんのものより＿です。","answer":"安い","reading":"やすい","distractors":["高い","長い","古い"],"fr":"Celui-ci coûte cent yens. Il est moins cher que celui à mille yens.","en":"This one costs 100 yen. It’s cheaper than the 1,000-yen one."},
  {"level":"N5","word":"左","ja":"右ではなく、反対の方向の＿に曲がってください。","kana":"みぎではなく、はんたいのほうこうの＿にまがってください。","answer":"左","reading":"ひだり","distractors":["上","下","右"],"fr":"Tournez à gauche, dans la direction opposée à la droite.","en":"Turn left, the opposite direction from right."},
  {"level":"N4","word":"教える","ja":"私は先生です。学校で生徒に英語を＿。","kana":"わたしはせんせいです。がっこうでせいとにえいごを＿。","answer":"教えます","reading":"おしえます","distractors":["借ります","運びます","買います"],"fr":"Je suis professeur. J’enseigne l’anglais aux élèves à l’école.","en":"I’m a teacher. I teach English to students at school."},
  {"level":"N4","word":"帰る","ja":"仕事が終わったので、会社を出て家に＿。","kana":"しごとがおわったので、かいしゃをでていえに＿。","answer":"帰ります","reading":"かえります","distractors":["貸します","洗います","働きます"],"fr":"J’ai fini de travailler. Je quitte le bureau et je rentre chez moi.","en":"I’ve finished work, so I’m leaving the office and going home."},
  {"level":"N4","word":"待つ","ja":"電車はまだ来ていません。駅で電車が来るのを＿。","kana":"でんしゃはまだきていません。えきででんしゃがくるのを＿。","answer":"待ちます","reading":"まちます","distractors":["書きます","読みます","買います"],"fr":"Le train n’est pas encore arrivé. Je l’attends à la gare.","en":"The train hasn’t arrived yet. I’ll wait for it at the station."},
  {"level":"N4","word":"住む","ja":"引っ越しをして、今は大阪に＿います。","kana":"ひっこしをして、いまはおおさかに＿います。","answer":"住んで","reading":"すんで","distractors":["食べて","読んで","洗って"],"fr":"J’ai déménagé et j’habite maintenant à Osaka.","en":"I moved, and I now live in Osaka."},
  {"level":"N4","word":"使う","ja":"鉛筆で書いた字を消すときは、消しゴムを＿。","kana":"えんぴつでかいたじをけすときは、けしゴムを＿。","answer":"使います","reading":"つかいます","distractors":["食べます","飲みます","読みます"],"fr":"Pour effacer ce que j’ai écrit au crayon, j’utilise une gomme.","en":"To erase pencil marks, I use an eraser."},
  {"level":"N4","word":"終わる","ja":"授業は午後三時までです。三時に授業が＿。","kana":"じゅぎょうはごごさんじまでです。さんじにじゅぎょうが＿。","answer":"終わります","reading":"おわります","distractors":["始まります","増えます","変わります"],"fr":"Le cours dure jusqu’à quinze heures. Il se termine à quinze heures.","en":"Class runs until three p.m. It ends at three."},
  {"level":"N4","word":"準備","ja":"まだ何も荷物を入れていません。出発の前に、旅行の＿をします。","kana":"まだなにもにもつをいれていません。しゅっぱつのまえに、りょこうの＿をします。","answer":"準備","reading":"じゅんび","distractors":["運転","経験","終了"],"fr":"Je n’ai encore rien mis dans mes bagages. Je me prépare pour le voyage avant le départ.","en":"I haven’t packed anything yet. I’ll get ready for the trip before leaving."},
  {"level":"N4","word":"約束","ja":"明日の三時に会うと、友達と＿しました。","kana":"あしたのさんじにあうと、ともだちと＿しました。","answer":"約束","reading":"やくそく","distractors":["運転","旅行","勉強"],"fr":"J’ai convenu avec un ami de se retrouver demain à trois heures.","en":"My friend and I agreed to meet tomorrow at three."},
  {"level":"N4","word":"図書館","ja":"本を無料で借りられる場所を探しています。＿はどこですか。","kana":"ほんをむりょうでかりられるばしょをさがしています。＿はどこですか。","answer":"図書館","reading":"としょかん","distractors":["病院","台所","玄関"],"fr":"Je cherche un endroit où emprunter des livres gratuitement. Où est la bibliothèque ?","en":"I’m looking for somewhere to borrow books for free. Where is the library?"},
  {"level":"N4","word":"説明","ja":"初めて使う人のために、使い方を順番に＿します。","kana":"はじめてつかうひとのために、つかいかたをじゅんばんに＿します。","answer":"説明","reading":"せつめい","distractors":["約束","運転","遅刻"],"fr":"J’explique l’utilisation étape par étape pour les débutants.","en":"I’ll explain how to use it step by step for first-time users."},
  {"level":"N4","word":"野菜","ja":"にんじんやキャベツなどの＿を毎日食べます。","kana":"にんじんやキャベツなどの＿をまいにちたべます。","answer":"野菜","reading":"やさい","distractors":["果物","魚","肉"],"fr":"Je mange chaque jour des légumes comme des carottes et du chou.","en":"I eat vegetables such as carrots and cabbage every day."},
  {"level":"N4","word":"牛乳","ja":"牛からとれる白い飲み物、＿をコーヒーに入れます。","kana":"うしからとれるしろいのみもの、＿をコーヒーにいれます。","answer":"牛乳","reading":"ぎゅうにゅう","distractors":["お茶","水","ジュース"],"fr":"J’ajoute à mon café du lait, la boisson blanche qui vient de la vache.","en":"I add milk, the white drink from cows, to my coffee."},
  {"level":"N3","word":"参加","ja":"申し込んだので、来週の勉強会に＿します。","kana":"もうしこんだので、らいしゅうのべんきょうかいに＿します。","answer":"参加","reading":"さんか","distractors":["確認","遅刻","混雑"],"fr":"Je me suis inscrit, alors je participerai à la séance d’étude de la semaine prochaine.","en":"I signed up, so I’ll take part in next week’s study session."},
  {"level":"N3","word":"確認","ja":"相手に送る前に、メールアドレスに間違いがないか＿します。","kana":"あいてにおくるまえに、メールアドレスにまちがいがないか＿します。","answer":"確認","reading":"かくにん","distractors":["参加","成功","混雑"],"fr":"Avant d’envoyer le message, je vérifie que l’adresse e-mail est correcte.","en":"Before I send the message, I check that the email address is correct."},
  {"level":"N3","word":"変化","ja":"秋になると、葉の色が緑から赤に＿します。","kana":"あきになると、はのいろがみどりからあかに＿します。","answer":"変化","reading":"へんか","distractors":["参加","確認","混雑"],"fr":"En automne, la couleur des feuilles passe du vert au rouge.","en":"In autumn, the leaves change from green to red."},
  {"level":"N3","word":"成功","ja":"何度も失敗しましたが、最後は目標を達成し、実験は＿しました。","kana":"なんどもしっぱいしましたが、さいごはもくひょうをたっせいし、じっけんは＿しました。","answer":"成功","reading":"せいこう","distractors":["遅刻","混雑","参加"],"fr":"Après plusieurs échecs, nous avons atteint notre objectif. L’expérience a réussi.","en":"After several failures, we reached our goal. The experiment succeeded."},
  {"level":"N3","word":"環境","ja":"机が広くて部屋も静かなので、勉強しやすい＿です。","kana":"つくえがひろくてへやもしずかなので、べんきょうしやすい＿です。","answer":"環境","reading":"かんきょう","distractors":["順番","印象","結果"],"fr":"Le bureau est spacieux et la pièce calme. C’est un environnement propice à l’étude.","en":"The desk is large and the room is quiet. It’s a good environment for studying."},
  {"level":"N3","word":"混雑","ja":"休日は道が＿するので、車の列がなかなか進みません。","kana":"きゅうじつはみちが＿するので、くるまのれつがなかなかすすみません。","answer":"混雑","reading":"こんざつ","distractors":["確認","成功","参加"],"fr":"Les jours fériés, les routes sont encombrées et les files de voitures avancent lentement.","en":"The roads are congested on holidays, so lines of cars move slowly."},
  {"level":"N3","word":"遅刻","ja":"約束の時刻を過ぎて到着し、友達に＿を謝りました。","kana":"やくそくのじこくをすぎてとうちゃくし、ともだちに＿をあやまりました。","answer":"遅刻","reading":"ちこく","distractors":["確認","成功","順番"],"fr":"Je suis arrivé après l’heure convenue et je me suis excusé de mon retard auprès de mon ami.","en":"I arrived after the agreed time and apologized to my friend for being late."},
  {"level":"N3","word":"順番","ja":"最初は名前、次は住所を書きます。この＿で書いてください。","kana":"さいしょはなまえ、つぎはじゅうしょをかきます。この＿でかいてください。","answer":"順番","reading":"じゅんばん","distractors":["結果","効果","環境"],"fr":"Écris d’abord ton nom, puis ton adresse. Respecte cet ordre.","en":"Write your name first, then your address. Use this order."},
  {"level":"N3","word":"結果","ja":"投票が終わりました。誰が選ばれたか、投票の＿を発表します。","kana":"とうひょうがおわりました。だれがえらばれたか、とうひょうの＿をはっぴょうします。","answer":"結果","reading":"けっか","distractors":["環境","印象","遅刻"],"fr":"Le vote est terminé. Nous allons annoncer le résultat et dire qui a été élu.","en":"Voting is over. We’ll announce the result and say who was elected."},
  {"level":"N3","word":"効果","ja":"窓を二重にしたら静かになりました。新しい窓には騒音を減らす＿があります。","kana":"まどをにじゅうにしたらしずかになりました。あたらしいまどにはそうおんをへらす＿があります。","answer":"効果","reading":"こうか","distractors":["参加","遅刻","順番"],"fr":"Avec le double vitrage, c’est devenu plus calme. Les nouvelles fenêtres réduisent le bruit.","en":"It became quieter with double glazing. The new windows are effective at reducing noise."},
  {"level":"N3","word":"減る","ja":"今日は雨が降ったので、来店客が百人から五十人に＿。","kana":"きょうはあめがふったので、らいてんきゃくがひゃくにんからごじゅうにんに＿。","answer":"減りました","reading":"へりました","distractors":["増えました","始まりました","続きました"],"fr":"Il a plu aujourd’hui et le nombre de clients est passé de cent à cinquante.","en":"It rained today, and the number of customers fell from one hundred to fifty."},
  {"level":"N3","word":"印象","ja":"写真で見たときとは違い、実際に会うと優しい＿を受けました。","kana":"しゃしんでみたときとはちがい、じっさいにあうとやさしい＿をうけました。","answer":"印象","reading":"いんしょう","distractors":["参加","環境","順番"],"fr":"En la rencontrant, j’ai trouvé cette personne plus douce que ne le laissait penser sa photo.","en":"Unlike what the photo suggested, they struck me as kind when we met in person."},
  {"level":"N5","word":"月曜日","ja":"日曜日の次は＿です。","kana":"にちようびのつぎは＿です。","answer":"月曜日","reading":"げつようび","distractors":["金曜日","土曜日","水曜日"],"fr":"Après dimanche, c’est lundi.","en":"Monday comes after Sunday."},
  {"level":"N5","word":"昨日","ja":"今日は金曜日です。＿は木曜日でした。","kana":"きょうはきんようびです。＿はもくようびでした。","answer":"昨日","reading":"きのう","distractors":["明日","来週","来月"],"fr":"Aujourd’hui, c’est vendredi. Hier, c’était jeudi.","en":"Today is Friday. Yesterday was Thursday."},
  {"level":"N5","word":"時間","ja":"電車が出るまであと一分です。急ぎましょう。＿がありません。","kana":"でんしゃがでるまであといっぷんです。いそぎましょう。＿がありません。","answer":"時間","reading":"じかん","distractors":["お金","場所","食べ物"],"fr":"Le train part dans une minute. Dépêchons-nous, on n’a pas le temps.","en":"The train leaves in one minute. Let’s hurry, we don’t have time."},
  {"level":"N5","word":"昼","ja":"お昼ご飯を食べるのは、ふつう＿です。","kana":"おひるごはんをたべるのは、ふつう＿です。","answer":"昼","reading":"ひる","distractors":["夜","朝","夕方"],"fr":"On déjeune généralement à midi.","en":"We usually eat lunch around noon."},
  {"level":"N5","word":"毎日","ja":"今週は月曜日から日曜日まで、＿日本語を勉強します。","kana":"こんしゅうはげつようびからにちようびまで、＿にほんごをべんきょうします。","answer":"毎日","reading":"まいにち","distractors":["毎月","時々","一度"],"fr":"Cette semaine, j’étudie le japonais tous les jours, du lundi au dimanche.","en":"This week I study Japanese every day, from Monday to Sunday."},
  {"level":"N5","word":"春","ja":"冬の次は＿です。その次は夏です。","kana":"ふゆのつぎは＿です。そのつぎはなつです。","answer":"春","reading":"はる","distractors":["秋","冬","夏"],"fr":"Après l’hiver vient le printemps, puis l’été.","en":"Spring comes after winter, and then comes summer."},
  {"level":"N5","word":"雨","ja":"空から水が落ちてきました。＿が降っています。","kana":"そらからみずがおちてきました。＿がふっています。","answer":"雨","reading":"あめ","distractors":["風","雲","太陽"],"fr":"De l’eau tombe du ciel. Il pleut.","en":"Water is falling from the sky. It’s raining."},
  {"level":"N5","word":"雪","ja":"冬に空から白いものが降って、道が白くなりました。これは＿です。","kana":"ふゆにそらからしろいものがふって、みちがしろくなりました。これは＿です。","answer":"雪","reading":"ゆき","distractors":["雨","風","雲"],"fr":"En hiver, quelque chose de blanc est tombé du ciel et a blanchi la route. C’est de la neige.","en":"Something white fell from the sky in winter and turned the road white. It’s snow."},
  {"level":"N5","word":"寒い","ja":"外は零度です。コートがないと＿です。","kana":"そとはれいどです。コートがないと＿です。","answer":"寒い","reading":"さむい","distractors":["暑い","高い","長い"],"fr":"Il fait zéro degré dehors. Sans manteau, il fait froid.","en":"It’s zero degrees outside. It’s cold without a coat."},
  {"level":"N5","word":"暑い","ja":"今日は三十五度です。とても＿ので、冷たい水を飲みます。","kana":"きょうはさんじゅうごどです。とても＿ので、つめたいみずをのみます。","answer":"暑い","reading":"あつい","distractors":["寒い","静か","暗い"],"fr":"Il fait trente-cinq degrés aujourd’hui. Comme il fait très chaud, je bois de l’eau fraîche.","en":"It’s thirty-five degrees today. It’s very hot, so I drink some cold water."},
  {"level":"N5","word":"傘","ja":"雨でぬれないように、頭の上に＿をさします。","kana":"あめでぬれないように、あたまのうえに＿をさします。","answer":"傘","reading":"かさ","distractors":["靴","かばん","切符"],"fr":"J’ouvre un parapluie au-dessus de ma tête pour ne pas me mouiller.","en":"I open an umbrella over my head to stay dry."},
  {"level":"N5","word":"靴","ja":"外に出る前に、足に＿を履きます。","kana":"そとにでるまえに、あしに＿をはきます。","answer":"靴","reading":"くつ","distractors":["帽子","眼鏡","時計"],"fr":"Avant de sortir, je mets mes chaussures.","en":"I put on my shoes before going outside."},
  {"level":"N5","word":"帽子","ja":"今日はとても暑いです。外に出る前に、頭に＿をかぶります。","kana":"きょうはとてもあついです。そとにでるまえに、あたまに＿をかぶります。","answer":"帽子","reading":"ぼうし","distractors":["靴","眼鏡","指輪"],"fr":"Il fait très chaud aujourd’hui. Je mets un chapeau avant de sortir.","en":"It’s very hot today. I put on a hat before going outside."},
  {"level":"N5","word":"時計","ja":"今、何時ですか。壁の＿を見てください。","kana":"いま、なんじですか。かべの＿をみてください。","answer":"時計","reading":"とけい","distractors":["地図","窓","写真"],"fr":"Quelle heure est-il ? Regarde l’horloge au mur.","en":"What time is it? Look at the wall clock."},
  {"level":"N5","word":"机","ja":"椅子に座って、この＿の上でノートに字を書きます。","kana":"いすにすわって、この＿のうえでノートにじをかきます。","answer":"机","reading":"つくえ","distractors":["窓","床","かばん"],"fr":"Assis sur une chaise, j’écris dans mon cahier sur ce bureau.","en":"I sit on a chair and write in my notebook at this desk."},
  {"level":"N5","word":"いす","ja":"立っていたので疲れました。この＿に座ります。","kana":"たっていたのでつかれました。この＿にすわります。","answer":"椅子","reading":"いす","distractors":["時計","鉛筆","電話"],"fr":"Je suis fatigué d’être resté debout. Je m’assois sur cette chaise.","en":"I’m tired from standing, so I’ll sit on this chair."},
  {"level":"N5","word":"窓","ja":"部屋の外の景色が見えるように、壁にガラスの＿があります。","kana":"へやのそとのけしきがみえるように、かべにガラスの＿があります。","answer":"窓","reading":"まど","distractors":["机","椅子","畳"],"fr":"Il y a une fenêtre vitrée dans le mur pour voir dehors.","en":"There’s a glass window in the wall so you can see outside."},
  {"level":"N5","word":"鉛筆","ja":"消しゴムで消せるように、＿で答えを書きます。","kana":"けしゴムでけせるように、＿でこたえをかきます。","answer":"鉛筆","reading":"えんぴつ","distractors":["時計","定規","鍵"],"fr":"J’écris ma réponse au crayon pour pouvoir l’effacer à la gomme.","en":"I write my answer in pencil so I can erase it."},
  {"level":"N5","word":"かぎ","ja":"ドアに＿を入れて回すと、ドアが開きます。","kana":"ドアに＿をいれてまわすと、ドアがあきます。","answer":"鍵","reading":"かぎ","distractors":["切符","コップ","時計"],"fr":"La porte s’ouvre quand on insère la clé et qu’on la tourne.","en":"The door opens when you put in the key and turn it."},
  {"level":"N5","word":"冷蔵庫","ja":"牛乳が悪くならないように、冷たい＿に入れます。","kana":"ぎゅうにゅうがわるくならないように、つめたい＿にいれます。","answer":"冷蔵庫","reading":"れいぞうこ","distractors":["本棚","机","玄関"],"fr":"Je mets le lait au réfrigérateur pour qu’il se conserve.","en":"I put the milk in the refrigerator so it won’t spoil."},
  {"level":"N5","word":"水","ja":"ジュースではありません。色も味もありません。コップに入っているのは＿です。","kana":"ジュースではありません。いろもあじもありません。コップにはいっているのは＿です。","answer":"水","reading":"みず","distractors":["牛乳","お茶","ジュース"],"fr":"Ce n’est pas du jus. Il n’y a ni couleur ni goût. Le verre contient de l’eau.","en":"It isn’t juice. It has no color or taste. The glass contains water."},
  {"level":"N5","word":"お茶","ja":"葉をお湯に入れました。温かい＿を飲みます。","kana":"はをおゆにいれました。あたたかい＿をのみます。","answer":"お茶","reading":"おちゃ","distractors":["牛乳","ジュース","水"],"fr":"J’ai mis des feuilles dans de l’eau chaude. Je bois du thé chaud.","en":"I put leaves in hot water. I’m drinking hot tea."},
  {"level":"N5","word":"卵","ja":"にわとりが産んだ＿を割って、フライパンに入れました。","kana":"にわとりがうんだ＿をわって、フライパンにいれました。","answer":"卵","reading":"たまご","distractors":["牛乳","野菜","魚"],"fr":"J’ai cassé un œuf de poule dans la poêle.","en":"I cracked a hen’s egg into the frying pan."},
  {"level":"N5","word":"パン","ja":"小麦粉で作った食べ物です。朝、＿にバターをぬって食べます。","kana":"こむぎこでつくったたべものです。あさ、＿にバターをぬってたべます。","answer":"パン","reading":"パン","distractors":["ご飯","牛乳","お茶"],"fr":"Le matin, je mange du pain de blé avec du beurre.","en":"In the morning, I eat wheat bread with butter."},
  {"level":"N5","word":"果物","ja":"りんごやバナナなどの＿をよく食べます。","kana":"りんごやバナナなどの＿をよくたべます。","answer":"果物","reading":"くだもの","distractors":["魚","肉","卵"],"fr":"Je mange souvent des fruits comme des pommes et des bananes.","en":"I often eat fruit such as apples and bananas."},
  {"level":"N5","word":"犬","ja":"散歩中に「ワンワン」と鳴いた動物は＿です。","kana":"さんぽちゅうに「ワンワン」とないたどうぶつは＿です。","answer":"犬","reading":"いぬ","distractors":["猫","魚","鳥"],"fr":"L’animal qui a aboyé pendant la promenade est un chien.","en":"The animal that barked during the walk is a dog."},
  {"level":"N5","word":"猫","ja":"「ニャー」と鳴いて、ねずみを追いかけているのは＿です。","kana":"「ニャー」とないて、ねずみをおいかけているのは＿です。","answer":"猫","reading":"ねこ","distractors":["犬","魚","牛"],"fr":"L’animal qui miaule et poursuit une souris est un chat.","en":"The animal that meows and chases a mouse is a cat."},
  {"level":"N5","word":"川","ja":"山から海へ水が流れています。この水の流れを＿といいます。","kana":"やまからうみへみずがながれています。このみずのながれを＿といいます。","answer":"川","reading":"かわ","distractors":["山","池","島"],"fr":"De l’eau coule de la montagne vers la mer. Ce cours d’eau s’appelle une rivière.","en":"Water flows from the mountain to the sea. This flowing body of water is called a river."},
  {"level":"N5","word":"海","ja":"水がしょっぱくて、広くて波があります。夏はこの＿で泳ぎます。","kana":"みずがしょっぱくて、ひろくてなみがあります。なつはこの＿でおよぎます。","answer":"海","reading":"うみ","distractors":["山","町","川"],"fr":"L’eau est salée et il y a des vagues. En été, je nage dans cette mer.","en":"The water is salty and there are waves. I swim in this sea in summer."},
  {"level":"N5","word":"学校","ja":"毎日、先生と勉強する場所は＿です。","kana":"まいにち、せんせいとべんきょうするばしょは＿です。","answer":"学校","reading":"がっこう","distractors":["駅","銀行","郵便局"],"fr":"L’école est l’endroit où l’on étudie chaque jour avec un professeur.","en":"School is the place where we study with a teacher every day."},
  {"level":"N5","word":"先生","ja":"教室で私たちに日本語を教えている人は、日本語の＿です。","kana":"きょうしつでわたしたちににほんごをおしえているひとは、にほんごの＿です。","answer":"先生","reading":"せんせい","distractors":["学生","店員","友達"],"fr":"La personne qui nous enseigne le japonais en classe est notre professeur de japonais.","en":"The person teaching us Japanese in class is our Japanese teacher."},
  {"level":"N5","word":"手","ja":"拍手するときは、両方の＿を合わせてたたきます。","kana":"はくしゅするときは、りょうほうの＿をあわせてたたきます。","answer":"手","reading":"て","distractors":["目","耳","口"],"fr":"Quand on applaudit, on frappe ses deux mains l’une contre l’autre.","en":"When we applaud, we clap our hands together."},
  {"level":"N5","word":"耳","ja":"音を聞くために使うのは＿です。","kana":"おとをきくためにつかうのは＿です。","answer":"耳","reading":"みみ","distractors":["目","口","足"],"fr":"On utilise ses oreilles pour entendre les sons.","en":"We use our ears to hear sounds."},
  {"level":"N5","word":"歩く","ja":"バスには乗らず、自分の足で一歩ずつ駅まで＿。","kana":"バスにはのらず、じぶんのあしでいっぽずつえきまで＿。","answer":"歩きます","reading":"あるきます","distractors":["泳ぎます","飛びます","寝ます"],"fr":"Je vais à pied jusqu’à la gare.","en":"I walk to the station."},
  {"level":"N5","word":"開く","ja":"閉まっていた自動ドアが、人が近づくと＿。","kana":"しまっていたじどうドアが、ひとがちかづくと＿。","answer":"開きます","reading":"あきます","distractors":["眠ります","忘れます","借ります"],"fr":"La porte automatique fermée s’ouvre quand quelqu’un approche.","en":"The closed automatic door opens when someone approaches."},
  {"level":"N5","word":"入る","ja":"雨が降ってきたので、外から建物の中に＿。","kana":"あめがふってきたので、そとからたてもののなかに＿。","answer":"入ります","reading":"はいります","distractors":["出ます","飲みます","売ります"],"fr":"Il se met à pleuvoir, alors j’entre dans le bâtiment.","en":"It starts raining, so I go inside the building."},
  {"level":"N5","word":"話す","ja":"電話で友達に、自分の声で今日のことを＿。","kana":"でんわでともだちに、じぶんのこえできょうのことを＿。","answer":"話します","reading":"はなします","distractors":["書きます","聞きます","読みます"],"fr":"Je raconte ma journée à mon ami au téléphone.","en":"I tell my friend about my day over the phone."},
  {"level":"N5","word":"書く","ja":"ノートに鉛筆で文字を＿。","kana":"ノートにえんぴつでもじを＿。","answer":"書きます","reading":"かきます","distractors":["読みます","聞きます","飲みます"],"fr":"J’écris des caractères au crayon dans le cahier.","en":"I write characters in my notebook with a pencil."},
  {"level":"N5","word":"飲む","ja":"薬を口に入れ、水と一緒に＿。","kana":"くすりをくちにいれ、みずといっしょに＿。","answer":"飲みます","reading":"のみます","distractors":["書きます","買います","見ます"],"fr":"Je prends mon médicament avec de l’eau.","en":"I take my medicine with water."},
  {"level":"N5","word":"二人","ja":"私と弟だけです。全部で＿です。","kana":"わたしとおとうとだけです。ぜんぶで＿です。","answer":"二人","reading":"ふたり","distractors":["一人","三人","四人"],"fr":"Il n’y a que mon petit frère et moi. Nous sommes deux.","en":"It’s just my younger brother and me. There are two of us."}
];

function selectSentenceCards() {
  const history = loadObject('kanjiSprintSentenceHistory', {});
  const byWord = new Map(items.map(item => [item.word, item]));
  const questions = clozeSentences.filter(question =>
    byWord.has(question.word) && (preferences.level === 'all' || preferences.level === question.level)
  ).map(question => ({ ...question, vocabulary: byWord.get(question.word) }));
  return shuffle(questions)
    .sort((a, b) => (history[a.ja] || 0) - (history[b.ja] || 0))
    .slice(0, Number(preferences.length) || 5);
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
    const history = loadObject('kanjiSprintSentenceHistory', {});
    history[question.ja] = Date.now();
    try { localStorage.setItem('kanjiSprintSentenceHistory', JSON.stringify(history)); } catch {}
    next.hidden = false;
    next.focus({ preventScroll: true });
    if (automaticAudio) playSentence(question, true);
  }));
  if (automaticAudio) playSentence(question, false);
}
