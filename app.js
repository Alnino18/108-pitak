(function(){
"use strict";

/* ===== CONSTANTS ===== */
var DEFAULT_PLAYERS = [
  {id:"p1", name:"Ахмад",       initials:"АХ", avatar:null},
  {id:"p2", name:"Абдурахмон",  initials:"АБ", avatar:null},
  {id:"p3", name:"Бахтиер",     initials:"БХ", avatar:null},
  {id:"p4", name:"Бобир",       initials:"БО", avatar:null},
  {id:"p5", name:"Дилмурод",    initials:"ДИ", avatar:null},
  {id:"p6", name:"Мухаммаджон", initials:"МУ", avatar:null},
  {id:"p7", name:"Кобил",       initials:"КО", avatar:null},
  {id:"p8", name:"Холмурод",    initials:"ХО", avatar:null}
];

var LIMIT = 108;
var RESET_AT = 107;

/* Backwards-compatible localStorage keys */
var STORAGE = "qarta108v3-state";
var STATS_STORAGE = "qarta108v3-globalstats";
var ARCHIVE_STORAGE = "qarta108v3-archive";
var LANG_STORAGE = "qarta108-lang";
var THEME_STORAGE = "qarta108-theme";
var WAKELOCK_STORAGE = "qarta108-wakelock";
var TIP_STORAGE = "qarta108-tip-v3-dismissed";

var CHART_COLORS = [
  "#f5c842","#ef4444","#10b981","#3b82f6","#a855f7",
  "#f97316","#ec4899","#06b6d4","#84cc16","#fb7185"
];

var AVATAR_OPTIONS = [
  "😀","😎","🤠","🥳","🧔","👨‍🦱","👩‍🦱","👳","🧕","👴",
  "👵","🤓","😼","🦁","🐯","🐺","🦊","🐻","🐸","🐵",
  "🦅","🐉","🃏","👑","🔥","⚡","🎯","🍀","🎲","☕"
];

var QUICK_CHIPS = [
  { label: "0",   val: "0",     cls: "qchip-zero" },
  { label: "−20", val: "-20",   cls: "qchip-neg" },
  { label: "+5",  val: "+5",    cls: "" },
  { label: "+10", val: "+10",   cls: "" },
  { label: "+15", val: "+15",   cls: "" },
  { label: "+20", val: "+20",   cls: "" },
  { label: "+25", val: "+25",   cls: "" },
  { label: "⌫",   val: "clear", cls: "qchip-clear" }
];

/* ===== I18N (4 Languages — Exact Key Parity) ===== */
var I18N = {
  uz: {
    brandSub: "Akopchila",
    wakelockTitle: "Ekranni o'chirmaslik",
    themeTitle: "Mavzu",
    rulesTitle: "Qoidalar",
    settingsTitle: "Sozlamalar",
    statsTitle: "Statistika",
    leaderboardTitle: "Umumiy reyting",
    archiveTitle: "O'yinlar tarixi",
    chartTitle: "Ballar grafigi",
    settingsModalTitle: "Sozlamalar",
    avatarPickerTitle: "Avatar tanlash",
    navChart: "Grafik",
    navRank: "Reyting",
    navStats: "Statistika",
    navArchive: "Arxiv",
    voiceInputLabel: "Ovoz",
    voiceListening: "Tinglanmoqda...",
    shareBtn: "Ulashish",
    sortRank: "O'rin",
    sortSeat: "Davra",
    languageLabel: "Til",
    soundLabel: "Ovoz va Tebranish",
    wakelockLabel: "Ekranni o'chirmaslik",
    editNamesLabel: "O'yinchilar va davra tartibi",
    newPlayerPlaceholder: "Yangi o'yinchi...",
    addBtn: "Qo'shish",
    saveBtn: "Saqlash",
    backupLabel: "Zaxira nusxa (JSON)",
    exportBtn: "Eksport",
    importBtn: "Import",
    settingsWarning: "O'yin boshlangan! O'yinchilarni o'chirish uchun avval \"Yangi o'yin\" tugmasini bosing.",
    sectionPlayers: "O'yinchilar",
    sectionBlocked: "Kelmagan o'yinchilar",
    emptyAllOut: "Barcha o'yinchilar chiqib ketdi yoki bloklangan.",
    emptyAllOutSub: "Yangi o'yin boshlang.",
    winnerLabel: "G'olib!",
    gameOverLabel: "O'yin tugadi",
    allOutLabel: "Barcha o'yinchilar chiqib ketdi",
    finishNewGameBtn: "Saqlash va yangi o'yin",
    chipOut: "Chiqdi",
    chipBlocked: "Kelmadi",
    hintBlock: "Kelmadi",
    hintReturn: "Qayt",
    tapAvatarToReturn: "Qaytarish uchun avatarni bosing",
    saveRoundBtn: "{n}-davrni saqlash",
    undoBtn: "Bekor qilish",
    newGameBtn: "Yangi o'yin",
    confirmResetText: "Joriy o'yin arxivga saqlanib, yangisi boshlansinmi?",
    yesBtn: "Ha",
    noBtn: "Yo'q",
    roundHistory: "Davr tarixi ({n})",
    resetNote: "↺ — 107 ball → 0 · 🔄 — qayta kirish · 💀 — chiqdi",
    roundLabel: "{n}-davr",
    activeCount: "{a}/{t} faol",
    editRoundTitle: "{n}-davrni tahrirlash",
    cantDeleteDuringGame: "O'yin vaqtida o'chirib bo'lmaydi",
    dealerLabel: "Diller",
    toReset: "107: +{n}",
    reentryBtn: "Qayta kirish (+{n})",
    reentryConfirm: "{name} {score} ball bilan o'yinga qayta kirsinmi?",
    reentryChip: "Qayta ×{n}",
    draftEntered: "Kiritildi: {done}/{total}",
    draftClear: "Tozalash",
    footerLine1: "108 yoki undan ko'p ochko yig'gan o'yinchi o'yindan chiqadi.",
    footerLine2: "Aynan 107 ball bo'lsa — ball 0 ga tushadi.",
    footerLine3: "Natijalar qurilmada saqlanadi.",
    installIOS: "Bosh ekranga qo'shish: Ulashish → \"Bosh ekranga qo'shish\"",
    installAndroid: "Ilovani telefonga o'rnatib oflayn ishlating",
    installBtn: "O'rnatish",
    toastReturned: "{name} o'yinga qaytarildi!",
    toastBlocked: "{name} kelmadi deb belgilandi",
    toastEliminated: "{names} o'yindan chiqdi!",
    toastReset: "{names} 107 → 0 ga tushdi!",
    toastReentry: "{name} {score} ball bilan qayta kirdi!",
    toastUndone: "Oxirgi davr bekor qilindi",
    toastNewGame: "Yangi o'yin boshlandi!",
    toastRoundUpdated: "{n}-davr yangilandi!",
    toastStatsCleared: "Statistika tozalandi",
    toastArchiveCleared: "Tarix tozalandi",
    toastNoVoiceSupport: "Brauzeringiz ovozli kiritishni qo'llab-quvvatlamaydi",
    toastNotUnderstood: "Tushunilmadi: \"{text}\"",
    toastPlayerInactive: "{name} faol emas",
    toastMicDenied: "Mikrofonga ruxsat berilmagan",
    toastDangerZone: "{name} xavfli hududda! ({total}/108)",
    toastLangChanged: "Til o'zgartirildi",
    toastEnterAtLeastOne: "Kamida bitta o'yinchiga ball kiriting!",
    toastCopied: "Natija nusxalandi!",
    toastCopyFailed: "Nusxalab bo'lmadi",
    toastWakeLockOn: "Ekran o'chmaydi",
    toastWakeLockOff: "Ekran qulfi o'chirildi",
    toastWakeLockUnsupported: "Brauzer Wake Lock ni qo'llab-quvvatlamaydi",
    toastBackupExported: "Zaxira nusxa yuklab olindi",
    toastBackupImported: "Zaxira nusxa tiklandi!",
    toastBackupInvalid: "Fayl formati noto'g'ri",
    toastMinPlayers: "Kamida 2 o'yinchi qolishi kerak",
    statsWins: "G'alabalar (Top 5)",
    statsResets: "107 → 0 tushishlar",
    statsOuts: "O'yindan chiqqanlar",
    noData: "Ma'lumot yo'q",
    clearStats: "Statistikani tozalash",
    clearStatsConfirm: "Barcha statistika butunlay o'chiriladi. Ishonchingiz komilmi?",
    lbEmpty: "Hali hech qanday o'yin yakunlanmagan.",
    lbEmptySub: "Reyting uchun kamida bitta o'yinni yakunlang.",
    lbGames: "o'yin",
    lbWins: "g'alaba",
    lbWinRate: "win-rate",
    lbAvg: "o'rtacha",
    archiveEmpty: "Hali arxivlangan o'yin yo'q.",
    archiveEmptySub: "\"Yangi o'yin\" boshlaganingizda joriy o'yin shu yerga saqlanadi.",
    archiveClear: "Barcha tarixni tozalash",
    archiveClearConfirm: "Barcha o'yinlar tarixini o'chirishga ishonchingiz komilmi?",
    archiveNotFinished: "Yakunlanmagan",
    archiveFinalResult: "Yakuniy natija:",
    archivePlayersCount: "{n} o'yinchi",
    archiveRoundsCount: "{n} davr",
    chartEmpty: "Hali davrlar kiritilmagan.",
    chartEmptySub: "Grafik ko'rish uchun kamida bitta davr kiriting.",
    chartHint: "O'yinchini bosib uning chizig'ini ajratib ko'ring",
    shareTitle: "PITAK 108 — Hisob",
    shareRound: "Davr",
    shareLeader: "Peshqadam",
    shareWinner: "G'olib",
    rulesIntro: "108 (Pitak / Akopchila) — eng kam ball saqlab qolishga asoslangan o'yin. Oxirgi qolgan o'yinchi g'olib!",
    rule1Title: "108+ ball — Chiqish",
    rule1Desc: "Umumiy balli 108 yoki undan oshgan o'yinchi o'yindan chiqadi.",
    rule2Title: "Aynan 107 ball — 0 ga tushish",
    rule2Desc: "Ball aynan 107 ga teng bo'lsa, ball avtomatik 0 ga tushadi! Kartochkada «107: +X» qancha qolganini ko'rsatadi.",
    rule3Title: "Dama (−20) va minus ball",
    rule3Desc: "± tugmasi yoki tezkor tugmalardagi «−20» orqali manfiy ball kiritish mumkin.",
    rule4Title: "Diller (Karta tarqatuvchi)",
    rule4Desc: "Hozirgi eng ko'p ballga ega faol o'yinchi avtomatik Diller bo'ladi.",
    rule5Title: "Qayta kirish",
    rule5Desc: "Chiqib ketgan o'yinchi kamida 2 ta faol o'yinchi qolganida eng yuqori faol ball bilan qaytishi mumkin.",
    rule6Title: "Kelmadi (Bloklash)",
    rule6Desc: "Vaqtincha o'ynamayotgan o'yinchini chiqarish/qaytarish uchun uning avatariga bosing.",
    unknownPlayer: "Noma'lum",
    unnamedPlayer: "Nomsiz",
    moveUpTitle: "Yuqoriga",
    moveDownTitle: "Pastga",
    deleteTitle: "O'chirish",
    previewReset: "→ 107 ↺ 0!",
    previewOut: "→ {n} 💀",
    previewDanger: "→ {n} ⚠️",
    previewOk: "→ {n}",
    pointsShort: "ball"
  },
  uz_cyrl: {
    brandSub: "Акопчила",
    wakelockTitle: "Экранни ўчирмаслик",
    themeTitle: "Мавзу",
    rulesTitle: "Қоидалар",
    settingsTitle: "Созламалар",
    statsTitle: "Статистика",
    leaderboardTitle: "Умумий рейтинг",
    archiveTitle: "Ўйинлар тарихи",
    chartTitle: "Баллар графиги",
    settingsModalTitle: "Созламалар",
    avatarPickerTitle: "Аватар танлаш",
    navChart: "График",
    navRank: "Рейтинг",
    navStats: "Статистика",
    navArchive: "Архив",
    voiceInputLabel: "Овоз",
    voiceListening: "Тингланмоқда...",
    shareBtn: "Улашиш",
    sortRank: "Ўрин",
    sortSeat: "Давра",
    languageLabel: "Тил",
    soundLabel: "Овоз ва Тебраниш",
    wakelockLabel: "Экранни ўчирмаслик",
    editNamesLabel: "Ўйинчилар ва давра тартиби",
    newPlayerPlaceholder: "Янги ўйинчи...",
    addBtn: "Қўшиш",
    saveBtn: "Сақлаш",
    backupLabel: "Захира нусха (JSON)",
    exportBtn: "Экспорт",
    importBtn: "Импорт",
    settingsWarning: "Ўйин бошланган! Ўйинчиларни ўчириш учун аввал \"Янги ўйин\" тугмасини босинг.",
    sectionPlayers: "Ўйинчилар",
    sectionBlocked: "Келмаган ўйинчилар",
    emptyAllOut: "Барча ўйинчилар чиқиб кетди ёки блокланган.",
    emptyAllOutSub: "Янги ўйин бошланг.",
    winnerLabel: "Ғолиб!",
    gameOverLabel: "Ўйин тугади",
    allOutLabel: "Барча ўйинчилар чиқиб кетди",
    finishNewGameBtn: "Сақлаш ва янги ўйин",
    chipOut: "Чиқди",
    chipBlocked: "Келмади",
    hintBlock: "Келмади",
    hintReturn: "Қайт",
    tapAvatarToReturn: "Қайтариш учун аватарини босинг",
    saveRoundBtn: "{n}-даврни сақлаш",
    undoBtn: "Бекор қилиш",
    newGameBtn: "Янги ўйин",
    confirmResetText: "Жорий ўйин архивга сақланиб, янгиси бошлансинми?",
    yesBtn: "Ҳа",
    noBtn: "Йўқ",
    roundHistory: "Давр тарихи ({n})",
    resetNote: "↺ — 107 балл → 0 · 🔄 — қайта кириш · 💀 — чиқди",
    roundLabel: "{n}-давр",
    activeCount: "{a}/{t} фаол",
    editRoundTitle: "{n}-даврни таҳрирлаш",
    cantDeleteDuringGame: "Ўйин вақтида ўчириб бўлмайди",
    dealerLabel: "Диллер",
    toReset: "107: +{n}",
    reentryBtn: "Қайта кириш (+{n})",
    reentryConfirm: "{name} {score} балл билан ўйинга қайта кирсинми?",
    reentryChip: "Қайта ×{n}",
    draftEntered: "Киритилди: {done}/{total}",
    draftClear: "Тозалаш",
    footerLine1: "108 ёки ундан кўп очко йиғган ўйинчи ўйиндан чиқади.",
    footerLine2: "Айнан 107 балл бўлса — балл 0 га тушади.",
    footerLine3: "Натижалар қурилмада сақланади.",
    installIOS: "Бош экранга қўшиш: Улашиш → \"Бош экранга қўшиш\"",
    installAndroid: "Иловани телефонга ўрнатиб офлайн ишлатинг",
    installBtn: "Ўрнатиш",
    toastReturned: "{name} ўйинга қайтарилди!",
    toastBlocked: "{name} келмади деб белгиланди",
    toastEliminated: "{names} ўйиндан чиқди!",
    toastReset: "{names} 107 → 0 га тушди!",
    toastReentry: "{name} {score} балл билан қайта кирди!",
    toastUndone: "Охирги давр бекор қилинди",
    toastNewGame: "Янги ўйин бошланди!",
    toastRoundUpdated: "{n}-давр янгиланди!",
    toastStatsCleared: "Статистика тозаланди",
    toastArchiveCleared: "Тарих тозаланди",
    toastNoVoiceSupport: "Браузерингиз овозли киритишни қўллаб-қувватламайди",
    toastNotUnderstood: "Тушунилмади: \"{text}\"",
    toastPlayerInactive: "{name} фаол эмас",
    toastMicDenied: "Микрофонга рухсат берилмаган",
    toastDangerZone: "{name} хавфли ҳудудда! ({total}/108)",
    toastLangChanged: "Тил ўзгартирилди",
    toastEnterAtLeastOne: "Камида битта ўйинчига балл киритинг!",
    toastCopied: "Натижа нусхаланди!",
    toastCopyFailed: "Нусхалаб бўлмади",
    toastWakeLockOn: "Экран ўчмайди",
    toastWakeLockOff: "Экран қулфи ўчирилди",
    toastWakeLockUnsupported: "Браузер Wake Lock ни қўллаб-қувватламайди",
    toastBackupExported: "Захира нусха юклаб олинди",
    toastBackupImported: "Захира нусха тикланди!",
    toastBackupInvalid: "Файл формати нотўғри",
    toastMinPlayers: "Камида 2 ўйинчи қолиши керак",
    statsWins: "Ғалабалар (Топ 5)",
    statsResets: "107 → 0 тушишлар",
    statsOuts: "Ўйиндан чиққанлар",
    noData: "Маълумот йўқ",
    clearStats: "Статистикани тозалаш",
    clearStatsConfirm: "Барча статистика бутунлай ўчирилади. Ишончингиз комилми?",
    lbEmpty: "Ҳали ҳеч қандай ўйин якунланмаган.",
    lbEmptySub: "Рейтинг учун камида битта ўйинни якунланг.",
    lbGames: "ўйин",
    lbWins: "ғалаба",
    lbWinRate: "win-rate",
    lbAvg: "ўртача",
    archiveEmpty: "Ҳали архивланган ўйин йўқ.",
    archiveEmptySub: "\"Янги ўйин\" бошлаганингизда жорий ўйин шу ерга сақланади.",
    archiveClear: "Барча тарихни тозалаш",
    archiveClearConfirm: "Барча ўйинлар тарихини ўчиришга ишончингиз комилми?",
    archiveNotFinished: "Якунланмаган",
    archiveFinalResult: "Якуний натижа:",
    archivePlayersCount: "{n} ўйинчи",
    archiveRoundsCount: "{n} давр",
    chartEmpty: "Ҳали даврлар киритилмаган.",
    chartEmptySub: "График кўриш учун камида битта давр киритинг.",
    chartHint: "Ўйинчини босиб унинг чизиғини ажратиб кўринг",
    shareTitle: "PITAK 108 — Ҳисоб",
    shareRound: "Давр",
    shareLeader: "Пешқадам",
    shareWinner: "Ғолиб",
    rulesIntro: "108 (Питак / Акопчила) — энг кам балл сақлаб қолишга асосланган ўйин. Охирги қолган ўйинчи ғолиб!",
    rule1Title: "108+ балл — Чиқиш",
    rule1Desc: "Умумий балли 108 ёки ундан ошган ўйинчи ўйиндан чиқади.",
    rule2Title: "Айнан 107 балл — 0 га тушиш",
    rule2Desc: "Балл айнан 107 га тенг бўлса, балл автоматик 0 га тушади! Карточкада «107: +X» қанча қолганини кўрсатади.",
    rule3Title: "Дама (−20) ва минус балл",
    rule3Desc: "± тугмаси ёки тезкор тугмалардаги «−20» орқали манфий балл киритиш мумкин.",
    rule4Title: "Диллер (Карта тарқатувчи)",
    rule4Desc: "Ҳозирги энг кўп баллга эга фаол ўйинчи автоматик Диллер бўлади.",
    rule5Title: "Қайта кириш",
    rule5Desc: "Чиқиб кетган ўйинчи камида 2 та фаол ўйинчи қолганида энг юқори фаол балл билан қайтиши мумкин.",
    rule6Title: "Келмади (Блоклаш)",
    rule6Desc: "Вақтинча ўйнамаётган ўйинчини чиқариш/қайтариш учун унинг аватарига босинг.",
    unknownPlayer: "Номаълум",
    unnamedPlayer: "Номсиз",
    moveUpTitle: "Юқорига",
    moveDownTitle: "Пастга",
    deleteTitle: "Ўчириш",
    previewReset: "→ 107 ↺ 0!",
    previewOut: "→ {n} 💀",
    previewDanger: "→ {n} ⚠️",
    previewOk: "→ {n}",
    pointsShort: "балл"
  },
  ru: {
    brandSub: "Акопчила",
    wakelockTitle: "Не гасить экран",
    themeTitle: "Тема",
    rulesTitle: "Правила",
    settingsTitle: "Настройки",
    statsTitle: "Статистика",
    leaderboardTitle: "Общий рейтинг",
    archiveTitle: "История игр",
    chartTitle: "График баллов",
    settingsModalTitle: "Настройки",
    avatarPickerTitle: "Выбор аватара",
    navChart: "График",
    navRank: "Рейтинг",
    navStats: "Статистика",
    navArchive: "Архив",
    voiceInputLabel: "Голос",
    voiceListening: "Слушаю...",
    shareBtn: "Поделиться",
    sortRank: "Место",
    sortSeat: "Стол",
    languageLabel: "Язык",
    soundLabel: "Звук и вибрация",
    wakelockLabel: "Не гасить экран",
    editNamesLabel: "Игроки и порядок за столом",
    newPlayerPlaceholder: "Новый игрок...",
    addBtn: "Добавить",
    saveBtn: "Сохранить",
    backupLabel: "Резервная копия (JSON)",
    exportBtn: "Экспорт",
    importBtn: "Импорт",
    settingsWarning: "Игра началась! Чтобы удалить игрока, сначала нажмите \"Новая игра\".",
    sectionPlayers: "Игроки",
    sectionBlocked: "Отсутствующие игроки",
    emptyAllOut: "Все игроки выбыли или заблокированы.",
    emptyAllOutSub: "Начните новую игру.",
    winnerLabel: "Победитель!",
    gameOverLabel: "Игра окончена",
    allOutLabel: "Все игроки выбыли",
    finishNewGameBtn: "Сохранить и новая игра",
    chipOut: "Выбыл",
    chipBlocked: "Нет",
    hintBlock: "Нет",
    hintReturn: "Вернуть",
    tapAvatarToReturn: "Нажмите на аватар, чтобы вернуть",
    saveRoundBtn: "Сохранить раунд {n}",
    undoBtn: "Отменить",
    newGameBtn: "Новая игра",
    confirmResetText: "Сохранить текущую игру в архив и начать новую?",
    yesBtn: "Да",
    noBtn: "Нет",
    roundHistory: "История раундов ({n})",
    resetNote: "↺ — 107 → 0 · 🔄 — возврат · 💀 — выбыл",
    roundLabel: "Раунд {n}",
    activeCount: "{a}/{t} в игре",
    editRoundTitle: "Редактировать раунд {n}",
    cantDeleteDuringGame: "Нельзя удалить во время игры",
    dealerLabel: "Дилер",
    toReset: "107: +{n}",
    reentryBtn: "Вернуться (+{n})",
    reentryConfirm: "Вернуть игрока {name} со счётом {score}?",
    reentryChip: "Возврат ×{n}",
    draftEntered: "Введено: {done}/{total}",
    draftClear: "Очистить",
    footerLine1: "Набравший 108 или больше очков выбывает из игры.",
    footerLine2: "Ровно 107 очков — счёт сбрасывается до 0.",
    footerLine3: "Результаты сохраняются на устройстве.",
    installIOS: "На экран «Домой»: Поделиться → «На экран Домой»",
    installAndroid: "Установите приложение для офлайн-работы",
    installBtn: "Установить",
    toastReturned: "{name} вернулся в игру!",
    toastBlocked: "{name} отмечен как отсутствующий",
    toastEliminated: "{names} выбыл из игры!",
    toastReset: "{names} сброшен(ы) 107 → 0!",
    toastReentry: "{name} вернулся со счётом {score}!",
    toastUndone: "Последний раунд отменён",
    toastNewGame: "Новая игра началась!",
    toastRoundUpdated: "Раунд {n} обновлён!",
    toastStatsCleared: "Статистика очищена",
    toastArchiveCleared: "История очищена",
    toastNoVoiceSupport: "Ваш браузер не поддерживает голосовой ввод",
    toastNotUnderstood: "Не распознано: \"{text}\"",
    toastPlayerInactive: "{name} не активен",
    toastMicDenied: "Доступ к микрофону запрещён",
    toastDangerZone: "{name} в опасной зоне! ({total}/108)",
    toastLangChanged: "Язык изменён",
    toastEnterAtLeastOne: "Введите баллы хотя бы для одного игрока!",
    toastCopied: "Результат скопирован!",
    toastCopyFailed: "Не удалось скопировать",
    toastWakeLockOn: "Экран не будет гаснуть",
    toastWakeLockOff: "Блокировка экрана включена",
    toastWakeLockUnsupported: "Браузер не поддерживает Wake Lock",
    toastBackupExported: "Резервная копия скачана",
    toastBackupImported: "Резервная копия восстановлена!",
    toastBackupInvalid: "Неверный формат файла",
    toastMinPlayers: "Должно остаться минимум 2 игрока",
    statsWins: "Победы (Топ 5)",
    statsResets: "Сбросы 107 → 0",
    statsOuts: "Выбывшие",
    noData: "Нет данных",
    clearStats: "Очистить статистику",
    clearStatsConfirm: "Вся статистика будет удалена навсегда. Вы уверены?",
    lbEmpty: "Пока ни одна игра не завершена.",
    lbEmptySub: "Завершите хотя бы одну игру, чтобы увидеть рейтинг.",
    lbGames: "игр",
    lbWins: "побед",
    lbWinRate: "win-rate",
    lbAvg: "средний",
    archiveEmpty: "Пока нет архивированных игр.",
    archiveEmptySub: "Текущая игра сохранится здесь при старте «Новой игры».",
    archiveClear: "Очистить всю историю",
    archiveClearConfirm: "Удалить всю историю игр?",
    archiveNotFinished: "Не завершено",
    archiveFinalResult: "Итоговый результат:",
    archivePlayersCount: "{n} игроков",
    archiveRoundsCount: "{n} раундов",
    chartEmpty: "Раунды ещё не введены.",
    chartEmptySub: "Введите хотя бы один раунд, чтобы увидеть график.",
    chartHint: "Нажмите на игрока, чтобы выделить его линию",
    shareTitle: "PITAK 108 — Счёт",
    shareRound: "Раунд",
    shareLeader: "Лидер",
    shareWinner: "Победитель",
    rulesIntro: "108 (Питак / Акопчила) — цель набрать меньше 108 очков. Последний оставшийся побеждает!",
    rule1Title: "108+ очков — Выбывание",
    rule1Desc: "Игрок, набравший 108 или больше, выбывает из игры.",
    rule2Title: "Ровно 107 — Сброс до 0",
    rule2Desc: "При ровно 107 очках счёт сбрасывается до 0! На карточке видно «107: +X».",
    rule3Title: "Дама (−20) и минус",
    rule3Desc: "Кнопка ± или чип «−20» позволяют удобно вводить отрицательные очки.",
    rule4Title: "Дилер (Раздающий)",
    rule4Desc: "Активный игрок с наибольшим счётом автоматически становится Дилером.",
    rule5Title: "Повторный вход",
    rule5Desc: "Выбывший может вернуться с максимальным текущим счётом, пока в игре ≥ 2 участников.",
    rule6Title: "Отсутствует (Блок)",
    rule6Desc: "Нажмите на аватар игрока, чтобы временно поставить его на паузу или вернуть.",
    unknownPlayer: "Неизвестный",
    unnamedPlayer: "Без имени",
    moveUpTitle: "Вверх",
    moveDownTitle: "Вниз",
    deleteTitle: "Удалить",
    previewReset: "→ 107 ↺ 0!",
    previewOut: "→ {n} 💀",
    previewDanger: "→ {n} ⚠️",
    previewOk: "→ {n}",
    pointsShort: "очк."
  },
  en: {
    brandSub: "Akopchila",
    wakelockTitle: "Keep screen awake",
    themeTitle: "Theme",
    rulesTitle: "Rules",
    settingsTitle: "Settings",
    statsTitle: "Stats",
    leaderboardTitle: "Leaderboard",
    archiveTitle: "Game history",
    chartTitle: "Score chart",
    settingsModalTitle: "Settings",
    avatarPickerTitle: "Choose avatar",
    navChart: "Chart",
    navRank: "Rank",
    navStats: "Stats",
    navArchive: "Archive",
    voiceInputLabel: "Voice",
    voiceListening: "Listening...",
    shareBtn: "Share",
    sortRank: "Rank",
    sortSeat: "Table",
    languageLabel: "Language",
    soundLabel: "Sound & Haptics",
    wakelockLabel: "Keep screen awake",
    editNamesLabel: "Players & seating order",
    newPlayerPlaceholder: "New player...",
    addBtn: "Add",
    saveBtn: "Save",
    backupLabel: "Backup (JSON)",
    exportBtn: "Export",
    importBtn: "Import",
    settingsWarning: "Game in progress! Start a \"New game\" before deleting players.",
    sectionPlayers: "Players",
    sectionBlocked: "Absent players",
    emptyAllOut: "All players are out or absent.",
    emptyAllOutSub: "Start a new game.",
    winnerLabel: "Winner!",
    gameOverLabel: "Game over",
    allOutLabel: "All players are out",
    finishNewGameBtn: "Save & new game",
    chipOut: "Out",
    chipBlocked: "Away",
    hintBlock: "Away",
    hintReturn: "Back",
    tapAvatarToReturn: "Tap the avatar to bring them back",
    saveRoundBtn: "Save round {n}",
    undoBtn: "Undo",
    newGameBtn: "New game",
    confirmResetText: "Archive this game and start a new one?",
    yesBtn: "Yes",
    noBtn: "No",
    roundHistory: "Round history ({n})",
    resetNote: "↺ — 107 → 0 · 🔄 — re-entry · 💀 — out",
    roundLabel: "Round {n}",
    activeCount: "{a}/{t} active",
    editRoundTitle: "Edit round {n}",
    cantDeleteDuringGame: "Can't delete during a game",
    dealerLabel: "Dealer",
    toReset: "107: +{n}",
    reentryBtn: "Re-enter (+{n})",
    reentryConfirm: "Bring {name} back in with {score} points?",
    reentryChip: "Re-in ×{n}",
    draftEntered: "Entered: {done}/{total}",
    draftClear: "Clear",
    footerLine1: "Players reaching 108 or more points are eliminated.",
    footerLine2: "Hitting exactly 107 resets the score to 0.",
    footerLine3: "Results are saved on this device.",
    installIOS: "Add to Home Screen: Share → \"Add to Home Screen\"",
    installAndroid: "Install for fast offline play",
    installBtn: "Install",
    toastReturned: "{name} is back in the game!",
    toastBlocked: "{name} marked as absent",
    toastEliminated: "{names} is out!",
    toastReset: "{names} hit 107 → 0!",
    toastReentry: "{name} re-entered at {score}!",
    toastUndone: "Last round undone",
    toastNewGame: "New game started!",
    toastRoundUpdated: "Round {n} updated!",
    toastStatsCleared: "Stats cleared",
    toastArchiveCleared: "History cleared",
    toastNoVoiceSupport: "Your browser doesn't support voice input",
    toastNotUnderstood: "Not understood: \"{text}\"",
    toastPlayerInactive: "{name} is not active",
    toastMicDenied: "Microphone access denied",
    toastDangerZone: "{name} is in the danger zone! ({total}/108)",
    toastLangChanged: "Language changed",
    toastEnterAtLeastOne: "Enter a score for at least one player!",
    toastCopied: "Scoreboard copied!",
    toastCopyFailed: "Could not copy",
    toastWakeLockOn: "Screen will stay awake",
    toastWakeLockOff: "Screen wake lock off",
    toastWakeLockUnsupported: "Wake Lock not supported",
    toastBackupExported: "Backup downloaded",
    toastBackupImported: "Backup restored!",
    toastBackupInvalid: "Invalid backup file",
    toastMinPlayers: "At least 2 players required",
    statsWins: "Wins (Top 5)",
    statsResets: "107 → 0 resets",
    statsOuts: "Eliminations",
    noData: "No data",
    clearStats: "Clear stats",
    clearStatsConfirm: "All stats will be permanently deleted. Are you sure?",
    lbEmpty: "No games finished yet.",
    lbEmptySub: "Finish at least one game to build the leaderboard.",
    lbGames: "games",
    lbWins: "wins",
    lbWinRate: "win-rate",
    lbAvg: "avg",
    archiveEmpty: "No archived games yet.",
    archiveEmptySub: "Your current game is saved here when starting a \"New game\".",
    archiveClear: "Clear all history",
    archiveClearConfirm: "Are you sure you want to delete all game history?",
    archiveNotFinished: "Unfinished",
    archiveFinalResult: "Final result:",
    archivePlayersCount: "{n} players",
    archiveRoundsCount: "{n} rounds",
    chartEmpty: "No rounds entered yet.",
    chartEmptySub: "Enter at least one round to see the chart.",
    chartHint: "Tap a player to highlight their line",
    shareTitle: "PITAK 108 — Scoreboard",
    shareRound: "Round",
    shareLeader: "Leader",
    shareWinner: "Winner",
    rulesIntro: "108 (Pitak / Akopchila) is a last-player-standing card game. Stay under 108 to win!",
    rule1Title: "108+ points — Eliminated",
    rule1Desc: "Any player reaching 108 or more points is out of the game.",
    rule2Title: "Exactly 107 — Reset to 0",
    rule2Desc: "Landing on exactly 107 resets the score back to 0! Cards show «107: +X» remaining.",
    rule3Title: "Queen (−20) & negative scores",
    rule3Desc: "Use the ± toggle or the «−20» quick chip to enter negative points.",
    rule4Title: "Dealer indicator",
    rule4Desc: "The active player with the highest score is automatically the Dealer.",
    rule5Title: "Re-entry",
    rule5Desc: "Eliminated players can re-enter at the highest active score while ≥ 2 players remain.",
    rule6Title: "Absent toggle",
    rule6Desc: "Tap a player's avatar to mark them away or bring them back.",
    unknownPlayer: "Unknown",
    unnamedPlayer: "Unnamed",
    moveUpTitle: "Move up",
    moveDownTitle: "Move down",
    deleteTitle: "Delete",
    previewReset: "→ 107 ↺ 0!",
    previewOut: "→ {n} 💀",
    previewDanger: "→ {n} ⚠️",
    previewOk: "→ {n}",
    pointsShort: "pts"
  }
};

/* ===== RUNTIME STATE ===== */
var CURRENT_LANG = localStorage.getItem(LANG_STORAGE) || "uz";
if(!I18N[CURRENT_LANG]) CURRENT_LANG = "uz";

var state = {
  gameId: null,
  rounds: [],
  blocked: {},
  players: [],
  sounds: true,
  sortMode: "rank",
  roundStartedAt: null,
  dealerId: null
};

var confirmingReset = false;
var draftValues = {};   /* per-player unsaved string input */
var roundSigns = {};    /* per-player +1 / -1 */
var focusedPid = null;  /* currently focused player card */
var lastCelebratedKey = null;
var selectedChartPid = null;
var deferredInstallPrompt = null;
var voiceListening = false;
var voiceStopFn = null;

/* ===== HELPERS ===== */
function escHtml(str){
  return String(str === undefined || str === null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function t(key, params){
  var dict = I18N[CURRENT_LANG] || I18N.uz;
  var str = (dict[key] !== undefined) ? dict[key] : (I18N.uz[key] !== undefined ? I18N.uz[key] : key);
  if(params){
    for(var k in params){
      if(Object.prototype.hasOwnProperty.call(params, k)){
        str = str.split("{" + k + "}").join(String(params[k]));
      }
    }
  }
  return str;
}

function makeGameId(){
  return "g" + Date.now() + "-" + Math.floor(Math.random() * 1000);
}

function applyStaticI18n(){
  document.documentElement.lang = CURRENT_LANG === "uz_cyrl" ? "uz" : CURRENT_LANG;
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-title]").forEach(function(el){
    el.title = t(el.getAttribute("data-i18n-title"));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(function(el){
    el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
  });
  document.querySelectorAll(".lang-btn").forEach(function(b){
    b.classList.toggle("active", b.getAttribute("data-lang") === CURRENT_LANG);
  });
}

function setLang(lang){
  if(!I18N[lang]) return;
  CURRENT_LANG = lang;
  try { localStorage.setItem(LANG_STORAGE, lang); } catch(e){}
  applyStaticI18n();
  renderRulesBody();
  render();
  if(window.__refreshSettingsList) window.__refreshSettingsList();
  showToast(t("toastLangChanged"), "🌐");
}

function showToast(msg, emoji, duration){
  var container = document.getElementById("toast-container");
  if(!container) return;
  var el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = '<span style="font-size:17px;flex-shrink:0">' + escHtml(emoji || "ℹ️") + '</span><span>' + escHtml(msg) + '</span>';
  container.appendChild(el);
  setTimeout(function(){
    el.classList.add("out");
    setTimeout(function(){
      if(el.parentNode) el.parentNode.removeChild(el);
    }, 280);
  }, duration || 2300);
}

function fmtDuration(ms){
  if(ms === null || ms === undefined || isNaN(ms) || ms < 0) return "00:00";
  var totalSec = Math.floor(ms / 1000);
  var m = Math.floor(totalSec / 60);
  var s = totalSec % 60;
  var mm = (m < 10 ? "0" : "") + m;
  var ss = (s < 10 ? "0" : "") + s;
  if(m >= 60){
    var h = Math.floor(m / 60);
    var mrem = m % 60;
    return h + ":" + (mrem < 10 ? "0" : "") + mrem + ":" + ss;
  }
  return mm + ":" + ss;
}

function tickRoundTimer(){
  var el = document.getElementById("round-timer");
  if(!el || !state.roundStartedAt) return;
  el.textContent = "⏱ " + fmtDuration(Date.now() - state.roundStartedAt);
}

function getKnownPlayerName(pid){
  var p = state.players.find(function(x){ return x.id === pid; });
  if(p) return p.name;
  var archive = loadArchive();
  for(var i = 0; i < archive.length; i++){
    var ap = (archive[i].players || []).find(function(x){ return x.id === pid; });
    if(ap) return ap.name;
  }
  return t("unknownPlayer");
}

function statusClass(total, eliminated, blocked){
  if(blocked) return "blocked";
  if(eliminated) return "out";
  var pct = total / LIMIT;
  if(pct >= 0.92) return "danger";
  if(pct >= 0.75) return "warn";
  return "active";
}

/* ===== PERSISTENCE ===== */
function loadState(){
  try {
    var raw = localStorage.getItem(STORAGE);
    if(raw){
      var s = JSON.parse(raw);
      if(!s || typeof s !== "object") throw new Error("bad state");
      if(!Array.isArray(s.rounds)) s.rounds = [];
      if(!s.blocked || typeof s.blocked !== "object") s.blocked = {};
      if(typeof s.sounds === "undefined") s.sounds = true;
      if(s.sortMode !== "seat" && s.sortMode !== "rank") s.sortMode = "rank";
      if(!Array.isArray(s.players) || s.players.length === 0){
        s.players = JSON.parse(JSON.stringify(DEFAULT_PLAYERS));
      }
      if(!s.roundStartedAt) s.roundStartedAt = Date.now();
      if(!s.gameId) s.gameId = makeGameId();
      if(!s.dealerId || !s.players.find(function(p){ return p.id === s.dealerId; })){
        s.dealerId = s.players.length ? s.players[0].id : null;
      }
      return s;
    }
  } catch(e){}
  return {
    gameId: makeGameId(),
    rounds: [],
    blocked: {},
    players: JSON.parse(JSON.stringify(DEFAULT_PLAYERS)),
    sounds: true,
    sortMode: "rank",
    roundStartedAt: Date.now(),
    dealerId: DEFAULT_PLAYERS[0].id
  };
}

function saveState(){
  try { localStorage.setItem(STORAGE, JSON.stringify(state)); } catch(e){}
}

function loadGlobalStats(){
  try {
    var raw = localStorage.getItem(STATS_STORAGE);
    if(raw){
      var g = JSON.parse(raw);
      return {
        wins: g && g.wins ? g.wins : {},
        resets: g && g.resets ? g.resets : {},
        outs: g && g.outs ? g.outs : {}
      };
    }
  } catch(e){}
  return { wins: {}, resets: {}, outs: {} };
}

function saveGlobalStats(g){
  try { localStorage.setItem(STATS_STORAGE, JSON.stringify(g)); } catch(e){}
}

function loadArchive(){
  try {
    var raw = localStorage.getItem(ARCHIVE_STORAGE);
    if(raw){
      var a = JSON.parse(raw);
      if(Array.isArray(a)) return a;
    }
  } catch(e){}
  return [];
}

function saveArchive(a){
  try { localStorage.setItem(ARCHIVE_STORAGE, JSON.stringify(a)); } catch(e){}
}

function recordGameStats(){
  var st = computeStandings();
  var g = loadGlobalStats();
  var activeCount = 0;

  st.forEach(function(s){
    if(!s.blocked) activeCount++;
    if(s.eliminatedAt){
      g.outs[s.id] = (g.outs[s.id] || 0) + 1;
    }
    var rCount = Object.keys(s.resets).length;
    if(rCount > 0){
      g.resets[s.id] = (g.resets[s.id] || 0) + rCount;
    }
  });

  var activeRemaining = st.filter(function(x){ return !x.eliminatedAt && !x.blocked; });
  if(activeRemaining.length === 1 && activeCount > 1){
    var wId = activeRemaining[0].id;
    g.wins[wId] = (g.wins[wId] || 0) + 1;
  }

  saveGlobalStats(g);
}

function buildArchiveEntryFromCurrent(){
  var standings = computeStandings();
  var activeRemaining = standings.filter(function(s){ return !s.eliminatedAt && !s.blocked; });
  var totalNonBlocked = standings.filter(function(s){ return !s.blocked; }).length;
  var winnerId = (activeRemaining.length === 1 && totalNonBlocked > 1) ? activeRemaining[0].id : null;
  var winnerName = winnerId ? activeRemaining[0].name : null;

  return {
    id: state.gameId || makeGameId(),
    date: Date.now(),
    players: state.players.map(function(p){ return {id:p.id, name:p.name, initials:p.initials}; }),
    rounds: JSON.parse(JSON.stringify(state.rounds)),
    finalStandings: standings.map(function(s){
      return { id:s.id, name:s.name, total:s.total, eliminatedAt:s.eliminatedAt, blocked:s.blocked };
    }),
    winnerId: winnerId,
    winnerName: winnerName
  };
}

function archiveCurrentGame(){
  if(state.rounds.length === 0) return;
  var entry = buildArchiveEntryFromCurrent();
  var archive = loadArchive().filter(function(g){ return g.id !== entry.id; });
  archive.unshift(entry);
  if(archive.length > 100) archive = archive.slice(0, 100);
  saveArchive(archive);
}

/* ===== SOUNDS & HAPTICS ===== */
var SoundManager = {
  ctx: null,
  init: function(){
    if(!this.ctx){
      try {
        var AudioCtor = window.AudioContext || window.webkitAudioContext;
        if(AudioCtor) this.ctx = new AudioCtor();
      } catch(e){}
    }
    if(this.ctx && this.ctx.state === "suspended"){
      try { this.ctx.resume(); } catch(e){}
    }
  },
  playTone: function(freq, type, duration, vol, delay){
    if(!state.sounds || !this.ctx) return;
    try {
      var osc = this.ctx.createOscillator();
      var gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + (delay || 0));
      gain.gain.setValueAtTime(vol, this.ctx.currentTime + (delay || 0));
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + (delay || 0) + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + (delay || 0));
      osc.stop(this.ctx.currentTime + (delay || 0) + duration);
    } catch(e){}
  },
  playTap: function(){
    if(state.sounds && navigator.vibrate) try { navigator.vibrate(10); } catch(e){}
  },
  playMagic: function(){
    this.init();
    if(state.sounds && navigator.vibrate) try { navigator.vibrate([30, 50, 30]); } catch(e){}
    this.playTone(587, "sine", 0.28, 0.09, 0);
    this.playTone(784, "sine", 0.35, 0.09, 0.09);
    this.playTone(1174, "sine", 0.48, 0.1, 0.18);
  },
  playSad: function(){
    this.init();
    if(state.sounds && navigator.vibrate) try { navigator.vibrate([100, 80, 180]); } catch(e){}
    this.playTone(310, "sawtooth", 0.35, 0.08, 0);
    this.playTone(235, "sawtooth", 0.55, 0.08, 0.26);
  },
  playWin: function(){
    this.init();
    if(state.sounds && navigator.vibrate) try { navigator.vibrate([50, 40, 50, 40, 180]); } catch(e){}
    this.playTone(523, "triangle", 0.2, 0.1, 0);
    this.playTone(659, "triangle", 0.2, 0.1, 0.16);
    this.playTone(784, "triangle", 0.45, 0.11, 0.32);
  },
  playDanger: function(){
    this.init();
    if(state.sounds && navigator.vibrate) try { navigator.vibrate([70, 50, 70]); } catch(e){}
    this.playTone(880, "sine", 0.14, 0.08, 0);
    this.playTone(880, "sine", 0.14, 0.08, 0.2);
  }
};

/* ===== WAKE LOCK ===== */
var WakeLockManager = {
  sentinel: null,
  enabled: localStorage.getItem(WAKELOCK_STORAGE) === "1",
  request: function(){
    var self = this;
    if(!("wakeLock" in navigator) || !this.enabled || document.hidden) return Promise.resolve(false);
    return navigator.wakeLock.request("screen").then(function(s){
      self.sentinel = s;
      s.addEventListener("release", function(){
        if(self.sentinel === s) self.sentinel = null;
        self.syncUI();
      });
      self.syncUI();
      return true;
    }).catch(function(){
      self.syncUI();
      return false;
    });
  },
  release: function(){
    var self = this;
    if(this.sentinel){
      try { this.sentinel.release(); } catch(e){}
      this.sentinel = null;
    }
    self.syncUI();
  },
  toggle: function(){
    if(!("wakeLock" in navigator)){
      showToast(t("toastWakeLockUnsupported"), "⚠️");
      this.enabled = false;
      try { localStorage.setItem(WAKELOCK_STORAGE, "0"); } catch(e){}
      this.syncUI();
      return;
    }
    this.enabled = !this.enabled;
    try { localStorage.setItem(WAKELOCK_STORAGE, this.enabled ? "1" : "0"); } catch(e){}
    if(this.enabled){
      this.request().then(function(ok){
        if(ok) showToast(t("toastWakeLockOn"), "🔓");
      });
    } else {
      this.release();
      showToast(t("toastWakeLockOff"), "🔒");
    }
    this.syncUI();
  },
  syncUI: function(){
    var btn = document.getElementById("wakelock-btn");
    var tgl = document.getElementById("wakelock-toggle");
    if(btn) btn.classList.toggle("active", this.enabled);
    if(tgl) tgl.checked = this.enabled;
  }
};

/* ===== CORE GAME ENGINE ===== */
function computeDetailedHistory(){
  var totals = {};
  var eliminated = {};
  var resets = {};
  var reentriesCount = {};
  var roundSnapshots = []; /* per round: { pid: { delta, totalAfter, reset, elim, reentered, reentryScore } } */
  var series = {};

  state.players.forEach(function(p){
    totals[p.id] = 0;
    resets[p.id] = {};
    reentriesCount[p.id] = 0;
    series[p.id] = [{ round: 0, value: 0, reset: false, elim: false, reentered: false }];
  });

  state.rounds.forEach(function(r, idx){
    var snap = {};
    var roundNum = idx + 1;
    var scores = (r && r.scores) ? r.scores : {};
    var reentries = (r && r.reentries) ? r.reentries : null;

    state.players.forEach(function(p){
      if(eliminated[p.id]){
        snap[p.id] = null;
        return;
      }
      var v = scores[p.id];
      if(v !== undefined && v !== null){
        totals[p.id] += v;
        var didReset = false;
        var didElim = false;
        if(totals[p.id] === RESET_AT){
          totals[p.id] = 0;
          resets[p.id][roundNum] = true;
          didReset = true;
        } else if(totals[p.id] >= LIMIT){
          eliminated[p.id] = roundNum;
          didElim = true;
        }
        snap[p.id] = {
          delta: v,
          totalAfter: totals[p.id],
          reset: didReset,
          elim: didElim,
          reentered: false,
          reentryScore: null
        };
        series[p.id].push({
          round: roundNum,
          value: totals[p.id],
          reset: didReset,
          elim: didElim,
          reentered: false
        });
      } else {
        snap[p.id] = null;
      }
    });

    /* Apply optional re-entries after this round */
    if(reentries && typeof reentries === "object"){
      state.players.forEach(function(p){
        if(Object.prototype.hasOwnProperty.call(reentries, p.id) && typeof reentries[p.id] === "number"){
          var score = reentries[p.id];
          totals[p.id] = score;
          delete eliminated[p.id];
          reentriesCount[p.id] = (reentriesCount[p.id] || 0) + 1;
          if(!snap[p.id]){
            snap[p.id] = { delta: null, totalAfter: score, reset: false, elim: false, reentered: true, reentryScore: score };
          } else {
            snap[p.id].reentered = true;
            snap[p.id].reentryScore = score;
            snap[p.id].totalAfter = score;
          }
          series[p.id].push({
            round: roundNum + 0.05,
            value: score,
            reset: false,
            elim: false,
            reentered: true
          });
        }
      });
    }

    roundSnapshots.push(snap);
  });

  return {
    totals: totals,
    eliminated: eliminated,
    resets: resets,
    reentriesCount: reentriesCount,
    roundSnapshots: roundSnapshots,
    series: series
  };
}

function computeStandings(){
  var hist = computeDetailedHistory();
  var lastRound = state.rounds.length > 0 ? state.rounds[state.rounds.length - 1] : null;
  var lastScores = (lastRound && lastRound.scores) ? lastRound.scores : {};

  var items = state.players.map(function(p, seatIdx){
    var rawLast = lastScores[p.id];
    return {
      id: p.id,
      name: p.name,
      initials: p.initials,
      avatar: p.avatar || null,
      seatIdx: seatIdx,
      total: hist.totals[p.id] || 0,
      eliminatedAt: hist.eliminated[p.id] || null,
      resets: hist.resets[p.id] || {},
      reentriesCount: hist.reentriesCount[p.id] || 0,
      blocked: !!state.blocked[p.id],
      lastDelta: (rawLast !== undefined && rawLast !== null) ? rawLast : null,
      rank: null
    };
  });

  /* Always compute rank among active (non-blocked, non-eliminated) players */
  var activeForRank = items.filter(function(s){ return !s.eliminatedAt && !s.blocked; })
    .slice()
    .sort(function(a, b){
      if(a.total !== b.total) return a.total - b.total;
      return a.seatIdx - b.seatIdx;
    });
  activeForRank.forEach(function(s, i){
    if(i > 0 && s.total === activeForRank[i - 1].total){
      s.rank = activeForRank[i - 1].rank;
    } else {
      s.rank = i + 1;
    }
  });

  return items.sort(function(a, b){
    if(!a.eliminatedAt && b.eliminatedAt) return -1;
    if(a.eliminatedAt && !b.eliminatedAt) return 1;
    if(!a.eliminatedAt && !b.eliminatedAt){
      if(a.blocked && !b.blocked) return 1;
      if(!a.blocked && b.blocked) return -1;
      if(a.total !== b.total) return a.total - b.total;
      return a.seatIdx - b.seatIdx;
    }
    return b.eliminatedAt - a.eliminatedAt;
  });
}

function getDealerPlayer(standings){
  standings = standings || computeStandings();
  var activeOnly = standings.filter(function(s){ return !s.eliminatedAt && !s.blocked; });
  if(activeOnly.length < 2) return null;

  var ordered = activeOnly.slice().sort(function(a, b){ return a.seatIdx - b.seatIdx; });
  var best = ordered[0];
  ordered.forEach(function(s){
    if(s.total > best.total) best = s;
  });
  return best;
}

function isLiveGameFinished(standings){
  standings = standings || computeStandings();
  if(state.rounds.length === 0) return false;
  var active = standings.filter(function(s){ return !s.eliminatedAt && !s.blocked; });
  return active.length <= 1;
}

function isCurrentGameArchived(){
  if(!state.gameId) return false;
  return loadArchive().some(function(g){ return g.id === state.gameId; });
}

/* ===== RENDER HELPERS ===== */
function formatPreview(pid, currentTotal){
  var rawStr = draftValues[pid];
  if(rawStr === undefined || rawStr === null || rawStr === ""){
    if(currentTotal > 0 && currentTotal < RESET_AT){
      return { text: t("toReset", {n: RESET_AT - currentTotal}), cls: "" };
    }
    return { text: "", cls: "" };
  }
  var mag = parseInt(rawStr, 10);
  if(isNaN(mag)) return { text: "", cls: "" };
  var sign = roundSigns[pid] === -1 ? -1 : 1;
  var next = currentTotal + mag * sign;
  if(next === RESET_AT) return { text: t("previewReset"), cls: "is-reset" };
  if(next >= LIMIT) return { text: t("previewOut", {n: next}), cls: "is-out" };
  if(next / LIMIT >= 0.92) return { text: t("previewDanger", {n: next}), cls: "is-danger" };
  return { text: t("previewOk", {n: next}), cls: "is-ok" };
}

function updatePlayerPreview(pid, currentTotal){
  var el = document.getElementById("preview-" + pid);
  if(el){
    var info = formatPreview(pid, currentTotal);
    el.textContent = info.text;
    el.className = "preview-pill" + (info.cls ? " " + info.cls : "");
  }
  updateDraftSummary();
}

function updateDraftSummary(){
  var bar = document.getElementById("draft-bar");
  var standings = computeStandings();
  var activeList = standings.filter(function(p){ return !p.eliminatedAt && !p.blocked; });
  var done = 0;
  activeList.forEach(function(p){
    var v = draftValues[p.id];
    if(v !== undefined && v !== null && String(v).trim() !== "") done++;
  });
  if(!bar) return;
  if(done > 0){
    bar.style.display = "flex";
    var txt = bar.querySelector(".draft-summary-text");
    if(txt) txt.textContent = t("draftEntered", {done: done, total: activeList.length});
  } else {
    bar.style.display = "none";
  }
}

function renderDealerBadge(standings, gameOver){
  var slot = document.getElementById("dealer-badge-slot");
  if(!slot) return;
  if(gameOver){ slot.innerHTML = ""; return; }
  var dealer = getDealerPlayer(standings);
  if(!dealer){ slot.innerHTML = ""; return; }
  slot.innerHTML = '<div class="dealer-badge">🃏 ' + escHtml(t("dealerLabel")) + ': ' + escHtml(dealer.name) + '</div>';
}

/* ===== MAIN RENDER ===== */
var app = document.getElementById("app");
var roundBadge = document.getElementById("round-badge");
var activeCountBadge = document.getElementById("active-count-badge");

function render(){
  var standings = computeStandings();
  var hist = computeDetailedHistory();
  var activeByRank = standings.filter(function(p){ return !p.eliminatedAt && !p.blocked; });
  var blockedList = standings.filter(function(p){ return p.blocked && !p.eliminatedAt; });
  var outList = standings.filter(function(p){ return !!p.eliminatedAt; });
  var nonBlockedTotal = activeByRank.length + outList.length;
  var gameOver = activeByRank.length <= 1 && state.rounds.length > 0;

  var activeList = state.sortMode === "seat"
    ? activeByRank.slice().sort(function(a, b){ return a.seatIdx - b.seatIdx; })
    : activeByRank;

  var maxActiveScore = 0;
  activeByRank.forEach(function(p){ if(p.total > maxActiveScore) maxActiveScore = p.total; });

  if(roundBadge) roundBadge.textContent = t("roundLabel", {n: state.rounds.length + 1});
  if(activeCountBadge) activeCountBadge.textContent = t("activeCount", {a: activeByRank.length, t: nonBlockedTotal});

  var html = "";

  /* Winner Banner */
  if(gameOver && activeByRank.length === 1){
    var winner = activeByRank[0];
    var podiumOthers = outList.slice(0, 2);
    html += '<div class="winner-banner">';
    html += '<div class="winner-top">';
    html += '<div class="winner-trophy">🏆</div>';
    html += '<div class="winner-info">';
    html += '<div class="winner-label">' + escHtml(t("winnerLabel")) + '</div>';
    html += '<div class="winner-name">' + escHtml(winner.name) + '</div>';
    html += '<div class="winner-score-tag">' + winner.total + ' ' + escHtml(t("pointsShort")) + ' · ' + escHtml(t("archiveRoundsCount", {n: state.rounds.length})) + '</div>';
    html += '</div></div>';
    if(podiumOthers.length > 0){
      html += '<div class="winner-podium">';
      podiumOthers.forEach(function(op, idx){
        var medal = idx === 0 ? "🥈" : "🥉";
        html += '<span class="podium-chip">' + medal + ' ' + escHtml(op.name) + ' <b>' + op.total + '</b></span>';
      });
      html += '</div>';
    }
    html += '<div class="winner-actions">';
    html += '<button class="winner-btn-secondary" id="winner-share-btn" type="button">📤 ' + escHtml(t("shareBtn")) + '</button>';
    html += '<button class="winner-btn-primary" id="winner-finish-btn" type="button">✨ ' + escHtml(t("finishNewGameBtn")) + '</button>';
    html += '</div>';
    html += '</div>';

    var key = winner.id + ":" + state.rounds.length + ":" + state.gameId;
    if(lastCelebratedKey !== key){
      lastCelebratedKey = key;
      launchConfetti();
    }
  } else if(gameOver && activeByRank.length === 0){
    html += '<div class="winner-banner draw">';
    html += '<div class="winner-top">';
    html += '<div class="winner-trophy">🤝</div>';
    html += '<div class="winner-info">';
    html += '<div class="winner-label">' + escHtml(t("gameOverLabel")) + '</div>';
    html += '<div class="winner-name" style="font-size:18px;">' + escHtml(t("allOutLabel")) + '</div>';
    html += '</div></div>';
    html += '<div class="winner-actions">';
    html += '<button class="winner-btn-secondary" id="winner-share-btn" type="button">📤 ' + escHtml(t("shareBtn")) + '</button>';
    html += '<button class="winner-btn-primary" id="winner-finish-btn" type="button">✨ ' + escHtml(t("finishNewGameBtn")) + '</button>';
    html += '</div>';
    html += '</div>';
  }

  /* Board Toolbar: Sort toggle + Voice + Share */
  html += '<div class="board-toolbar">';
  html += '<div class="sort-segmented" role="group">';
  html += '<button type="button" class="seg-btn' + (state.sortMode === "rank" ? " active" : "") + '" data-sort="rank">🏆 ' + escHtml(t("sortRank")) + '</button>';
  html += '<button type="button" class="seg-btn' + (state.sortMode === "seat" ? " active" : "") + '" data-sort="seat">🪑 ' + escHtml(t("sortSeat")) + '</button>';
  html += '</div>';
  html += '<div class="toolbar-actions">';
  html += '<button type="button" id="voice-btn" class="tool-pill-btn' + (voiceListening ? " listening" : "") + '">';
  html += '<span id="voice-btn-icon">' + (voiceListening ? "🔴" : "🎙️") + '</span>';
  html += '<span id="voice-btn-label">' + escHtml(voiceListening ? t("voiceListening") : t("voiceInputLabel")) + '</span>';
  html += '</button>';
  html += '<button type="button" id="share-btn" class="tool-pill-btn" title="' + escHtml(t("shareBtn")) + '" aria-label="' + escHtml(t("shareBtn")) + '">';
  html += '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>';
  html += '</button>';
  html += '</div></div>';

  /* Players List */
  var dealerPlayer = gameOver ? null : getDealerPlayer(standings);
  var mainList = activeList.concat(outList);

  if(activeList.length === 0 && outList.length === 0 && blockedList.length === 0){
    html += '<div class="empty-state"><div class="emoji">🃏</div><p>' + escHtml(t("emptyAllOut")) + '<br>' + escHtml(t("emptyAllOutSub")) + '</p></div>';
  } else {
    html += '<div class="section-label"><span class="section-label-left">' + escHtml(t("sectionPlayers")) + ' (' + mainList.length + ')</span></div>';
    html += '<div class="players-list" id="players-list">';

    mainList.forEach(function(p){
      var cls = statusClass(p.total, p.eliminatedAt, p.blocked);
      var pct = Math.max(0, Math.min(100, (p.total / LIMIT) * 100));
      var scoreClass = p.eliminatedAt ? "score-out" : (cls === "danger" ? "score-danger" : cls === "warn" ? "score-warn" : p.total <= 0 ? "score-zero" : "score-active");
      var justReset = !p.eliminatedAt && state.rounds.length > 0 && !!p.resets[state.rounds.length];
      var isLeader = !p.eliminatedAt && activeByRank.length > 1 && p.rank === 1 && !gameOver;
      var isDealer = !p.eliminatedAt && !gameOver && dealerPlayer && p.id === dealerPlayer.id;
      var avText = p.avatar ? p.avatar : p.initials;
      var isFocused = (focusedPid === p.id && !p.eliminatedAt && !gameOver);
      var preview = (!p.eliminatedAt && !gameOver) ? formatPreview(p.id, p.total) : { text: "", cls: "" };

      html += '<div class="player-card status-' + cls + (isFocused ? " focused" : "") + '" id="card-' + escHtml(p.id) + '" data-pid="' + escHtml(p.id) + '">';
      html += '<div class="card-main">';

      /* Avatar / Block Button */
      if(!p.eliminatedAt){
        html += '<button type="button" class="block-btn" data-id="' + escHtml(p.id) + '" title="' + escHtml(t("hintBlock")) + '">';
        html += '<div class="avatar status-' + cls + '">' + escHtml(avText);
        if(p.rank && !gameOver){
          html += '<span class="rank-badge' + (isLeader ? " leader" : "") + '">' + p.rank + '</span>';
        }
        html += '</div>';
        html += '<span class="block-btn-hint">' + escHtml(t("hintBlock")) + '</span>';
        html += '</button>';
      } else {
        html += '<div style="flex-shrink:0"><div class="avatar status-' + cls + '">' + escHtml(avText) + '</div></div>';
      }

      /* Info column */
      html += '<div class="player-info">';
      html += '<div class="player-top">';
      html += '<span class="player-name">' + escHtml(p.name) + '</span>';
      html += '<span class="player-score-val ' + scoreClass + '">' + p.total + '</span>';
      html += '</div>';

      html += '<div class="badge-row">';
      if(p.eliminatedAt){
        html += '<span class="chip chip-out">💀 ' + escHtml(t("chipOut")) + ' #' + p.eliminatedAt + '</span>';
      }
      if(isLeader){
        html += '<span class="chip chip-leader">🥇 #1</span>';
      }
      if(isDealer){
        html += '<span class="chip chip-dealer">🃏 ' + escHtml(t("dealerLabel")) + '</span>';
      }
      if(justReset){
        html += '<span class="chip chip-reset">107→0 ↺</span>';
      }
      if(p.reentriesCount > 0){
        html += '<span class="chip chip-reentry">🔄 ' + escHtml(t("reentryChip", {n: p.reentriesCount})) + '</span>';
      }
      if(p.lastDelta !== null && state.rounds.length > 0){
        var dSign = p.lastDelta > 0 ? "+" : (p.lastDelta < 0 ? "−" : "");
        var dCls = p.lastDelta <= 0 ? "chip chip-delta neg" : "chip chip-delta";
        html += '<span class="' + dCls + '">' + dSign + Math.abs(p.lastDelta) + '</span>';
      }
      html += '</div>';

      html += '<div class="progress-row">';
      html += '<div class="progress-track">';
      html += '<div class="progress-fill ' + cls + '" style="width:' + pct.toFixed(1) + '%"></div>';
      html += '<span class="progress-marker-107" aria-hidden="true"></span>';
      html += '</div>';
      html += '<span class="preview-pill' + (preview.cls ? " " + preview.cls : "") + '" id="preview-' + escHtml(p.id) + '">' + escHtml(preview.text) + '</span>';
      html += '</div>';
      html += '</div>'; /* player-info */

      /* Inline Score Input */
      if(!p.eliminatedAt && !gameOver){
        var sign = roundSigns[p.id] === -1 ? -1 : 1;
        var draftVal = (draftValues[p.id] !== undefined && draftValues[p.id] !== null) ? draftValues[p.id] : "";
        html += '<div class="score-input-box">';
        html += '<div class="score-input-wrap">';
        html += '<button type="button" class="sign-toggle' + (sign === -1 ? " negative" : "") + '" data-id="' + escHtml(p.id) + '" aria-label="Toggle sign">' + (sign === -1 ? "−" : "+") + '</button>';
        html += '<input class="score-input" type="number" inputmode="numeric" pattern="[0-9]*" min="0" placeholder="0" id="in-' + escHtml(p.id) + '" data-pid="' + escHtml(p.id) + '" data-total="' + p.total + '" value="' + escHtml(draftVal) + '" enterkeyhint="next">';
        html += '</div></div>';
      }

      html += '</div>'; /* card-main */

      /* Quick-score chips (revealed when card is focused) */
      if(!p.eliminatedAt && !gameOver){
        html += '<div class="quick-chips" data-pid="' + escHtml(p.id) + '">';
        QUICK_CHIPS.forEach(function(qc){
          html += '<button type="button" class="qchip' + (qc.cls ? " " + qc.cls : "") + '" data-pid="' + escHtml(p.id) + '" data-q="' + qc.val + '">' + qc.label + '</button>';
        });
        html += '</div>';
      }

      /* Re-entry button for eliminated player when game continues */
      if(p.eliminatedAt && !gameOver && activeByRank.length >= 2 && state.rounds.length > 0){
        html += '<div class="reentry-row">';
        html += '<button type="button" class="reentry-btn" data-pid="' + escHtml(p.id) + '" data-score="' + maxActiveScore + '">🔄 ' + escHtml(t("reentryBtn", {n: maxActiveScore})) + '</button>';
        html += '</div>';
      }

      html += '</div>'; /* player-card */
    });

    html += '</div>'; /* players-list */
  }

  /* Blocked players section */
  if(blockedList.length > 0){
    html += '<div class="blocked-section">';
    html += '<div class="section-label"><span class="section-label-left"><span class="blocked-dot"></span> ' + escHtml(t("sectionBlocked")) + ' (' + blockedList.length + ')</span></div>';
    html += '<div class="blocked-players-list">';
    blockedList.forEach(function(p){
      var avText = p.avatar ? p.avatar : p.initials;
      html += '<div class="player-card blocked" id="card-' + escHtml(p.id) + '">';
      html += '<div class="card-main">';
      html += '<button type="button" class="block-btn" data-id="' + escHtml(p.id) + '" title="' + escHtml(t("hintReturn")) + '">';
      html += '<div class="avatar blocked">' + escHtml(avText) + '</div>';
      html += '<span class="block-btn-hint">' + escHtml(t("hintReturn")) + '</span>';
      html += '</button>';
      html += '<div class="player-info">';
      html += '<div class="player-top">';
      html += '<span class="player-name">' + escHtml(p.name) + '</span>';
      html += '<span class="player-score-val score-zero">' + p.total + '</span>';
      html += '</div>';
      html += '<div class="badge-row"><span class="chip chip-blocked">🚫 ' + escHtml(t("chipBlocked")) + '</span></div>';
      html += '<div style="font-size:11px;color:var(--text-tertiary);margin-top:4px">' + escHtml(t("tapAvatarToReturn")) + '</div>';
      html += '</div></div></div>';
    });
    html += '</div></div>';
  }

  /* Live draft summary bar + Add round CTA */
  if(!gameOver && activeList.length > 0){
    var enteredCount = 0;
    activeList.forEach(function(p){
      var v = draftValues[p.id];
      if(v !== undefined && v !== null && String(v).trim() !== "") enteredCount++;
    });
    html += '<div class="draft-bar" id="draft-bar" style="display:' + (enteredCount > 0 ? "flex" : "none") + '">';
    html += '<span class="draft-summary-text">' + escHtml(t("draftEntered", {done: enteredCount, total: activeList.length})) + '</span>';
    html += '<button type="button" class="draft-clear-btn" id="draft-clear-btn">' + escHtml(t("draftClear")) + '</button>';
    html += '</div>';

    html += '<button class="add-round-btn" id="add-round-btn" type="button">';
    html += '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M12 5v14M5 12h14"/></svg>';
    html += escHtml(t("saveRoundBtn", {n: state.rounds.length + 1}));
    html += '</button>';
  }

  /* Controls */
  html += '<div class="controls">';
  if(state.rounds.length > 0){
    html += '<button class="ctrl-btn" id="undo-btn" type="button">';
    html += '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 7v6h6"/><path d="M3 13a9 9 0 1 0 3-7"/></svg>';
    html += escHtml(t("undoBtn"));
    html += '</button>';
  } else {
    html += '<div></div>';
  }

  if(!confirmingReset){
    html += '<button class="ctrl-btn danger" id="reset-btn" type="button">';
    html += '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/></svg>';
    html += escHtml(t("newGameBtn"));
    html += '</button></div>';
  } else {
    html += '</div>';
    html += '<div class="confirm-reset">';
    html += '<span>' + escHtml(t("confirmResetText")) + '</span>';
    html += '<div class="confirm-actions">';
    html += '<button class="confirm-yes" id="reset-yes" type="button">' + escHtml(t("yesBtn")) + '</button>';
    html += '<button class="confirm-no" id="reset-no" type="button">' + escHtml(t("noBtn")) + '</button>';
    html += '</div></div>';
  }

  /* History Table */
  if(state.rounds.length > 0){
    html += '<details class="history">';
    html += '<summary>';
    html += '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>';
    html += escHtml(t("roundHistory", {n: state.rounds.length}));
    html += '<svg class="chevron" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>';
    html += '</summary>';
    html += '<div class="hist-wrap"><table class="hist"><thead><tr><th>#</th>';
    state.players.forEach(function(p){
      html += '<th>' + escHtml(p.name.slice(0, 4)) + '</th>';
    });
    html += '</tr></thead><tbody>';

    state.rounds.forEach(function(r, idx){
      var snap = hist.roundSnapshots[idx] || {};
      html += '<tr><td class="edit-round-trigger" data-idx="' + idx + '">' + (idx + 1) + ' ✏️</td>';
      state.players.forEach(function(p){
        var cell = snap[p.id];
        if(!cell){
          html += '<td>–</td>';
          return;
        }
        var dCls = "hist-cell-delta";
        var suffix = "";
        if(cell.reset){ dCls += " reset"; suffix = " ↺"; }
        else if(cell.elim){ dCls += " elim"; suffix = " 💀"; }
        else if(cell.reentered){ suffix = " 🔄"; }
        else if(cell.delta === 0){ dCls += " zero"; }
        else if(cell.delta < 0){ dCls += " neg"; }

        var deltaStr = "–";
        if(cell.delta !== null && cell.delta !== undefined){
          deltaStr = (cell.delta > 0 ? "+" : (cell.delta < 0 ? "−" : "")) + Math.abs(cell.delta);
        }
        html += '<td><div class="' + dCls + '">' + deltaStr + suffix + '</div>';
        html += '<div class="hist-cell-total">' + cell.totalAfter + '</div></td>';
      });
      html += '</tr>';
    });

    html += '</tbody></table></div>';
    html += '<p class="hist-note">' + escHtml(t("resetNote")) + '</p>';
    html += '</details>';
  }

  app.innerHTML = html;
  attachHandlers(activeList, standings);
  renderDealerBadge(standings, gameOver);
}

/* ===== FINALIZE / NEW GAME ===== */
function finalizeAndStartNewGame(){
  if(state.rounds.length > 0){
    recordGameStats();
    archiveCurrentGame();
  }
  state.gameId = makeGameId();
  state.rounds = [];
  state.blocked = {};
  state.roundStartedAt = Date.now();
  state.dealerId = state.players.length ? state.players[0].id : null;
  draftValues = {};
  roundSigns = {};
  focusedPid = null;
  confirmingReset = false;
  lastCelebratedKey = null;
  saveState();
  showToast(t("toastNewGame"), "🃏");
  render();
}

/* ===== HANDLERS ===== */
function attachHandlers(activeList, standings){
  var totalById = {};
  standings.forEach(function(s){ totalById[s.id] = s.total; });

  /* Sort toggle */
  document.querySelectorAll(".seg-btn[data-sort]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var mode = btn.getAttribute("data-sort");
      if(mode !== state.sortMode){
        state.sortMode = mode;
        saveState();
        SoundManager.playTap();
        render();
      }
    });
  });

  /* Share button (toolbar + winner banner) */
  var shareBtn = document.getElementById("share-btn");
  if(shareBtn) shareBtn.addEventListener("click", shareCurrentGame);
  var wShareBtn = document.getElementById("winner-share-btn");
  if(wShareBtn) wShareBtn.addEventListener("click", shareCurrentGame);

  /* Winner Finish button */
  var wFinishBtn = document.getElementById("winner-finish-btn");
  if(wFinishBtn) wFinishBtn.addEventListener("click", finalizeAndStartNewGame);

  /* Voice button */
  bindVoiceButton();

  /* Sign toggle (+/-) */
  document.querySelectorAll(".sign-toggle[data-id]").forEach(function(btn){
    btn.addEventListener("pointerdown", function(e){
      e.preventDefault();
    });
    btn.addEventListener("click", function(){
      var pid = btn.getAttribute("data-id");
      var newSign = roundSigns[pid] === -1 ? 1 : -1;
      roundSigns[pid] = newSign;
      btn.textContent = newSign === -1 ? "−" : "+";
      btn.classList.toggle("negative", newSign === -1);
      SoundManager.playTap();
      updatePlayerPreview(pid, totalById[pid] || 0);
    });
  });

  /* Score inputs: focus, live preview, draft preservation, Enter-to-next */
  var inputs = Array.prototype.slice.call(document.querySelectorAll(".score-input[data-pid]"));
  inputs.forEach(function(inp, idx){
    inp.addEventListener("focus", function(){
      var pid = inp.getAttribute("data-pid");
      focusedPid = pid;
      document.querySelectorAll(".player-card.focused").forEach(function(c){ c.classList.remove("focused"); });
      var card = document.getElementById("card-" + pid);
      if(card) card.classList.add("focused");
    });

    inp.addEventListener("input", function(){
      var pid = inp.getAttribute("data-pid");
      var clean = inp.value.replace(/[^0-9]/g, "");
      if(clean !== inp.value) inp.value = clean;
      draftValues[pid] = clean;
      updatePlayerPreview(pid, totalById[pid] || 0);
    });

    inp.addEventListener("keydown", function(e){
      if(e.key === "Enter"){
        e.preventDefault();
        if(idx + 1 < inputs.length){
          inputs[idx + 1].focus();
        } else {
          inp.blur();
          var saveBtn = document.getElementById("add-round-btn");
          if(saveBtn) saveBtn.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    });
  });

  /* Quick-score chips */
  document.querySelectorAll(".qchip").forEach(function(chip){
    chip.addEventListener("pointerdown", function(e){
      e.preventDefault(); /* Keep focus on the card / mobile keyboard open */
    });
    chip.addEventListener("click", function(){
      var pid = chip.getAttribute("data-pid");
      var q = chip.getAttribute("data-q");
      var inp = document.getElementById("in-" + pid);
      var signBtn = document.querySelector('.sign-toggle[data-id="' + pid + '"]');
      if(!inp) return;

      if(q === "clear"){
        inp.value = "";
        draftValues[pid] = "";
        roundSigns[pid] = 1;
      } else if(q === "0"){
        inp.value = "0";
        draftValues[pid] = "0";
        roundSigns[pid] = 1;
      } else if(q === "-20"){
        inp.value = "20";
        draftValues[pid] = "20";
        roundSigns[pid] = -1;
      } else {
        var addVal = parseInt(q, 10);
        if(roundSigns[pid] === -1){
          roundSigns[pid] = 1;
          inp.value = String(addVal);
        } else {
          var cur = parseInt(inp.value, 10);
          inp.value = String((isNaN(cur) ? 0 : cur) + addVal);
        }
        draftValues[pid] = inp.value;
      }

      if(signBtn){
        var isNeg = roundSigns[pid] === -1;
        signBtn.textContent = isNeg ? "−" : "+";
        signBtn.classList.toggle("negative", isNeg);
      }
      SoundManager.playTap();
      updatePlayerPreview(pid, totalById[pid] || 0);
    });
  });

  /* Draft Clear */
  var clearDraftBtn = document.getElementById("draft-clear-btn");
  if(clearDraftBtn) clearDraftBtn.addEventListener("click", function(){
    draftValues = {};
    roundSigns = {};
    focusedPid = null;
    render();
  });

  /* Avatar tap → toggle blocked */
  document.querySelectorAll(".block-btn[data-id]").forEach(function(btn){
    btn.addEventListener("click", function(e){
      e.stopPropagation();
      var pid = btn.getAttribute("data-id");
      var player = state.players.find(function(p){ return p.id === pid; });
      if(!player) return;
      var st = standings.find(function(s){ return s.id === pid; });
      if(st && st.eliminatedAt) return;

      if(state.blocked[pid]){
        delete state.blocked[pid];
        showToast(t("toastReturned", {name: player.name}), "✅");
      } else {
        state.blocked[pid] = true;
        delete draftValues[pid];
        delete roundSigns[pid];
        if(focusedPid === pid) focusedPid = null;
        showToast(t("toastBlocked", {name: player.name}), "🚫");
      }
      saveState();
      SoundManager.playTap();
      render();
    });
  });

  /* Re-entry button */
  document.querySelectorAll(".reentry-btn[data-pid]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var pid = btn.getAttribute("data-pid");
      var score = parseInt(btn.getAttribute("data-score"), 10) || 0;
      var player = state.players.find(function(p){ return p.id === pid; });
      if(!player || state.rounds.length === 0) return;

      if(!window.confirm(t("reentryConfirm", {name: player.name, score: score}))) return;

      var lastRound = state.rounds[state.rounds.length - 1];
      if(!lastRound.reentries) lastRound.reentries = {};
      lastRound.reentries[pid] = score;
      saveState();
      SoundManager.playMagic();
      showToast(t("toastReentry", {name: player.name, score: score}), "🔄", 2800);
      render();
    });
  });

  /* Add round (with empty-input guard) */
  var addBtn = document.getElementById("add-round-btn");
  if(addBtn) addBtn.addEventListener("click", function(){
    var scores = {};
    var hasAny = false;
    activeList.forEach(function(p){
      var el = document.getElementById("in-" + p.id);
      var rawStr = el ? el.value.trim() : (draftValues[p.id] || "");
      if(rawStr !== "") hasAny = true;
      var raw = rawStr !== "" ? parseInt(rawStr, 10) : 0;
      var mag = isNaN(raw) ? 0 : Math.abs(raw);
      var sign = roundSigns[p.id] === -1 ? -1 : 1;
      scores[p.id] = mag * sign;
    });

    if(!hasAny){
      showToast(t("toastEnterAtLeastOne"), "⚠️", 2400);
      var firstInp = document.querySelector(".score-input[data-pid]");
      if(firstInp) firstInp.focus();
      return;
    }

    var willEliminate = [];
    var willReset = [];
    var willEnterDanger = [];
    activeList.forEach(function(p){
      var cur = totalById[p.id] || 0;
      var next = cur + (scores[p.id] || 0);
      var wasDanger = (cur / LIMIT) >= 0.92;
      var willBeDanger = (next / LIMIT) >= 0.92 && next < LIMIT && next !== RESET_AT;
      if(next === RESET_AT) willReset.push(p.name);
      else if(next >= LIMIT) willEliminate.push(p.name);
      else if(willBeDanger && !wasDanger) willEnterDanger.push({name: p.name, total: next});
    });

    var durationMs = state.roundStartedAt ? (Date.now() - state.roundStartedAt) : null;
    state.rounds.push({ scores: scores, duration: durationMs });
    state.roundStartedAt = Date.now();
    draftValues = {};
    roundSigns = {};
    focusedPid = null;
    confirmingReset = false;
    saveState();

    if(willEliminate.length > 0){
      SoundManager.playSad();
      showToast(t("toastEliminated", {names: willEliminate.join(", ")}), "💀", 3000);
    } else if(willReset.length > 0){
      SoundManager.playMagic();
      showToast(t("toastReset", {names: willReset.join(", ")}), "🔄", 3000);
    } else if(willEnterDanger.length > 0){
      SoundManager.playDanger();
      willEnterDanger.forEach(function(d, i){
        setTimeout(function(){
          showToast(t("toastDangerZone", {name: d.name, total: d.total}), "⚠️", 2800);
        }, i * 260);
      });
    }

    var remaining = computeStandings().filter(function(x){ return !x.eliminatedAt && !x.blocked; });
    if(remaining.length === 1 && willEliminate.length > 0){
      setTimeout(function(){ SoundManager.playWin(); }, 850);
    }

    render();
  });

  /* Undo */
  var undoBtn = document.getElementById("undo-btn");
  if(undoBtn) undoBtn.addEventListener("click", function(){
    state.rounds.pop();
    draftValues = {};
    roundSigns = {};
    focusedPid = null;
    saveState();
    showToast(t("toastUndone"), "↩️");
    render();
  });

  /* Reset */
  var resetBtn = document.getElementById("reset-btn");
  if(resetBtn) resetBtn.addEventListener("click", function(){
    confirmingReset = true;
    render();
  });

  var yes = document.getElementById("reset-yes");
  if(yes) yes.addEventListener("click", finalizeAndStartNewGame);

  var no = document.getElementById("reset-no");
  if(no) no.addEventListener("click", function(){
    confirmingReset = false;
    render();
  });
}

