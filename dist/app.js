const fallbackItems = [
  { level:'N5', kanji:'日', word:'日本', reading:'にほん', romaji:'nihon', meaning:'Japon', clue:'soleil · jour' },
  { level:'N5', kanji:'水', word:'水', reading:'みず', romaji:'mizu', meaning:'eau', clue:'eau' },
  { level:'N5', kanji:'火', word:'火曜日', reading:'かようび', romaji:'kayoubi', meaning:'mardi', clue:'feu' },
  { level:'N5', kanji:'山', word:'山', reading:'やま', romaji:'yama', meaning:'montagne', clue:'montagne' },
  { level:'N5', kanji:'人', word:'日本人', reading:'にほんじん', romaji:'nihonjin', meaning:'personne japonaise', clue:'personne' },
  { level:'N5', kanji:'食', word:'食べる', reading:'たべる', romaji:'taberu', meaning:'manger', clue:'nourriture · manger' },
  { level:'N5', kanji:'見', word:'見る', reading:'みる', romaji:'miru', meaning:'voir · regarder', clue:'voir' },
  { level:'N5', kanji:'学', word:'学生', reading:'がくせい', romaji:'gakusei', meaning:'étudiant', clue:'étudier' },
  { level:'N5', kanji:'本', word:'本', reading:'ほん', romaji:'hon', meaning:'livre', clue:'origine · livre' },
  { level:'N5', kanji:'電', word:'電車', reading:'でんしゃ', romaji:'densha', meaning:'train', clue:'électricité' },
  { level:'N5', kanji:'時', word:'時間', reading:'じかん', romaji:'jikan', meaning:'temps · durée', clue:'heure · temps' },
  { level:'N5', kanji:'友', word:'友達', reading:'ともだち', romaji:'tomodachi', meaning:'ami', clue:'ami' },
  { level:'N5', kanji:'先', word:'先生', reading:'せんせい', romaji:'sensei', meaning:'professeur', clue:'avant · précédent' },
  { level:'N5', kanji:'校', word:'学校', reading:'がっこう', romaji:'gakkou', meaning:'école', clue:'école' },
  { level:'N5', kanji:'今', word:'今日', reading:'きょう', romaji:'kyou', meaning:'aujourd’hui', clue:'maintenant' },
  { level:'N5', kanji:'明', word:'明日', reading:'あした', romaji:'ashita', meaning:'demain', clue:'clair · suivant' },
  { level:'N5', kanji:'大', word:'大きい', reading:'おおきい', romaji:'ookii', meaning:'grand', clue:'grand' },
  { level:'N5', kanji:'小', word:'小さい', reading:'ちいさい', romaji:'chiisai', meaning:'petit', clue:'petit' },
  { level:'N5', kanji:'行', word:'行く', reading:'いく', romaji:'iku', meaning:'aller', clue:'aller' },
  { level:'N5', kanji:'来', word:'来る', reading:'くる', romaji:'kuru', meaning:'venir', clue:'venir' },
  { level:'N5', kanji:'飲', word:'飲む', reading:'のむ', romaji:'nomu', meaning:'boire', clue:'boire' },
  { level:'N5', kanji:'話', word:'話す', reading:'はなす', romaji:'hanasu', meaning:'parler', clue:'parole · parler' },
  { level:'N5', kanji:'聞', word:'聞く', reading:'きく', romaji:'kiku', meaning:'écouter · demander', clue:'entendre' },
  { level:'N5', kanji:'読', word:'読む', reading:'よむ', romaji:'yomu', meaning:'lire', clue:'lire' },
  { level:'N5', kanji:'書', word:'書く', reading:'かく', romaji:'kaku', meaning:'écrire', clue:'écrire' },
  { level:'N5', kanji:'家', word:'家', reading:'いえ', romaji:'ie', meaning:'maison', clue:'maison · famille' },
  { level:'N5', kanji:'駅', word:'駅', reading:'えき', romaji:'eki', meaning:'gare', clue:'gare' },
  { level:'N5', kanji:'天', word:'天気', reading:'てんき', romaji:'tenki', meaning:'météo · temps', clue:'ciel' },
  { level:'N5', kanji:'金', word:'お金', reading:'おかね', romaji:'okane', meaning:'argent', clue:'or · argent' },
  { level:'N5', kanji:'名', word:'名前', reading:'なまえ', romaji:'namae', meaning:'nom', clue:'nom' },
  { level:'N4', kanji:'旅', word:'旅行', reading:'りょこう', romaji:'ryokou', meaning:'voyage', clue:'voyage' },
  { level:'N4', kanji:'料', word:'料理', reading:'りょうり', romaji:'ryouri', meaning:'cuisine · plat', clue:'matière · tarif' },
  { level:'N4', kanji:'習', word:'習慣', reading:'しゅうかん', romaji:'shuukan', meaning:'habitude', clue:'apprendre' },
  { level:'N4', kanji:'約', word:'約束', reading:'やくそく', romaji:'yakusoku', meaning:'promesse', clue:'promesse · environ' },
  { level:'N4', kanji:'必', word:'必要', reading:'ひつよう', romaji:'hitsuyou', meaning:'nécessaire', clue:'certain · nécessaire' },
  { level:'N4', kanji:'験', word:'経験', reading:'けいけん', romaji:'keiken', meaning:'expérience', clue:'vérifier · expérience' },
  { level:'N4', kanji:'準', word:'準備', reading:'じゅんび', romaji:'junbi', meaning:'préparation', clue:'standard · préparer' },
  { level:'N4', kanji:'運', word:'運転', reading:'うんてん', romaji:'unten', meaning:'conduite', clue:'transporter · chance' },
  { level:'N4', kanji:'文', word:'文化', reading:'ぶんか', romaji:'bunka', meaning:'culture', clue:'texte · culture' },
  { level:'N4', kanji:'生', word:'生活', reading:'せいかつ', romaji:'seikatsu', meaning:'vie quotidienne', clue:'vie · naissance' },
  { level:'N4', kanji:'研', word:'研究', reading:'けんきゅう', romaji:'kenkyuu', meaning:'recherche · étude', clue:'aiguiser · rechercher' },
  { level:'N4', kanji:'意', word:'意味', reading:'いみ', romaji:'imi', meaning:'sens · signification', clue:'idée · intention' }
];

