(function () {
  const STATE_KEY = 'kwamiloo_privatka_v6';

  // Подключаем официальный Lottie-плеер для 1-в-1 векторных анимаций Telegram (TGS/JSON)
  if (!window.lottie) {
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/bodymovin/5.12.2/lottie.min.js';
    s.onload = () => { if (window.__pvRender) window.__pvRender(); };
    document.head.appendChild(s);
  }

  // [Название, slug на Fragment CDN, резервный эмодзи, Тираж серии, Цена в звёздах]
  const RAW_COLLECTIBLES = [
    ["Plush Pepe","plushpepe","🐸",2500,15000],["Durov's Cap","durovscap","🧢",3400,12000],["Snoop Dogg","snoopdogg","🐕",64500,3500],
    ["Heart Locket","heartlocket","💝",1800,18000],["Precious Peach","preciouspeach","🍑",3200,9500],["Astral Shard","astralshard","💎",4500,7200],
    ["Golden Starfall","goldenstarfall","🌟",36,45000],["Toy Bear","toybear","🧸",8500,4800],["Signet Ring","signetring","💍",5200,6400],
    ["Vintage Cigar","vintagecigar","🚬",11200,3900],["Magic Potion","magicpotion","🧪",6800,5500],["Swiss Watch","swisswatch","⌚",4100,8200],
    ["Eternal Rose","eternalrose","🌹",9400,4200],["Scared Cat","scaredcat","🙀",7300,5100],["Electric Skull","electricskull","💀",6100,5900],
    ["Kissed Frog","kissedfrog","🤴",10500,3700],["Loot Bag","lootbag","💰",2900,11000],["Mini Oscar","minioscar","🏆",3600,8900],
    ["Perfume Bottle","perfumebottle","🧴",12400,3400],["Ion Gem","iongem","💠",4900,6800],["Crystal Ball","crystalball","🔮",8100,4600],
    ["Sharp Tongue","sharptongue","👅",9800,4100],["Spicy Scroll","spicyscroll","📜",14200,2900],["Jelly Bunny","jellybunny","🐰",16500,2600],
    ["Star Notepad","starnotepad","📓",19400,2200],["Lol Pop","lolpop","🍭",28500,1800],["Skull Flower","skullflower","🥀",11800,3600],
    ["Witch Hat","witchhat","🧙‍♀️",15600,2800],["Evil Eye","evileye","🧿",17200,2500],["Mad Pumpkin","madpumpkin","🎃",13900,3100],
    ["B-Day Candle","bdaycandle","🕯️",34200,1500],["Santa Hat","santahat","🎅",24800,2100],["Ginger Cookie","gingercookie","🍪",31500,1600],
    ["Snow Globe","snowglobe","❄️",18900,2400],["Candy Cane","candycane","🍬",39400,1400],["Lunar Snake","lunarsnake","🐍",21300,2300],
    ["Diamond Ring","diamondring","💎",3100,10500],["Neon Katana","neonkatana","⚔️",4400,7600],["Cyber Mask","cybermask","🎭",5700,6100],
    ["Dragon Egg","dragonegg","🐉",2700,11800],["Phoenix Feather","phoenixfeather","🪶",3900,8400],["Alien UFO","alienufo","🛸",6300,5700],
    ["Retro Gameboy","retrogameboy","🕹️",8900,4400],["Golden Crown","goldencrown","👑",1900,16500],["Dark Knight","darkknight","🛡️",5100,6500],
    ["Sakura Bonsai","sakurabonsai","🌸",12900,3300],["Crystal Unicorn","crystalunicorn","🦄",7600,4900],["Pirate Chest","piratechest","🏴‍☠️",9100,4300],
    ["Space Helmet","spacehelmet","👨‍🚀",6600,5400],["Vampire Fang","vampirefang","🧛",13400,3200],["Ghost Lantern","ghostlantern","👻",18200,2450],
    ["Lucky Clover","luckyclover","🍀",26700,1900],["Ruby Heart","rubyheart","❤️‍🔥",4700,7100],["Emerald Owl","emeraldowl","🦉",8400,4700],
    ["Samurai Helmet","samuraihelmet","👹",5400,6300],["DJ Turntable","djturntable","🎧",10200,3850],["Golden Vinyl","goldenvinyl","💿",11500,3650],
    ["Pixel Sword","pixelsword","🗡️",14800,2950],["Lava Lamp","lavalamp","🌋",16900,2550],["Ice Cube","icecube","🧊",22400,2150],
    ["Thunder Bolt","thunderbolt","⚡",15100,2850],["Mystic Tarot","mystictarot","🃏",13100,3250],["Royal Scepter","royalscepter","🪄",4300,7800],
    ["Steampunk Gear","steampunkgear","⚙️",17800,2480],["Neon Sneaker","neonsneaker","👟",19900,2250],["Skateboard Deck","skateboarddeck","🛹",23100,2050],
    ["Graffiti Can","graffitican","🎨",25400,1950],["Boombox 80s","boombox80s","📻",12100,3500],["Cassette Tape","cassettetape","📼",29800,1700],
    ["Floppy Disk","floppydisk","💾",33600,1550],["Polaroid Cam","polaroidcam","📸",14500,3000],["Cinema Ticket","cinematicket","🎟️",41200,1350],
    ["Popcorn Bucket","popcornbucket","🍿",45800,1250],["Golden Microphone","goldenmicrophone","🎙️",7900,4850],["Electric Guitar","electricguitar","🎸",6900,5300],
    ["Saxophone","saxophone","🎷",9600,4050],["Grand Piano","grandpiano","🎹",5800,6000],["Chess King","chessking","♚",8700,4550],
    ["Poker Ace","pokerace","🂡",16100,2700],["Lucky Dice","luckydice","🎲",27900,1850],["Slot Machine","slotmachine","🎰",10900,3750],
    ["Gold Bullion","goldbullion","🪙",3500,9100],["Bitcoin Coin","bitcoincoin","₿",2200,14200],["TON Crystal","toncrystal","💠",2800,11500],
    ["Rocket Booster","rocketbooster","🚀",11900,3550],["Satellite Dish","satellitedish","📡",18600,2420],["Moon Rock","moonrock","🌑",13700,3150],
    ["Sun Totem","suntotem","☀️",9300,4250],["Eclipse Ring","eclipsering","🌘",6400,5600],["Comet Tail","comettail","☄️",15900,2750],
    ["Black Hole","blackhole","🕳️",3800,8600],["Nebula Jar","nebulajar","🌌",7100,5200],["Galaxy Rose","galaxyrose","🌠",8300,4750],
    ["Cyber Dog","cyberdog","🤖",12600,3350],["Mecha Suit","mechasuit","🦾",5300,6350],["Laser Blaster","laserblaster","🔫",14100,3050],
    ["Holo Shield","holoshield","🔰",17500,2490],["Quantum Core","quantumcore","⚛️",4600,7300],["Nano Bot","nanobot","🦠",24100,2000],
    ["Zen Garden","zengarden","🎋",20800,2200],["Koi Fish","koifish","🐟",16700,2620],["Origami Crane","origamicrane","🕊️",32400,1620],
    ["Katana Stand","katanastand","🎌",7700,4950],["Sushi Platter","sushiplatter","🍣",36800,1450],["Ramen Bowl","ramenbowl","🍜",42500,1300],
    ["Bubble Tea","bubbletea","🧋",49200,1200],["Matcha Whisk","matchawhisk","🍵",38100,1420],["Fortune Cookie","fortunecookie","🥠",54600,1150],
    ["Dragon Lantern","dragonlantern","🏮",19200,2350],["Firework Box","fireworkbox","🎆",26100,1920],["Party Popper","partypopper","🎉",61200,1050],
    ["Disco Ball","discoball","🪩",15300,2820],["VIP Pass","vippass","🎫",9900,3950],["Secret Key","secretkey","🗝️",11400,3680],
    ["Locked Diary","lockeddiary","📕",21900,2180],["Hourglass","hourglass","⏳",13500,3180],["Compass Rose","compassrose","🧭",17900,2460],
    ["Anchor Charm","anchorcharm","⚓",23700,2020],["Lighthouse","lighthouse","🗼",16300,2680],["Treasure Map","treasuremap","🗺️",14900,2920],
    ["Jester Hat","jesterhat","🤡",28900,1820],["Cupid Bow","cupidbow","🏹",12800,3320],["Love Letter","loveletter","💌",58400,1100],
    ["Teddy Knight","teddyknight","🛡️",7400,5050],["Final Boss","finalboss","👾",73154,1000]
  ];

  const PALETTES = [
    { name: 'Emerald Dusk', css: 'linear-gradient(135deg,#1b4332,#40916c)' },
    { name: 'Sapphire Sky', css: 'linear-gradient(135deg,#1d3557,#457b9d)' },
    { name: 'Cyber Violet', css: 'linear-gradient(135deg,#3c096c,#7b2cbf)' },
    { name: 'Crimson Velvet', css: 'linear-gradient(135deg,#800f2f,#ff4d6d)' },
    { name: 'Royal Gold', css: 'linear-gradient(135deg,#7f4f24,#c29b0c)' },
    { name: 'Deep Ocean', css: 'linear-gradient(135deg,#003049,#669bbc)' },
    { name: 'Neon Ruby', css: 'linear-gradient(135deg,#590d22,#c9184a)' },
    { name: 'Mystic Nebula', css: 'linear-gradient(135deg,#240046,#9d4edd)' }
  ];

  // Получаем прямую ссылку на официальную Lottie-анимацию Telegram / Fragment CDN
  function getGiftLottieUrl(slug, numStr) {
    const cleanNum = String(numStr || '1').replace('#', '');
    const n = /^\d+$/.test(cleanNum) ? cleanNum : '1';
    return `https://nft.fragment.com/gift/${slug}-${n}.lottie.json`;
  }

  const COLLECTIBLE_GIFTS = RAW_COLLECTIBLES.map((item, i) => {
    const num = '#' + ((i * 7) % Math.max(1, Math.min(item[3], 99)) + 1);
    return {
      uid: 'col_' + i,
      cat: 'collectible',
      upgraded: true,
      name: item[0],
      slug: item[1],
      emoji: item[2],
      supply: item[3],
      price: item[4],
      num,
      lottieUrl: getGiftLottieUrl(item[1], num),
      backdrop: PALETTES[i % PALETTES.length].name,
      rarity: `Тираж ${item[3].toLocaleString('ru-RU')} шт.`,
      bg: PALETTES[i % PALETTES.length].css
    };
  });

  const OTHER_GIFTS = [
    { uid: 'lim_1', cat: 'limited', upgraded: false, name: 'B-Day Candle', slug: 'bdaycandle', num: 'LTD', price: 500, rarity: 'Лимит • Можно улучшить', emoji: '🕯️', bg: 'linear-gradient(135deg,#7f5539,#ddb892)' },
    { uid: 'lim_2', cat: 'limited', upgraded: false, name: 'Santa Hat', slug: 'santahat', num: 'LTD', price: 750, rarity: 'Лимит • Можно улучшить', emoji: '🎅', bg: 'linear-gradient(135deg,#9b2226,#ae2012)' },
    { uid: 'lim_3', cat: 'limited', upgraded: false, name: 'Ginger Cookie', slug: 'gingercookie', num: 'LTD', price: 400, rarity: 'Лимит • Можно улучшить', emoji: '🍪', bg: 'linear-gradient(135deg,#6c584c,#a98467)' },
    { uid: 'lim_4', cat: 'limited', upgraded: false, name: 'Snow Globe', slug: 'snowglobe', num: 'LTD', price: 900, rarity: 'Лимит • Можно улучшить', emoji: '❄️', bg: 'linear-gradient(135deg,#0077b6,#90e0ef)' },
    { uid: 'lim_5', cat: 'limited', upgraded: false, name: 'Lunar Snake', slug: 'lunarsnake', num: 'LTD', price: 1100, rarity: 'Лимит • Можно улучшить', emoji: '🐍', bg: 'linear-gradient(135deg,#1b4332,#52b788)' },
    { uid: 'lim_6', cat: 'limited', upgraded: false, name: 'Mad Pumpkin', slug: 'madpumpkin', num: 'LTD', price: 850, rarity: 'Лимит • Можно улучшить', emoji: '🎃', bg: 'linear-gradient(135deg,#ca6702,#ee9b00)' },
    { uid: 'reg_1', cat: 'regular', upgraded: false, name: 'Плюшевый мишка', slug: 'toybear', num: 'STD', price: 15, rarity: 'Обычный • Можно улучшить', emoji: '🧸', bg: '#23232b' },
    { uid: 'reg_2', cat: 'regular', upgraded: false, name: 'Красное сердце', slug: 'heartlocket', num: 'STD', price: 15, rarity: 'Обычный • Можно улучшить', emoji: '❤️', bg: '#23232b' },
    { uid: 'reg_3', cat: 'regular', upgraded: false, name: 'Подарочная коробка', slug: 'lootbag', num: 'STD', price: 25, rarity: 'Обычный • Можно улучшить', emoji: '🎁', bg: '#23232b' },
    { uid: 'reg_4', cat: 'regular', upgraded: false, name: 'Праздничный торт', slug: 'bdaycandle', num: 'STD', price: 50, rarity: 'Обычный • Можно улучшить', emoji: '🎂', bg: '#23232b' },
    { uid: 'reg_5', cat: 'regular', upgraded: false, name: 'Ракета', slug: 'rocketbooster', num: 'STD', price: 50, rarity: 'Обычный • Можно улучшить', emoji: '🚀', bg: '#23232b' },
    { uid: 'reg_6', cat: 'regular', upgraded: false, name: 'Золотой кубок', slug: 'minioscar', num: 'STD', price: 100, rarity: 'Обычный • Можно улучшить', emoji: '🏆', bg: '#23232b' }
  ];

  const ALL_GIFTS = [...COLLECTIBLE_GIFTS, ...OTHER_GIFTS];

  // Инициализация реальных Lottie-анимаций Telegram во всех видимых карточках
  function mountLottiePlayers(container) {
    if (!window.lottie) return;
    container.querySelectorAll('.tg-lottie-box').forEach(box => {
      if (box.dataset.mounted) return;
      box.dataset.mounted = '1';
      const url = box.dataset.lottie;
      if (!url) return;
      fetch(url)
        .then(r => { if (!r.ok) throw new Error(); return r.json(); })
        .then(animData => {
          box.innerHTML = '';
          window.lottie.loadAnimation({
            container: box,
            renderer: 'svg',
            loop: true,
            autoplay: true,
            animationData: animData
          });
        })
        .catch(() => {
          // Если у конкретного номера нет JSON на CDN, остаётся плавно анимированная иконка
        });
    });
  }

  const defaultState = {
    stars: 85000,
    ton: 340.0,
    premium: true,
    statusEmoji: '👑',
    username: '@kwamiloo',
    anonNumber: '+888 0777 7777',
    gifts: [
      { ...COLLECTIBLE_GIFTS[0] },
      { ...COLLECTIBLE_GIFTS[1] },
      { ...COLLECTIBLE_GIFTS[2] },
      { ...OTHER_GIFTS[6] }
    ],
    channels: [
      {
        id: 'durov', name: 'Pavel Durov', handle: '@durov', subs: '14.2M', avatar: '✈️', color: '#2481cc',
        posts: [
          { text: 'All 125 collectible gift series and instant NFT upgrades are now live. Upgrade any gift in your profile to unlock unique backdrops and rare numbers.', views: '2.9M', time: '14:25', reactions: '🔥 98K  ❤️ 64K' }
        ],
        autoFeed: [
          'Privacy is not for sale. Just tested new decentralized relay nodes — speed is insane.',
          'Congrats to collectors holding rare numbers #1–#10 across the 125 gift collections.'
        ]
      },
      {
        id: 'cepi', name: 'СНЯЛ ЦЕПИ', handle: '@snyalcepi', subs: '1.8M', avatar: '⛓️', color: '#7b2cbf',
        posts: [
          { text: 'Новый трек уже на всех площадках, залетайте слушать и кидайте реакции 🔥', views: '640K', time: '13:55', reactions: '🔥 31K  ⚡ 19K' }
        ],
        autoFeed: [
          'Сегодня ночью дропнем сниппет в кружке, кто ждёт — ставьте 🔥',
          'Улучшил мишку в NFT — выпал номер #3, выглядит жестко.'
        ]
      },
      {
        id: 'hazyava', name: 'ХАЗЯЕВА', handle: '@hazyava', subs: '2.3M', avatar: '👑', color: '#e63946',
        posts: [
          { text: 'Вечером запускаем общий стрим сквадом, будет жесткий контент и розыгрыш подарков в чате!', views: '890K', time: '14:02', reactions: '❤️ 45K  😂 22K' }
        ],
        autoFeed: [
          'Сквад в сборе, через 15 минут подрубаем на Твиче.',
          'Кто уже заценил новый ролик на канале? Пишите в комменты.'
        ]
      },
      {
        id: 'funtime', name: 'FunTime • Сервер Minecraft', handle: '@funtime_mc', subs: '920K', avatar: '⚔️', color: '#f77f00',
        posts: [
          { text: 'ВАЙП УЖЕ ЗАВТРА В 16:00 ПО МСК! Обновлённая арена, кастомные талисманы и призовой фонд на топ кланов.', views: '412K', time: '13:40', reactions: '🔥 28K  ⚔️ 15K' }
        ],
        autoFeed: [
          'Онлайн на анархии пробил 12 000 игроков! Залетайте по IP: mc.funtime.su',
          'В донат-шопе появились лимитированные кейсы на 24 часа.'
        ]
      },
      {
        id: 'bloggers', name: 'A4 • Влад Бумага', handle: '@a4omg', subs: '5.6M', avatar: '🔥', color: '#ff006e',
        posts: [
          { text: 'НОВЫЙ ЧЕЛЛЕНДЖ УЖЕ НА КАНАЛЕ! Провели 24 часа в секретном бункере, бегом смотреть!', views: '1.9M', time: '12:50', reactions: '❤️ 96K  🤯 41K' }
        ],
        autoFeed: [
          'Снимаем кое-что масштабное прямо сейчас, угадайте тему 👇',
          'Спасибо за 10 миллионов просмотров за сутки, вы лучшие!'
        ]
      }
    ]
  };

  let state = JSON.parse(localStorage.getItem(STATE_KEY) || 'null') || defaultState;
  const save = () => localStorage.setItem(STATE_KEY, JSON.stringify(state));

  function showToast(title, body, icon = '⭐') {
    const toast = document.createElement('div');
    toast.style.cssText = 'position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:999999;background:rgba(28,28,30,0.96);backdrop-filter:blur(12px);color:#fff;padding:12px 16px;border-radius:16px;border:1px solid rgba(255,255,255,0.12);box-shadow:0 10px 30px rgba(0,0,0,0.5);display:flex;align-items:center;gap:12px;min-width:290px;max-width:92vw;font-family:-apple-system,BlinkMacSystemFont,sans-serif;animation:tgSlide .25s ease';
    toast.innerHTML = `<div style="font-size:24px">${icon}</div><div><div style="font-weight:700;font-size:14px">${title}</div><div style="font-size:12px;color:#aaa">${body}</div></div>`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  function animateStars(add) {
    const start = state.stars;
    state.stars = start + add;
    save();
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const val = Math.round(start + (add * step) / 20);
      const el = document.getElementById('pv-stars-val');
      if (el) el.textContent = val.toLocaleString('ru-RU') + ' ⭐';
      if (step >= 20) clearInterval(timer);
    }, 25);
    showToast(`+${add.toLocaleString('ru-RU')} Telegram Stars`, 'Баланс приватки успешно пополнен');
  }

  function nowTime() {
    const d = new Date();
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  function upgradeGift(index, onDone) {
    const g = state.gifts[index];
    if (!g || g.upgraded) return;
    const pal = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    const num = '#' + Math.floor(Math.random() * 50 + 1);
    g.upgraded = true;
    g.cat = 'collectible';
    g.num = num;
    g.bg = pal.css;
    g.backdrop = pal.name;
    g.lottieUrl = getGiftLottieUrl(g.slug || 'plushpepe', num);
    g.rarity = `Улучшенный NFT • ${pal.name}`;
    save();
    showToast(`Улучшено до NFT ${num}!`, `${g.name} получил редкий фон «${pal.name}»`, '✨');
    if (onDone) onDone();
  }

  function openGiftModal(g, profileIdx, onRefresh) {
    const lottieUrl = g.lottieUrl || getGiftLottieUrl(g.slug || 'plushpepe', g.num);
    const modal = document.createElement('div');
    modal.style.cssText = 'position:fixed;inset:0;z-index:999998;background:rgba(0,0,0,0.82);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:16px';
    modal.innerHTML = `
      <div style="width:100%;max-width:340px;background:#1c1c22;border-radius:24px;overflow:hidden;border:1px solid rgba(255,255,255,0.14);text-align:center;animation:tgSlide .2s ease">
        <div style="background:${g.bg};padding:24px 16px;position:relative;overflow:hidden">
          <div class="holo-shine"></div>
          <div style="position:absolute;top:12px;right:12px;background:rgba(0,0,0,0.45);padding:3px 10px;border-radius:12px;font-size:12px;font-weight:700">${g.num}</div>
          <div class="tg-lottie-box" data-lottie="${lottieUrl}" style="width:128px;height:128px;margin:0 auto;display:flex;align-items:center;justify-content:center">
            <span class="gift-float" style="font-size:78px;line-height:1">${g.emoji}</span>
          </div>
          <div style="font-weight:800;font-size:20px;margin-top:8px">${g.name}</div>
          <div style="font-size:12px;opacity:0.9;margin-top:4px">${g.upgraded ? 'Коллекционный NFT-подарок' : 'Обычный подарок (доступно улучшение)'}</div>
        </div>
        <div style="padding:16px;text-align:left;font-size:13px">
          <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #2a2a33"><span style="color:#8e8e93">Владелец</span><span style="font-weight:600">KWAMILOO ${state.premium ? '⭐' : ''}</span></div>
          <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #2a2a33"><span style="color:#8e8e93">Фон / Серия</span><span style="font-weight:600">${g.backdrop || 'Стандартный'}</span></div>
          <div style="display:flex;justify-content:space-between;padding:6px 0"><span style="color:#8e8e93">Редкость</span><span style="font-weight:600">${g.rarity}</span></div>
          ${(!g.upgraded && profileIdx !== null) ? `<button id="modal-upg-btn" class="pv-btn" style="margin-top:14px;background:linear-gradient(135deg,#8b5cf6,#ec4899)">✨ Улучшить в NFT (Бесплатно)</button>` : ''}
          <button id="modal-close-btn" class="pv-btn" style="margin-top:8px;background:#2a2a33">Закрыть</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    mountLottiePlayers(modal);
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
    document.getElementById('modal-close-btn').onclick = () => modal.remove();
    const upgBtn = document.getElementById('modal-upg-btn');
    if (upgBtn) {
      upgBtn.onclick = () => {
        upgradeGift(profileIdx, () => {
          modal.remove();
          if (onRefresh) onRefresh();
        });
      };
    }
  }

  function initUI() {
    if (document.getElementById('privatka-root')) return;
    const style = document.createElement('style');
    style.textContent = `
      @keyframes tgSlide { from { opacity:0; transform:translate(-50%,-16px); } to { opacity:1; transform:translate(-50%,0); } }
      @keyframes giftFloat { 0%,100% { transform:translateY(0) scale(1) rotate(0deg); } 50% { transform:translateY(-4px) scale(1.06) rotate(3deg); } }
      @keyframes holoSweep { 0% { transform:translateX(-120%) rotate(25deg); } 100% { transform:translateX(220%) rotate(2
