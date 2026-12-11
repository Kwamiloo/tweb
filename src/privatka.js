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
  // 2. ПОПУЛЯРНЫЕ И НЕПОПУЛЯРНЫЕ ТИПЫ + КАНАЛЫ + СОСТОЯНИЕ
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

  const NAME_A = ['Саня', 'Даня', 'Влад', 'Кирилл', 'Арсен', 'Тёма', 'Макс', 'Егор', 'Лёха', 'Дима', 'shadow', 'm1rage', 'drip', 'velvet', 'ghost', 'toxic', 'neon', 'scar', 'blade', 'night', 'cry', 'soul', 'void', 'ice', 'lil'];
  const NAME_B = ['otc', 'nft', 'ton', 'dealer', 'trade', 'flip', 'gang', '777', '999', 'msk', 'spb', 'plug', 'holder', 'sniper', 'gem'];
  const AVATAR_BG = ['linear-gradient(135deg,#ef4444,#991b1b)', 'linear-gradient(135deg,#f59e0b,#b45309)', 'linear-gradient(135deg,#10b981,#065f46)', 'linear-gradient(135deg,#3b82f6,#1e40af)', 'linear-gradient(135deg,#8b5cf6,#5b21b6)', 'linear-gradient(135deg,#ec4899,#9d174d)', 'linear-gradient(135deg,#06b6d4,#155e75)', 'linear-gradient(135deg,#6366f1,#3730a3)'];
  const AVATAR_SYM = ['⚡', '🔥', '💎', '🦊', '🐉', '🎭', '🐺', '💀', '🪐', '🗡️', '🧿', ''];
  const usedNames = new Set();

  function createTraderBot(forcePopular = null) {
    const isPopular = forcePopular !== null ? forcePopular : Math.random() < 0.35;
    let displayName = '', username = '', bg = '', avatarText = '';

    if (isPopular) {
      const base = POPULAR_PERSONAS[Math.floor(Math.random() * POPULAR_PERSONAS.length)];
      if (!usedNames.has(base.displayName) && Math.random() < 0.7) {
        displayName = base.displayName; username = base.username; bg = base.bg; avatarText = base.avatarText;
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
    const connectionPower = isPopular ? +(0.76 + Math.random() * 0.18).toFixed(2) : +(0.12 + Math.random() * 0.22).toFixed(2);

    return { id: 'bot_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), displayName, username, bg, avatarText, isPopular, connectionPower, isActuallyScammer, hasVisualScamBadge };
  }

  const REAL_TG_CHANNELS = [
    { handle: '@durov', title: 'Pavel Durov', subs: '11.4M', badge: '✓', bg: 'linear-gradient(135deg,#0284c7,#38bdf8)', topics: ['Telegram Stars and collectible gifts continue to break records — millions of users trade limited NFTs directly inside chats.', 'Privacy is not for sale. Decentralized infrastructure ensures freedom across every region.'] },
    { handle: '@fragment', title: 'Fragment Auctions', subs: '1.9M', badge: '✓', bg: 'linear-gradient(135deg,#1e293b,#475569)', topics: ['📊 Объём торгов коллекционными подарками обновил рекорд. В лидерах роста: Plush Pepe и Durov’s Cap.', '⚡ Новые анонимные номера +888 и редкие юзернеймы доступны на открытом аукционе.'] },
    { handle: '@gifts_pulse', title: 'Gift Floor Radar | 125 NFT', subs: '482K', badge: '🔥', bg: 'linear-gradient(135deg,#7c3aed,#ec4899)', topics: ['🚨 Крупные скупщики (включая мисседа и топов OTC) выметают мифики с пола, аккуратнее с кидками — медийки сносят без предупреждения.', '📈 Сводка по 125 коллекциям: средний флор прибавил +6.8% за последние часы.'] },
    { handle: '@mellstroy_otc', title: 'MELLSTROY | ЛУДКА И NFT', subs: '2.6M', badge: '★', bg: 'linear-gradient(135deg,#9333ea,#4f46e5)', topics: ['Залетел в стакан, скупил пачку Plush Pepe и Golden Dragon. Кто хочет продать редкие номера — кидайте в лс.', 'Клоунов, которые пытаются скамить в личке, отправляем в снос за 5 минут.'] }
  ];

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
    registered: false, phone: '+888 0808 9999', name: 'KWAMILOO', username: 'kwamiloo',
    stars: 1500, premium: true, statusEmoji: '🐸', gifts: [],
    marketMultipliers: {}, lastMarketSync: 0, traderChat: [], peerDms: [],
    buyoutDm: {
      stage: 'idle', targetUser: '', targetIsPopular: false, tariffs: null,
      messages: [{ from: 'broker', text: 'на связи. если на тебя наехали или льёт снос кто-то из топов/ноунеймов — кидай @юз сюда, порешаем.', time: '12:00' }]
    }
  };
    function getState() {
    try {
      const saved = JSON.parse(localStorage.getItem('privatka_state') || 'null');
      if (!saved) return JSON.parse(JSON.stringify(DEFAULT_STATE));
      return {
        ...JSON.parse(JSON.stringify(DEFAULT_STATE)), ...saved,
        peerDms: saved.peerDms || [],
        buyoutDm: { ...JSON.parse(JSON.stringify(DEFAULT_STATE.buyoutDm)), ...(saved.buyoutDm || {}) }
      };
    } catch { return JSON.parse(JSON.stringify(DEFAULT_STATE)); }
  }

  function saveState(state) { localStorage.setItem('privatka_state', JSON.stringify(state)); }
  function nowTime() { const d = new Date(); return d.getHours().toString().padStart(2, '0') + ':' + d.getMinutes().toString().padStart(2, '0'); }

  function syncRealMarket(force = false) {
    const state = getState();
    const now = Date.now();
    if (!force && now - (state.lastMarketSync || 0) < 25000 && Object.keys(state.marketMultipliers || {}).length === RAW_COLLECTIONS.length) return state;
    const seed = Math.floor(now / 25000);
    const mults = {};
    RAW_COLLECTIONS.forEach((c, idx) => {
      const wave = Math.sin(seed * 0.7 + idx * 1.3) * 0.15;
      const noise = ((idx * 17 + seed) % 11 - 5) * 0.015;
      mults[c[1]] = Math.max(0.65, +(1 + wave + noise).toFixed(3));
    });
    state.marketMultipliers = mults; state.lastMarketSync = now; saveState(state);
    return state;
  }

  function getCatalogWithLivePrices() {
    const state = syncRealMarket(false);
    return RAW_COLLECTIONS.map((c, idx) => {
      const mult = state.marketMultipliers[c[1]] || 1;
      return { index: idx + 1, name: c[0], slug: c[1], price: Math.max(15, Math.round(c[2] * mult)), diffPct: Math.round((mult - 1) * 100), rarity: c[3], emoji: c[4] };
    });
  }

  function triggerRetaliationFromBot(state, bot, reasonLabel) {
    if (Math.random() <= bot.connectionPower) {
      const popMult = bot.isPopular ? 2.2 : 1.0;
      const mult = Math.max(1, (state.stars || 1500) / 1500) * popMult * (0.9 + Math.random() * 0.35);
      state.buyoutDm.targetUser = '@' + bot.username;
      state.buyoutDm.targetIsPopular = bot.isPopular;
      state.buyoutDm.stage = 'awaiting_tariff';
      state.buyoutDm.tariffs = {
        cheap: { title: 'Дешёвый (плохой)', price: Math.floor((80 + Math.random() * 90) * mult), chance: bot.isPopular ? Math.floor(12 + Math.random() * 10) : Math.floor(25 + Math.random() * 12), color: '#ef4444' },
        medium: { title: 'Средний', price: Math.floor((280 + Math.random() * 260) * mult), chance: bot.isPopular ? Math.floor(40 + Math.random() * 12) : Math.floor(55 + Math.random() * 12), color: '#f59e0b' },
        high: { title: 'Дорогой (высокий)', price: Math.floor((800 + Math.random() * 700) * mult), chance: bot.isPopular ? Math.floor(78 + Math.random() * 8) : Math.floor(86 + Math.random() * 6), color: '#10b981' }
      };
      state.buyoutDm.messages.push({
        from: 'broker',
        text: bot.isPopular
          ? `🚨 ТРЕВОГА! Ты ${reasonLabel} популярного типа ${bot.displayName} (@${bot.username}). У него мощные связи — он уже зарядил на тебя снос! Залетай к Решале, откуп будет дорогой.`
          : `⚠️ Инфа от Решалы: ноунейм @${bot.username} обиделся (${reasonLabel}) и смог наскрести на снос. Зайди к Решале, если хочешь откупиться.`,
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

    state.peerDms.unshift({ id: bot.id, bot, offerType, offerItem: offerType === 'buy_from_player' ? targetPlayerGift : randomNft, offerPrice, status: 'active', unread: true, messages: [{ from: 'peer', text: openingText, time: nowTime() }] });
    if (state.peerDms.length > 25) state.peerDms.pop();
    saveState(state);
    updateUnreadBadge();
  }

  function updateUnreadBadge() {
    const unread = (getState().peerDms || []).filter(d => d.unread).length;
    const badge = document.getElementById('pk-dm-unread-badge');
    if (badge) badge.textContent = unread > 0 ? ` (${unread})` : '';
  }

  function injectStyles() {
    if (document.getElementById('privatka-core-styles')) return;
    const style = document.createElement('style');
    style.id = 'privatka-core-styles';
    style.textContent = `
      #privatka-status-bar { position: fixed; top: 8px; right: 10px; z-index: 99998; display: flex; align-items: center; gap: 6px; background: rgba(20, 20, 26, 0.94); border: 1px solid rgba(135, 116, 225, 0.5); backdrop-filter: blur(10px); padding: 5px 10px; border-radius: 999px; color: #fff; font-family: -apple-system, sans-serif; font-size: 12px; font-weight: 700; }
      .prem-badge { background: linear-gradient(135deg, #6c5ce7, #a855f7, #ec4899); padding: 3px 8px; border-radius: 999px; font-size: 11px; cursor: pointer; }
      .stars-count { color: #ffd43b; }
      #privatka-bottom-dock { position: fixed; bottom: 10px; left: 8px; right: 8px; z-index: 99998; display: flex; gap: 6px; overflow-x: auto; padding-bottom: 2px; }
      .pk-dock-btn { border: none; border-radius: 999px; padding: 9px 12px; font-size: 12px; font-weight: 700; color: #fff; cursor: pointer; white-space: nowrap; box-shadow: 0 4px 14px rgba(0,0,0,0.45); font-family: -apple-system, sans-serif; flex-shrink: 0; }
      .pk-overlay-modal { position: fixed; inset: 0; z-index: 100000; background: #0e0e13; display: none; flex-direction: column; color: #fff; font-family: -apple-system, sans-serif; }
      .pk-overlay-modal.open { display: flex; }
      .pk-header { display: flex; align-items: center; justify-content: space-between; padding: 12px 14px; background: #181820; border-bottom: 1px solid rgba(255,255,255,0.08); flex-shrink: 0; }
      .pk-close { background: rgba(255,255,255,0.12); border: none; color: #fff; border-radius: 8px; padding: 6px 11px; font-weight: 700; cursor: pointer; }
      .pk-body { flex: 1; overflow-y: auto; padding: 12px 14px; display: flex; flex-direction: column; gap: 10px; }
      .pk-chat-input-bar { display: flex; gap: 8px; padding: 10px 12px; background: #181820; border-top: 1px solid rgba(255,255,255,0.08); flex-shrink: 0; }
      .pk-input, .pk-select { flex: 1; box-sizing: border-box; background: #121217; border: 1px solid rgba(255,255,255,0.16); border-radius: 12px; color: #fff; padding: 10px 12px; font-size: 14px; font-family: inherit; }
      .pk-btn { padding: 9px 13px; border-radius: 12px; border: none; background: linear-gradient(135deg, #6366f1, #a855f7); color: #fff; font-weight: 700; font-size: 13px; cursor: pointer; }
      .pk-msg-row { display: flex; gap: 9px; align-items: flex-end; max-width: 92%; }
      .pk-msg-row.me { align-self: flex-end; flex-direction: row-reverse; }
      .pk-avatar { width: 36px; height: 36px; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 13px; color: #fff; }
      .pk-bubble { background: #1d1d26; border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; padding: 8px 11px; font-size: 13px; line-height: 1.4; }
      .pk-msg-row.me .pk-bubble { background: #4f46e5; border-color: transparent; }
      .pk-card { background: #1c1c24; border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 12px; }
      .pk-grid-gifts { display: grid; grid-template-columns: repeat(2, 1fr); gap: 9px; }
      .scam-tag { background: #dc2626; color: #fff; padding: 1px 5px; border-radius: 4px; font-size: 9px; font-weight: 800; margin-left: 4px; }
      .pop-tag { background: linear-gradient(135deg,#f59e0b,#d97706); color: #000; padding: 1px 5px; border-radius: 4px; font-size: 9px; font-weight: 800; margin-left: 4px; }
    `;
    document.head.appendChild(style);
  }

  function openCustomRegistrationScreen() {
    injectStyles();
    let regModal = document.getElementById('privatka-reg-modal');
    if (!regModal) { regModal = document.createElement('div'); regModal.id = 'privatka-reg-modal'; regModal.className = 'pk-overlay-modal open'; document.body.appendChild(regModal); }
    else { regModal.classList.add('open'); }

    regModal.innerHTML = `
      <div class="pk-header"><div style="font-weight:800;font-size:15px;">📱 Новый аккаунт Telegram</div><span class="prem-badge">★ PREMIUM ∞ + 1500 ⭐</span></div>
      <div class="pk-body">
        <div class="pk-card">
          <div style="font-weight:700;font-size:15px;">Выбери любой номер в мире</div>
          <div style="font-size:12px;color:#9ca3af;margin-top:4px;">Выдаётся чистый профиль, <b>1500 ⭐</b> и <b>Telegram Premium навсегда</b>.</div>
          <select class="pk-select" id="pk-reg-country" style="width:100%;margin-top:10px;">${COUNTRY_PRESETS.map((c, i) => `<option value="${i}">${c.code} — ${c.name}</option>`).join('')}</select>
          <div style="display:flex;gap:8px;margin-top:8px;"><input class="pk-input" id="pk-reg-phone" value="+888 0000 7777" /><button class="pk-btn" id="pk-gen-phone">🎲</button></div>
          <input class="pk-input" id="pk-reg-name" style="width:100%;margin-top:8px;" value="KWAMILOO" placeholder="Имя" />
          <input class="pk-input" id="pk-reg-user" style="width:100%;margin-top:8px;" value="kwamiloo" placeholder="Юзернейм" />
          <button class="pk-btn" id="pk-reg-next" style="width:100%;margin-top:12px;">Далее → Получить код</button>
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

    document.getElementById('pk-reg-next').onclick = () => {
      const phone = (phoneInput.value || '').trim() || '+888 0808 9999';
      const name = (document.getElementById('pk-reg-name').value || '').trim() || 'KWAMILOO';
      const username = (document.getElementById('pk-reg-user').value || '').trim().replace(/^@/, '') || 'kwamiloo';
      const generatedCode = String(Math.floor(10000 + Math.random() * 89999));

      regModal.innerHTML = `
        <div class="pk-header"><button class="pk-close" id="pk-code-back">← Назад</button><div style="font-weight:800;font-size:14px;">Подтверждение номера</div><span class="prem-badge">SMS / TG</span></div>
        <div class="pk-body">
          <div class="pk-card" style="text-align:center;">
            <div style="font-size:38px;margin-bottom:6px;">📩</div>
            <div style="font-weight:800;font-size:16px;">${phone}</div>
            <div style="font-size:12px;color:#9ca3af;margin-top:4px;">Введи 5-значный код подтверждения.</div>
            <div style="margin-top:10px;padding:8px;border-radius:10px;background:rgba(16,185,129,0.14);border:1px solid rgba(16,185,129,0.35);font-size:12px;color:#34d399;">
              💬 Код: <b style="font-size:15px;letter-spacing:2px;">${generatedCode}</b>
            </div>
            <input class="pk-input" id="pk-reg-code" maxlength="5" inputmode="numeric" placeholder="5 цифр кода..." style="width:100%;margin-top:12px;text-align:center;font-size:20px;letter-spacing:6px;font-weight:800;" />
            <button class="pk-btn" id="pk-reg-submit" style="width:100%;margin-top:12px;background:linear-gradient(135deg,#10b981,#059669);">Подтвердить и войти</button>
          </div>
        </div>
      `;

      document.getElementById('pk-code-back').onclick = openCustomRegistrationScreen;
      const finishLogin = () => {
        const fresh = { ...JSON.parse(JSON.stringify(DEFAULT_STATE)), registered: true, phone, name, username, stars: 1500, premium: true };
        saveState(fresh); regModal.classList.remove('open'); openMainApp(fresh); setTimeout(spawnIncomingPeerDm, 1200);
      };
      const codeInp = document.getElementById('pk-reg-code');
      codeInp.focus();
      codeInp.oninput = () => { codeInp.value = (codeInp.value || '').replace(/\D/g, ''); if (codeInp.value.length === 5) setTimeout(finishLogin, 250); };
      document.getElementById('pk-reg-submit').onclick = () => { if ((codeInp.value || '').replace(/\D/g, '').length < 5) return alert('Введи 5 цифр кода!'); finishLogin(); };
    };
  }
    function openPeerDmsModal(selectedId = null) {
    let modal = document.getElementById('privatka-peer-dms');
    if (!modal) { modal = document.createElement('div'); modal.id = 'privatka-peer-dms'; modal.className = 'pk-overlay-modal'; document.body.appendChild(modal); }
    modal.classList.add('open');

    const renderListOrThread = () => {
      const state = getState();
      if (!selectedId) {
        modal.innerHTML = `
          <div class="pk-header">
            <div style="font-weight:800;font-size:15px;">📩 Личные сообщения (${state.peerDms.length})</div>
            <div style="display:flex;gap:6px;"><button class="pk-close" id="pk-spawn-dm-now">+ Оффер</button><button class="pk-close" id="pk-pd-close">✕</button></div>
          </div>
          <div class="pk-body">
            ${state.peerDms.length === 0 ? '<div style="color:#9ca3af;font-size:13px;">Пока никто не написал, нажми «+ Оффер» или подожди.</div>' : ''}
            ${state.peerDms.map(d => {
              const lastMsg = d.messages[d.messages.length - 1];
              return `
                <div class="pk-card" data-open-peer="${d.id}" style="display:flex;gap:10px;align-items:center;cursor:pointer;border-color:${d.unread ? '#6366f1' : 'rgba(255,255,255,0.08)'};">
                  <div class="pk-avatar" style="background:${d.bot.bg};">${d.bot.avatarText}</div>
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <span style="font-weight:700;font-size:13px;">${d.bot.displayName}${d.bot.isPopular ? '<span class="pop-tag">POPULAR</span>' : ''}${d.bot.hasVisualScamBadge ? '<span class="scam-tag">SCAM</span>' : ''}</span>
                      <span style="font-size:11px;color:#9ca3af;">${lastMsg ? lastMsg.time : ''}</span>
                    </div>
                    <div style="font-size:12px;color:#9ca3af;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;">${lastMsg ? lastMsg.text : ''}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
        document.getElementById('pk-pd-close').onclick = () => modal.classList.remove('open');
        document.getElementById('pk-spawn-dm-now').onclick = () => { spawnIncomingPeerDm(); renderListOrThread(); };
        modal.querySelectorAll('[data-open-peer]').forEach(el => {
          el.onclick = () => {
            selectedId = el.dataset.openPeer;
            const s = getState();
            const found = s.peerDms.find(x => x.id === selectedId);
            if (found) { found.unread = false; saveState(s); updateUnreadBadge(); }
            renderListOrThread();
          };
        });
        return;
      }

      const thread = state.peerDms.find(d => d.id === selectedId);
      if (!thread) { selectedId = null; return renderListOrThread(); }

      modal.innerHTML = `
        <div class="pk-header">
          <div style="display:flex;align-items:center;gap:8px;">
            <button class="pk-close" id="pk-back-list">←</button>
            <div class="pk-avatar" style="background:${thread.bot.bg};width:32px;height:32px;">${thread.bot.avatarText}</div>
            <div>
              <div style="font-weight:700;font-size:13px;">${thread.bot.displayName}${thread.bot.isPopular ? '<span class="pop-tag">POPULAR</span>' : ''}${thread.bot.hasVisualScamBadge ? '<span class="scam-tag">SCAM</span>' : ''}</div>
              <div style="font-size:11px;color:#9ca3af;">@${thread.bot.username} · связи: ${thread.bot.isPopular ? 'высокие' : 'слабые'}</div>
            </div>
          </div>
          <button class="pk-close" id="pk-threat-btn" style="background:#dc2626;font-size:11px;">⚠️ Снос</button>
        </div>
        <div class="pk-body" id="pk-peer-feed">
          ${thread.messages.map(m => `
            <div class="pk-msg-row ${m.from === 'me' ? 'me' : ''}">
              <div class="pk-avatar" style="background:${m.from === 'me' ? '#4f46e5' : thread.bot.bg};">${m.from === 'me' ? (state.statusEmoji || '😎') : thread.bot.avatarText}</div>
              <div class="pk-bubble"><div>${m.text}</div><div style="font-size:10px;opacity:0.6;text-align:right;margin-top:2px;">${m.time}</div></div>
            </div>
          `).join('')}
          ${thread.status === 'active' ? `
            <div class="pk-card" style="padding:10px;display:flex;flex-direction:column;gap:7px;">
              <button class="pk-btn" id="pk-deal-go-first" style="background:#10b981;font-size:12px;">🤝 Честная сделка (${thread.offerPrice} ⭐)</button>
              <button class="pk-btn" id="pk-scam-him-btn" style="background:#f59e0b;color:#000;font-size:12px;">🦊 Попытаться кинуть его (заскамить)</button>
            </div>
          ` : ''}
        </div>
        <div class="pk-chat-input-bar"><input class="pk-input" id="pk-peer-input" placeholder="Ответить или наехать..." /><button class="pk-btn" id="pk-peer-send">➤</button></div>
      `;

      const feed = document.getElementById('pk-peer-feed'); feed.scrollTop = feed.scrollHeight;
      document.getElementById('pk-back-list').onclick = () => { selectedId = null; renderListOrThread(); };

      const dealBtn = document.getElementById('pk-deal-go-first');
      if (dealBtn) {
        dealBtn.onclick = () => {
          const s = getState(); const t = s.peerDms.find(x => x.id === selectedId);
          if (!t || t.status !== 'active') return;
          if (t.offerType === 'sell_to_player') {
            if (s.stars < t.offerPrice) return alert(`Не хватает звёзд (${t.offerPrice} ⭐)`);
            s.stars -= t.offerPrice;
            t.messages.push({ from: 'me', text: `перевёл ${t.offerPrice} ⭐, жду ${t.offerItem.name}`, time: nowTime() });
            if (t.bot.isActuallyScammer) { t.status = 'scammed'; t.messages.push({ from: 'peer', text: 'спасибо за звёзды, гифта не будет 🦣', time: nowTime() }); }
            else { t.status = 'completed'; s.gifts.push({ uid: Date.now() + Math.random(), slug: t.offerItem.slug, name: t.offerItem.name, emoji: t.offerItem.emoji, buyPrice: t.offerPrice, number: Math.floor(1 + Math.random() * 5000) }); t.messages.push({ from: 'peer', text: `отправил ${t.offerItem.name}! всё ровно 🤝`, time: nowTime() }); }
          } else {
            const gIdx = s.gifts.findIndex(g => String(g.uid) === String(t.offerItem.uid));
            if (gIdx === -1) { t.status = 'completed'; t.messages.push({ from: 'peer', text: 'у тебя этого подарка уже нет', time: nowTime() }); saveState(s); return renderListOrThread(); }
            const removed = s.gifts.splice(gIdx, 1)[0];
            t.messages.push({ from: 'me', text: `передал ${removed.name} #${removed.number}, жду ${t.offerPrice} ⭐`, time: nowTime() });
            if (t.bot.isActuallyScammer) { t.status = 'scammed'; t.messages.push({ from: 'peer', text: 'подарок забрал, звёзд не будет 🤡', time: nowTime() }); }
            else { t.status = 'completed'; s.stars += t.offerPrice; t.messages.push({ from: 'peer', text: `закинул ${t.offerPrice} ⭐, проверяй!`, time: nowTime() }); }
          }
          saveState(s); refreshTopBar(s); renderListOrThread();
        };
      }

      const scamHimBtn = document.getElementById('pk-scam-him-btn');
      if (scamHimBtn) {
        scamHimBtn.onclick = () => {
          const s = getState(); const t = s.peerDms.find(x => x.id === selectedId);
          if (!t || t.status !== 'active') return;
          t.messages.push({ from: 'me', text: 'кидай первый, я сразу следом переведу', time: nowTime() });
          if (Math.random() < (t.bot.isPopular ? 0.15 : 0.55)) {
            if (t.offerType === 'sell_to_player') { s.gifts.push({ uid: Date.now() + Math.random(), slug: t.offerItem.slug, name: t.offerItem.name, emoji: t.offerItem.emoji, buyPrice: 0, number: Math.floor(1 + Math.random() * 5000) }); t.messages.push({ from: 'peer', text: `скинул ${t.offerItem.name} первым, жду ${t.offerPrice} ⭐...`, time: nowTime() }); }
            else { s.stars += t.offerPrice; t.messages.push({ from: 'peer', text: `перевёл ${t.offerPrice} ⭐ первым, кидай гифт...`, time: nowTime() }); }
            t.messages.push({ from: 'me', text: 'ахахах спс за лут, в чс 🦊', time: nowTime() }); t.status = 'scammed';
            const ret = triggerRetaliationFromBot(s, t.bot, 'заскамил');
            t.messages.push({ from: 'peer', text: ret ? 'ты кого кинуть решил?! жди снос от моих связей' : 'ну ты и крыса конечно...', time: nowTime() });
          } else {
            t.status = 'completed';
            const ret = triggerRetaliationFromBot(s, t.bot, 'попытался кинуть');
            t.messages.push({ from: 'peer', text: t.bot.isPopular ? 'кого ты лечишь, за попытку кидка ща снос прилетит' : 'не, первым не кидаю', time: nowTime() });
            if (ret) alert(`⚠️ ${t.bot.displayName} заказал на тебя снос! Открой «🕶️ Решала».`);
          }
          saveState(s); refreshTopBar(s); renderListOrThread();
        };
      }

      const executeThreat = (customText = null) => {
        const s = getState(); const t = s.peerDms.find(x => x.id === selectedId); if (!t) return;
        t.messages.push({ from: 'me', text: customText || `слышь @${t.bot.username}, откуп или снос.`, time: nowTime() });
        if (Math.random() < (t.bot.isPopular ? 0.14 : 0.48)) {
          const buyout = Math.floor((t.bot.isPopular ? 450 : 150) + Math.random() * 350);
          s.stars += buyout; t.status = 'completed';
          t.messages.push({ from: 'peer', text: `ладно не сноси, закинул ${buyout} ⭐ 🙏`, time: nowTime() });
          refreshTopBar(s);
        } else {
          const ret = triggerRetaliationFromBot(s, t.bot, 'угрожал сносом');
          t.messages.push({ from: 'peer', text: t.bot.isPopular ? 'хахах ты МНЕ угрожаешь? жди ответный снос' : (ret ? 'сам ща в снос улетишь' : 'иди гуляй, не пугай'), time: nowTime() });
          if (ret) alert(`🚨 ${t.bot.displayName} задействовал связи! Залетай в «🕶️ Решала».`);
        }
        saveState(s); renderListOrThread();
      };

      document.getElementById('pk-threat-btn').onclick = () => executeThreat();
      const sendPeerText = () => {
        const inp = document.getElementById('pk-peer-input'); const txt = (inp.value || '').trim(); if (!txt) return;
        if (/снос|снесу|откуп|нах/i.test(txt)) return executeThreat(txt);
        const s = getState(); const t = s.peerDms.find(x => x.id === selectedId);
        t.messages.push({ from: 'me', text: txt, time: nowTime() });
        t.messages.push({ from: 'peer', text: 'ну чё решаем по сделке?', time: nowTime() });
        saveState(s); renderListOrThread();
      };
      document.getElementById('pk-peer-send').onclick = sendPeerText;
      document.getElementById('pk-peer-input').onkeydown = (e) => { if (e.key === 'Enter') sendPeerText(); };
    };
    renderListOrThread();
  }

  function openBuyoutDmModal() {
    let modal = document.getElementById('privatka-buyout-dm');
    if (!modal) { modal = document.createElement('div'); modal.id = 'privatka-buyout-dm'; modal.className = 'pk-overlay-modal'; document.body.appendChild(modal); }
    modal.classList.add('open');

    const renderDm = () => {
      const state = getState(); const dm = state.buyoutDm;
      modal.innerHTML = `
        <div class="pk-header">
          <div style="display:flex;align-items:center;gap:10px;"><div class="pk-avatar" style="background:linear-gradient(135deg,#dc2626,#7f1d1d);">🕶️</div><div><div style="font-weight:800;font-size:14px;">Решала // Откупы</div><div style="font-size:11px;color:#34d399;">в сети · ⭐ ${state.stars}</div></div></div>
          <button class="pk-close" id="pk-dm-close">✕</button>
        </div>
        <div class="pk-body" id="pk-dm-feed">
          ${dm.messages.map(m => `<div class="pk-msg-row ${m.from === 'me' ? 'me' : ''}"><div class="pk-avatar" style="background:${m.from === 'me' ? '#4f46e5' : 'linear-gradient(135deg,#dc2626,#7f1d1d)'};">${m.from === 'me' ? (state.statusEmoji || '😎') : '🕶️'}</div><div class="pk-bubble"><div>${m.text}</div><div style="font-size:10px;opacity:0.6;text-align:right;margin-top:2px;">${m.time}</div></div></div>`).join('')}
          ${dm.stage === 'awaiting_tariff' && dm.tariffs ? `
            <div class="pk-card" style="border-color:rgba(245,158,11,0.45);">
              <div style="font-weight:700;font-size:13px;margin-bottom:8px;">Тарифы откупа от <span style="color:#f87171;">${dm.targetUser}</span>:</div>
              <div style="display:flex;flex-direction:column;gap:7px;">
                ${Object.entries(dm.tariffs).map(([k, t]) => `<button class="pk-btn" data-dm-tier="${k}" style="text-align:left;background:#14141c;border:1px solid ${t.color};"><div style="display:flex;justify-content:space-between;"><span style="color:${t.color};">${t.title}</span><span style="color:#ffd43b;">${t.price} ⭐</span></div><div style="font-size:11px;color:#9ca3af;font-weight:400;">Шанс: <b>${t.chance}%</b> ${k === 'high' ? '(не 100%)' : ''}</div></button>`).join('')}
                <button class="pk-btn" id="pk-dm-refuse" style="background:#dc2626;">Послать нахер (снос)</button>
              </div>
            </div>
          ` : ''}
          ${dm.stage === 'awaiting_fail_choice' ? `
            <div class="pk-card" style="border-color:#ef4444;">
              <div style="font-weight:700;font-size:13px;margin-bottom:8px;">Не повезло — теперь снос или извинения:</div>
              <button class="pk-btn" id="pk-dm-take-ban" style="width:100%;background:#dc2626;margin-bottom:7px;">💀 Принять снос</button>
              <button class="pk-btn" id="pk-dm-apologize" style="width:100%;background:rgba(255,255,255,0.12);">🙏 Извиниться перед ${dm.targetUser}</button>
            </div>
          ` : ''}
        </div>
        <div class="pk-chat-input-bar"><input class="pk-input" id="pk-dm-input" placeholder="Например: здорова нужен откуп..." /><button class="pk-btn" id="pk-dm-send">➤</button></div>
      `;

      const feed = document.getElementById('pk-dm-feed'); feed.scrollTop = feed.scrollHeight;
      document.getElementById('pk-dm-close').onclick = () => modal.classList.remove('open');
      const handleDemolish = (reason) => { localStorage.removeItem('privatka_state'); alert(`💀 СНОС АККАУНТА!\n${reason}`); modal.classList.remove('open'); openCustomRegistrationScreen(); };

      modal.querySelectorAll('[data-dm-tier]').forEach(btn => {
        btn.onclick = () => {
          const s = getState(); const tier = s.buyoutDm.tariffs[btn.dataset.dmTier];
          if (s.stars < tier.price) return alert(`Нужно ${tier.price} ⭐`);
          s.stars -= tier.price;
          s.buyoutDm.messages.push({ from: 'me', text: `беру «${tier.title}» за ${tier.price} ⭐`, time: nowTime() });
          const roll = Math.floor(1 + Math.random() * 100);
          if (roll <= tier.chance) { s.buyoutDm.stage = 'idle'; s.buyoutDm.tariffs = null; s.buyoutDm.messages.push({ from: 'broker', text: `✅ повезло (${roll}/${tier.chance}%). снос отменён.`, time: nowTime() }); }
          else { s.buyoutDm.stage = 'awaiting_fail_choice'; s.buyoutDm.messages.push({ from: 'broker', text: `❌ не повезло (${roll} при шансе ${tier.chance}%). либо снос, либо извинения.`, time: nowTime() }); }
          saveState(s); refreshTopBar(s); renderDm();
        };
      });

      const refuseBtn = document.getElementById('pk-dm-refuse'); if (refuseBtn) refuseBtn.onclick = () => handleDemolish(`Ты послал их — снос.`);
      const banBtn = document.getElementById('pk-dm-take-ban'); if (banBtn) banBtn.onclick = () => handleDemolish(`Откуп не сработал — снос.`);
      const apolBtn = document.getElementById('pk-dm-apologize');
      if (apolBtn) apolBtn.onclick = () => { const s = getState(); s.buyoutDm.stage = 'idle'; s.buyoutDm.tariffs = null; s.buyoutDm.messages.push({ from: 'me', text: `извиняюсь, был не прав 🙏`, time: nowTime() }, { from: 'broker', text: `принято, снос отменили.`, time: nowTime() }); saveState(s); renderDm(); };

      const sendMsg = () => {
        const inp = document.getElementById('pk-dm-input'); const txt = (inp.value || '').trim(); if (!txt) return;
        const s = getState(); s.buyoutDm.messages.push({ from: 'me', text: txt, time: nowTime() });
        if (/пош[её]л|нах/i.test(txt)) return handleDemolish('Ты послал решалу — прилетел снос.');
        const mention = txt.match(/@[a-zA-Z0-9_]{3,32}/);
        if (s.buyoutDm.stage === 'awaiting_target' || mention) {
          const targetUser = mention ? mention[0] : '@' + txt.replace(/^@|\s+/g, '_');
          const isPop = POPULAR_PERSONAS.some(p => '@' + p.username === targetUser.toLowerCase()) || Math.random() < 0.4;
          const mult = Math.max(1, (s.stars || 1500) / 1500) * (isPop ? 2.1 : 1.0) * (0.85 + Math.random() * 0.4);
          s.buyoutDm.targetUser = targetUser; s.buyoutDm.targetIsPopular = isPop; s.buyoutDm.stage = 'awaiting_tariff';
          s.buyoutDm.tariffs = {
            cheap: { title: 'Дешёвый (плохой)', price: Math.floor((70 + Math.random() * 85) * mult), chance: isPop ? 18 : 26, color: '#ef4444' },
            medium: { title: 'Средний', price: Math.floor((250 + Math.random() * 240) * mult), chance: isPop ? 46 : 56, color: '#f59e0b' },
            high: { title: 'Дорогой (высокий)', price: Math.floor((740 + Math.random() * 650) * mult), chance: isPop ? 82 : 89, color: '#10b981' }
          };
          s.buyoutDm.messages.push({ from: 'broker', text: `пробил ${targetUser}. вот тарифы на сейчас:`, time: nowTime() });
        } else if (/откуп|здорова|привет|ку|снос/i.test(txt)) {
          s.buyoutDm.stage = 'awaiting_target';
          s.buyoutDm.messages.push({ from: 'broker', text: 'здорова. кинь @юз типа, от которого нужен снос/откуп.', time: nowTime() });
        } else {
          s.buyoutDm.messages.push({ from: 'broker', text: 'напиши, что нужен откуп, и скинь @юз типа.', time: nowTime() });
        }
        saveState(s); renderDm();
      };
      document.getElementById('pk-dm-send').onclick = sendMsg;
      document.getElementById('pk-dm-input').onkeydown = (e) => { if (e.key === 'Enter') sendMsg(); };
    };
    renderDm();
  }

  function openTradersChatModal() {
    let modal = document.getElementById('privatka-traders-chat');
    if (!modal) { modal = document.createElement('div'); modal.id = 'privatka-traders-chat'; modal.className = 'pk-overlay-modal'; document.body.appendChild(modal); }
    modal.classList.add('open');

    const initS = getState();
    if (!initS.traderChat || initS.traderChat.length === 0) {
      const cat = getCatalogWithLivePrices();
      initS.traderChat = [true, false, true, false].map(isPop => {
        const b = createTraderBot(isPop); const item = cat[Math.floor(Math.random() * cat.length)];
        return { isMe: false, sender: b.displayName, username: b.username, bg: b.bg, avatarText: b.avatarText, isPopular: b.isPopular, hasScam: b.hasVisualScamBadge, text: isPop ? `скупаю ${item.name} по ${Math.round(item.price * 1.08)} ⭐` : `продам ${item.name} за ${Math.round(item.price * 0.94)} ⭐`, time: nowTime() };
      });
      saveState(initS);
    }

    const renderChat = () => {
      const s = getState();
      modal.innerHTML = `
        <div class="pk-header"><div><div style="font-weight:800;font-size:15px;">💬 OTC Чат трейдеров</div><div style="font-size:11px;color:#34d399;">онлайн: ${175 + Math.floor(Math.random() * 85)}</div></div><button class="pk-close" id="pk-tc-close">✕</button></div>
        <div class="pk-body" id="pk-tc-feed">
                  ${s.traderChat.map(m => `<div class="pk-msg-row ${m.isMe ? 'me' : ''}"><div class="pk-avatar" style="background:${m.isMe ? '#4f46e5' : m.bg};">${m.isMe ? (s.statusEmoji || '😎') : m.avatarText}</div><div class="pk-bubble">${!m.isMe ? `<div style="font-size:11px;font-weight:700;color:${m.isPopular ? '#fbbf24' : '#a78bfa'};margin-bottom:2px;">${m.sender} <span style="color:#6b7280;font-weight:400;">@${m.username}</span>${m.isPopular ? '<span class="pop-tag">POPULAR</span>' : ''}${m.hasVisualScamBadge ? '<span class="scan-tag">SCAM</span>' : ''}</div>` : ''}<div>${m.text}</div><div style="font-size:10px;opacity:0.6;text-align:right;margin-top:2px;">${m.time}</div></div></div>`).join('')}
      </div>
      <div class="pk-chat-input-bar"><input class="pk-input" id="pk-tc-input" placeholder="Написать в общий OTC чат..." /><button class="pk-btn" id="pk-tc-send">➤</button></div>
    `;

    const feed = document.getElementById('pk-tc-feed');
    feed.scrollTop = feed.scrollHeight;
    document.getElementById('pk-tc-close').onclick = () => modal.classList.remove('open');

    const sendTc = () => {
      const inp = document.getElementById('pk-tc-input');
      const txt = (inp.value || '').trim();
      if (!txt) return;
      const st = getState();
      st.traderChat.push({ isMe: true, sender: st.name, username: st.username, text: txt, time: nowTime() });
      if (st.traderChat.length > 60) st.traderChat.shift();
      saveState(st);
      renderChat();

      setTimeout(() => {
        const s2 = getState();
        const bot = createTraderBot();
        const cat = getCatalogWithLivePrices();
        const item = cat[Math.floor(Math.random() * cat.length)];
        const replies = [
          `куплю ${item.name} по ${Math.round(item.price * 1.05)} ⭐, в лс`,
          `сливаю ${item.name} срочно за ${Math.round(item.price * 0.92)} ⭐`,
          `кто скупает редкие теги? кидайте оффер в лс`,
          `аккуратнее, ноунеймы сносят за попытку скама без гаранта`
        ];
        s2.traderChat.push({
          isMe: false,
          sender: bot.displayName,
          username: bot.username,
          bg: bot.bg,
          avatarText: bot.avatarText,
          isPopular: bot.isPopular,
          hasVisualScamBadge: bot.hasVisualScamBadge,
          text: replies[Math.floor(Math.random() * replies.length)],
          time: nowTime()
        });
        saveState(s2);
        if (document.getElementById('privatka-traders-chat')?.classList.contains('open')) renderChat();
      }, 900 + Math.random() * 1200);
    };

    document.getElementById('pk-tc-send').onclick = sendTc;
    document.getElementById('pk-tc-input').onkeydown = (e) => { if (e.key === 'Enter') sendTc(); };
  };

  renderChat();
}

// =========================================================================
// 4. ВЕРХНИЙ БАР, ДОК-ПАНЕЛЬ И ЗАПУСК ПРИЛОЖЕНИЯ
// =========================================================================
function refreshTopBar(state = getState()) {
  const starsEl = document.getElementById('pk-bar-stars');
  const userEl = document.getElementById('pk-bar-user');
  if (starsEl) starsEl.textContent = `${state.stars} ⭐`;
  if (userEl) userEl.textContent = `${state.statusEmoji || '👑'} ${state.name}`;
}

function openMainApp(state) {
  injectStyles();
  if (!document.getElementById('privatka-status-bar')) {
    const bar = document.createElement('div');
    bar.id = 'privatka-status-bar';
    bar.innerHTML = `<span class="prem-badge">PREMIUM</span><span id="pk-bar-user">${state.statusEmoji || '👑'} ${state.name}</span><span class="stars-count" id="pk-bar-stars">${state.stars} ⭐</span>`;
    document.body.appendChild(bar);
  }
  refreshTopBar(state);

  if (!document.getElementById('privatka-bottom-dock')) {
    const dock = document.createElement('div');
    dock.id = 'privatka-bottom-dock';
    dock.innerHTML = `
      <button class="pk-dock-btn" style="background:linear-gradient(135deg,#6366f1,#8b5cf6);" id="pk-dock-dms">💬 ЛС <span id="pk-dm-unread-badge"></span></button>
      <button class="pk-dock-btn" style="background:linear-gradient(135deg,#f59e0b,#d97706);color:#000;" id="pk-dock-otc">📈 OTC Чат</button>
      <button class="pk-dock-btn" style="background:linear-gradient(135deg,#dc2626,#991b1b);" id="pk-dock-broker">🕵️ Решала</button>
      <button class="pk-dock-btn" style="background:rgba(30,32,42,0.95);border:1px solid rgba(255,255,255,0.12);" id="pk-dock-reset">🔄 Сброс</button>
    `;
    document.body.appendChild(dock);

    document.getElementById('pk-dock-dms').onclick = () => openPeerDmsModal();
    document.getElementById('pk-dock-otc').onclick = () => openTradersChatModal();
    document.getElementById('pk-dock-broker').onclick = () => openBuyoutDmModal();
    document.getElementById('pk-dock-reset').onclick = () => {
      localStorage.removeItem('privatka_state');
      location.reload();
    };
  }
  updateUnreadBadge();
}

function bootPrivatka() {
  const state = getState();
  if (!state.registered) {
    openCustomRegistrationScreen();
  } else {
    openMainApp(state);
    setTimeout(spawnIncomingPeerDm, 1500);
  }
}

const killStandardAuthStyle = document.createElement('style');
killStandardAuthStyle.textContent = `
  .auth-pages, .page-sign, .page-signCode, .page-signImport, #auth-pages {
    display: none !important;
    visibility: hidden !important;
    pointer-events: none !important;
  }
  .pk-overlay-modal { z-index: 2147483647 !important; }
  #privatka-status-bar, #privatka-bottom-dock { z-index: 2147483646 !important; }
`;
(document.head || document.documentElement).appendChild(killStandardAuthStyle);

function mountPrivatkaHard() {
  const authNodes = document.querySelectorAll('.auth-pages, .page-sign, .page-signCode, #auth-pages');
  authNodes.forEach(el => el.remove());

  const state = getState();
  if (!state.registered) {
    if (!document.getElementById('privatka-reg-modal')) {
      openCustomRegistrationScreen();
    }
  } else {
    if (!document.getElementById('privatka-bottom-dock')) {
      openMainApp(state);
    }
  }
}

try {
  mountPrivatkaHard();
  setInterval(mountPrivatkaHard, 1000);
} catch (e) {
  alert('Privatka error: ' + e.message);
}
})();