function loadCachedCatalog(){
  try {
    const cached=JSON.parse(localStorage.getItem('kanjiSprintCatalog')||'null');
    return Array.isArray(cached)&&cached.length ? cached : null;
  } catch { return null; }
}

const authoredCatalog = [...fallbackItems, ...extraCards];
const authoredByWord = new Map(authoredCatalog.map(card => [card.word, card]));
const referenceByWord = new Map();
for (const card of referenceVocabulary) {
  if (!referenceByWord.has(card.word)) referenceByWord.set(card.word, []);
  referenceByWord.get(card.word).push(card);
}
const bundledCatalog = [
  ...authoredCatalog,
  ...[...referenceByWord.values()].map(forms => forms[0]).filter(card => !authoredByWord.has(card.word))
];
const cachedCatalog = loadCachedCatalog() || [];
let items = mergeCatalog(cachedCatalog);

function mergeCatalog(cloudCards) {
  const byWord = new Map(bundledCatalog.map(card => [card.word, card]));
  for (const card of cloudCards) {
    const bundled = byWord.get(card.word);
    byWord.set(card.word, { ...bundled, ...card,
      example: card.example || bundled?.example,
      exampleReading: card.exampleReading || bundled?.exampleReading,
      exampleMeaning: card.exampleMeaning || bundled?.exampleMeaning
    });
  }
  return [...byWord.values()];
}

function progressKey(item) {
  return authoredByWord.get(item.word)?.kanji || `word:${item.word}`;
}

function matchesVocabularyLevel(item, level) {
  return level === 'all' || item.level === level ||
    Boolean(referenceByWord.get(item.word)?.some(form => form.level === level));
}

function vocabularyForLevel(item, level) {
  if (level === 'all' || level === item.level) return item;
  const form = referenceByWord.get(item.word)?.find(entry => entry.level === level);
  if (!form) return item;
  if (form.reading === item.reading) return { ...item, level };
  return { ...item, ...form, example: '', clue: '', referenceVariant: true };
}

function vocabularyReadings(item) {
  return [item, ...(referenceByWord.get(item.word) || [])];
}

const defaults = { total:0, correct:0, sessions:0, streak:0, lastDay:'', mastered:{} };
const preferenceDefaults = { level:'all', length:5, dailyGoal:10 };
let stats = loadObject('kanjiSprintStats', defaults);
let preferences = loadObject('kanjiSprintPreferences', preferenceDefaults);
let route = 'home';
let session = null;
let installPrompt = null;
const app = document.querySelector('#app');
const installButton = document.querySelector('#installButton');
const accountButton = document.querySelector('#accountButton');
const cloudConfig=window.KANJI_SPRINT_CONFIG||{};
const supabase=window.createKanjiSprintClient&&cloudConfig.supabaseUrl&&cloudConfig.supabasePublishableKey
  ? window.createKanjiSprintClient(cloudConfig.supabaseUrl,cloudConfig.supabasePublishableKey,{
      auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}
    })
  : null;
let cloudUser=null;
let cloudStatus=supabase?'connecting':'offline';
let cloudMessage='';
let preferenceSyncTimer=null;
let reviewFlushPromise=null;
let libraryQuery='';
let libraryLevel='all';
const vocabularyLevels = () => [...new Set(items.map(item => item.level))].sort((a, b) => b.localeCompare(a));
let automaticAudio = loadObject('kanjiSprintAudio', { enabled: true }).enabled;

function loadObject(key, fallback){
  try { return { ...fallback, ...JSON.parse(localStorage.getItem(key) || '{}') }; }
  catch { return { ...fallback }; }
}
function saveStats(){ localStorage.setItem('kanjiSprintStats', JSON.stringify(stats)); updateStreak(); }
function savePreferences(){
  localStorage.setItem('kanjiSprintPreferences',JSON.stringify(preferences));
  localStorage.setItem('kanjiSprintPreferencesDirty','1');
  schedulePreferenceSync();
}
function updateStreak(){ document.querySelector('#streakCount').textContent = stats.streak; }
function updateCloudIndicator(){
  if(!accountButton)return;
  accountButton.textContent=cloudUser?(cloudStatus==='syncing'?'↻':'✓'):'☁';
  accountButton.classList.toggle('connected',Boolean(cloudUser));
  accountButton.title=cloudUser?(cloudStatus==='syncing'?t("Synchronisation…"):t("Progression synchronisée")):t("Connexion au cloud");
}
function shuffle(arr){ return [...arr].sort(() => Math.random() - .5); }
function escapeHtml(value){ const d=document.createElement('div'); d.textContent=value; return d.innerHTML; }
function escapeAttribute(value){return escapeHtml(value).replaceAll('"','&quot;').replaceAll("'",'&#39;');}
function dayKey(date=new Date()){
  const y=date.getFullYear(), m=String(date.getMonth()+1).padStart(2,'0'), d=String(date.getDate()).padStart(2,'0');
  return `${y}-${m}-${d}`;
}
function getDaily(){
  let daily;
  try { daily=JSON.parse(localStorage.getItem('kanjiSprintDaily') || '{}'); } catch { daily={}; }
  if(daily.date!==dayKey()) daily={date:dayKey(),count:0};
  return daily;
}
function bumpDaily(){ const daily=getDaily(); daily.count=Math.min(999,daily.count+1); localStorage.setItem('kanjiSprintDaily',JSON.stringify(daily)); }
function availableItems(){
  const level = preferences.level;
  return level === 'all' ? items : items.filter(item => matchesVocabularyLevel(item, level))
    .map(item => vocabularyForLevel(item, level));
}
function sampleExcept(current, count=3){
  const key = session.mode === 'recognition'
    ? card => cardText(card, 'meaning').toLowerCase()
    : card => card.reading;
  const used = new Set(vocabularyReadings(current).map(key));
  const options = [];
  for (const card of [...shuffle(availableItems()), ...shuffle(items)]) {
    if (card.word === current.word || used.has(key(card))) continue;
    used.add(key(card));
    options.push(card);
    if (options.length === count) break;
  }
  return options;
}
function accuracy(item){ const m=stats.mastered[progressKey(item)]; return m?.seen ? m.correct/m.seen : .55; }
function dueItems(){
  const now=Date.now();
  return availableItems().filter(item=>{
    const progress=stats.mastered[progressKey(item)];
    return progress?.seen&&progress.dueAt&&new Date(progress.dueAt).getTime()<=now;
  });
}
function selectCards(mode){
  const pool=availableItems(), length=Math.min(Number(preferences.length)||5,pool.length);
  if(mode==='due'){
    const due=shuffle(dueItems());
    const fill=[...pool].filter(item=>!due.some(card=>card.word===item.word)).sort((a,b)=>accuracy(a)-accuracy(b));
    return [...due,...fill].slice(0,length);
  }
  if(mode==='weak') return [...pool].sort((a,b)=>accuracy(a)-accuracy(b) || (stats.mastered[progressKey(b)]?.seen||0)-(stats.mastered[progressKey(a)]?.seen||0)).slice(0,length);
  if(mode==='quick') return [...pool].sort((a,b)=>(accuracy(a)+Math.random()*.35)-(accuracy(b)+Math.random()*.35)).slice(0,length);
  return shuffle(pool).slice(0,length);
}
function speakJapanese(text){
  if(!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(text);
  utterance.lang='ja-JP'; utterance.rate=.82;
  const voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('ja'));
  if(voice) utterance.voice=voice;
  speechSynthesis.speak(utterance);
}

