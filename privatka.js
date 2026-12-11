(function () {
  // =========================================================================
  // 1. ВСЕ 125 КОЛЛЕКЦИЙ ПОДАРКОВ И NFT
  // =========================================================================
  const RAW_COLLECTIONS = [
    ['Plush Pepe', 'plushpepe', 500, 'Legendary', '🐸'],
    ["Durov's Cap", 'durovscap', 480, 'Legendary', '🧢'],
    ['Precious Peach', 'preciouspeach', 420, 'Legendary', '🍑'],
    ['Astral Shard', 'astralshard', 390, 'Mythic', '💎'],
    ['Heart Locket', 'heartlocket', 370, 'Mythic', '💖'],
    ['Nail Bracelet', 'nailbracelet', 360, 'Mythic', '📿'],
    ['Perfume Bottle', 'perfumebottle', 340, 'Mythic', '🧴'],
    ['Mini Oscar', 'minioscar', 330, 'Mythic', '🏆'],
    ['Heroic Helmet', 'heroichelmet', 320, 'Mythic', '🪖'],
    ['Gem Signet', 'gemsignet', 310, 'Mythic', '💍'],
    ['Ion Gem', 'iongem', 300, 'Mythic', '💠'],
    ['Magic Potion', 'magicpotion', 290, 'Epic', '🧪'],
    ['Scared Cat', 'scaredcat', 280, 'Epic', '🙀'],
    ['Loot Bag', 'lootbag', 270, 'Epic', '💰'],
    ['Signet Ring', 'signetring', 260, 'Epic', '👑'],
    ['Kissed Frog', 'kissedfrog', 250, 'Epic', '🐸'],
    ['Electric Skull', 'electricskull', 245, 'Epic', '⚡'],
    ['Sharp Tongue', 'sharptongue', 240, 'Epic', '👅'],
    ['Vintage Cigar', 'vintagecigar', 230, 'Epic', '🚬'],
    ['Genie Lamp', 'genielamp', 225, 'Epic', '🪔'],
    ['Swiss Watch', 'swisswatch', 220, 'Epic', '⌚'],
    ['Eternal Rose', 'eternalrose', 210, 'Epic', '🌹'],
    ['Crystal Ball', 'crystalball', 200, 'Rare', '🔮'],
    ['Skull Flower', 'skullflower', 195, 'Rare', '💀'],
    ['Voodoo Doll', 'voodoodoll', 190, 'Rare', '🪆'],
    ['Flying Broom', 'flyingbroom', 185, 'Rare', '🧹'],
    ['Love Candle', 'lovecandle', 180, 'Rare', '🕯️'],
    ['Mad Pumpkin', 'madpumpkin', 175, 'Rare', '🎃'],
    ['Evil Eye', 'evileye', 170, 'Rare', '🧿'],
    ['Neko Helmet', 'nekohelmet', 165, 'Rare', '🐱'],
    ['Record Player', 'recordplayer', 160, 'Rare', '📻'],
    ['Top Hat', 'tophat', 155, 'Rare', '🎩'],
    ['Sleigh Bell', 'sleighbell', 150, 'Rare', '🔔'],
    ['Bunny Muffin', 'bunnymuffin', 145, 'Rare', '🧁'],
    ['Trapped Heart', 'trappedheart', 140, 'Rare', '❤️‍🔥'],
    ['Berry Box', 'berrybox', 135, 'Rare', '🫐'],
    ['Diamond Ring', 'diamondring', 130, 'Rare', '💎'],
    ['Sakura Flower', 'sakuraflower', 125, 'Rare', '🌸'],
    ['Snow Globe', 'snowglobe', 120, 'Uncommon', '🔮'],
    ['Jelly Bunny', 'jellybunny', 115, 'Uncommon', '🐰'],
    ['Spiced Wine', 'spicedwine', 110, 'Uncommon', '🍷'],
    ['Witch Hat', 'witchhat', 105, 'Uncommon', '🧙'],
    ['Hex Pot', 'hexpot', 100, 'Uncommon', '⚗️'],
    ['Star Notepad', 'starnotepad', 95, 'Uncommon', '📒'],
    ['Lunar Snake', 'lunarsnake', 90, 'Uncommon', '🐍'],
    ['Party Sparkler', 'partysparkler', 85, 'Uncommon', '🎇'],
    ['Jester Hat', 'jesterhat', 80, 'Uncommon', '🃏'],
    ['Winter Wreath', 'winterwreath', 75, 'Uncommon', '🎄'],
    ['Cookie Heart', 'cookieheart', 70, 'Uncommon', '🍪'],
    ['Ginger Cookie', 'gingercookie', 65, 'Uncommon', '🍪'],
    ['Tama Gadget', 'tamagadget', 60, 'Uncommon', '👾'],
    ['Love Potion', 'lovepotion', 55, 'Uncommon', '💘'],
    ['Lol Pop', 'lolpop', 50, 'Common', '🍭'],
    ['Candy Cane', 'candycane', 45, 'Common', '🍬'],
    ['Homemade Cake', 'homemadecake', 40, 'Common', '🎂'],
    ['Santa Hat', 'santahat', 35, 'Common', '🎅'],
    ['Snow Mittens', 'snowmittens', 30, 'Common', '🧤'],
    ['Desk Calendar', 'deskcalendar', 25, 'Common', '📅'],
    ['B-Day Candle', 'bdaycandle', 25, 'Common', '🕯️'],
    ['Hypno Lollipop', 'hypnolollipop', 50, 'Common', '🌀'],
    ['Toy Bear', 'toybear', 25, 'Common', '🧸'],
    ['Golden Dragon', 'goldendragon', 460, 'Legendary', '🐉'],
    ['Cyber Samurai', 'cybersamurai', 440, 'Legendary', '⚔️'],
    ['Phantom Crown', 'phantomcrown', 410, 'Legendary', '👑'],
    ['Neon Kitsune', 'neonkitsune', 380, 'Mythic', '🦊'],
    ['Void Walker', 'voidwalker', 355, 'Mythic', '🌌'],
    ['Solar Phoenix', 'solarphoenix', 345, 'Mythic', '🦅'],
    ['Frost Wyvern', 'frostwyvern', 325, 'Mythic', '❄️'],
    ['Shadow Katana', 'shadowkatana', 315, 'Mythic', '🗡️'],
    ['Obsidian Mask', 'obsidianmask', 295, 'Epic', '🎭'],
    ['Plasma Core', 'plasmacore', 285, 'Epic', '⚛️'],
    ['Golden Scarab', 'goldenscarab', 275, 'Epic', '🪲'],
    ['Mystic Grimoire', 'mysticgrimoire', 265, 'Epic', '📕'],
    ['Emerald Goblet', 'emeraldgoblet', 255, 'Epic', '🏆'],
    ['Aether Compass', 'aethercompass', 240, 'Epic', '🧭'],
    ['Starlight Harp', 'starlightharp', 235, 'Epic', '🎵'],
    ['Crimson Lotus', 'crimsonlotus', 220, 'Epic', '🪷'],
    ['Thunder Hammer', 'thunderhammer', 215, 'Epic', '🔨'],
    ['Ruby Dagger', 'rubydagger', 205, 'Rare', '🗡️'],
    ['Sapphire Owl', 'sapphireowl', 195, 'Rare', '🦉'],
    ['Velvet Rose', 'velvetrose', 190, 'Rare', '🥀'],
    ['Chrono Hourglass', 'chronohourglass', 185, 'Rare', '⏳'],
    ['Ghost Lantern', 'ghostlantern', 180, 'Rare', '🏮'],
    ['Pixel Arcade', 'pixelarcade', 175, 'Rare', '🕹️'],
    ['Retro Boombox', 'retroboombox', 170, 'Rare', '📻'],
    ['Neon Skateboard', 'neonskateboard', 165, 'Rare', '🛹'],
    ['Golden Vinyl', 'goldenvinyl', 160, 'Rare', '💿'],
    ['Holo Sneaker', 'holosneaker', 155, 'Rare', '👟'],
    ['Street Spray', 'streetspray', 150, 'Rare', '🎨'],
    ['Cyber Visor', 'cybervisor', 145, 'Rare', '🥽'],
    ['Silver Fox', 'silverfox', 140, 'Rare', '🐺'],
    ['Panda Bao', 'pandabao', 135, 'Rare', '🐼'],
    ['Koala Dream', 'koaladream', 130, 'Rare', '🐨'],
    ['Astro Helmet', 'astrohelmet', 125, 'Rare', '👨‍🚀'],
    ['Rocket Ship', 'rocketship', 120, 'Uncommon', '🚀'],
    ['UFO Saucer', 'ufosaucer', 115, 'Uncommon', '🛸'],
    ['Saturn Ring', 'saturnring', 110, 'Uncommon', '🪐'],
    ['Comet Tail', 'comettail', 105, 'Uncommon', '☄️'],
    ['Alien Plush', 'alienplush', 100, 'Uncommon', '👽'],
    ['Robot Buddy', 'robotbuddy', 95, 'Uncommon', '🤖'],
    ['Laser Gun', 'lasergun', 90, 'Uncommon', '🔫'],
    ['Jetpack Mini', 'jetpackmini', 85, 'Uncommon', '🎒'],
    ['Moon Cheese', 'mooncheese', 80, 'Uncommon', '🧀'],
    ['Telescope Gold', 'telescopegold', 75, 'Uncommon', '🔭'],
    ['Sushi Roll', 'sushiroll', 70, 'Uncommon', '🍣'],
    ['Ramen Bowl', 'ramenbowl', 65, 'Uncommon', '🍜'],
    ['Boba Tea', 'bobatea', 60, 'Uncommon', '🧋'],
    ['Matcha Whisk', 'matchawhisk', 55, 'Uncommon', '🍵'],
    ['Golden Taco', 'goldentaco', 50, 'Common', '🌮'],
    ['Pizza Slice', 'pizzaslice', 45, 'Common', '🍕'],
    ['Donut Glaze', 'donutglaze', 40, 'Common', '🍩'],
    ['Choco Bar', 'chocobar', 35, 'Common', '🍫'],
    ['Ice Cream', 'icecream', 30, 'Common', '🍦'],
    ['Croissant', 'croissant', 25, 'Common', '🥐'],
    ['Lucky Clover', 'luckyclover', 85, 'Uncommon', '🍀'],
    ['Golden Horseshoe', 'goldenhorseshoe', 95, 'Uncommon', '🧲'],
    ['Magic Dice', 'magicdice', 110, 'Uncommon', '🎲'],
    ['Ace of Spades', 'aceofspades', 130, 'Rare', '♠️'],
    ['Royal Chess', 'royalchess', 145, 'Rare', '♟️'],
    ['Pirate Chest', 'piratechest', 175, 'Rare', '🏴‍☠️'],
    ['Anchor Gold', 'anchorgold', 160, 'Rare', '⚓'],
    ['Shark Fin', 'sharkfin', 140, 'Rare', '🦈'],
    ['Octopus Ink', 'octopusink', 125, 'Rare', '🐙'],
    ['Coral Reef', 'coralreef', 90, 'Uncommon', '🪸'],
    ['Pearl Shell', 'pearlshell', 195, 'Rare', '🦪']
  ];

  // =========================================================================
  // 2. ПОПУЛЯРНЫЕ И НЕПОПУЛЯРНЫЕ ТИПЫ (СВЯЗИ, РЕПУТАЦИЯ, НЕПРЕДСКАЗУЕМОСТЬ)
  // =========================================================================
  const POPULAR_PERSONAS = [
    { displayName: 'миссед | снял цепи', username: 'missed_chains', bg: 'linear-gradient(135deg,#111827,#4f46e5)', avatarText: '⛓️' },
    { displayName: 'Mellstroy | NFT', username: 'mell_gifts_top', bg: 'linear-gradient(135deg,#7c3aed,#ec4899)', avatarText: '👑' },
    { displayName: 'SUBO TRADE', username: 'subo_otc_vip', bg: 'linear-gradient(135deg,#2563eb,#06b6d4)', avatarText: '💎' },
    { displayName: 'Миша Литвин | Кондиции', username: 'litvin_nft_hub', bg: 'linear-gradient(135deg,#059669,#10b981)', avatarText: '🔥' },
    { displayName: 'zxcursed | 1000-7', username: 'zxc_ghoul_otc', bg: 'linear-gradient(135deg,#374151,#991b1b)', avatarText: '🕷️' },
    { displayName: 'kizaru | haunted otc', username: 'haunted_vault', bg: 'linear-gradient(135deg,#5b21b6,#1e1b4b)', avatarText: '👻' },
    { displayName: 'A4 | Глент Скуп', username: 'a4_gifts_official', bg: 'linear-gradient(135deg,#f59e0b,#dc2626)', avatarText: '⚡' }
  ];

  const NAME_A = [
    'Саня', 'Даня', 'Влад', 'Кирилл', 'Арсен', 'Тёма', 'Макс', 'Егор', 'Лёха', 'Дима',
    'shadow', 'm1rage', 'drip', 'velvet', 'ghost', 'toxic', 'neon', 'scar', 'blade', 'night', 'cry', 'soul', 'void', 'ice', 'lil'
  ];
  const NAME_B = [
    'otc', 'nft', 'ton', 'dealer', 'trade', 'flip', 'gang', '777', '999', 'msk', 'spb', 'plug', 'holder', 'sniper', 'gem'
  ];
  const AVATAR_BG = [
    'linear-gradient(135deg,#ef4444,#991b1b)',
    'linear-gradient(135deg,#f59e0b,#b45309)',
    'linear-gradient(135deg,#10b981,#065f46)',
    'linear-gradient(135deg,#3b82f6,#1e40af)',
    'linear-gradient(135deg,#8b5cf6,#5b21b6)',
    'linear-gradient(135deg,#ec4899,#9d174d)',
    'linear-gradient(135deg,#06b6d4,#155e75)',
    'linear-gradient(135deg,#6366f1,#3730a3)'
  ];
  const AVATAR_SYM = ['⚡', '🔥', '💎', '🦊', '🐉', '🎭', '🐺', '💀', '🪐', '🗡️', '🧿', ''];
  const usedNames = new Set();

  function createTraderBot(forcePopular = null) {
    const isPopular = forcePopular !== null ? forcePopular : Math.random() < 0.35;
    let displayName = '';
    let username = '';
    let bg = '';
    let avatarText = '';

    if (isPopular) {
      const base = POPULAR_PERSONAS[Math.floor(Math.random() * POPULAR_PERSONAS.length)];
      if (!usedNames.has(base.displayName) && Math.random() < 0.7) {
        displayName = base.displayName;
        username = base.username;
        bg = base.bg;
        avatarText = base.avatarText;
      } else {
        const tag = ['снял цепи', 'OTC KING', 'WHALE', 'TOP-1', 'VERIFIED', 'ДВИЖ'][Math.floor(Math.random() * 6)];
        const a = NAME_A[Math.floor(Math.random() * NAME_A.length)];
        displayName = `${a} | ${tag}`;
        username = `${a.toLowerCase().replace(/[^a-z0-9]/g, 'x')}_vip_${Math.floor(10 + Math.random() * 89)}`;
        bg = AVATAR_BG[Math.floor(Math.random() * AVATAR_BG.length)];
        avatarText = '👑';
      }
      usedNames.add(displayName);
    } else {
      let guard = 0;
      do {
        const a = NAME_A[Math.floor(Math.random() * NAME_A.length)];
        const b = NAME_B[Math.floor(Math.random() * NAME_B.length)];
        const num = Math.floor(11 + Math.random() * 988);
        displayName = `${a}_${b}${num}`;
        username = `${a.toLowerCase().replace(/[^a-z0-9]/g, 'x')}_${b}${num}`;
        guard++;
      } while (usedNames.has(displayName) && guard < 40);
      usedNames.add(displayName);
      bg = AVATAR_BG[Math.floor(Math.random() * AVATAR_BG.length)];
      const sym = AVATAR_SYM[Math.floor(Math.random() * AVATAR_SYM.length)];
      avatarText = sym || displayName.slice(0, 2).toUpperCase();
    }

    const isActuallyScammer = isPopular ? Math.random() < 0.32 : Math.random() < 0.52;
    const hasVisualScamBadge = isActuallyScammer ? Math.random() < 0.35 : Math.random() < 0.30;
    const connectionPower = isPopular
      ? +(0.76 + Math.random() * 0.18).toFixed(2)
      : +(0.12 + Math.random() * 0.22).toFixed(2);

    return {
      id: 'bot_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      displayName,
      username,
      bg,
      avatarText,
      isPopular,
      connectionPower,
      isActuallyScammer,
      hasVisualScamBadge
    };
  }

  // =========================================================================
  // 3. СИНХРОН С ПОПУЛЯРНЫМИ КАНАЛАМИ TELEGRAM
  // =========================================================================
  const REAL_TG_CHANNELS = [
    {
      handle: '@durov',
      title: 'Pavel Durov',
      subs: '11.4M',
      badge: '✓',
      bg: 'linear-gradient(135deg,#0284c7,#38bdf8)',
      topics: [
        'Telegram Stars and collectible gifts continue to break records — millions of users trade limited NFTs directly inside chats.',
        'Privacy is not for sale. Decentralized infrastructure ensures freedom across every region.'
      ]
    },
    {
      handle: '@fragment',
      title: 'Fragment Auctions',
      subs: '1.9M',
      badge: '✓',
      bg: 'linear-gradient(135deg,#1e293b,#475569)',
      topics: [
        '📊 Объём торгов коллекционными подарками обновил рекорд. В лидерах роста: Plush Pepe и Durov’s Cap.',
        '⚡ Новые анонимные номера +888 и редкие юзернеймы доступны на открытом аукционе.'
      ]
    },
    {
      handle: '@gifts_pulse',
      title: 'Gift Floor Radar | 125 NFT',
      subs: '482K',
      badge: '🔥',
      bg: 'linear-gradient(135deg,#7c3aed,#ec4899)',
      topics: [
        '🚨 Крупные скупщики (включая мисседа и топов OTC) выметают мифики с пола, аккуратнее с кидками — медийки сносят без предупреждения.',
        '📈 Сводка по 125 коллекциям: средний флор прибавил +6.8% за последние часы.'
      ]
    },
    {
      handle: '@mellstroy_otc',
      title: 'MELLSTROY | ЛУДКА И NFT',
      subs: '2.6M',
      badge: '★',
      bg: 'linear-gradient(135deg,#9333ea,#4f46e5)',
      topics: [
        'Залетел в стакан, скупил пачку Plush Pepe и Golden Dragon. Кто хочет продать редкие номера — кидайте в лс.',
        'Клоунов, которые пытаются скамить в личке, отправляем в снос за 5 минут.'
      ]
    }
  ];

  // =========================================================================
  // 4. СОСТОЯНИЕ И РЫНОК (125 КОЛЛЕКЦИЙ)
  // =========================================================================
  const COUNTRY_PRESETS = [
    { code: '+888', name: 'Fragment Anonymous', sample: '+888 0000 7777' },
    { code: '+7', name: 'Россия / Казахстан', sample: '+7 999 777-77-77' },
    { code: '+1', name: 'США / Канада', sample: '+1 (777) 000-1337' },
    { code: '+44', name: 'Великобритания', sample: '+44 7700 900777' },
    { code: '+971', name: 'ОАЭ (Дубай)', sample: '+971 50 777 8888' },
    { code: '+380', name: 'Украина', sample: '+380 67 777 77 77' }
  ];

  const PREMIUM_PERKS = [
    { icon: '⭐', title: 'Эмодзи-статус и бейдж', desc: 'Любой купленный NFT ставится рядом с ником' },
    { icon: '📈', title: 'Буст ТГК x2.0', desc: 'Удвоенный рост подписчиков и охватов канала' },
    { icon: '📂', title: 'Удвоенные лимиты', desc: 'До 1000 каналов, 20 папок, 10 закрепов, 400 GIF' },
    { icon: '⚡', title: '4 ГБ и макс. скорость', desc: 'Загрузка тяжёлых файлов без ограничений' },
    { icon: '🎙️', title: 'Расшифровка ГС и перевод', desc: 'Мгновенный перевод и текст из голосовых' },
    { icon: '🚫', title: 'Никакой рекламы', desc: 'Отключение рекламных объявлений в каналах' }
  ];

  const DEFAULT_STATE = {
    registered: false,
    phone: '+888 0808 9999',
    name: 'KWAMILOO',
    username: 'kwamiloo',
    stars: 1500,
    premium: true,
    statusEmoji: '🐸',
    gifts: [],
    marketMultipliers: {},
    lastMarketSync: 0,
    traderChat: [],
    peerDms: [],
    buyoutDm: {
      stage: 'idle',
      targetUser: '',
      targetIsPopular: false,
      tariffs: null,
      messages: [
        { from: 'broker', text: 'на связи. если на тебя наехали или льёт снос кто-то из топов/ноунеймов — кидай @юз сюда, порешаем.', time: '12:00' }
      ]
    }
  };

  function getState() {
    try {
      const saved = JSON.parse(localStorage.getItem('privatka_state') || 'null');
      if (!saved) return JSON.parse(JSON.stringify(DEFAULT_STATE));
      return {
        ...JSON.parse(JSON.stringify(DEFAULT_STATE)),
        ...saved,
        peerDms: saved.peerDms || [],
        buyoutDm: { ...JSON.parse(JSON.stringify(DEFAULT_STATE.buyoutDm)), ...(saved.buyoutDm || {}) }
      };
    } catch {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  function saveState(state) {
    localStorage.setItem('privatka_state', JSON.stringify(state));
  }

  function nowTime() {
    const d = new Date();
    return d.getHours().toString().padStart(2, '0') + ':' + d.getMinutes().toString().padStart(2, '0');
  }

  function syncRealMarket(force = false) {
    const state = getState();
    const now = Date.now();
    if (!force && now - (state.lastMarketSync || 0) < 25000 && Object.keys(state.marketMultipliers || {}).length === RAW_COLLECTIONS.length) {
      return state;
    }
    const seed = Math.floor(now / 25000);
    const mults = {};
    RAW_COLLECTIONS.forEach((c, idx) => {
      const wave = Math.sin(seed * 0.7 + idx * 1.3) * 0.15;
      const noise = ((idx * 17 + seed) % 11 - 5) * 0.015;
      mults[c[1]] = Math.max(0.65, +(1 + wave + noise).toFixed(3));
    });
    state.marketMultipliers = mults;
    state.lastMarketSync = now;
    saveState(state);
    return state;
  }

  function getCatalogWithLivePrices() {
    const state = syncRealMarket(false);
    return RAW_COLLECTIONS.map((c, idx) => {
      const mult = state.marketMultipliers[c[1]] || 1;
      return {
        index: idx + 1,
        name: c[0],
        slug: c[1],
        price: Math.max(15, Math.round(c[2] * mult)),
        diffPct: Math.round((mult - 1) * 100),
        rarity: c[3],
        emoji: c[4]
      };
    });
  }

  // =========================================================================
  // 5. РЕАКЦИЯ БОТА НА СКАМ / ДЕРЗОСТЬ С УЧЁТОМ ЕГО ПОПУЛЯРНОСТИ И СВЯЗЕЙ
  // =========================================================================
  function triggerRetaliationFromBot(state, bot, reasonLabel) {
    const roll = Math.random();
    if (roll <= bot.connectionPower) {
      const popMult = bot.isPopular ? 2.2 : 1.0;
      const mult = Math.max(1, (state.stars || 1500) / 1500) * popMult * (0.9 + Math.random() * 0.35);

      state.buyoutDm.targetUser = '@' + bot.username;
      state.buyoutDm.targetIsPopular = bot.isPopular;
      state.buyoutDm.stage = 'awaiting_tariff';
      state.buyoutDm.tariffs = {
        cheap: {
          title: 'Дешёвый (плохой)',
          price: Math.floor((80 + Math.random() * 90) * mult),
          chance: bot.isPopular ? Math.floor(12 + Math.random() * 10) : Math.floor(25 + Math.random() * 12),
          color: '#ef4444'
        },
        medium: {
          title: 'Средний',
          price: Math.floor((280 + Math.random() * 260) * mult),
          chance: bot.isPopular ? Math.floor(40 + Math.random() * 12) : Math.floor(55 + Math.random() * 12),
          color: '#f59e0b'
        },
        high: {
          title: 'Дорогой (высокий)',
          price: Math.floor((800 + Math.random() * 700) * mult),
          chance: bot.isPopular ? Math.floor(78 + Math.random() * 8) : Math.floor(86 + Math.random() * 6),
          color: '#10b981'
        }
      };

      const alertText = bot.isPopular
        ? `🚨 ТРЕВОГА! Ты ${reasonLabel} популярного типа ${bot.displayName} (@${bot.username}). У него мощные связи — он уже зарядил на тебя снос! Залетай к Решале, откуп будет дорогой.`
        : `⚠️ Инфа от Решалы: ноунейм @${bot.username} обиделся (${reasonLabel}) и смог наскрести на снос. Зайди к Решале, если хочешь откупиться.`;

      state.buyoutDm.messages.push({
        from: 'broker',
        text: alertText,
        time: nowTime()
      });

      return true;
    }
    return false;
  }

  function spawnIncomingPeerDm() {
    const state = getState();
    if (!state.registered) return;
    const bot = createTraderBot();
    const catalog = getCatalogWithLivePrices();
    const randomNft = catalog[Math.floor(Math.random() * catalog.length)];

    const playerHasGift = state.gifts.length > 0;
    const targetPlayerGift = playerHasGift ? state.gifts[Math.floor(Math.random() * state.gifts.length)] : null;

    let offerType = 'sell_to_player';
    let offerPrice = Math.max(20, Math.round(randomNft.price * (0.8 + Math.random() * 0.25)));
    let openingText = '';

    if (playerHasGift && Math.random() < 0.55) {
      offerType = 'buy_from_player';
      const liveItem = catalog.find(c => c.slug === targetPlayerGift.slug) || randomNft;
      offerPrice = Math.round(liveItem.price * (1.1 + Math.random() * 0.35));
      openingText = bot.isPopular
        ? `салам, это ${bot.displayName}. заберу твой ${targetPlayerGift.name} #${targetPlayerGift.number} за ${offerPrice} ⭐, кидаешь первый — у меня репа и связи в ТГ`
        : `ку, интересует твой ${targetPlayerGift.name}. дам ${offerPrice} ⭐, оформляем?`;
    } else {
      openingText = bot.isPopular
        ? `привет, отдаю ${randomNft.name} за ${offerPrice} ⭐ (рынок ща ${randomNft.price} ⭐). без лишних слов, кидаешь звёзды — сразу перевожу`
        : `здарова, сливаю срочно ${randomNft.name} за ${offerPrice} ⭐, заберёшь?`;
    }

    state.peerDms.unshift({
      id: bot.id,
      bot,
      offerType,
      offerItem: offerType === 'buy_from_player' ? targetPlayerGift : randomNft,
      offerPrice,
      status: 'active',
      unread: true,
      messages: [{ from: 'peer', text: openingText, time: nowTime() }]
    });
    if (state.peerDms.length > 25) state.peerDms.pop();
    saveState(state);
    updateUnreadBadge();
  }

  function updateUnreadBadge() {
    const state = getState();
    const unread = (state.peerDms || []).filter(d => d.unread).length;
    const badge = document.getElementById('pk-dm-unread-badge');
    if (badge) badge.textContent = unread > 0 ? ` (${unread})` : '';
  }

  // =========================================================================
  // 6. СТИЛИ ИНТЕРФЕЙСА
  // =========================================================================
  function injectStyles() {
    if (document.getElementById('privatka-core-styles')) return;
    const style = document.createElement('style');
    style.id = 'privatka-core-styles';
    style.textContent = `
      #privatka-status-bar {
        position: fixed; top: 8px; right: 10px; z-index: 99998;
        display: flex; align-items: center; gap: 6px;
        background: rgba(20, 20, 26, 0.94);
        border: 1px solid rgba(135, 116, 225, 0.5);
        backdrop-filter: blur(10px);
        padding: 5px 10px; border-radius: 999px;
        color: #fff; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 12px; font-weight: 700;
      }
      .prem-badge {
        background: linear-gradient(135deg, #6c5ce7, #a855f7, #ec4899);
        padding: 3px 8px; border-radius: 999px; font-size: 11px; cursor: pointer;
      }
      .stars-count { color: #ffd43b; }
      #privatka-bottom-dock {
        position: fixed; bottom: 10px; left: 8px; right: 8px; z-index: 99998;
        display: flex; gap: 6px; overflow-x: auto; justify-content: flex-start;
        padding-bottom: 2px;
      }
      .pk-dock-btn {
        border: none; border-radius: 999px; padding: 9px 12px;
        font-size: 12px; font-weight: 700; color: #fff; cursor: pointer;
        white-space: nowrap; box-shadow: 0 4px 14px rgba(0,0,0,0.45);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        flex-shrink: 0;
      }
      .pk-overlay-modal {
        position: fixed; inset: 0; z-index: 100000;
        background: #0e0e13; display: none; flex-direction: column;
        color: #fff; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }
      .pk-overlay-modal.open { display: flex; }
      .pk-header {
        display: flex; align-items: center; justify-content: space-between;
        padding: 12px 14px; background: #181820;
        border-bottom: 1px solid rgba(255,255,255,0.08); flex-shrink: 0;
      }
      .pk-close {
        background: rgba(255,255,255,0.12); border: none; color: #fff;
        border-radius: 8px; padding: 6px 11px; font-weight: 700; cursor: pointer;
      }
      .pk-body {
        flex: 1; overflow-y: auto; padding: 12px 14px;
        display: flex; flex-direction: column; gap: 10px;
      }
      .pk-chat-input-bar {
        display: flex; gap: 8px; padding: 10px 12px;
        background: #181820; border-top: 1px solid rgba(255,255,255,0.08);
        flex-shrink: 0;
      }
      .pk-input, .pk-select {
        flex: 1; box-sizing: border-box; background: #121217;
        border: 1px solid rgba(255,255,255,0.16); border-radius: 12px;
        color: #fff; padding: 10px 12px; font-size: 14px; font-family: inherit;
      }
      .pk-btn {
        padding: 9px 13px; border-radius: 12px; border: none;
        background: linear-gradient(135deg, #6366f1, #a855f7);
        color: #fff; font-weight: 700; font-size: 13px; cursor: pointer;
      }
      .pk-msg-row {
        display: flex; gap: 9px; align-items: flex-end; max-width: 92%;
      }
      .pk-msg-row.me { align-self: flex-end; flex-direction: row-reverse; }
      .pk-avatar {
        width: 36px; height: 36px; border-radius: 50%; flex-shrink: 0;
        display: flex; align-items: center; justify-content: center;
        font-weight: 800; font-size: 13px; color: #fff;
      }
      .pk-bubble {
        background: #1d1d26; border: 1px solid rgba(255,255,255,0.07);
        border-radius: 14px; padding: 8px 11px; font-size: 13px; line-height: 1.4;
      }
      .pk-msg-row.me .pk-bubble { background: #4f46e5; border-color: transparent; }
      .pk-card {
        background: #1c1c24; border: 1px solid rgba(255,255,255,0.08);
        border-radius: 14px; padding: 12px;
      }
      .pk-grid-gifts {
        display: grid; grid-template-columns: repeat(2, 1fr); gap: 9px;
      }
      .scam-tag {
        background: #dc2626; color: #fff; padding: 1px 5px;
        border-radius: 4px; font-size: 9px; font-weight: 800; margin-left: 4px;
      }
      .pop-tag {
        background: linear-gradient(135deg,#f59e0b,#d97706); color: #000; padding: 1px 5px;
        border-radius: 4px; font-size: 9px; font-weight: 800; margin-left: 4px;
      }
    `;
    document.head.appendChild(style);
  }

  // =========================================================================
  // 7. РЕГИСТРАЦИЯ С ВЫБОРОМ ЛЮБОГО НОМЕРА МИРА + 1500 ⭐ + TG PREMIUM
  // =========================================================================
  function openCustomRegistrationScreen() {
    injectStyles();
    let regModal = document.getElementById('privatka-reg-modal');
    if (!regModal) {
      regModal = document.createElement('div');
      regModal.id = 'privatka-reg-modal';
      regModal.className = 'pk-overlay-modal open';
      document.body.appendChild(regModal);
    } else {
      regModal.classList.add('open');
    }

    regModal.innerHTML = `
      <div class="pk-header">
        <div style="font-weight:800;font-size:15px;">📱 Новый аккаунт Telegram</div>
        <span class="prem-badge">★ PREMIUM ∞ + 1500 ⭐</span>
      </div>
      <div class="pk-body">
        <div class="pk-card">
          <div style="font-weight:700;font-size:15px;">Выбери любой номер в мире</div>
    if (playerHasGift && Math.random() < 0.55) {
      offerType = 'buy_from_player';
      const liveItem = catalog.find(c => c.slug === targetPlayerGift.slug) || randomNft;
      offerPrice = Math.round(liveItem.price * (1.1 + Math.random() * 0.35));
      openingText = bot.isPopular
        ? `салам, это ${bot.displayName}. заберу твой ${targetPlayerGift.name} #${targetPlayerGift.number} за ${offerPrice} ⭐, кидаешь первый — у меня репа и связи в ТГ`
        : `ку, интересует твой ${targetPlayerGift.name}. дам ${offerPrice} ⭐, оформляем?`;
    } else {
      openingText = bot.isPopular
        ? `привет, отдаю ${randomNft.name} за ${offerPrice} ⭐ (рынок ща ${randomNft.price} ⭐). без лишних слов, кидаешь звёзды — сразу перевожу`
        : `здарова, сливаю срочно ${randomNft.name} за ${offerPrice} ⭐, заберёшь?`;
    }

    state.peerDms.unshift({
      id: bot.id,
      bot,
      offerType,
      offerItem: offerType === 'buy_from_player' ? targetPlayerGift : randomNft,
      offerPrice,
      status: 'active',
      unread: true,
      messages: [{ from: 'peer', text: openingText, time: nowTime() }]
    });
    if (state.peerDms.length > 25) state.peerDms.pop();
    saveState(state);
    updateUnreadBadge();
  }

  function updateUnreadBadge() {
    const state = getState();
    const unread = (state.peerDms || []).filter(d => d.unread).length;
    const badge = document.getElementById('pk-dm-unread-badge');
    if (badge) badge.textContent = unread > 0 ? ` (${unread})` : '';
  }

  // =========================================================================
  // 6. СТИЛИ ИНТЕРФЕЙСА
  // =========================================================================
  function injectStyles() {
    if (document.getElementById('privatka-core-styles')) return;
    const style = document.createElement('style');
    style.id = 'privatka-core-styles';
    style.textContent = `
      #privatka-status-bar {
        position: fixed; top: 8px; right: 10px; z-index: 99998;
        display: flex; align-items: center; gap: 6px;
        background: rgba(20, 20, 26, 0.94);
        border: 1px solid rgba(135, 116, 225, 0.5);
        backdrop-filter: blur(10px);
        padding: 5px 10px; border-radius: 999px;
        color: #fff; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 12px; font-weight: 700;
      }
      .prem-badge {
        background: linear-gradient(135deg, #6c5ce7, #a855f7, #ec4899);
        padding: 3px 8px; border-radius: 999px; font-size: 11px; cursor: pointer;
      }
      .stars-count { color: #ffd43b; }
      #privatka-bottom-dock {
        position: fixed; bottom: 10px; left: 8px; right: 8px; z-index: 99998;
        display: flex; gap: 6px; overflow-x: auto; justify-content: flex-start;
        padding-bottom: 2px;
      }
      .pk-dock-btn {
        border: none; border-radius: 999px; padding: 9px 12px;
        font-size: 12px; font-weight: 700; color: #fff; cursor: pointer;
        white-space: nowrap; box-shadow: 0 4px 14px rgba(0,0,0,0.45);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        flex-shrink: 0;
      }
      .pk-overlay-modal {
        position: fixed; inset: 0; z-index: 100000;
        background: #0e0e13; display: none; flex-direction: column;
        color: #fff; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }
      .pk-overlay-modal.open { display: flex; }
      .pk-header {
        display: flex; align-items: center; justify-content: space-between;
        padding: 12px 14px; background: #181820;
        border-bottom: 1px solid rgba(255,255,255,0.08); flex-shrink: 0;
      }
      .pk-close {
        background: rgba(255,255,255,0.12); border: none; color: #fff;
        border-radius: 8px; padding: 6px 11px; font-weight: 700; cursor: pointer;
      }
      .pk-body {
        flex: 1; overflow-y: auto; padding: 12px 14px;
        display: flex; flex-direction: column; gap: 10px;
      }
      .pk-chat-input-bar {
        display: flex; gap: 8px; padding: 10px 12px;
        background: #181820; border-top: 1px solid rgba(255,255,255,0.08);
        flex-shrink: 0;
      }
      .pk-input, .pk-select {
        flex: 1; box-sizing: border-box; background: #121217;
        border: 1px solid rgba(255,255,255,0.16); border-radius: 12px;
        color: #fff; padding: 10px 12px; font-size: 14px; font-family: inherit;
      }
      .pk-btn {
        padding: 9px 13px; border-radius: 12px; border: none;
        background: linear-gradient(135deg, #6366f1, #a855f7);
        color: #fff; font-weight: 700; font-size: 13px; cursor: pointer;
      }
      .pk-msg-row {
        display: flex; gap: 9px; align-items: flex-end; max-width: 92%;
      }
      .pk-msg-row.me { align-self: flex-end; flex-direction: row-reverse; }
      .pk-avatar {
        width: 36px; height: 36px; border-radius: 50%; flex-shrink: 0;
        display: flex; align-items: center; justify-content: center;
        font-weight: 800; font-size: 13px; color: #fff;
      }
      .pk-bubble {
        background: #1d1d26; border: 1px solid rgba(255,255,255,0.07);
        border-radius: 14px; padding: 8px 11px; font-size: 13px; line-height: 1.4;
      }
      .pk-msg-row.me .pk-bubble { background: #4f46e5; border-color: transparent; }
      .pk-card {
        background: #1c1c24; border: 1px solid rgba(255,255,255,0.08);
        border-radius: 14px; padding: 12px;
      }
      .pk-grid-gifts {
        display: grid; grid-template-columns: repeat(2, 1fr); gap: 9px;
      }
      .scam-tag {
        background: #dc2626; color: #fff; padding: 1px 5px;
        border-radius: 4px; font-size: 9px; font-weight: 800; margin-left: 4px;
      }
      .pop-tag {
        background: linear-gradient(135deg,#f59e0b,#d97706); color: #000; padding: 1px 5px;
        border-radius: 4px; font-size: 9px; font-weight: 800; margin-left: 4px;
      }
    `;
    document.head.appendChild(style);
  }

  // =========================================================================
  // 7. РЕГИСТРАЦИЯ С ВЫБОРОМ ЛЮБОГО НОМЕРА МИРА + 1500 ⭐ + TG PREMIUM
  // =========================================================================
  function openCustomRegistrationScreen() {
    injectStyles();
    let regModal = document.getElementById('privatka-reg-modal');
    if (!regModal) {
      regModal = document.createElement('div');
      regModal.id = 'privatka-reg-modal';
      regModal.className = 'pk-overlay-modal open';
      document.body.appendChild(regModal);
    } else {
      regModal.classList.add('open');
    }

    regModal.innerHTML = `
      <div class="pk-header">
        <div style="font-weight:800;font-size:15px;">📱 Новый аккаунт Telegram</div>
        <span class="prem-badge">★ PREMIUM ∞ + 1500 ⭐</span>
      </div>
      <div class="pk-body">
        <div class="pk-card">
          <div style="font-weight:700;font-size:15px;">Выбери любой номер в мире</div>
          <div style="font-size:12px;color:#9ca3af;margin-top:4px;">
            При регистрации выдаётся чистый профиль, <b>1500 ⭐</b> и <b>Telegram Premium навсегда</b>.
          </div>
          <select class="pk-select" id="pk-reg-country" style="width:100%;margin-top:10px;">
            ${COUNTRY_PRESETS.map((c, i) => `<option value="${i}">${c.code} — ${c.name}</option>`).join('')}
          </select>
          <div style="display:flex;gap:8px;margin-top:8px;">
            <input class="pk-input" id="pk-reg-phone" value="+888 0000 7777" />
            <button class="pk-btn" id="pk-gen-phone">🎲</button>
          </div>
          <input class="pk-input" id="pk-reg-name" style="width:100%;margin-top:8px;" value="KWAMILOO" placeholder="Имя" />
          <input class="pk-input" id="pk-reg-user" style="width:100%;margin-top:8px;" value="kwamiloo" placeholder="Юзернейм" />
          <button class="pk-btn" id="pk-reg-submit" style="width:100%;margin-top:12px;background:linear-gradient(135deg,#10b981,#059669);">
            Создать аккаунт
          </button>
        </div>
      </div>
    `;

    const countrySel = document.getElementById('pk-reg-country');
    const phoneInput = document.getElementById('pk-reg-phone');
    countrySel.onchange = () => { phoneInput.value = COUNTRY_PRESETS[Number(countrySel.value)].sample; };
    document.getElementById('pk-gen-phone').onclick = () => {
      const preset = COUNTRY_PRESETS[Number(countrySel.value)];
      const r4 = () => Math.floor(1000 + Math.random() * 9000);
      phoneInput.value = `${preset.code} ${r4()} ${r4()}`;
    };

    document.getElementById('pk-reg-submit').onclick = () => {
      const fresh = {
        ...JSON.parse(JSON.stringify(DEFAULT_STATE)),
        registered: true,
        phone: (phoneInput.value || '').trim() || '+888 0808 9999',
        name: (document.getElementById('pk-reg-name').value || '').trim() || 'KWAMILOO',
        username: (document.getElementById('pk-reg-user').value || '').trim().replace(/^@/, '') || 'kwamiloo',
        stars: 1500,
        premium: true
      };
      saveState(fresh);
      regModal.classList.remove('open');
      openMainApp(fresh);
      setTimeout(spawnIncomingPeerDm, 1200);
    };
      }
    