/* ===== SHARE / COPY SCORECARD ===== */
function copyText(text){
  if(navigator.clipboard && navigator.clipboard.writeText){
    return navigator.clipboard.writeText(text).then(function(){ return true; }).catch(function(){
      return fallbackCopy(text);
    });
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text){
  try {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    var ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch(e){
    return false;
  }
}

function shareScoreText(text){
  if(navigator.share){
    navigator.share({ title: "PITAK 108", text: text }).catch(function(err){
      if(err && err.name === "AbortError") return;
      copyText(text).then(function(ok){
        showToast(ok ? t("toastCopied") : t("toastCopyFailed"), ok ? "📋" : "⚠️");
      });
    });
    return;
  }
  copyText(text).then(function(ok){
    showToast(ok ? t("toastCopied") : t("toastCopyFailed"), ok ? "📋" : "⚠️");
  });
}

function formatScorecardText(standings, roundsCount, dateTs, winnerId){
  var d = new Date(dateTs || Date.now());
  var pad = function(n){ return (n < 10 ? "0" : "") + n; };
  var dateStr = pad(d.getDate()) + "." + pad(d.getMonth() + 1) + "." + d.getFullYear() + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  var lines = ["♠ " + t("shareTitle") + " (" + dateStr + ")", t("shareRound") + ": " + roundsCount, ""];

  var medals = ["🥇", "🥈", "🥉"];
  var ordered = standings.slice().sort(function(a, b){
    if(!a.eliminatedAt && b.eliminatedAt) return -1;
    if(a.eliminatedAt && !b.eliminatedAt) return 1;
    if(a.blocked && !b.blocked) return 1;
    if(!a.blocked && b.blocked) return -1;
    return a.total - b.total;
  });

  ordered.forEach(function(s, idx){
    var prefix = s.eliminatedAt ? "💀" : (s.blocked ? "🚫" : (medals[idx] || (idx + 1) + "."));
    var extra = "";
    if(s.resets){
      var rCount = typeof s.resets === "object" ? Object.keys(s.resets).length : 0;
      if(rCount > 0) extra += " (↺×" + rCount + ")";
    }
    if(winnerId && s.id === winnerId) extra += " 🏆";
    lines.push(prefix + " " + s.name + " — " + s.total + extra);
  });

  return lines.join("\n");
}

function shareCurrentGame(){
  var standings = computeStandings();
  var active = standings.filter(function(s){ return !s.eliminatedAt && !s.blocked; });
  var winnerId = (isLiveGameFinished(standings) && active.length === 1) ? active[0].id : null;
  var text = formatScorecardText(standings, state.rounds.length, Date.now(), winnerId);
  shareScoreText(text);
}

/* ===== CONFETTI ===== */
function launchConfetti(){
  var count = 72;
  for(var i = 0; i < count; i++){
    (function(i){
      var el = document.createElement("div");
      el.className = "confetti-piece";
      var color = CHART_COLORS[i % CHART_COLORS.length];
      var duration = 2 + Math.random() * 1.4;
      var delay = Math.random() * 0.45;
      var drift = (Math.random() * 150 - 75) + "px";
      var spin = ((Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 540)) + "deg";
      el.style.left = (Math.random() * 100) + "vw";
      el.style.background = color;
      el.style.animationDuration = duration + "s";
      el.style.animationDelay = delay + "s";
      el.style.setProperty("--drift", drift);
      el.style.setProperty("--spin", spin);
      if(Math.random() > 0.5) el.style.borderRadius = "50%";
      document.body.appendChild(el);
      setTimeout(function(){
        if(el.parentNode) el.parentNode.removeChild(el);
      }, (duration + delay) * 1000 + 350);
    })(i);
  }
}

/* ===== UNIVERSAL MODAL CLOSE (Backdrop + Escape) ===== */
function attachModalBehavior(){
  document.querySelectorAll(".modal-overlay").forEach(function(overlay){
    overlay.addEventListener("click", function(e){
      if(e.target === overlay) overlay.classList.remove("open");
    });
  });
  document.addEventListener("keydown", function(e){
    if(e.key === "Escape"){
      document.querySelectorAll(".modal-overlay.open").forEach(function(overlay){
        overlay.classList.remove("open");
      });
    }
  });
}

/* ===== RULES MODAL ===== */
function renderRulesBody(){
  var body = document.getElementById("rules-body");
  if(!body) return;
  var rules = [
    { icon: "💀", title: t("rule1Title"), desc: t("rule1Desc") },
    { icon: "↺",  title: t("rule2Title"), desc: t("rule2Desc") },
    { icon: "🂽",  title: t("rule3Title"), desc: t("rule3Desc") },
    { icon: "🃏", title: t("rule4Title"), desc: t("rule4Desc") },
    { icon: "🔄", title: t("rule5Title"), desc: t("rule5Desc") },
    { icon: "🚫", title: t("rule6Title"), desc: t("rule6Desc") }
  ];
  var html = '<p class="rules-intro">' + escHtml(t("rulesIntro")) + '</p>';
  rules.forEach(function(r){
    html += '<div class="rule-card">';
    html += '<div class="rule-icon">' + r.icon + '</div>';
    html += '<div><div class="rule-title">' + escHtml(r.title) + '</div><div class="rule-desc">' + escHtml(r.desc) + '</div></div>';
    html += '</div>';
  });
  body.innerHTML = html;
}

function attachRules(){
  var btn = document.getElementById("rules-btn");
  var modal = document.getElementById("rules-modal");
  var closeBtn = document.getElementById("rules-close");
  btn.addEventListener("click", function(){
    renderRulesBody();
    modal.classList.add("open");
  });
  closeBtn.addEventListener("click", function(){ modal.classList.remove("open"); });
}

/* ===== SETTINGS MODAL ===== */
function attachSettings(){
  var btn = document.getElementById("settings-btn");
  var modal = document.getElementById("settings-modal");
  var closeBtn = document.getElementById("settings-close");
  var listEl = document.getElementById("settings-players-list");
  var addBtn = document.getElementById("add-player-btn");
  var newNameIn = document.getElementById("new-player-name");
  var warning = document.getElementById("settings-warning");
  var soundToggle = document.getElementById("sounds-toggle");
  var wakeToggle = document.getElementById("wakelock-toggle");
  var exportBtn = document.getElementById("backup-export-btn");
  var importBtn = document.getElementById("backup-import-btn");
  var importInput = document.getElementById("backup-import-input");

  document.querySelectorAll("#lang-switcher .lang-btn").forEach(function(b){
    b.addEventListener("click", function(){
      setLang(b.getAttribute("data-lang"));
    });
  });

  soundToggle.checked = !!state.sounds;
  soundToggle.addEventListener("change", function(e){
    state.sounds = e.target.checked;
    saveState();
    if(state.sounds){
      SoundManager.init();
      SoundManager.playMagic();
    }
  });

  if(wakeToggle){
    wakeToggle.checked = WakeLockManager.enabled;
    wakeToggle.addEventListener("change", function(){
      WakeLockManager.toggle();
    });
  }

  function renderSettings(){
    var isGameActive = state.rounds.length > 0;
    warning.style.display = isGameActive ? "block" : "none";
    soundToggle.checked = !!state.sounds;
    WakeLockManager.syncUI();

    var html = "";
    state.players.forEach(function(p, idx){
      var av = p.avatar ? p.avatar : p.initials;
      html += '<div class="settings-player-item">';
      html += '<button type="button" class="avatar-preview-btn" data-avatar-pid="' + escHtml(p.id) + '">' + escHtml(av) + '</button>';
      html += '<input type="text" value="' + escHtml(p.name) + '" data-pid="' + escHtml(p.id) + '">';
      html += '<button type="button" class="mini-action-btn move-up-btn" data-idx="' + idx + '"' + (idx === 0 ? " disabled" : "") + ' title="' + escHtml(t("moveUpTitle")) + '">↑</button>';
      html += '<button type="button" class="mini-action-btn move-down-btn" data-idx="' + idx + '"' + (idx === state.players.length - 1 ? " disabled" : "") + ' title="' + escHtml(t("moveDownTitle")) + '">↓</button>';
      if(isGameActive){
        html += '<button type="button" class="mini-action-btn del" disabled title="' + escHtml(t("cantDeleteDuringGame")) + '">🗑</button>';
      } else {
        html += '<button type="button" class="mini-action-btn del del-player-btn" data-pid="' + escHtml(p.id) + '" title="' + escHtml(t("deleteTitle")) + '">🗑</button>';
      }
      html += '</div>';
    });
    listEl.innerHTML = html;

    listEl.querySelectorAll(".avatar-preview-btn").forEach(function(b){
      b.addEventListener("click", function(){
        openAvatarPicker(b.getAttribute("data-avatar-pid"));
      });
    });

    listEl.querySelectorAll("input").forEach(function(inp){
      inp.addEventListener("change", function(e){
        var pid = e.target.getAttribute("data-pid");
        var p = state.players.find(function(x){ return x.id === pid; });
        if(p){
          p.name = e.target.value.trim() || t("unnamedPlayer");
          p.initials = p.name.slice(0, 2).toUpperCase();
          saveState();
          render();
        }
      });
    });

    listEl.querySelectorAll(".move-up-btn").forEach(function(b){
      b.addEventListener("click", function(){
        var idx = parseInt(b.getAttribute("data-idx"), 10);
        if(idx > 0){
          var tmp = state.players[idx - 1];
          state.players[idx - 1] = state.players[idx];
          state.players[idx] = tmp;
          saveState();
          renderSettings();
          render();
        }
      });
    });

    listEl.querySelectorAll(".move-down-btn").forEach(function(b){
      b.addEventListener("click", function(){
        var idx = parseInt(b.getAttribute("data-idx"), 10);
        if(idx >= 0 && idx < state.players.length - 1){
          var tmp = state.players[idx + 1];
          state.players[idx + 1] = state.players[idx];
          state.players[idx] = tmp;
          saveState();
          renderSettings();
          render();
        }
      });
    });

    listEl.querySelectorAll(".del-player-btn").forEach(function(b){
      b.addEventListener("click", function(){
        if(state.players.length <= 2){
          showToast(t("toastMinPlayers"), "⚠️");
          return;
        }
        var pid = b.getAttribute("data-pid");
        state.players = state.players.filter(function(x){ return x.id !== pid; });
        delete state.blocked[pid];
        delete draftValues[pid];
        delete roundSigns[pid];
        saveState();
        renderSettings();
        render();
      });
    });
  }

  function addNewPlayer(){
    var name = newNameIn.value.trim();
    if(!name) return;
    var newId = "p" + Date.now() + Math.floor(Math.random() * 1000);
    state.players.push({
      id: newId,
      name: name,
      initials: name.slice(0, 2).toUpperCase(),
      avatar: null
    });
    newNameIn.value = "";
    saveState();
    renderSettings();
    render();
  }

  btn.addEventListener("click", function(){
    renderSettings();
    modal.classList.add("open");
  });
  closeBtn.addEventListener("click", function(){ modal.classList.remove("open"); });
  addBtn.addEventListener("click", addNewPlayer);
  newNameIn.addEventListener("keydown", function(e){
    if(e.key === "Enter"){ e.preventDefault(); addNewPlayer(); }
  });

  /* JSON Backup Export */
  if(exportBtn) exportBtn.addEventListener("click", function(){
    var payload = {
      app: "pitak-108",
      version: 7,
      exportedAt: new Date().toISOString(),
      state: state,
      globalStats: loadGlobalStats(),
      archive: loadArchive(),
      lang: CURRENT_LANG,
      theme: document.documentElement.getAttribute("data-theme") || "dark"
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var d = new Date();
    var pad = function(n){ return (n < 10 ? "0" : "") + n; };
    var fname = "pitak-108-backup-" + d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + ".json";
    var a = document.createElement("a");
    a.href = url;
    a.download = fname;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function(){ URL.revokeObjectURL(url); }, 1000);
    showToast(t("toastBackupExported"), "💾");
  });

  /* JSON Backup Import */
  if(importBtn && importInput){
    importBtn.addEventListener("click", function(){ importInput.click(); });
    importInput.addEventListener("change", function(e){
      var file = e.target.files && e.target.files[0];
      if(!file) return;
      var reader = new FileReader();
      reader.onload = function(){
        try {
          var data = JSON.parse(String(reader.result || ""));
          if(!data || !data.state || !Array.isArray(data.state.players)){
            showToast(t("toastBackupInvalid"), "⚠️");
            return;
          }
          localStorage.setItem(STORAGE, JSON.stringify(data.state));
          if(data.globalStats) localStorage.setItem(STATS_STORAGE, JSON.stringify(data.globalStats));
          if(Array.isArray(data.archive)) localStorage.setItem(ARCHIVE_STORAGE, JSON.stringify(data.archive));
          if(data.lang && I18N[data.lang]){
            CURRENT_LANG = data.lang;
            localStorage.setItem(LANG_STORAGE, data.lang);
          }
          if(data.theme === "light" || data.theme === "dark"){
            applyTheme(data.theme);
          }
          state = loadState();
          draftValues = {};
          roundSigns = {};
          focusedPid = null;
          applyStaticI18n();
          renderSettings();
          render();
          showToast(t("toastBackupImported"), "✅");
        } catch(err){
          showToast(t("toastBackupInvalid"), "⚠️");
        }
        importInput.value = "";
      };
      reader.readAsText(file);
    });
  }

  window.__refreshSettingsList = renderSettings;
}

/* ===== AVATAR PICKER MODAL ===== */
function openAvatarPicker(pid){
  var modal = document.getElementById("avatar-picker-modal");
  var grid = document.getElementById("avatar-picker-grid");
  var player = state.players.find(function(p){ return p.id === pid; });
  if(!player) return;

  var html = '<button type="button" class="avatar-choice' + (!player.avatar ? " selected" : "") + '" data-choice="__initials__" style="font-size:13px;font-weight:800;">' + escHtml(player.initials) + '</button>';
  AVATAR_OPTIONS.forEach(function(emoji){
    var sel = player.avatar === emoji ? " selected" : "";
    html += '<button type="button" class="avatar-choice' + sel + '" data-choice="' + escHtml(emoji) + '">' + escHtml(emoji) + '</button>';
  });
  grid.innerHTML = html;

  grid.querySelectorAll(".avatar-choice").forEach(function(b){
    b.addEventListener("click", function(){
      var choice = b.getAttribute("data-choice");
      player.avatar = choice === "__initials__" ? null : choice;
      saveState();
      render();
      if(window.__refreshSettingsList) window.__refreshSettingsList();
      modal.classList.remove("open");
    });
  });

  modal.classList.add("open");
}

function attachAvatarPickerClose(){
  var closeBtn = document.getElementById("avatar-picker-close");
  var modal = document.getElementById("avatar-picker-modal");
  if(closeBtn) closeBtn.addEventListener("click", function(){ modal.classList.remove("open"); });
}

/* ===== EDIT ROUND MODAL ===== */
function attachEditRound(){
  var modal = document.getElementById("edit-round-modal");
  var close = document.getElementById("edit-round-close");
  var inputsBox = document.getElementById("edit-round-inputs");
  var saveBtn = document.getElementById("save-edit-round-btn");
  var title = document.getElementById("edit-round-title");

  var currentEditIdx = -1;
  var edrSigns = {};

  document.addEventListener("click", function(e){
    var trigger = e.target.closest(".edit-round-trigger");
    if(!trigger) return;
    currentEditIdx = parseInt(trigger.getAttribute("data-idx"), 10);
    if(isNaN(currentEditIdx) || !state.rounds[currentEditIdx]) return;

    var r = state.rounds[currentEditIdx];
    title.textContent = t("editRoundTitle", {n: currentEditIdx + 1});
    edrSigns = {};

    var html = "";
    state.players.forEach(function(p){
      var v = r.scores[p.id];
      var sign = (typeof v === "number" && v < 0) ? -1 : 1;
      edrSigns[p.id] = sign;
      var valStr = (v === undefined || v === null) ? "" : Math.abs(v);
      html += '<div class="edit-round-row">';
      html += '<div class="edit-round-name">' + escHtml(p.name) + '</div>';
      html += '<button type="button" class="sign-toggle er-sign-toggle' + (sign === -1 ? " negative" : "") + '" data-pid="' + escHtml(p.id) + '">' + (sign === -1 ? "−" : "+") + '</button>';
      html += '<input type="number" class="edit-round-input" inputmode="numeric" pattern="[0-9]*" min="0" id="er-' + escHtml(p.id) + '" value="' + escHtml(valStr) + '">';
      html += '</div>';
    });
    inputsBox.innerHTML = html;
    modal.classList.add("open");

    inputsBox.querySelectorAll(".er-sign-toggle").forEach(function(b){
      b.addEventListener("click", function(){
        var pid = b.getAttribute("data-pid");
        var newSign = edrSigns[pid] === -1 ? 1 : -1;
        edrSigns[pid] = newSign;
        b.textContent = newSign === -1 ? "−" : "+";
        b.classList.toggle("negative", newSign === -1);
      });
    });
  });

  close.addEventListener("click", function(){ modal.classList.remove("open"); });

  saveBtn.addEventListener("click", function(){
    if(currentEditIdx < 0 || currentEditIdx >= state.rounds.length) return;
    var r = state.rounds[currentEditIdx];
    state.players.forEach(function(p){
      var el = document.getElementById("er-" + p.id);
      if(el){
        var raw = parseInt(el.value, 10);
        var mag = isNaN(raw) ? 0 : Math.abs(raw);
        var sign = edrSigns[p.id] === -1 ? -1 : 1;
        r.scores[p.id] = mag * sign;
      }
    });
    saveState();
    modal.classList.remove("open");
    render();
    showToast(t("toastRoundUpdated", {n: currentEditIdx + 1}), "✅");
  });
}

/* ===== STATS MODAL (with live finished game preview) ===== */
function attachStats(){
  var btn = document.getElementById("stats-btn");
  var modal = document.getElementById("stats-modal");
  var closeBtn = document.getElementById("stats-close");
  var body = document.getElementById("stats-body");
  var confirmingStatsReset = false;

  function renderStatsBody(){
    var g = loadGlobalStats();
    var wins = Object.assign({}, g.wins);
    var resets = Object.assign({}, g.resets);
    var outs = Object.assign({}, g.outs);

    /* Include current finished (unarchived) game in view */
    var liveStandings = computeStandings();
    if(isLiveGameFinished(liveStandings) && !isCurrentGameArchived()){
      var activeRem = liveStandings.filter(function(s){ return !s.eliminatedAt && !s.blocked; });
      var nonBlocked = liveStandings.filter(function(s){ return !s.blocked; }).length;
      if(activeRem.length === 1 && nonBlocked > 1){
        wins[activeRem[0].id] = (wins[activeRem[0].id] || 0) + 1;
      }
      liveStandings.forEach(function(s){
        if(s.eliminatedAt) outs[s.id] = (outs[s.id] || 0) + 1;
        var rc = Object.keys(s.resets).length;
        if(rc > 0) resets[s.id] = (resets[s.id] || 0) + rc;
      });
    }

    function makeList(title, dict, icon){
      var res = '<div class="stat-group"><h3>' + escHtml(title) + '</h3>';
      var arr = [];
      for(var pid in dict){
        if(Object.prototype.hasOwnProperty.call(dict, pid) && dict[pid] > 0){
          arr.push({ name: getKnownPlayerName(pid), val: dict[pid] });
        }
      }
      arr.sort(function(a, b){ return b.val - a.val; });
      if(arr.length === 0){
        res += '<div style="font-size:13px;color:var(--text-tertiary);">' + escHtml(t("noData")) + '</div>';
      } else {
        arr.slice(0, 5).forEach(function(item){
          res += '<div class="stat-item"><span>' + escHtml(item.name) + '</span><span class="stat-item-val">' + item.val + ' ' + icon + '</span></div>';
        });
      }
      res += '</div>';
      return res;
    }

    var html = makeList(t("statsWins"), wins, "🏆");
    html += makeList(t("statsResets"), resets, "↺");
    html += makeList(t("statsOuts"), outs, "💀");

    if(!confirmingStatsReset){
      html += '<button id="stats-clear-btn" class="ctrl-btn danger" style="width:100%;margin-top:6px;" type="button">🗑 ' + escHtml(t("clearStats")) + '</button>';
    } else {
      html += '<div class="confirm-reset"><span>' + escHtml(t("clearStatsConfirm")) + '</span>';
      html += '<div class="confirm-actions">';
      html += '<button class="confirm-yes" id="stats-clear-yes" type="button">' + escHtml(t("yesBtn")) + '</button>';
      html += '<button class="confirm-no" id="stats-clear-no" type="button">' + escHtml(t("noBtn")) + '</button>';
      html += '</div></div>';
    }

    body.innerHTML = html;

    var clearBtn = document.getElementById("stats-clear-btn");
    if(clearBtn) clearBtn.addEventListener("click", function(){ confirmingStatsReset = true; renderStatsBody(); });
    var yesBtn = document.getElementById("stats-clear-yes");
    if(yesBtn) yesBtn.addEventListener("click", function(){
      saveGlobalStats({ wins: {}, resets: {}, outs: {} });
      confirmingStatsReset = false;
      renderStatsBody();
      showToast(t("toastStatsCleared"), "🗑");
    });
    var noBtn = document.getElementById("stats-clear-no");
    if(noBtn) noBtn.addEventListener("click", function(){ confirmingStatsReset = false; renderStatsBody(); });
  }

  btn.addEventListener("click", function(){
    confirmingStatsReset = false;
    renderStatsBody();
    modal.classList.add("open");
  });
  closeBtn.addEventListener("click", function(){ modal.classList.remove("open"); });
}

/* ===== LEADERBOARD MODAL (with live finished game preview) ===== */
function computeLeaderboard(){
  var archive = loadArchive().slice();
  var liveStandings = computeStandings();
  if(isLiveGameFinished(liveStandings) && !isCurrentGameArchived()){
    archive.unshift(buildArchiveEntryFromCurrent());
  }

  var stats = {};
  archive.forEach(function(game){
    (game.finalStandings || []).forEach(function(fs){
      if(!stats[fs.id]) stats[fs.id] = { name: fs.name, games: 0, wins: 0, scoreSum: 0 };
      stats[fs.id].games++;
      stats[fs.id].scoreSum += (fs.total || 0);
      if(game.winnerId === fs.id) stats[fs.id].wins++;
    });
  });

  var arr = [];
  for(var pid in stats){
    if(!Object.prototype.hasOwnProperty.call(stats, pid)) continue;
    var s = stats[pid];
    arr.push({
      id: pid,
      name: getKnownPlayerName(pid) !== t("unknownPlayer") ? getKnownPlayerName(pid) : s.name,
      games: s.games,
      wins: s.wins,
      winRate: s.games ? Math.round((s.wins / s.games) * 100) : 0,
      avgScore: s.games ? Math.round(s.scoreSum / s.games) : 0
    });
  }

  arr.sort(function(a, b){
    if(b.wins !== a.wins) return b.wins - a.wins;
    if(b.winRate !== a.winRate) return b.winRate - a.winRate;
    return b.games - a.games;
  });
  return arr;
}

function attachLeaderboard(){
  var btn = document.getElementById("leaderboard-btn");
  var modal = document.getElementById("leaderboard-modal");
  var closeBtn = document.getElementById("leaderboard-close");
  var body = document.getElementById("leaderboard-body");

  function renderBody(){
    var arr = computeLeaderboard();
    var html = "";
    if(arr.length === 0){
      html += '<div class="empty-state"><div class="emoji">🏆</div><p>' + escHtml(t("lbEmpty")) + '<br>' + escHtml(t("lbEmptySub")) + '</p></div>';
    } else {
      var medals = ["🥇", "🥈", "🥉"];
      arr.forEach(function(item, idx){
        html += '<div class="lb-row">';
        html += '<div class="lb-rank">' + (medals[idx] || (idx + 1)) + '</div>';
        html += '<div class="lb-name">' + escHtml(item.name) + '</div>';
        html += '<div class="lb-stat"><b>' + item.games + '</b><br>' + escHtml(t("lbGames")) + '</div>';
        html += '<div class="lb-stat"><b>' + item.wins + '</b><br>' + escHtml(t("lbWins")) + '</div>';
        html += '<div class="lb-stat"><b>' + item.winRate + '%</b><br>' + escHtml(t("lbWinRate")) + '</div>';
        html += '</div>';
      });
    }
    body.innerHTML = html;
  }

  btn.addEventListener("click", function(){ renderBody(); modal.classList.add("open"); });
  closeBtn.addEventListener("click", function(){ modal.classList.remove("open"); });
}

/* ===== ARCHIVE MODAL ===== */
function attachArchive(){
  var btn = document.getElementById("archive-btn");
  var modal = document.getElementById("archive-modal");
  var closeBtn = document.getElementById("archive-close");
  var body = document.getElementById("archive-body");
  var openId = null;

  function fmtDate(ts){
    var d = new Date(ts);
    var pad = function(n){ return (n < 10 ? "0" : "") + n; };
    return pad(d.getDate()) + "." + pad(d.getMonth() + 1) + "." + d.getFullYear() + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }

  function renderBody(){
    var archive = loadArchive();
    var html = "";
    if(archive.length === 0){
      html += '<div class="empty-state"><div class="emoji">🗂</div><p>' + escHtml(t("archiveEmpty")) + '<br>' + escHtml(t("archiveEmptySub")) + '</p></div>';
    } else {
      html += '<button id="archive-clear-btn" class="ctrl-btn danger" style="width:100%;margin-bottom:12px;" type="button">🗑 ' + escHtml(t("archiveClear")) + '</button>';
      archive.forEach(function(game){
        var isOpen = openId === game.id;
        html += '<div class="archive-item" data-id="' + escHtml(game.id) + '">';
        html += '<div class="archive-item-top"><div>';
        html += '<div class="archive-date">' + escHtml(fmtDate(game.date)) + '</div>';
        html += '<div class="archive-winner">' + (game.winnerName ? "🏆 " + escHtml(game.winnerName) : escHtml(t("archiveNotFinished"))) + '</div>';
        html += '<div class="archive-meta">' + escHtml(t("archivePlayersCount", {n: game.players.length})) + ' · ' + escHtml(t("archiveRoundsCount", {n: game.rounds.length})) + '</div>';
        html += '</div>';
        html += '<div class="archive-btns">';
        html += '<button type="button" class="archive-icon-btn archive-share-btn" data-share="' + escHtml(game.id) + '" title="' + escHtml(t("shareBtn")) + '">📤</button>';
        html += '<button type="button" class="archive-icon-btn del archive-del-btn" data-del="' + escHtml(game.id) + '" title="' + escHtml(t("deleteTitle")) + '">✕</button>';
        html += '</div></div>';
        html += '<div class="archive-detail' + (isOpen ? " open" : "") + '">';
        if(isOpen){
          html += '<div class="hist-wrap"><table class="hist"><thead><tr><th>#</th>';
          game.players.forEach(function(p){ html += '<th>' + escHtml(p.initials) + '</th>'; });
          html += '</tr></thead><tbody>';
          game.rounds.forEach(function(r, ridx){
            html += '<tr><td>' + (ridx + 1) + '</td>';
            game.players.forEach(function(p){
              var v = r.scores[p.id];
              html += '<td>' + (v === undefined || v === null ? "–" : (v > 0 ? "+" : (v < 0 ? "−" : "")) + Math.abs(v)) + '</td>';
            });
            html += '</tr>';
          });
          html += '</tbody></table></div>';
          html += '<div style="margin:10px 0 4px;font-size:11.5px;font-weight:700;color:var(--text-tertiary);">' + escHtml(t("archiveFinalResult")) + '</div>';
          game.finalStandings.slice().sort(function(a, b){ return a.total - b.total; }).forEach(function(fs){
            html += '<div class="archive-final-row"><span>' + escHtml(fs.name) + (fs.id === game.winnerId ? " 🏆" : "") + (fs.eliminatedAt ? " 💀" : "") + '</span><b>' + fs.total + '</b></div>';
          });
        }
        html += '</div></div>';
      });
    }
    body.innerHTML = html;

    var clearBtn = document.getElementById("archive-clear-btn");
    if(clearBtn) clearBtn.addEventListener("click", function(){
      if(window.confirm(t("archiveClearConfirm"))){
        saveArchive([]);
        openId = null;
        renderBody();
        showToast(t("toastArchiveCleared"), "🗑");
      }
    });

    body.querySelectorAll(".archive-item").forEach(function(item){
      item.addEventListener("click", function(e){
        if(e.target.closest(".archive-icon-btn")) return;
        var id = item.getAttribute("data-id");
        openId = openId === id ? null : id;
        renderBody();
      });
    });

    body.querySelectorAll(".archive-share-btn").forEach(function(shBtn){
      shBtn.addEventListener("click", function(e){
        e.stopPropagation();
        var id = shBtn.getAttribute("data-share");
        var game = loadArchive().find(function(g){ return g.id === id; });
        if(game){
          var txt = formatScorecardText(game.finalStandings || [], (game.rounds || []).length, game.date, game.winnerId);
          shareScoreText(txt);
        }
      });
    });

    body.querySelectorAll(".archive-del-btn").forEach(function(delBtn){
      delBtn.addEventListener("click", function(e){
        e.stopPropagation();
        var id = delBtn.getAttribute("data-del");
        saveArchive(loadArchive().filter(function(g){ return g.id !== id; }));
        if(openId === id) openId = null;
        renderBody();
      });
    });
  }

  btn.addEventListener("click", function(){ openId = null; renderBody(); modal.classList.add("open"); });
  closeBtn.addEventListener("click", function(){ modal.classList.remove("open"); });
}

/* ===== INTERACTIVE THEME-AWARE CHART ===== */
function buildChartSVG(filterPid){
  var hist = computeDetailedHistory();
  var maxRound = Math.max(1, state.rounds.length);
  var W = 380, H = 228, padL = 28, padR = 12, padT = 16, padB = 22;
  var plotW = W - padL - padR;
  var plotH = H - padT - padB;
  var maxY = LIMIT;

  function xPos(round){ return padL + (round / maxRound) * plotW; }
  function yPos(val){ return padT + plotH - (Math.max(0, Math.min(maxY, val)) / maxY) * plotH; }

  var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;display:block;">';

  /* Grid lines */
  [0, 27, 54, 81].forEach(function(val){
    var gy = yPos(val);
    svg += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + gy.toFixed(1) + '" stroke="var(--chart-grid)" stroke-width="1"/>';
    svg += '<text x="2" y="' + (gy + 3).toFixed(1) + '" font-size="8.5" fill="var(--chart-axis)" font-family="JetBrains Mono, monospace">' + val + '</text>';
  });

  /* 107 Reset Dashed Line (Gold) */
  var y107 = yPos(RESET_AT);
  svg += '<line x1="' + padL + '" y1="' + y107.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y107.toFixed(1) + '" stroke="var(--gold)" stroke-width="1" stroke-dasharray="4 3" opacity="0.75"/>';

  /* 108 Elimination Line (Red) */
  var y108 = yPos(LIMIT);
  svg += '<line x1="' + padL + '" y1="' + y108.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y108.toFixed(1) + '" stroke="var(--red)" stroke-width="1.2" stroke-dasharray="5 3" opacity="0.85"/>';
  svg += '<text x="2" y="' + (y108 + 3).toFixed(1) + '" font-size="8.5" font-weight="700" fill="var(--red-text)" font-family="JetBrains Mono, monospace">108</text>';

  /* X-axis round labels */
  var step = Math.max(1, Math.ceil(maxRound / 8));
  for(var r = 0; r <= maxRound; r += step){
    var rx = xPos(r);
    svg += '<text x="' + rx.toFixed(1) + '" y="' + (H - 5) + '" font-size="8.5" text-anchor="middle" fill="var(--chart-axis)" font-family="JetBrains Mono, monospace">' + r + '</text>';
  }
  if(maxRound % step !== 0){
    svg += '<text x="' + xPos(maxRound).toFixed(1) + '" y="' + (H - 5) + '" font-size="8.5" text-anchor="middle" fill="var(--chart-axis)" font-family="JetBrains Mono, monospace">' + maxRound + '</text>';
  }

  /* Player curves (draw selected player last so it renders on top) */
  var ordered = state.players.map(function(p, idx){ return { p: p, idx: idx }; });
  if(filterPid){
    ordered.sort(function(a, b){
      if(a.p.id === filterPid) return 1;
      if(b.p.id === filterPid) return -1;
      return 0;
    });
  }

  ordered.forEach(function(item){
    var p = item.p;
    var pts = hist.series[p.id];
    if(!pts || pts.length < 2) return;
    var color = CHART_COLORS[item.idx % CHART_COLORS.length];
    var isDimmed = filterPid && filterPid !== p.id;
    var op = isDimmed ? "0.18" : "1";
    var sw = (filterPid === p.id) ? "3" : "2";
    var d = "";
    pts.forEach(function(pt, i){
      d += (i === 0 ? "M" : "L") + xPos(Math.min(maxRound, pt.round)).toFixed(1) + "," + yPos(pt.value).toFixed(1) + " ";
    });
    svg += '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + sw + '" stroke-linejoin="round" stroke-linecap="round" opacity="' + op + '"/>';

    /* Event markers: resets & eliminations */
    if(!isDimmed){
      pts.forEach(function(pt){
        if(pt.reset){
          svg += '<circle cx="' + xPos(pt.round).toFixed(1) + '" cy="' + yPos(pt.value).toFixed(1) + '" r="3.2" fill="var(--gold)" stroke="var(--chart-dot-stroke)" stroke-width="1.2"/>';
        } else if(pt.elim){
          svg += '<circle cx="' + xPos(pt.round).toFixed(1) + '" cy="' + yPos(pt.value).toFixed(1) + '" r="4" fill="var(--red)" stroke="var(--chart-dot-stroke)" stroke-width="1.4"/>';
        }
      });
    }

    var last = pts[pts.length - 1];
    svg += '<circle cx="' + xPos(Math.min(maxRound, last.round)).toFixed(1) + '" cy="' + yPos(last.value).toFixed(1) + '" r="' + (filterPid === p.id ? "4.6" : "3.5") + '" fill="' + color + '" stroke="var(--chart-dot-stroke)" stroke-width="1.5" opacity="' + op + '"/>';
  });

  svg += '</svg>';
  return svg;
}

function attachChart(){
  var btn = document.getElementById("chart-btn");
  var modal = document.getElementById("chart-modal");
  var closeBtn = document.getElementById("chart-close");
  var body = document.getElementById("chart-body");

  function renderBody(){
    if(state.rounds.length === 0){
      body.innerHTML = '<div class="empty-state"><div class="emoji">📈</div><p>' + escHtml(t("chartEmpty")) + '<br>' + escHtml(t("chartEmptySub")) + '</p></div>';
      return;
    }
    var html = '<div class="chart-hint">' + escHtml(t("chartHint")) + '</div>';
    html += '<div class="chart-frame">' + buildChartSVG(selectedChartPid) + '</div>';
    html += '<div class="chart-legend">';
    state.players.forEach(function(p, idx){
      var color = CHART_COLORS[idx % CHART_COLORS.length];
      var cls = "chart-legend-item";
      if(selectedChartPid === p.id) cls += " selected";
      else if(selectedChartPid) cls += " dimmed";
      html += '<button type="button" class="' + cls + '" data-pid="' + escHtml(p.id) + '">';
      html += '<span class="chart-legend-dot" style="background:' + color + '"></span>' + escHtml(p.name) + '</button>';
    });
    html += '</div>';
    body.innerHTML = html;

    body.querySelectorAll(".chart-legend-item[data-pid]").forEach(function(item){
      item.addEventListener("click", function(){
        var pid = item.getAttribute("data-pid");
        selectedChartPid = (selectedChartPid === pid) ? null : pid;
        renderBody();
      });
    });
  }

  btn.addEventListener("click", function(){
    selectedChartPid = null;
    renderBody();
    modal.classList.add("open");
  });
  closeBtn.addEventListener("click", function(){ modal.classList.remove("open"); });
}

/* ===== VOICE INPUT (UZ Latin/Cyrillic + RU) ===== */
var NUM_ONES = {
  "nol":0,"bir":1,"bitta":1,"ikki":2,"uch":3,"to'rt":4,"tort":4,"besh":5,
  "olti":6,"yetti":7,"sakkiz":8,"to'qqiz":9,"toqqiz":9,
  "odin":1,"dva":2,"tri":3,"chetyre":4,"chetire":4,"pyat":5,"shest":6,"sem":7,"vosem":8,"devyat":9
};
var NUM_TEENS = {
  "odinnadtsat":11,"odinnadsat":11,"dvenadtsat":12,"dvenadsat":12,"trinadtsat":13,"chetyrnadtsat":14,
  "pyatnadtsat":15,"pyatnadsat":15,"shestnadtsat":16,"semnadtsat":17,"vosemnadtsat":18,"devyatnadtsat":19
};
var NUM_TENS = {
  "o'n":10,"on":10,"yigirma":20,"o'ttiz":30,"ottiz":30,"qirq":40,"ellik":50,
  "oltmish":60,"yetmish":70,"sakson":80,"to'qson":90,"toqson":90,
  "desyat":10,"dvadtsat":20,"dvadsat":20,"tridtsat":30,"tridsat":30,"sorok":40,
  "pyatdesyat":50,"shestdesyat":60,"semdesyat":70,"vosemdesyat":80,"devyanosto":90
};

var CYR_TO_LAT_MAP = {
  "а":"a","б":"b","в":"v","г":"g","д":"d","е":"e","ё":"yo","ж":"j","з":"z","и":"i","й":"y",
  "к":"k","л":"l","м":"m","н":"n","о":"o","п":"p","р":"r","с":"s","т":"t","у":"u","ф":"f",
  "х":"x","ц":"ts","ч":"ch","ш":"sh","щ":"sh","ъ":"'","ь":"","ы":"y","э":"e","ю":"yu","я":"ya",
  "ў":"o'","қ":"q","ғ":"g'","ҳ":"h"
};

function transliterateToLatin(str){
  var result = "";
  for(var i = 0; i < str.length; i++){
    var lower = str[i].toLowerCase();
    result += Object.prototype.hasOwnProperty.call(CYR_TO_LAT_MAP, lower) ? CYR_TO_LAT_MAP[lower] : lower;
  }
  return result;
}

function stripApostrophes(s){ return s.replace(/'/g, ""); }

function toMatchKey(str){
  return stripApostrophes(transliterateToLatin(str.toLowerCase())).replace(/x/g, "h");
}

function normalizeVoiceText(txt){
  return txt.toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?]/g, " ").trim();
}

function wordsToNumber(words){
  var total = 0, found = false, pendingHundredMult = null;
  for(var i = 0; i < words.length; i++){
    var w = words[i];
    if(/^-?\d+$/.test(w)){ return Math.abs(parseInt(w, 10)); }
    var flat = stripApostrophes(w);
    if(w === "yuz" || flat === "sto"){
      total += (pendingHundredMult || 1) * 100;
      pendingHundredMult = null;
      found = true;
      continue;
    }
    if(Object.prototype.hasOwnProperty.call(NUM_TEENS, flat)){
      total += NUM_TEENS[flat];
      found = true;
      continue;
    }
    if(Object.prototype.hasOwnProperty.call(NUM_TENS, w)){
      total += NUM_TENS[w];
      found = true;
      continue;
    }
    if(Object.prototype.hasOwnProperty.call(NUM_TENS, flat)){
      total += NUM_TENS[flat];
      found = true;
      continue;
    }
    if(Object.prototype.hasOwnProperty.call(NUM_ONES, w) || Object.prototype.hasOwnProperty.call(NUM_ONES, flat)){
      var val = Object.prototype.hasOwnProperty.call(NUM_ONES, w) ? NUM_ONES[w] : NUM_ONES[flat];
      if(words[i + 1] === "yuz"){ pendingHundredMult = val; continue; }
      total += val;
      found = true;
      continue;
    }
  }
  return found ? total : null;
}

function parseVoiceCommand(transcript){
  var norm = normalizeVoiceText(transcript);
  var latinNorm = transliterateToLatin(norm);
  var isNegative = /\bminus\b|\bkamaytir|\bkamayish|-\d/.test(latinNorm);
  var flatNorm = toMatchKey(norm);
  var matchedPlayer = null;
  state.players.forEach(function(p){
    if(matchedPlayer) return;
    var pname = toMatchKey(p.name);
    if(pname.length >= 2 && flatNorm.indexOf(pname) !== -1) matchedPlayer = p;
  });
  var words = latinNorm.split(/\s+/).filter(Boolean);
  var number = wordsToNumber(words);
  return { player: matchedPlayer, number: number, negative: isNegative };
}

var voiceRecognition = null;

function bindVoiceButton(){
  var btn = document.getElementById("voice-btn");
  if(!btn) return;
  var SpeechCtor = window.SpeechRecognition || window.webkitSpeechRecognition;

  if(!SpeechCtor){
    btn.addEventListener("click", function(){
      showToast(t("toastNoVoiceSupport"), "🚫");
    });
    return;
  }

  if(!voiceRecognition){
    voiceRecognition = new SpeechCtor();
    voiceRecognition.continuous = true;
    voiceRecognition.interimResults = false;

    voiceRecognition.onresult = function(event){
      for(var i = event.resultIndex; i < event.results.length; i++){
        if(!event.results[i].isFinal) continue;
        var transcript = event.results[i][0].transcript;
        var parsed = parseVoiceCommand(transcript);
        if(!parsed.player || parsed.number === null){
          showToast(t("toastNotUnderstood", {text: transcript}), "❓");
          continue;
        }
        var inp = document.getElementById("in-" + parsed.player.id);
        if(!inp){
          showToast(t("toastPlayerInactive", {name: parsed.player.name}), "⚠️");
          continue;
        }
        inp.value = String(parsed.number);
        draftValues[parsed.player.id] = String(parsed.number);
        roundSigns[parsed.player.id] = parsed.negative ? -1 : 1;
        var signBtn = document.querySelector('.sign-toggle[data-id="' + parsed.player.id + '"]');
        if(signBtn){
          signBtn.classList.toggle("negative", parsed.negative);
          signBtn.textContent = parsed.negative ? "−" : "+";
        }
        var curTotal = parseInt(inp.getAttribute("data-total"), 10) || 0;
        updatePlayerPreview(parsed.player.id, curTotal);
        showToast(parsed.player.name + ": " + (parsed.negative ? "−" : "+") + parsed.number, "🎙️");
        SoundManager.playTap();
      }
    };

    voiceRecognition.onerror = function(e){
      if(e.error === "no-speech") return;
      if(e.error === "not-allowed" || e.error === "service-not-allowed"){
        showToast(t("toastMicDenied"), "🚫");
        if(voiceStopFn) voiceStopFn();
      }
    };

    voiceRecognition.onend = function(){
      if(voiceListening){
        try { voiceRecognition.start(); } catch(e){}
      }
    };

    voiceStopFn = function(){
      voiceListening = false;
      try { voiceRecognition.stop(); } catch(e){}
      var b = document.getElementById("voice-btn");
      var ic = document.getElementById("voice-btn-icon");
      var lb = document.getElementById("voice-btn-label");
      if(b) b.classList.remove("listening");
      if(ic) ic.textContent = "🎙️";
      if(lb) lb.textContent = t("voiceInputLabel");
    };
  }

  btn.addEventListener("click", function(){
    if(voiceListening){
      voiceStopFn();
    } else {
      voiceRecognition.lang = CURRENT_LANG === "ru" ? "ru-RU" : (CURRENT_LANG === "en" ? "en-US" : "uz-UZ");
      try { voiceRecognition.start(); } catch(e){}
      voiceListening = true;
      btn.classList.add("listening");
      var ic = document.getElementById("voice-btn-icon");
      var lb = document.getElementById("voice-btn-label");
      if(ic) ic.textContent = "🔴";
      if(lb) lb.textContent = t("voiceListening");
    }
  });
}

/* ===== THEME ===== */
var SUN_SVG = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>';
var MOON_SVG = '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>';

function applyTheme(theme){
  document.documentElement.setAttribute("data-theme", theme);
  try { localStorage.setItem(THEME_STORAGE, theme); } catch(e){}
  var icon = document.getElementById("theme-icon");
  if(icon) icon.innerHTML = theme === "light" ? MOON_SVG : SUN_SVG;
  var meta = document.getElementById("meta-theme-color");
  if(meta) meta.setAttribute("content", theme === "light" ? "#f1f5f9" : "#060b16");
}

function setupTheme(){
  var btn = document.getElementById("theme-btn");
  var current = localStorage.getItem(THEME_STORAGE) || "dark";
  applyTheme(current);
  btn.addEventListener("click", function(){
    var isLight = document.documentElement.getAttribute("data-theme") === "light";
    applyTheme(isLight ? "dark" : "light");
    SoundManager.playTap();
  });
}

/* ===== INSTALL TIP (with real beforeinstallprompt support) ===== */
function renderInstallTip(){
  var slot = document.getElementById("install-tip-slot");
  if(!slot) return;
  var standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
  var dismissed = localStorage.getItem(TIP_STORAGE);
  if(standalone || (dismissed && !deferredInstallPrompt)){
    slot.innerHTML = "";
    return;
  }

  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  var msg = isIOS ? t("installIOS") : t("installAndroid");
  var html = '<div class="install-tip"><span class="install-tip-text">📲 ' + escHtml(msg) + '</span>';
  if(deferredInstallPrompt){
    html += '<button class="install-action-btn" id="tip-install-btn" type="button">' + escHtml(t("installBtn")) + '</button>';
  }
  html += '<button class="install-close-btn" id="tip-close" type="button" aria-label="Close">✕</button></div>';
  slot.innerHTML = html;

  var instBtn = document.getElementById("tip-install-btn");
  if(instBtn && deferredInstallPrompt){
    instBtn.addEventListener("click", function(){
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.then(function(){
        deferredInstallPrompt = null;
        slot.innerHTML = "";
      }).catch(function(){
        deferredInstallPrompt = null;
        slot.innerHTML = "";
      });
    });
  }

  var closeBtn = document.getElementById("tip-close");
  if(closeBtn) closeBtn.addEventListener("click", function(){
    try { localStorage.setItem(TIP_STORAGE, "1"); } catch(e){}
    slot.innerHTML = "";
  });
}

function setupInstallTip(){
  window.addEventListener("beforeinstallprompt", function(e){
    e.preventDefault();
    deferredInstallPrompt = e;
    renderInstallTip();
  });
  window.addEventListener("appinstalled", function(){
    deferredInstallPrompt = null;
    var slot = document.getElementById("install-tip-slot");
    if(slot) slot.innerHTML = "";
  });
  renderInstallTip();
}

/* ===== HANDLE SHORTCUT (?new=1) ===== */
function handleLaunchParams(){
  try {
    var params = new URLSearchParams(window.location.search);
    if(params.get("new") === "1"){
      if(window.history && window.history.replaceState){
        window.history.replaceState({}, document.title, window.location.pathname);
      }
      if(state.rounds.length > 0){
        confirmingReset = true;
      }
    }
  } catch(e){}
}

/* ===== INIT ===== */
document.addEventListener("click", function(){ SoundManager.init(); }, { once: true });
document.addEventListener("visibilitychange", function(){
  if(!document.hidden && WakeLockManager.enabled){
    WakeLockManager.request();
  }
});

state = loadState();
handleLaunchParams();
setupTheme();
applyStaticI18n();
renderRulesBody();
render();

var wakeBtn = document.getElementById("wakelock-btn");
if(wakeBtn) wakeBtn.addEventListener("click", function(){ WakeLockManager.toggle(); });
WakeLockManager.syncUI();
if(WakeLockManager.enabled) WakeLockManager.request();

attachModalBehavior();
attachRules();
attachSettings();
attachAvatarPickerClose();
attachEditRound();
attachStats();
attachLeaderboard();
attachArchive();
attachChart();
setupInstallTip();

tickRoundTimer();
setInterval(tickRoundTimer, 1000);

if("serviceWorker" in navigator){
  window.addEventListener("load", function(){
    navigator.serviceWorker.register("service-worker.js").catch(function(){});
  });
}

})();