function playCardAudio(item) {
  if (automaticAudio) speakJapanese(item.reading);
}

function audioButton(text, label = t("Écouter")) {
  return `<button type="button" class="sound-button" data-speak="${escapeAttribute(text)}" aria-label="${label}">♪ ${label}</button>`;
}

function usageExample(item, withAudio = false) {
  if (!item.example) return '';
  return `<div class="usage-example">
    <span class="usage-label">${t("En contexte")}</span>
    <strong lang="ja">${escapeHtml(item.example)}</strong>
    <span lang="ja">${escapeHtml(item.exampleReading || '')}</span>
    <span>${escapeHtml(cardText(item, "exampleMeaning"))}</span>
    ${withAudio ? audioButton(item.example, t("Écouter la phrase")) : ''}
  </div>`;
}

function catalogItem(row){
  return {id:row.id,level:row.jlpt_level,kanji:row.kanji,word:row.word,reading:row.reading,romaji:row.romaji,meaning:row.meaning_fr,clue:row.clue_fr||'',
    example:row.example_jp,exampleReading:row.example_reading,exampleMeaning:row.example_fr};
}
function reviewQueue(){
  try { const value=JSON.parse(localStorage.getItem('kanjiSprintReviewQueue')||'[]');return Array.isArray(value)?value:[]; }
  catch { return []; }
}
function saveReviewQueue(queue){localStorage.setItem('kanjiSprintReviewQueue',JSON.stringify(queue));}
function makeReviewId(){
  if(crypto.randomUUID)return crypto.randomUUID();
  const bytes=crypto.getRandomValues(new Uint8Array(16));
  bytes[6]=(bytes[6]&15)|64;bytes[8]=(bytes[8]&63)|128;
  const hex=[...bytes].map(value=>value.toString(16).padStart(2,'0')).join('');
  return `${hex.slice(0,8)}-${hex.slice(8,12)}-${hex.slice(12,16)}-${hex.slice(16,20)}-${hex.slice(20)}`;
}
function queueCloudReview(item,ok){
  if(!cloudUser)return;
  const queue=reviewQueue();
  const mode = session?.mode === 'sentence' ? 'mcq' : session?.mode || 'quick';
  queue.push({id:makeReviewId(),vocabularyId:item.id||null,word:item.word,result:ok,mode});
  saveReviewQueue(queue);
  flushReviewQueue();
}
async function flushReviewQueue(){
  if(reviewFlushPromise)return reviewFlushPromise;
  if(!supabase||!cloudUser||!navigator.onLine)return;
  reviewFlushPromise=(async()=>{
    if(!reviewQueue().length)return;
    cloudStatus='syncing';updateCloudIndicator();
    while(reviewQueue().length){
      const review=reviewQueue()[0];
      const vocabularyId=review.vocabularyId||items.find(item=>item.word===review.word)?.id;
      if(!vocabularyId)break;
      const {error}=await supabase.rpc('record_review',{
        p_vocabulary_id:vocabularyId,p_result:review.result,p_mode:review.mode,p_client_event_id:review.id
      });
      if(error)break;
      saveReviewQueue(reviewQueue().filter(item=>item.id!==review.id));
    }
    const pending=reviewQueue().length;
    cloudStatus=pending?'error':'synced';
    cloudMessage=pending?'Certaines révisions seront renvoyées automatiquement.':'';
    updateCloudIndicator();
    if(route==='account')renderAccount();
  })();
  try { await reviewFlushPromise; } finally { reviewFlushPromise=null; }
}
function schedulePreferenceSync(){
  clearTimeout(preferenceSyncTimer);
  if(!supabase||!cloudUser)return;
  preferenceSyncTimer=setTimeout(syncPreferences,350);
}
async function syncPreferences(){
  if(!supabase||!cloudUser||!navigator.onLine)return;
  const {error}=await supabase.from('user_preferences').upsert({
    user_id:cloudUser.id,level:preferences.level,session_length:Number(preferences.length)||5,daily_goal:Number(preferences.dailyGoal)||10
  });
  if(!error)localStorage.removeItem('kanjiSprintPreferencesDirty');
}
function mergeProgress(rows){
  const byId=new Map(rows.map(row=>[row.vocabulary_id,row]));
  const merged={...stats.mastered};
  for(const item of items){
    const remote=byId.get(item.id);if(!remote)continue;
    const local=merged[progressKey(item)]||{seen:0,correct:0};
    merged[progressKey(item)]={
      ...local,
      seen:Math.max(local.seen||0,remote.seen||0),
      correct:Math.max(local.correct||0,remote.correct||0),
      dueAt:remote.due_at||local.dueAt,
      intervalDays:remote.interval_days??local.intervalDays??0,
      lastReviewedAt:remote.last_reviewed_at||local.lastReviewedAt
    };
  }
  stats.mastered=merged;
  const values=Object.values(merged);
  stats.total=values.reduce((sum,value)=>sum+(value.seen||0),0);
  stats.correct=values.reduce((sum,value)=>sum+(value.correct||0),0);
  saveStats();
}
async function migrateLocalProgress(remoteRows){
  const remoteById=new Map(remoteRows.map(row=>[row.vocabulary_id,row]));
  const payload=[];
  for(const item of items){
    const local=stats.mastered[progressKey(item)];
    if(!item.id||!local?.seen)continue;
    const remote=remoteById.get(item.id)||{seen:0,correct:0};
    payload.push({
      user_id:cloudUser.id,vocabulary_id:item.id,
      seen:Math.max(local.seen||0,remote.seen||0),
      correct:Math.max(local.correct||0,remote.correct||0)
    });
  }
  if(payload.length){
    const {error}=await supabase.from('user_progress').upsert(payload,{onConflict:'user_id,vocabulary_id'});
    if(error)throw error;
  }
}
async function synchronizeUser(){
  if(!supabase||!cloudUser)return;
  cloudStatus='syncing';cloudMessage='';updateCloudIndicator();
  try {
    const [remoteRows,{data:remotePreferences,error:preferencesError}]=await Promise.all([
      readCloudProgress(),
      supabase.from('user_preferences').select('level,session_length,daily_goal').maybeSingle()
    ]);
    if(preferencesError)throw preferencesError;
    const migrationKey=`kanjiSprintMigrated:${cloudUser.id}`;
    if(!localStorage.getItem(migrationKey)){
      await migrateLocalProgress(remoteRows||[]);
      localStorage.setItem(migrationKey,'1');
      localStorage.setItem('kanjiSprintPreferencesDirty','1');
    }
    if(remotePreferences&&!localStorage.getItem('kanjiSprintPreferencesDirty')){
      preferences={...preferences,level:remotePreferences.level,length:remotePreferences.session_length,dailyGoal:remotePreferences.daily_goal};
      localStorage.setItem('kanjiSprintPreferences',JSON.stringify(preferences));
    } else await syncPreferences();
    const latest=await readCloudProgress();
    mergeProgress(latest||[]);
    await flushReviewQueue();
    cloudStatus=reviewQueue().length?'error':'synced';
  } catch(error){
    cloudStatus='error';cloudMessage='La synchronisation reprendra automatiquement dès que possible.';
    console.warn('Cloud sync unavailable',error.message);
  }
  updateCloudIndicator();
  if(route==='account')renderAccount();
}
async function setCloudUser(user){
  cloudUser=user||null;
  cloudStatus=cloudUser?'syncing':'ready';
  updateCloudIndicator();
  if(cloudUser)await synchronizeUser();
  if(route==='account')renderAccount();
}
async function readCloudPages(buildQuery, sortColumn) {
  const pageSize = 500;
  const rows = [];
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await buildQuery().order(sortColumn).range(offset, offset + pageSize - 1);
    if (error) throw error;
    rows.push(...data);
    if (data.length < pageSize) return rows;
  }
}

function readCloudProgress() {
  return readCloudPages(
    () => supabase.from('user_progress').select('vocabulary_id,seen,correct,due_at,interval_days,last_reviewed_at'),
    'vocabulary_id'
  );
}

async function loadCloudCatalog(){
  if(!supabase||!navigator.onLine)return;
  try {
    const rows = await readCloudPages(
      () => supabase.from('vocabulary').select('id,kanji,word,reading,romaji,meaning_fr,clue_fr,jlpt_level,example_jp,example_reading,example_fr').eq('active',true),
      'id'
    );
    items = rows.map(row => {
      const cloud = catalogItem(row);
      const source = referenceByWord.get(cloud.word)?.find(form => form.reading === cloud.reading);
      return { ...source, ...cloud };
    });
    try { localStorage.setItem('kanjiSprintCatalog', JSON.stringify(items)); } catch {}
    if (route === 'library') renderLibraryResults();
  } catch (error) {
    console.warn('Cloud catalog unavailable', error.message);
  }
}
async function initializeCloud(){
  updateCloudIndicator();
  if(!supabase)return;
  await loadCloudCatalog();
  const {data}=await supabase.auth.getSession();
  await setCloudUser(data.session?.user||null);
  supabase.auth.onAuthStateChange((_event,currentSession)=>{
    setTimeout(()=>setCloudUser(currentSession?.user||null),0);
  });
}

function go(next){
  if (route === 'sentence' && 'speechSynthesis' in window) speechSynthesis.cancel();
  route=next; session=null;
  const activeRoute=next==='kanji'?'library':['home','progress','library','guide'].includes(next)?next:next==='account'?null:'quick';
  document.querySelectorAll('.nav-item').forEach(button => {
    const active = button.dataset.go === activeRoute;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  if(next==='home')renderHome();else if(next==='progress')renderProgress();else if(next==='library')renderLibrary();else if(next==='kanji')renderKanjiCatalog();else if(next==='guide')renderGuide();else if(next==='account')renderAccount();else startQuiz(next);
  window.scrollTo({top:0,behavior:'smooth'}); app.focus({preventScroll:true});
}

function renderAccount(){
  const queued=reviewQueue().length;
  if(cloudUser){
    const status=cloudStatus==='syncing'?t("Synchronisation en cours…"):cloudStatus==='error'?t("Synchronisation en attente"):t("Progression synchronisée");
    app.innerHTML=`<section class="account-page"><p class="eyebrow">${t("Compte")}</p><h1>${t("Ton japonais,<br>sur tous tes appareils.")}</h1><div class="cloud-card connected-card"><div class="cloud-icon">✓</div><div><strong>${escapeHtml(cloudUser.email||t("Compte connecté"))}</strong><p>${status}${queued?` · ${t(queued === 1 ? "{n} action en attente" : "{n} actions en attente", {n:queued})}`:''}</p></div></div>${cloudMessage?`<p class="cloud-notice">${escapeHtml(t(cloudMessage))}</p>`:''}<div class="account-actions"><button class="primary" data-sync-now>${t("Synchroniser maintenant")}</button><button class="secondary" data-signout>${t("Se déconnecter")}</button><button class="secondary" data-go="home">${t("Retour à l’accueil")}</button></div><p class="privacy-note">${t("Le catalogue reste disponible hors ligne. Tes résultats sont envoyés avec une connexion chiffrée et protégés par ton compte.")}</p></section>`;
    return;
  }
  app.innerHTML=`<section class="account-page"><p class="eyebrow">${t("Synchronisation cloud")}</p><h1>${t("Retrouve tes progrès partout.")}</h1><p class="hero-copy">${t("Entre ton adresse e-mail. Supabase t’enverra un lien sécurisé, sans mot de passe.")}</p><form class="login-card" id="loginForm"><label for="emailInput">${t("Adresse e-mail")}</label><input class="answer-input" id="emailInput" name="email" type="email" autocomplete="email" required placeholder="${t("toi@exemple.fr")}"><button class="primary" type="submit">${t("Recevoir mon lien de connexion")}</button><p class="form-message" id="authMessage" aria-live="polite">${escapeHtml(t(cloudMessage))}</p></form><button class="secondary full-button" data-go="home">${t("Continuer sans compte")}</button><p class="privacy-note">${t("Sans compte, tes données restent uniquement sur cet appareil. À la première connexion, la progression locale est fusionnée avec le cloud.")}</p></section>`;
  document.querySelector('#loginForm').addEventListener('submit',sendMagicLink);
}

async function sendMagicLink(event){
  event.preventDefault();
  const form=event.currentTarget,email=form.querySelector('[name="email"]').value.trim(),button=form.querySelector('button'),message=form.querySelector('#authMessage');
  if(!supabase){message.textContent=t("La connexion cloud est momentanément indisponible.");return;}
  button.disabled=true;message.textContent=t("Envoi en cours…");
  const redirectTo=`${location.origin}${location.pathname}`;
  const {error}=await supabase.auth.signInWithOtp({email,options:{emailRedirectTo:redirectTo}});
  button.disabled=false;
  message.textContent=error?t("Impossible d’envoyer le lien"):t("Lien envoyé. Ouvre-le sur cet appareil pour te connecter.");
}

function renderHome(){
  const daily=getDaily(),goal=Number(preferences.dailyGoal)||10,todayDone=Math.min(goal,daily.count),dueCount=dueItems().length,levelName=preferences.level==='all'?vocabularyLevels().join(' + '):preferences.level;
  app.innerHTML=`<section>
    <p class="eyebrow">毎日、少しずつ</p>
    <h1>${t("Un peu de japonais,<br>tous les jours.")}</h1>
    <p class="hero-copy">${t("Des sessions courtes qui s’adaptent à tes réponses et renforcent tes cartes les plus fragiles.")}</p>
    <div class="daily-card">
      <div class="daily-top"><div><span class="daily-label">${t("Objectif du jour")} · ${levelName}</span><h2>${todayDone>=goal?t("Objectif atteint. よくできました！"):t("{n} cartes à réviser", {n:goal-todayDone})}</h2></div><strong>${todayDone}/${goal}</strong></div>
      <div class="progress-track"><div class="progress-fill" style="width:${Math.round(todayDone/goal*100)}%"></div></div>
      <button class="primary" data-start="quick">${todayDone?t("Continuer la session"):t("Lancer le quiz rapide")}</button>
    </div>
    ${cloudUser?`<button class="due-banner" data-start="due"><span class="due-icon">時</span><span><strong>${dueCount?t(dueCount === 1 ? "{n} révision due" : "{n} révisions dues", {n:dueCount}):t("Tout est à jour")}</strong><small>${dueCount?t("Commencer par les cartes arrivées à échéance"):t("La prochaine session consolidera de nouvelles cartes")}</small></span><b>›</b></button>`:''}
    <div class="study-config" aria-label="${t("Réglages de la session")}">
      <div class="config-group"><span>${t("Niveau")}</span><div class="segmented vocabulary-levels">${['all', ...vocabularyLevels()].map(level=>`<button class="config-chip ${preferences.level===level?'active':''}" data-level="${level}">${level==='all'?t("Tous"):level}</button>`).join('')}</div></div>
      <div class="config-group"><span>${t("Cartes")}</span><div class="segmented">${[5,10,20].map(length=>`<button class="config-chip ${Number(preferences.length)===length?'active':''}" data-length="${length}">${length}</button>`).join('')}</div></div>
      <div class="config-group goal-config"><span>${t("Objectif quotidien")}</span><div class="segmented">${[5,10,20].map(goalValue=>`<button class="config-chip ${goal===goalValue?'active':''}" data-goal="${goalValue}">${goalValue}</button>`).join('')}</div></div>
      <label class="audio-setting language-setting" for="appLanguage">${t("Langue de l’application")}
        <select class="config-chip" id="appLanguage">
          <option value="fr" lang="fr" ${appLanguage === 'fr' ? 'selected' : ''}>Français</option>
          <option value="en" lang="en" ${appLanguage === 'en' ? 'selected' : ''}>English</option>
        </select>
      </label>
      <label class="audio-setting"><input type="checkbox" id="automaticAudio" ${automaticAudio ? 'checked' : ''}> ${t("Prononciation automatique")}</label>
    </div>
    <div class="section-title"><h2>${t("Choisir un exercice")}</h2><span>${t("{n} cartes", {n:preferences.length})}</span></div>
    <div class="mode-grid">
      <button class="mode-card" data-start="recognition"><span class="mode-icon">見</span><strong>${t("Reconnaissance")}</strong><small>${t("Trouver le sens d’un mot")}</small></button>
      <button class="mode-card" data-start="typing"><span class="mode-icon">あ</span><strong>${t("Saisie")}</strong><small>${t("Écrire la bonne lecture")}</small></button>
      <button class="mode-card" data-start="mcq"><span class="mode-icon">三</span><strong>${t("QCM")}</strong><small>${t("Choisir sans hésiter")}</small></button>
      <button class="mode-card" data-start="quick"><span class="mode-icon">⚡</span><strong>${t("Cartes flash")}</strong><small>${t("Quiz rapide interactif")}</small></button>
      <button class="mode-card targeted" data-start="weak"><span class="mode-icon">的</span><span><strong>${t("Révision ciblée")}</strong><small>${t("Revoir d’abord tes cartes les plus faibles")}</small></span></button>
      <button class="mode-card targeted sentence-mode" data-start="sentence"><span class="mode-icon" aria-hidden="true">文</span><span><strong>${t("Phrase à trous")}</strong><small>${t("Écouter et choisir le mot manquant")}</small></span></button>
    </div>
  </section>`;
}

function startQuiz(mode){
  const cards = mode === 'sentence' ? selectSentenceCards() : selectCards(mode);
  if (!cards.length) {
    app.innerHTML = `<section class="result"><p>${t('Aucune question disponible pour ce niveau.')}</p>
      <button type="button" class="secondary" data-go="home">${t('Retour à l’accueil')}</button></section>`;
    return;
  }
  session = { mode, cards, index:0, score:0, answered:false };
  renderQuestion();
}

function renderQuestion(){
  const s=session,item=s.cards[s.index],progress=(s.index/s.cards.length)*100;
  const names={recognition:t("Reconnaissance"),typing:t("Saisie"),mcq:t("QCM"),quick:t("Quiz rapide"),weak:t("Révision ciblée"),due:t("Révisions dues"),sentence:t("Phrase à trous")};
  app.innerHTML=`<div class="quiz-head"><button data-go="home" aria-label="${t("Quitter")}">×</button><div class="quiz-meta"><strong>${names[s.mode]}</strong><small>${t("{n} sur {total}", {n:s.index+1, total:s.cards.length})} · ${item.level}</small></div><div class="score-pill">${s.score}</div></div><div class="quiz-progress"><div style="width:${progress}%"></div></div><div id="questionArea"></div>`;
  const area=document.querySelector('#questionArea');
  if (s.mode === 'sentence') renderSentenceQuestion(area,item);
  else if (s.mode === 'typing') renderTyping(area,item);
  else if (['quick','weak','due'].includes(s.mode)) renderFlash(area,item);
  else renderChoices(area,item,s.mode);
  if (s.mode === 'recognition') playCardAudio(item);
}

function renderChoices(area,item,mode){
  const options=shuffle([item,...sampleExcept(item)]),label=mode==='recognition'?t("Que signifie ce mot ?"):t("Quelle est sa lecture ?");
  const audio = mode === 'recognition' ? audioButton(item.reading) : '';
  area.innerHTML=`<div class="prompt-card"><span class="level-badge">${item.level}</span><span class="prompt-label">${label}</span><div class="word-large" lang="ja">${escapeHtml(item.word)}</div>${mode==='mcq'?`<div class="detail">${escapeHtml(cardText(item, "meaning"))}</div>`:''}${audio}</div><div class="choices">${options.map(o=>`<button class="choice" data-answer="${escapeAttribute(o.word)}">${mode==='recognition'?escapeHtml(cardText(o, "meaning")):`<span lang="ja">${escapeHtml(o.reading)}</span> · ${escapeHtml(o.romaji)}`}</button>`).join('')}</div><div class="feedback" id="feedback" aria-live="polite"></div>`;
  area.querySelectorAll('.choice').forEach(b=>b.addEventListener('click',()=>answerChoice(b,item)));
}

function answerChoice(button,item){
  if(session.answered) return; session.answered=true;
  const ok=button.dataset.answer===item.word; button.classList.add(ok?'correct':'wrong');
  document.querySelectorAll('.choice').forEach(b=>{b.disabled=true;if(b.dataset.answer===item.word)b.classList.add('correct');});
  const feedback=document.querySelector('#feedback'); feedback.className=`feedback ${ok?'good':'bad'}`;
  feedback.textContent=ok?t("正解！ Bonne réponse."):`${t("Pas tout à fait")} — ${item.reading} · ${cardText(item, "meaning")}`;
  record(item,ok);
  if (session.mode === 'mcq') showReadingFeedback(item);
  else advanceAfter(ok ? 850 : 1450);
}

function renderTyping(area,item){
  area.innerHTML=`<div class="prompt-card"><span class="level-badge">${item.level}</span><span class="prompt-label">${t("Écris la lecture en hiragana")}</span><div class="word-large" lang="ja">${escapeHtml(item.word)}</div><div class="detail">${escapeHtml(cardText(item, "meaning"))}</div></div><form class="input-wrap" id="typingForm"><input class="answer-input" id="answerInput" lang="ja" autocomplete="off" autocorrect="off" placeholder="${t("Ex. みず")}" aria-label="${t("Lecture en hiragana")}"><button class="primary" type="submit">${t("Valider")}</button></form><p class="hint">${t("Clavier japonais recommandé · le rōmaji est aussi accepté")}</p><div class="feedback" id="feedback" aria-live="polite"></div>`;
  document.querySelector('#typingForm').addEventListener('submit',e=>{e.preventDefault();answerTyping(item);});
  setTimeout(()=>document.querySelector('#answerInput')?.focus(),100);
}

function answerTyping(item){
  if(session.answered) return;
  const input=document.querySelector('#answerInput'),value=input.value.trim().toLowerCase().normalize('NFKC'); if(!value)return;
  session.answered=true; const ok=vocabularyReadings(item).some(card => [card.reading, card.romaji].some(answer => answer.toLowerCase().normalize('NFKC') === value));
  input.disabled=true; input.style.borderColor=ok?'var(--green)':'var(--red)';
  const feedback=document.querySelector('#feedback'); feedback.className=`feedback ${ok?'good':'bad'}`;
  feedback.textContent=ok?t("正解！ Lecture correcte."):`${t("Réponse")} : ${item.reading} (${item.romaji})`;
  record(item,ok);
  showReadingFeedback(item);
}

function showReadingFeedback(item) {
  playCardAudio(item);
  const controls = document.createElement('div');
  controls.className = 'reading-actions';
  controls.innerHTML = `${audioButton(item.reading)}<button type="button" class="secondary">${t("Suivant")}</button>`;
  controls.querySelector('.secondary').addEventListener('click', nextQuestion);
  document.querySelector('#feedback').after(controls);
}

function advanceAfter(delay) {
  const currentSession = session;
  setTimeout(() => {
    if (session === currentSession) nextQuestion();
  }, delay);
}

function renderFlash(area,item){
  area.innerHTML=`<div class="flashcard" id="flashcard" role="button" tabindex="0" aria-label="${t("Retourner la carte")}"><div class="flash-inner"><div class="flash-face"><span class="level-badge">${item.level}</span><span class="prompt-label">${t("Quel est ce mot ?")}</span><div class="word-large" lang="ja">${escapeHtml(item.word)}</div><span class="tap-hint">${t("Toucher la carte pour révéler")}</span></div><div class="flash-face flash-back"><span class="level-badge dark">${item.level}</span><div class="reading"><span lang="ja">${escapeHtml(item.reading)}</span> · ${escapeHtml(item.romaji)}</div><div class="meaning">${escapeHtml(cardText(item, "meaning"))}</div>${item.kanji ? `<p class="detail">${t("Kanji :")} <span lang="ja">${escapeHtml(item.kanji)}</span>${item.clue ? ` — ${escapeHtml(cardText(item, "clue"))}` : ""}</p>` : ""}${usageExample(item)}<span class="tap-hint">${t("Évalue ta réponse")}</span></div></div></div><div class="rate-row" id="rateRow" hidden>${audioButton(item.reading, t("Réécouter le mot"))}<button class="again" data-known="false">${t("À revoir")}</button><button class="know" data-known="true">${t("Je savais")}</button></div>`;
  const card=document.querySelector('#flashcard'),row=document.querySelector('#rateRow');
  const reveal=()=>{
    if (card.classList.contains('revealed')) return;
    card.classList.add('revealed');
    row.hidden=false;
    playCardAudio(item);
  };
  card.addEventListener('click',e=>{if(!e.target.closest('[data-speak]'))reveal();});
  card.addEventListener('keydown',e=>{if(e.target===card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();reveal();}});
  row.querySelectorAll('[data-known]').forEach(b=>b.addEventListener('click',()=>{if(session.answered)return;session.answered=true;record(item,b.dataset.known==='true');advanceAfter(350);}));
}

function record(item,ok){
  stats.total++; if(ok){stats.correct++;session.score++;}
  stats.mastered[progressKey(item)]=stats.mastered[progressKey(item)]||{seen:0,correct:0};
  const progress=stats.mastered[progressKey(item)];
  progress.seen++;if(ok)progress.correct++;
  progress.intervalDays=ok?Math.max(1,(progress.intervalDays||0)*2):0;
  progress.lastReviewedAt=new Date().toISOString();
  progress.dueAt=new Date(Date.now()+(ok?progress.intervalDays*86400000:600000)).toISOString();
  bumpDaily();saveStats();queueCloudReview(item,ok);
}
function nextQuestion(){ if(!session)return;session.index++;session.answered=false;if(session.index>=session.cards.length)finishSession();else renderQuestion(); }

function finishSession(){
  const result={...session}; stats.sessions++;
  const today=dayKey();
  if(stats.lastDay!==today){const yesterday=new Date();yesterday.setDate(yesterday.getDate()-1);stats.streak=stats.lastDay===dayKey(yesterday)?stats.streak+1:1;stats.lastDay=today;}
  saveStats();
  const ratio=result.score/result.cards.length;
  app.innerHTML=`<section class="result"><div class="result-badge">${ratio>=.8?'🎉':ratio>=.4?'🌱':'💪'}</div><p class="eyebrow">${t("Session terminée")}</p><h1>${ratio>=.8?t("Très beau sprint !"):ratio>=.4?t("Bonne progression."):t("On recommence ?")}</h1><p class="result-score"><strong>${result.score}/${result.cards.length}</strong> ${t("réponses maîtrisées")}</p><div class="result-actions"><button class="primary" data-retry="${result.mode}">${t("Refaire une session")}</button><button class="secondary" data-go="progress">${t("Voir mes progrès")}</button><button class="secondary" data-go="home">${t("Retour à l’accueil")}</button></div></section>`;
}

function renderProgress(){
  const success=stats.total?Math.round(stats.correct/stats.total*100):0;
  const mastery=Object.entries(stats.mastered).sort((a,b)=>b[1].seen-a[1].seen).slice(0,12);
  app.innerHTML=`<section><p class="eyebrow">${t("Ton parcours")}</p><h1>${t("Progrès")}</h1><p class="hero-copy">${t("Chaque petite session compte. La révision ciblée utilise ces résultats pour choisir tes prochaines cartes.")}</p><div class="stats-grid"><div class="stat-card"><strong>${success}%</strong><span>${t("de réussite")}</span></div><div class="stat-card"><strong>${stats.sessions}</strong><span>${t("sessions")}</span></div><div class="stat-card"><strong>${stats.total}</strong><span>${t("cartes vues")}</span></div><div class="stat-card"><strong>${t("{n} j", {n:stats.streak})}</strong><span>${t("série actuelle")}</span></div></div>${mastery.length?`<button class="primary full-button" data-start="weak">${t("Travailler mes cartes faibles")}</button>`:''}<div class="section-title"><h2>${t("Kanji travaillés")}</h2><span>${mastery.length}</span></div>${mastery.length?`<div class="mastery-list">${mastery.map(([k,v])=>{const item=items.find(x=>progressKey(x)===k);return `<div class="mastery-row"><div class="mastery-kanji" lang="ja">${escapeHtml(item?.kanji || item?.word || k.replace(/^word:/, ''))}</div><div><strong>${escapeHtml(cardText(item, 'clue') || 'Kanji')}</strong><small>${t(v.seen === 1 ? "{n} révision" : "{n} révisions", {n:v.seen})} · ${item?.level||''}</small></div><span class="mastery-pct">${Math.round(v.correct/v.seen*100)}%</span></div>`;}).join('')}</div>`:`<div class="prompt-card"><div class="jp-large">始</div><p class="muted">${t("Lance ton premier quiz pour voir tes progrès ici.")}</p><button class="primary" data-start="quick">${t("Commencer")}</button></div>`}</section>`;
}

function renderLibrary(){
  app.innerHTML=`<section><p class="eyebrow">${t("{n} cartes disponibles", {n:items.length})}</p><h1>${t("Bibliothèque")}</h1><p class="hero-copy">${t("Recherche un mot, une lecture, un sens ou un kanji et écoute sa prononciation.")}</p><div class="library-tools"><input class="library-search" id="librarySearch" type="search" placeholder="${t("Ex. eau, みず, 水…")}" aria-label="${t("Rechercher dans les cartes")}"><div class="segmented library-levels">${['all', ...vocabularyLevels()].map(level=>`<button class="config-chip ${libraryLevel===level?'active':''}" data-library-level="${level}">${level==='all'?t("Tous"):level}</button>`).join('')}</div></div><div class="catalog-summary" id="catalogSummary"></div><div class="catalog-list" id="catalogList"></div>
    <button type="button" class="secondary full-button" id="vocabularyMore" hidden>${t("Afficher plus")}</button>
    <details class="kanji-sources">
      <summary>${t("Sources et classement")}</summary>
      <p>${t("Les listes N5 et N4 suivent le classement indicatif d’OpenJLPT.")}</p>
      <p><a href="https://github.com/evanclan/OpenJLPT/blob/0d1d3410bec90bd4098a7c72de820543cb4f707c/NOTICE.md">OpenJLPT</a> ·
      <a href="https://www.tanos.co.uk/jlpt/">Jonathan Waller</a> ·
      <a href="https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project">JMdict (EDRDG)</a> ·
      <a href="https://tatoeba.org/">Tatoeba</a> ·
      <a href="https://www.edrdg.org/edrdg/licence.html">EDRDG</a> ·
      <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></p>
    </details></section>`;
  const input=document.querySelector('#librarySearch');
  input.closest('.library-tools').insertAdjacentHTML('beforebegin',
    `<button type="button" class="secondary full-button" data-go="kanji">${t("Répertoire des kanjis · N5 à N1")}</button>`);
  input.value=libraryQuery;
  input.addEventListener('input',()=>{libraryQuery=input.value;renderLibraryResults();});
  renderLibraryResults();
}

function vocabularyVariants(item) {
  const alternate = (referenceByWord.get(item.word) || []).filter(form => form.reading !== item.reading);
  return alternate.map(form => `<p class="vocabulary-variant">
    <span lang="ja">${escapeHtml(form.reading)}</span> · ${form.level} ·
    ${escapeHtml(appLanguage === 'en' ? form.meaningEn : form.meaning)}
  </p>`).join('');
}

function renderLibraryResults(){
  const list=document.querySelector('#catalogList'),summary=document.querySelector('#catalogSummary');
  if(!list||!summary)return;
  const more = document.querySelector('#vocabularyMore');
  let shown = 0;
  const query=libraryQuery.trim().toLocaleLowerCase(appLanguage);
  const filtered=items.filter(item=>{
    if (!matchesVocabularyLevel(item, libraryLevel)) return false;
    if(!query)return true;
    const forms = vocabularyReadings(item).flatMap(form => [form.reading, form.romaji, cardText(form, 'meaning')]);
    return [item.kanji,item.word,cardText(item,'clue'),item.example,item.exampleReading,cardText(item,'exampleMeaning'),...forms].some(value=>(value||'').toLocaleLowerCase(appLanguage).includes(query));
  }).map(item => vocabularyForLevel(item, libraryLevel));
  summary.textContent = t(filtered.length === 1 ? "{n} carte" : "{n} cartes", {n:filtered.length});
  list.replaceChildren();
  function showMore() {
    const page = filtered.slice(shown, shown + 40);
    list.insertAdjacentHTML('beforeend', page.map(item => {
    const progress=stats.mastered[progressKey(item)],success=progress?.seen?Math.round(progress.correct/progress.seen*100):null;
    return `<article class="catalog-card"><div class="catalog-kanji" lang="ja">${escapeHtml(item.kanji || '仮名')}</div><div class="catalog-copy"><div><strong lang="ja">${escapeHtml(item.word)}</strong><span><span lang="ja">${escapeHtml(item.reading)}</span> · ${escapeHtml(item.romaji)}</span></div><p>${escapeHtml(cardText(item, "meaning"))}</p><small>${item.level}${success===null?` · ${t('Nouvelle')}`:` · ${success}% · ${t(progress.seen === 1 ? "{n} vue" : "{n} vues", {n:progress.seen})}`}</small></div><button class="catalog-sound" data-speak="${escapeAttribute(item.reading)}" aria-label="${t("Écouter")} ${escapeAttribute(item.word)}">♪</button>${vocabularyVariants(item)}${usageExample(item, true)}</article>`;
    }).join(''));
    shown += page.length;
    more.hidden = shown >= filtered.length;
  }
  if (!filtered.length) list.innerHTML = `<div class="empty-library"><strong>${t("Aucune carte trouvée")}</strong><p>${t("Essaie un autre mot ou change de niveau.")}</p></div>`;
  more.onclick = showMore;
  showMore();
}

document.addEventListener('change', event => {
  if (event.target.id === 'appLanguage') {
    setAppLanguage(event.target.value);
    updateCloudIndicator();
    renderHome();
    document.querySelector('#appLanguage').focus({ preventScroll: true });
    return;
  }
  if (event.target.id !== 'automaticAudio') return;
  automaticAudio = event.target.checked;
  localStorage.setItem('kanjiSprintAudio', JSON.stringify({ enabled: automaticAudio }));
});

document.addEventListener('click',e=>{
  const speaker=e.target.closest('[data-speak]'); if(speaker){e.stopPropagation();speakJapanese(speaker.dataset.speak);return;}
  const level=e.target.closest('[data-level]'); if(level){preferences.level=level.dataset.level;savePreferences();renderHome();return;}
  const length=e.target.closest('[data-length]'); if(length){preferences.length=Number(length.dataset.length);savePreferences();renderHome();return;}
  const goal=e.target.closest('[data-goal]');if(goal){preferences.dailyGoal=Number(goal.dataset.goal);savePreferences();renderHome();return;}
  const libraryFilter=e.target.closest('[data-library-level]');if(libraryFilter){libraryLevel=libraryFilter.dataset.libraryLevel;renderLibrary();return;}
  const goButton=e.target.closest('[data-go]'); if(goButton){go(goButton.dataset.go);return;}
  const start=e.target.closest('[data-start]'); if(start){go(start.dataset.start);return;}
  const retry=e.target.closest('[data-retry]'); if(retry){startQuiz(retry.dataset.retry);}
  const sync=e.target.closest('[data-sync-now]');if(sync){synchronizeUser();return;}
  const signout=e.target.closest('[data-signout]');if(signout&&supabase){supabase.auth.signOut();return;}
});

window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;installButton.hidden=false;});
installButton.addEventListener('click',async()=>{if(!installPrompt)return;await installPrompt.prompt();installPrompt=null;installButton.hidden=true;});
window.addEventListener('appinstalled',()=>{installPrompt=null;installButton.hidden=true;});
window.addEventListener('online',()=>{loadCloudCatalog().then(flushReviewQueue);schedulePreferenceSync();});
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{}));
translateChrome();updateStreak();renderHome();initializeCloud();
