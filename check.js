
// ============ 游戏数据 ============
const PETS = {
  dog: { name: '忠犬 🐕', desc: '每天恢复5点生存', effect: 'heal', val: 5 },
  cat: { name: '灵猫 🐈', desc: '每2天自动发现物资', effect: 'explore', val: 1 },
  eagle: { name: '猎鹰 🦅', desc: '事件伤害-30%', effect: 'defense', val: 0.7 },
  snake: { name: '灵蛇 🐍', desc: '每天+10资金', effect: 'trade', val: 10 },
};

const ACHIEVEMENTS = {
  first_day: { name: '初出茅庐', desc: '完成第1天', emoji: '🌅' },
  full_load: { name: '满载而归', desc: '单日载重95%+', emoji: '🎒' },
  perfect: { name: '完美决策', desc: '单日效率100%', emoji: '🎯' },
  survivor_5: { name: '幸存者', desc: '存活5天', emoji: '💪' },
  survivor_10: { name: '老手', desc: '存活10天', emoji: '🎖️' },
  rich: { name: '富甲一方', desc: '累计资金200+', emoji: '💰' },
  zombie_slayer: { name: '丧尸杀手', desc: '击退丧尸3次', emoji: '🔫' },
  trader: { name: '精明商人', desc: '黑市购买3次', emoji: '🏪' },
  packrat: { name: '仓鼠症', desc: '同时携带8件以上', emoji: '📦' },
  hard_win: { name: '硬核通关', desc: '硬核难度通关', emoji: '💀' },
  sss: { name: '传奇', desc: 'SSS评级', emoji: '🏅' },
  pet_friend: { name: '动物之友', desc: '带宠物通关', emoji: '🐾' },
};

const DIFFICULTY = {
  easy: { capacity: 30, max_days: 15, money: 120, event_rate: 0.20, label: '🌱 新手', consume_mult: 0.5, money_mult: 1.5 },
  normal: { capacity: 20, max_days: 10, money: 50, event_rate: 0.50, label: '🔥 标准', consume_mult: 1.0, money_mult: 1.0 },
  hard: { capacity: 15, max_days: 10, money: 20, event_rate: 0.70, label: '💀 硬核', consume_mult: 1.2, money_mult: 0.8 },
};

const ITEM_POOL = [
  { name: '压缩饼干', weight: 2, value: 15, desc: '高能量，维持2天', emoji: '🍞', category: 'food', durability: 2 },
  { name: '瓶装水', weight: 3, value: 20, desc: '生命之源，维持2天', emoji: '💧', category: 'water', durability: 2 },
  { name: '急救包', weight: 4, value: 35, desc: '基础医疗，恢复15点', emoji: '💊', category: 'med', durability: 3 },
  { name: '手电筒', weight: 1, value: 10, desc: '夜间照明，用5次', emoji: '🔦', category: 'tool', durability: 5 },
  { name: '汽油桶', weight: 8, value: 30, desc: '行驶燃料，用2次', emoji: '⛽', category: 'fuel', durability: 2 },
  { name: '军用匕首', weight: 2, value: 18, desc: '近战防身，用5次', emoji: '🔪', category: 'weapon', durability: 5 },
  { name: '防弹背心', weight: 6, value: 40, desc: '抵挡攻击，用3次', emoji: '🛡️', category: 'weapon', durability: 3 },
  { name: '抗生素', weight: 2, value: 45, desc: '强效抗感染，恢复25点', emoji: '💉', category: 'med', durability: 2 },
  { name: '罐头食品', weight: 4, value: 20, desc: '维持3天', emoji: '🥫', category: 'food', durability: 3 },
  { name: '净水器', weight: 4, value: 32, desc: '过滤水用4次', emoji: '🚰', category: 'water', durability: 4 },
  { name: '步枪', weight: 7, value: 50, desc: '远程攻击用5次', emoji: '🔫', category: 'weapon', durability: 5 },
  { name: '医疗箱', weight: 6, value: 55, desc: '高级医疗，恢复35点', emoji: '🏥', category: 'med', durability: 4 },
  { name: '罐头肉', weight: 3, value: 18, desc: '高蛋白维持2天', emoji: '🥩', category: 'food', durability: 2 },
  { name: '能量棒', weight: 1, value: 12, desc: '快速补充用1次', emoji: '🍫', category: 'food', durability: 1 },
  { name: '帐篷', weight: 5, value: 12, desc: '露营用3次', emoji: '⛺', category: 'tool', durability: 3 },
  { name: '地图', weight: 1, value: 22, desc: '导航用5次', emoji: '🗺️', category: 'tool', durability: 5 },
  { name: '睡袋', weight: 3, value: 8, desc: '保暖用4次', emoji: '🛏️', category: 'tool', durability: 4 },
  { name: '登山靴', weight: 2, value: 12, desc: '移动用4次', emoji: '👢', category: 'tool', durability: 4 },
];

const FOOD_EFFECTS = {
  '压缩饼干': { heal: 5, stamina: 10 },
  '罐头食品': { heal: 8, stamina: 15 },
  '罐头肉': { heal: 10, stamina: 20 },
  '能量棒': { heal: 3, stamina: 25 },
};

const WATER_EFFECTS = {
  '瓶装水': { heal: 5, stamina: 8 },
  '净水器': { heal: 3, stamina: 12 },
};

const MED_EFFECTS = {
  '急救包': { heal: 15, clear_weak: false },
  '抗生素': { heal: 25, clear_weak: true },
  '医疗箱': { heal: 35, clear_weak: true },
};

const LOCATIONS = [
  { name: '废弃超市', desc: '货架几乎空了...', categories: ['food', 'water'] },
  { name: '医院废墟', desc: '危险重重...', categories: ['med', 'water'] },
  { name: '军营旧址', desc: '有武器和装备...', categories: ['weapon', 'fuel'] },
  { name: '加油站', desc: '燃料和少量物资...', categories: ['fuel', 'tool'] },
  { name: '居民区', desc: '物资分散...', categories: ['food', 'water', 'med'] },
  { name: '商场废墟', desc: '结构不稳...', categories: ['food', 'tool'] },
  { name: '实验室', desc: '高级物资...', categories: ['med', 'tool'] },
  { name: '军营补给站', desc: '军用物资...', categories: ['weapon', 'fuel', 'med'] },
  { name: '废弃农场', desc: '可能有食物...', categories: ['food', 'water'] },
  { name: '地下掩体', desc: '避难所遗迹...', categories: ['med', 'tool', 'food'] },
];

const UPGRADES = [
  { id: 1, name: '加固车厢', desc: '载重 +8kg', cost: 80, effect: 'capacity', value: 8 },
  { id: 2, name: '装甲加固', desc: '减少伤害50%', cost: 120, effect: 'defense', value: 0.5 },
  { id: 3, name: '引擎升级', desc: '每天多发现2件物资', cost: 150, effect: 'explore', value: 2 },
  { id: 4, name: '医疗舱', desc: '每天恢复10点生存', cost: 130, effect: 'heal', value: 10 },
  { id: 5, name: '储物优化', desc: '物品重量-20%', cost: 100, effect: 'storage', value: 0.8 },
  { id: 6, name: '自动采集器', desc: '每天自动获得少量物资', cost: 200, effect: 'auto', value: 1 },
  { id: 7, name: '交易电台', desc: '每天额外获得30资金', cost: 160, effect: 'trade', value: 30 },
];

const EVENTS = [
  { name: '🧟 丧尸围攻', desc: '一群丧尸发现了你！', type: 'zombie' },
  { name: '🌧️ 酸雨降临', desc: '腐蚀性酸雨！', type: 'acid' },
  { name: '🤝 友善幸存者', desc: '遇到友善的幸存者！', type: 'survivor' },
  { name: '🔧 废弃车辆', desc: '发现废弃车辆！', type: 'vehicle' },
  { name: '🏚️ 坍塌建筑', desc: '建筑突然坍塌！', type: 'collapse' },
  { name: '💨 毒气泄漏', desc: '不明毒气泄漏！', type: 'gas' },
  { name: '🐺 野兽袭击', desc: '变异野兽袭击！', type: 'beast' },
  { name: '📻 求救信号', desc: '收到求救信号！', type: 'rescue' },
  { name: '🏪 黑市商人', desc: '遇到流浪商人！', type: 'market' },
  { name: '🌪️ 沙尘暴', desc: '沙尘暴来袭！', type: 'sandstorm' },
];

const CAT_EMOJIS = { food: '🍽️', water: '💧', med: '🏥', weapon: '⚔️', tool: '🔧', fuel: '⛽' };

// ============ 游戏状态 ============
let G = {};
// 游戏阶段: 'consume' = 每日消耗, 'explore' = 探索拾取, 'report' = 探索结算, 'event' = 随机事件, 'shop' = 升级商店
let G_phase = 'explore';

function initGame(diff) {
  const d = DIFFICULTY[diff];
  G = {
    day: 1, max_days: d.max_days, score: 0,
    survival_score: 100, money: d.money,
    capacity: d.capacity, current_weight: 0,
    inventory: [], upgrades: [], day_history: [],
    diff, defense: 0, explore_bonus: 0,
    heal_per_day: 0, storage_efficiency: 1.0,
    auto_collect: 0, trade_bonus: 0,
    pet: null, ach: [],
    zombie_kills: 0, market_buys: 0,
    days_without_food: 0, days_without_water: 0,
    consume_mult: d.consume_mult, money_mult: d.money_mult,
    stamina: 100, max_stamina: 100,
    pending_ach: [],
    // 临时探索状态
    scene_items: [], cart: [], temp_weight: 0,
    current_event: null,
  };

  // 简单模式初始物资
  if (diff === 'easy') {
    addItem({ ...ITEM_POOL[0], durability: 2 }); // 压缩饼干
    addItem({ ...ITEM_POOL[1], durability: 2 }); // 瓶装水
    addItem({ ...ITEM_POOL[2], durability: 3 }); // 急救包
  }

  G_phase = 'explore';
  document.getElementById('statusBar').style.display = 'flex';
  document.getElementById('charPanel').style.display = 'flex';
  updateUI();
  showScreen('pet-select');
}

function addItem(item) {
  const actualW = item.weight * G.storage_efficiency;
  if (G.current_weight + actualW <= G.capacity) {
    G.inventory.push({ ...item });
    G.current_weight += actualW;
    return true;
  }
  return false;
}

function removeItem(name) {
  const idx = G.inventory.findIndex(i => i.name === name);
  if (idx >= 0) {
    const w = G.inventory[idx].weight * G.storage_efficiency;
    G.inventory.splice(idx, 1);
    G.current_weight -= w;
  }
}

function hasItem(cat) {
  return G.inventory.some(i => i.category === cat && i.durability > 0);
}

function getItems(cat) {
  return G.inventory.filter(i => i.category === cat && i.durability > 0);
}

function pickWeapon() {
  const w = getItems('weapon')[0];
  if (!w) return null;
  if (w.name.includes('枪') || w.name.includes('步枪')) return 'gun';
  if (w.name.includes('匕') || w.name.includes('刀')) return 'knife';
  return 'weapon';
}

// ============ UI 渲染 ============
function updateUI() {
  document.getElementById('statDay').textContent = `第 ${G.day}/${G.max_days} 天`;
  document.getElementById('statMoney').textContent = `💰 ${G.money}`;
  document.getElementById('statScore').textContent = `🏆 ${G.score}`;
  document.getElementById('hpBar').style.width = `${G.survival_score}%`;
  document.getElementById('staminaBar').style.width = `${(G.stamina / G.max_stamina) * 100}%`;
  document.getElementById('capBar').style.width = `${(G.current_weight / G.capacity) * 100}%`;
  updateCharacter();
}

function updateCharacter() {
  const wrapper = document.getElementById('charWrapper');
  const head = document.getElementById('charHead');
  const weapon = document.getElementById('charWeapon');

  // 移除所有状态
  wrapper.className = 'char-wrapper';
  head.className = 'char-head';

  if (G.survival_score <= 0) {
    head.classList.add('face-dead');
    wrapper.classList.add('state-dead');
  } else if (G.survival_score <= 20) {
    head.classList.add('face-wounded');
    wrapper.classList.add('state-wounded');
  } else if (G.days_without_food > 0 || G.days_without_water > 0) {
    head.classList.add('face-hungry');
    wrapper.classList.add('state-hungry');
  } else if (G.survival_score <= 70) {
    head.classList.add('face-ok');
  } else {
    head.classList.add('face-happy');
  }

  // 武器
  const wp = pickWeapon();
  if (wp === 'gun') { weapon.style.display = 'block'; weapon.textContent = '🔫'; }
  else if (wp === 'knife') { weapon.style.display = 'block'; weapon.textContent = '🔪'; }
  else { weapon.style.display = 'none'; }

  // 状态标签
  const tags = [];
  if (G.survival_score <= 0) tags.push({ cls: 'dead', text: '💀阵亡' });
  else if (G.survival_score <= 20) tags.push({ cls: 'wounded', text: '🩸重伤' });
  else if (G.days_without_food > 0) tags.push({ cls: 'hungry', text: '🍽️饥饿' });
  else if (G.days_without_water > 0) tags.push({ cls: 'hungry', text: '💧脱水' });
  if (G.stamina < 30) tags.push({ cls: 'tired', text: '😫疲惫' });
  if (!tags.length) tags.push({ cls: 'normal', text: '✅正常' });

  document.getElementById('charStatus').innerHTML = tags.map(t => `<span class="status-tag ${t.cls}">${t.text}</span>`).join('');

  // 宠物
  const petBadge = document.getElementById('petBadge');
  if (G.pet) {
    petBadge.style.display = 'inline-flex';
    petBadge.textContent = PETS[G.pet].name;
  } else {
    petBadge.style.display = 'none';
  }
}

// ============ 屏幕渲染 ============
function showScreen(type, data = {}) {
  const panel = document.getElementById('gamePanel');
  let html = '';

  switch (type) {
    case 'pet-select':
      html = `
        <div class="start-screen">
          <div class="start-logo">末日拾荒者</div>
          <div style="color:#888;text-align:center">难度: <span style="color:${G.diff==='easy'?'#22c55e':G.diff==='normal'?'#eab308':'#ef4444'}">${DIFFICULTY[G.diff].label}</span></div>
          <div style="color:#888;text-align:center">选择你的伙伴（可选）</div>
          <div class="diff-buttons">
            ${Object.entries(PETS).map(([k, v]) => `
              <button class="btn" onclick="selectPet('${k}')">${v.name}<br><span style="font-size:0.7rem;color:#888">${v.desc}</span></button>
            `).join('')}
            <button class="btn" onclick="selectPet(null)" style="color:#888">跳过</button>
          </div>
        </div>`;
      break;

    case 'start':
      html = `<div class="start-screen"><div class="start-logo">末日拾荒者</div>
        <div style="color:#888">开始新游戏或继续</div>
        <div class="diff-buttons">
          <button class="btn btn-normal" onclick="showScreen('diff-select')">🎮 开始游戏</button>
        </div>
        <div class="achievements-grid">${Object.entries(ACHIEVEMENTS).map(([k, v]) => `<span class="ach-badge ${G.ach.includes(k) ? 'unlocked' : ''}" title="${v.desc}">${v.emoji} ${v.name}</span>`).join('')}</div>
      </div>`;
      break;

    case 'diff-select':
      html = `<div class="start-screen">
        <div style="color:#888;margin-bottom:16px">选择难度</div>
        <div class="diff-buttons">
          <button class="btn btn-easy" onclick="initGame('easy')">🌱 新手</button>
          <button class="btn btn-normal" onclick="initGame('normal')">🔥 标准</button>
          <button class="btn btn-hard" onclick="initGame('hard')">💀 硬核</button>
        </div>
        <div style="margin-top:24px">
          <div style="color:#555;font-size:0.8rem">🌱 新手: 30kg载重 | 15天 | 初始物资 | 消耗减半</div>
          <div style="color:#555;font-size:0.8rem">🔥 标准: 20kg载重 | 10天</div>
          <div style="color:#555;font-size:0.8rem">💀 硬核: 15kg载重 | 10天 | 资金-60%</div>
        </div>
      </div>`;
      break;

    case 'explore':
      const loc = data.loc || LOCATIONS[0];
      const items = data.items || [];
      html = `
        <div class="explore-screen">
          <div class="location-header">
            <div class="location-name">📍 ${loc.name}</div>
            <div class="location-desc">${loc.desc}</div>
          </div>
          <div class="items-grid">
            ${items.map((item, i) => {
              const w = item.weight * G.storage_efficiency;
              return `<div class="item-card ${item._sel ? 'selected' : ''}" onclick="toggleItem(${i})">
                <div class="item-emoji">${item.emoji}</div>
                <div class="item-name">${item.name}</div>
                <div class="item-info">
                  <span class="item-weight">⚖️${w.toFixed(1)}kg</span> | 
                  <span class="item-value">💰${item.value}</span> | 
                  <span class="item-dur">🔧${item.durability}次</span>
                </div>
                <div class="item-info">${item.desc}</div>
              </div>`;
            }).join('')}
          </div>
          <div class="cart-section">
            <div class="cart-title">🛒 今日拾取 (${G.cart.length}件)</div>
            <div class="cart-items">
              ${G.cart.length === 0 ? '<span class="cart-empty">未选择任何物资</span>' : G.cart.map((item, i) => `<span class="cart-item-tag" onclick="toggleItem(${G.scene_items.indexOf(item)})">${item.emoji} ${item.name}</span>`).join('')}
            </div>
            <div class="capacity-info">载重: ${G.current_weight.toFixed(1)}kg / ${G.capacity}kg (含背包已有) | 本次+${G.temp_weight.toFixed(1)}kg</div>
            <div class="bar-wrap capacity-bar"><div class="bar-fill bar-capacity" style="width:${Math.min(100, ((G.current_weight + G.temp_weight) / G.capacity) * 100)}%"></div></div>
          </div>
          <div class="explore-actions">
            <button class="btn btn-action btn-small" onclick="showScreen('inventory')">🎒 背包</button>
            <button class="btn btn-action btn-small" onclick="showScreen('use-food')">🍽️ 食物/水</button>
            <button class="btn btn-action btn-small" onclick="showScreen('use-med')">💊 药品</button>
            <button class="btn btn-confirm" onclick="confirmExplore()">✅ 确认探索</button>
          </div>
        </div>`;
      break;

    case 'inventory':
      const cats = {};
      G.inventory.forEach(i => { if (!cats[i.category]) cats[i.category] = []; cats[i.category].push(i); });
      html = `<div class="inventory-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
          <div style="font-size:1.1rem">🎒 背包 (${G.inventory.length}件 | ${G.current_weight.toFixed(1)}/${G.capacity}kg)</div>
          <button class="btn btn-small" onclick="showExploreScreen()">← 返回</button>
        </div>
        ${Object.entries(cats).map(([cat, items]) => `
          <div class="inv-category">
            <div class="inv-cat-title">${CAT_EMOJIS[cat] || '📦'} ${cat.toUpperCase()}</div>
            <div class="inv-items">
              ${items.map(item => {
                const extra = item.category === 'med' && MED_EFFECTS[item.name] ? `<br><span style="color:var(--green);font-size:0.7rem">${MED_EFFECTS[item.name].heal > 0 ? '+' + MED_EFFECTS[item.name].heal + '生存' : ''}</span>` : '';
                return `<div class="inv-item ${item.category}" onclick="useItem('${item.name}')" title="点击使用">${item.emoji} ${item.name} (${item.weight * G.storage_efficiency}kg) 🔧${item.durability}${extra}</div>`;
              }).join('')}
            </div>
          </div>`).join('')}
        ${G.inventory.length === 0 ? '<div style="color:#555;text-align:center;padding:40px">(空空如也)</div>' : ''}
      </div>`;
      break;

    case 'use-food':
      const food = getItems('food');
      const water = getItems('water');
      html = `<div class="inventory-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
          <div style="font-size:1.1rem">🍽️ 食物/水</div>
          <button class="btn btn-small" onclick="showExploreScreen()">← 返回</button>
        </div>
        <div style="color:#888;font-size:0.85rem;margin-bottom:12px">❤️ ${G.survival_score}/100 | ⚡ ${G.stamina}/${G.max_stamina}</div>
        <div class="inv-category"><div class="inv-cat-title">🍞 食物</div>
          <div class="inv-items">
            ${food.length === 0 ? '<span class="cart-empty">无食物</span>' : food.map(item => {
              const fx = FOOD_EFFECTS[item.name] || { heal: 3, stamina: 5 };
              return `<div class="inv-item food" onclick="consumeFood('${item.name}')">${item.emoji} ${item.name} 🔧${item.durability}<br><span style="color:var(--green);font-size:0.7rem">+${fx.heal}生存 +${fx.stamina}体力</span></div>`;
            }).join('')}
          </div>
        </div>
        <div class="inv-category"><div class="inv-cat-title">💧 水</div>
          <div class="inv-items">
            ${water.length === 0 ? '<span class="cart-empty">无水</span>' : water.map(item => {
              const wx = WATER_EFFECTS[item.name] || { heal: 3, stamina: 5 };
              return `<div class="inv-item water" onclick="consumeWater('${item.name}')">${item.emoji} ${item.name} 🔧${item.durability}<br><span style="color:var(--blue);font-size:0.7rem">+${wx.heal}生存 +${wx.stamina}体力</span></div>`;
            }).join('')}
          </div>
        </div>
      </div>`;
      break;

    case 'use-med':
      const meds = getItems('med');
      html = `<div class="inventory-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
          <div style="font-size:1.1rem">💊 药品</div>
          <button class="btn btn-small" onclick="showExploreScreen()">← 返回</button>
        </div>
        <div style="color:#888;font-size:0.85rem;margin-bottom:12px">❤️ ${G.survival_score}/100</div>
        <div class="inv-category"><div class="inv-cat-title">🏥 药品</div>
          <div class="inv-items">
            ${meds.length === 0 ? '<span class="cart-empty">无药品</span>' : meds.map(item => {
              const mx = MED_EFFECTS[item.name] || { heal: 10 };
              return `<div class="inv-item med" onclick="consumeMed('${item.name}')">${item.emoji} ${item.name} 🔧${item.durability}<br><span style="color:var(--green);font-size:0.7rem">+${mx.heal}生存${mx.clear_weak ? ' 清除负面' : ''}</span></div>`;
            }).join('')}
          </div>
        </div>
      </div>`;
      break;

    case 'shop':
      html = `<div class="inventory-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
          <div style="font-size:1.1rem">🔧 升级商店</div>
          <div>💰 ${G.money}</div>
        </div>
        <div class="shop-grid">
          ${UPGRADES.map(upg => {
            const owned = G.upgrades.some(u => u.id === upg.id);
            const canBuy = G.money >= upg.cost && !owned;
            return `<div class="shop-card ${owned ? 'owned' : ''} ${!canBuy && !owned ? 'disabled' : ''}" onclick="${canBuy ? `buyUpgrade(${upg.id})` : ''}">
              <div class="shop-name">${upg.name}</div>
              <div class="shop-desc">${upg.desc}</div>
              <div class="shop-cost">${owned ? '✅ 已拥有' : '💰 ' + upg.cost}</div>
            </div>`;
          }).join('')}
        </div>
        <div style="margin-top:16px;text-align:center">
          <button class="btn" onclick="afterShop()">继续</button>
        </div>
      </div>`;
      break;

    case 'event':
      const ev = data.event;
      const evResult = data.result || '';
      html = `<div class="event-panel">
        <div class="event-title">⚡ ${ev.name}</div>
        <div class="event-desc">${ev.desc}</div>
        ${evResult ? `<div style="margin:12px 0;padding:12px;background:#16161f;border-radius:8px;font-size:0.9rem">${evResult}</div><div class="event-actions"><button class="btn" onclick="afterEvent()">继续</button></div>` :
          ev.type === 'survivor' ? `
          <div class="event-actions">
            <button class="btn" onclick="eventSurvivor(1)">💰 花钱买物资</button>
            <button class="btn" onclick="eventSurvivor(2)">🎁 免费获得</button>
          </div>` :
          ev.type === 'rescue' ? `
          <div class="event-actions">
            <button class="btn btn-action" onclick="eventRescue(true)">前往救援</button>
            <button class="btn" onclick="eventRescue(false)">无视信号</button>
          </div>` :
          ev.type === 'market' ? `
          <div class="event-actions">
            <button class="btn btn-small" onclick="buyMarketItem(0)">🏥 豪华医疗包 💰80</button>
            <button class="btn btn-small" onclick="buyMarketItem(1)">🍖 军用口粮 💰35</button>
            <button class="btn btn-small" onclick="afterEvent()">离开</button>
          </div>` :
          `<div class="event-actions"><button class="btn" onclick="handleAndShowEvent()">面对</button></div>`
        }
      </div>`;
      break;

    case 'day-report':
      const report = data.report || {};
      const isConsume = data.phase === 'consume';
      html = `<div class="day-report">
        <div class="report-title">📊 第 ${G.day} 天${isConsume ? '消耗' : '探索'}结算</div>
        <div class="report-rows">
          ${report.rows ? report.rows.map(r => `<div class="report-row"><span>${r.label}</span><span style="color:${r.color||'var(--text)'}">${r.val}</span></div>`).join('') : ''}
        </div>
        <div style="text-align:center;margin-top:16px">
          <button class="btn btn-confirm" onclick="${isConsume ? 'afterConsume()' : 'afterReport()'}">${isConsume ? '🗺️ 开始今日探索' : '继续'}</button>
        </div>
      </div>`;
      break;

    case 'explore-report':
      const exReport = (data.report || {});
      html = `<div class="day-report">
        <div class="report-title">📊 第 ${G.day} 天探索结算</div>
        <div class="report-rows">
          ${exReport.rows ? exReport.rows.map(r => `<div class="report-row"><span>${r.label}</span><span style="color:${r.color||'var(--text)'}">${r.val}</span></div>`).join('') : ''}
        </div>
        <div style="text-align:center;margin-top:16px">
          <button class="btn btn-confirm" onclick="afterReport()">继续</button>
        </div>
      </div>`;
      break;

    case 'gameover':
      const won = G.survival_score > 0;
      const avgEff = G.day_history.length ? G.day_history.reduce((s, h) => s + h.efficiency, 0) / G.day_history.length : 0;
      let grade = 'C', gradeCls = '', gradeEmoji = '📜';
      if (avgEff >= 90 && won) { grade = 'SSS'; gradeCls = 'grade-sss'; gradeEmoji = '🏅'; }
      else if (avgEff >= 80) { grade = 'S'; gradeEmoji = '🥇'; }
      else if (avgEff >= 70) { grade = 'A'; gradeEmoji = '🥈'; }
      else if (avgEff >= 60) { grade = 'B'; gradeEmoji = '🥉'; }
      html = `<div class="result-screen">
        <div class="result-title ${won ? 'result-win' : 'result-lose'}">${won ? '🎉 到达安全区！' : '💀 你没能活下来...'}</div>
        <div class="result-rank ${gradeCls}">${gradeEmoji} ${grade}</div>
        <div class="result-stats">
          <div class="result-stat"><div class="result-stat-val">${G.score}</div><div class="result-stat-label">总得分</div></div>
          <div class="result-stat"><div class="result-stat-val">${G.survival_score}</div><div class="result-stat-label">最终生存</div></div>
          <div class="result-stat"><div class="result-stat-val">${G.day - (won ? 0 : 1)}/${G.max_days}</div><div class="result-stat-label">存活天数</div></div>
          <div class="result-stat"><div class="result-stat-val">💰 ${G.money}</div><div class="result-stat-label">剩余资金</div></div>
        </div>
        <div class="achievements-grid">${Object.entries(ACHIEVEMENTS).map(([k, v]) => `<span class="ach-badge ${G.ach.includes(k) ? 'unlocked' : ''}" title="${v.desc}">${v.emoji} ${v.name}</span>`).join('')}</div>
        <div style="margin-top:20px">
          <button class="btn btn-normal" onclick="showScreen('diff-select')">🔄 再来一局</button>
        </div>
      </div>`;
      break;
  }

  panel.innerHTML = html;
}

// ============ 游戏逻辑 ============
function selectPet(pet) {
  G.pet = pet;
  // 第1天直接进入探索
  startDay();
}

function startDay() {
  // 第2天及以后：先走每日消耗阶段
  if (G.day > 1) {
    G_phase = 'consume';
    dailyConsume();
    return;
  }
  // 第1天直接探索
  enterExplore();
}

function afterConsume() {
  // 每日消耗结算完毕后的回调
  if (G.survival_score <= 0) { showScreen('gameover'); return; }
  checkAchievements();
  processPendingAch();
  updateUI();
  if (G.survival_score <= 0) { showScreen('gameover'); return; }
  // 进入探索
  enterExplore();
}

function enterExplore() {
  G_phase = 'explore';
  // 生成场景
  const loc = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
  const numItems = Math.floor(Math.random() * 4) + 4 + G.explore_bonus;
  const sceneItems = [];
  const cats = [...loc.categories];
  cats.forEach(c => {
    const pool = ITEM_POOL.filter(i => i.category === c);
    pool.slice(0, 2).forEach(i => sceneItems.push({ ...i, _sel: false }));
  });
  while (sceneItems.length < numItems && sceneItems.length < ITEM_POOL.length) {
    const r = ITEM_POOL[Math.floor(Math.random() * ITEM_POOL.length)];
    if (!sceneItems.find(i => i.name === r.name)) sceneItems.push({ ...r, _sel: false });
  }
  G.scene_items = sceneItems.slice(0, Math.min(numItems, 10));
  G.cart = [];
  G.temp_weight = 0;
  G._loc = loc;

  updateUI();
  showScreen('explore', { loc, items: G.scene_items });
}

function showExploreScreen() {
  // 返回探索界面（从背包/食物/药品界面返回时用）
  if (G._loc && G.scene_items) {
    showScreen('explore', { loc: G._loc, items: G.scene_items });
  } else {
    enterExplore();
  }
}

function toggleItem(idx) {
  const item = G.scene_items[idx];
  const w = item.weight * G.storage_efficiency;
  if (item._sel) {
    item._sel = false;
    G.cart = G.cart.filter(i => i !== item);
    G.temp_weight -= w;
  } else {
    if (G.current_weight + G.temp_weight + w <= G.capacity) {
      item._sel = true;
      G.cart.push(item);
      G.temp_weight += w;
    } else {
      toast(`载重不足！还需 ${(G.current_weight + G.temp_weight + w - G.capacity).toFixed(1)}kg`, 'error');
      return;
    }
  }
  showScreen('explore', { loc: G._loc, items: G.scene_items });
}

function confirmExplore() {
  // 添加选中的物品到背包
  G.cart.forEach(item => {
    const newItem = { ...item };
    newItem.durability = item.durability;
    addItem(newItem);
    G.score += item.value;
  });

  // 评价今日拾取
  const totalValue = G.cart.reduce((s, i) => s + i.value, 0);
  const totalWeight = G.temp_weight;
  const optimalVal = G.cart.reduce((s, i) => s + i.value, 0);
  const efficiency = G.capacity > 0 ? Math.min(100, Math.round((G.current_weight / G.capacity) * 100)) : 100;
  const moneyEarned = Math.floor((totalValue / 3) * G.money_mult);
  G.money += moneyEarned;

  const rows = [
    { label: '🏆 得分 +' + totalValue, val: '+' + totalValue, color: 'var(--yellow)' },
    { label: '💰 资金 +' + moneyEarned, val: '+' + moneyEarned, color: 'var(--yellow)' },
  ];
  if (efficiency >= 95) {
    G.survival_score = Math.min(100, G.survival_score + 20);
    G.money += Math.floor(25 * G.money_mult);
    rows.push({ label: '🌟 完美！生存+20', val: '+20', color: 'var(--green)' });
  } else if (efficiency >= 60) {
    G.survival_score = Math.min(100, G.survival_score + 5);
    rows.push({ label: '👍 及格 生存+5', val: '+5', color: 'var(--green)' });
  } else {
    G.survival_score -= 10;
    rows.push({ label: '💀 失误 生存-10', val: '-10', color: 'var(--red)' });
  }

  G.day_history.push({ day: G.day, picked: G.cart.length, value: totalValue, efficiency });
  G.survival_score = Math.max(0, Math.min(100, G.survival_score));
  updateUI();

  // 进入报告阶段
  G_phase = 'report';
  // 记录是否需要触发事件/商店
  G._pendingEvent = Math.random() < (DIFFICULTY[G.diff].event_rate + G.day * 0.03);
  G._pendingShop = (G.day % 2 === 0 || G.day === G.max_days - 1);

  showScreen('explore-report', { report: { rows } });
}

function afterReport() {
  // 探索报告看完后，决定下一步
  if (G.survival_score <= 0) { showScreen('gameover'); return; }

  if (G._pendingEvent) {
    G_phase = 'event';
    const ev = EVENTS[Math.floor(Math.random() * EVENTS.length)];
    G.current_event = ev;
    showScreen('event', { event: ev });
    return;
  }

  afterEvent();
}

function afterEvent() {
  // 事件处理完后的回调
  if (G.survival_score <= 0) { showScreen('gameover'); return; }

  if (G._pendingShop) {
    G_phase = 'shop';
    showScreen('shop');
    return;
  }

  afterShop();
}

function afterShop() {
  // 商店看完后，进入下一天
  nextDay();
}

function nextDay() {
  G.day++;
  updateUI();
  if (G.day > G.max_days || G.survival_score <= 0) {
    showScreen('gameover');
    return;
  }
  startDay();
}

// ===== 每日消耗 =====
function dailyConsume() {
  const mult = G.consume_mult;
  const rows = [{ label: '🌅 第 ' + G.day + ' 天结算', val: '' }];

  // 食物选择
  const foodItems = getItems('food');
  if (foodItems.length > 0) {
    // 自动吃第一个（网页版简化处理）
    const food = foodItems[0];
    const fx = FOOD_EFFECTS[food.name] || { heal: 3, stamina: 5 };
    G.survival_score = Math.min(100, G.survival_score + fx.heal);
    G.stamina = Math.min(G.max_stamina, G.stamina + fx.stamina);
    G.days_without_food = 0;
    food.durability--;
    if (food.durability <= 0) removeItem(food.name);
    rows.push({ label: '🍞 吃了 ' + food.name, val: '+' + fx.heal + '生存 +' + fx.stamina + '体力', color: 'var(--green)' });
    floatText(`+${fx.heal}❤️ +${fx.stamina}⚡`, 'heal');
  } else {
    const dmg = Math.floor(15 * mult);
    G.survival_score -= dmg;
    G.days_without_food++;
    rows.push({ label: '❌ 无食物！', val: '-' + dmg + '生存', color: 'var(--red)' });
    flashScreen('red');
    floatText('-' + dmg, 'damage');
  }

  // 水选择
  const waterItems = getItems('water');
  if (waterItems.length > 0) {
    const water = waterItems[0];
    const wx = WATER_EFFECTS[water.name] || { heal: 3, stamina: 5 };
    G.survival_score = Math.min(100, G.survival_score + wx.heal);
    G.stamina = Math.min(G.max_stamina, G.stamina + wx.stamina);
    G.days_without_water = 0;
    water.durability--;
    if (water.durability <= 0) removeItem(water.name);
    rows.push({ label: '💧 喝了 ' + water.name, val: '+' + wx.heal + '生存 +' + wx.stamina + '体力', color: 'var(--blue)' });
  } else {
    const dmg = Math.floor(20 * mult);
    G.survival_score -= dmg;
    G.days_without_water++;
    rows.push({ label: '❌ 无水！', val: '-' + dmg + '生存', color: 'var(--red)' });
    flashScreen('red');
  }

  // 连续缺乏
  if (G.days_without_food >= 2) {
    const dmg = Math.floor(10 * mult);
    G.survival_score -= dmg;
    rows.push({ label: '⚠️ 连续缺食', val: '-' + dmg, color: 'var(--red)' });
  }
  if (G.days_without_water >= 2) {
    const dmg = Math.floor(15 * mult);
    G.survival_score -= dmg;
    rows.push({ label: '⚠️ 连续缺水', val: '-' + dmg, color: 'var(--red)' });
  }

  // 燃料
  if (G.day % 2 === 0) {
    const fuels = getItems('fuel');
    if (fuels.length > 0) {
      fuels[0].durability--;
      if (fuels[0].durability <= 0) removeItem(fuels[0].name);
      rows.push({ label: '⛽ 消耗燃料', val: fuels[0].name });
    } else {
      const dmg = Math.floor(10 * mult);
      G.survival_score -= dmg;
      rows.push({ label: '⛽ 无燃料！', val: '-' + dmg, color: 'var(--red)' });
    }
  }

  // 基础消耗
  G.survival_score -= Math.floor(2 * mult);
  rows.push({ label: '😴 基础消耗', val: '-' + Math.floor(2 * mult) });

  // 体力消耗
  const stC = Math.floor(5 * mult);
  G.stamina = Math.max(0, G.stamina - stC);
  rows.push({ label: '⚡ 体力消耗', val: '-' + stC + ' (' + G.stamina + ')' });

  if (G.stamina < 30) {
    const penalty = Math.floor(3 * mult);
    G.survival_score -= penalty;
    rows.push({ label: '😫 体力过低', val: '-' + penalty, color: 'var(--red)' });
  }

  // 升级效果
  if (G.heal_per_day > 0 && G.survival_score < 100) {
    const h = Math.min(G.heal_per_day, 100 - G.survival_score);
    G.survival_score += h;
    rows.push({ label: '🏥 医疗舱', val: '+' + h, color: 'var(--green)' });
  }
  if (G.trade_bonus > 0) {
    G.money += G.trade_bonus;
    rows.push({ label: '📻 交易电台', val: '+' + G.trade_bonus + '💰', color: 'var(--yellow)' });
  }
  if (G.auto_collect > 0) {
    const pool = ITEM_POOL.filter(i => ['food', 'water', 'tool'].includes(i.category));
    const bonus = { ...pool[Math.floor(Math.random() * pool.length)], durability: 1 };
    if (addItem(bonus)) rows.push({ label: '🤖 自动采集', val: bonus.emoji + bonus.name, color: 'var(--purple)' });
  }

  // 宠物效果
  if (G.pet) {
    const pd = PETS[G.pet];
    if (pd.effect === 'heal' && G.survival_score < 100) {
      const h = Math.min(pd.val, 100 - G.survival_score);
      G.survival_score += h;
      rows.push({ label: '🐾 ' + pd.name, val: '+' + h, color: 'var(--green)' });
    } else if (pd.effect === 'trade') {
      G.money += pd.val;
      rows.push({ label: '🐾 ' + pd.name, val: '+' + pd.val + '💰', color: 'var(--yellow)' });
    }
  }

  G.survival_score = Math.max(0, Math.min(100, G.survival_score));

  // 消耗阶段结算完毕，显示报告，用户点击后进入探索
  if (G.survival_score <= 0) {
    rows.push({ label: '💀 游戏结束', val: '', color: 'var(--red)' });
  }
  rows.push({ label: '❤️ 当前生存', val: G.survival_score + '/100', color: G.survival_score > 20 ? 'var(--green)' : 'var(--red)' });

  showScreen('day-report', { report: { rows }, phase: 'consume' });
  updateUI();
}

// ===== 事件处理 =====
function handleAndShowEvent() {
  // 处理非交互事件并显示结果
  const ev = G.current_event;
  if (!ev) { afterEvent(); return; }
  let result = '';
  switch (ev.type) {
    case 'zombie': {
      let dmg = Math.floor(Math.random() * 21) + 20;
      if (G.defense > 0) dmg = Math.floor(dmg * (1 - G.defense));
      if (G.pet === 'eagle') dmg = Math.floor(dmg * PETS.eagle.val);
      const hasWeapon = hasItem('weapon');
      if (hasWeapon) {
        const w = getItems('weapon')[0];
        w.durability--;
        if (w.durability <= 0) removeItem(w.name);
        G.zombie_kills++;
        result = `🔫 你用武器击退了丧尸！但受了些伤 <span style="color:var(--red)">生存 -${dmg}</span>`;
      } else {
        result = `💀 手无寸铁被丧尸撕咬！ <span style="color:var(--red)">生存 -${dmg}</span>`;
      }
      G.survival_score -= dmg;
      floatText('-' + dmg + '❤️', 'damage');
      flashScreen('red');
      break;
    }
    case 'acid':
      if (hasItem('防毒面具')) {
        result = '😷 防毒面具保护了你！毫发无损。';
        toast('😷 防毒面具保护了你！', 'success');
      } else {
        const dmg = Math.floor(Math.random() * 11) + 10;
        G.survival_score -= dmg;
        result = `🌧️ 酸雨腐蚀！ <span style="color:var(--red)">生存 -${dmg}</span>`;
        floatText('-' + dmg + '❤️', 'damage');
        flashScreen('red');
      }
      break;
    case 'gas':
      if (hasItem('防毒面具')) {
        result = '😷 防毒面具生效！安全度过。';
      } else {
        const dmg = Math.floor(Math.random() * 16) + 15;
        G.survival_score -= dmg;
        result = `💨 毒气侵入身体！ <span style="color:var(--red)">生存 -${dmg}</span>`;
        floatText('-' + dmg + '❤️', 'damage');
        flashScreen('red');
      }
      break;
    case 'collapse': {
      if (hasItem('绳索')) {
        result = '🪢 绳索救了你！从废墟中攀爬出来。';
      } else {
        const dmg = Math.floor(Math.random() * 16) + 10;
        G.survival_score -= dmg;
        result = `🏚️ 被碎石砸中！ <span style="color:var(--red)">生存 -${dmg}</span>`;
        floatText('-' + dmg + '❤️', 'damage');
        flashScreen('red');
      }
      break;
    }
    case 'vehicle': {
      const bonus = Math.floor(Math.random() * 31) + 20;
      G.money += bonus;
      result = `🔧 在废弃车辆中找到 <span style="color:var(--yellow)">+${bonus}💰</span>`;
      flashScreen('green');
      break;
    }
    case 'beast': {
      const hasW = hasItem('weapon');
      if (hasW) {
        result = '🔫 开枪吓跑野兽！安全。';
      } else if (hasItem('food')) {
        const f = getItems('food')[0];
        removeItem(f.name);
        result = `🍖 用${f.name}引开野兽...失去了它`;
      } else {
        const dmg = Math.floor(Math.random() * 21) + 25;
        G.survival_score -= dmg;
        result = `🐺 被野兽撕咬！ <span style="color:var(--red)">生存 -${dmg}</span>`;
        floatText('-' + dmg + '❤️', 'damage');
        flashScreen('red');
      }
      break;
    }
    case 'sandstorm': {
      if (hasItem('地图') || hasItem('指南针')) {
        result = '🧭 导航工具帮助你找到避难所！安全度过沙尘暴。';
      } else {
        const dmg = Math.floor(Math.random() * 11) + 10;
        G.survival_score -= dmg;
        result = `🌪️ 沙尘暴中迷失方向！ <span style="color:var(--red)">生存 -${dmg}</span>`;
        floatText('-' + dmg + '❤️', 'damage');
        flashScreen('red');
      }
      break;
    }
    default:
      result = '什么都没发生。';
  }
  G.survival_score = Math.max(0, G.survival_score);
  updateUI();
  showScreen('event', { event: ev, result });
}

function handleEvent(ev) {
  // 保留原函数兼容性，但逻辑已移到 handleAndShowEvent
  handleAndShowEvent();
}

function eventSurvivor(choice) {
  if (choice === 1 && G.money >= 20) {
    G.money -= 20;
    const pool = ITEM_POOL.filter(i => i.value >= 30);
    const gift = { ...pool[Math.floor(Math.random() * pool.length)], durability: 3 };
    addItem(gift);
    toast('获得 ' + gift.emoji + gift.name, 'success');
  } else if (choice === 2) {
    const pool = ITEM_POOL.filter(i => i.value <= 20);
    const gift = { ...pool[Math.floor(Math.random() * pool.length)], durability: 2 };
    addItem(gift);
    toast('获得 ' + gift.emoji + gift.name, 'success');
  }
  afterEvent();
}

function eventRescue(go) {
  if (go) {
    if (Math.random() < 0.5) {
      G.money += 40;
      G.score += 25;
      toast('✨ 救出幸存者！+40💰 +25🏆', 'success');
    } else {
      const dmg = Math.floor(Math.random() * 16) + 15;
      G.survival_score -= dmg;
      floatText('-' + dmg + '❤️', 'damage');
      flashScreen('red');
      toast('💀 是陷阱！-' + dmg + '生存', 'error');
    }
  }
  updateUI();
  afterEvent();
}

const MARKET_ITEMS = [
  { name: '豪华医疗包', emoji: '🏥', cost: 80, heal: 50, clear: true },
  { name: '军用口粮', emoji: '🍖', cost: 35, heal: 15, stamina: 30, clear: false },
];

function buyMarketItem(idx) {
  const item = MARKET_ITEMS[idx];
  if (G.money < item.cost) { toast('💰 资金不足！', 'error'); return; }
  G.money -= item.cost;
  G.market_buys++;
  G.survival_score = Math.min(100, G.survival_score + item.heal);
  if (item.clear) { G.days_without_food = 0; G.days_without_water = 0; }
  if (item.stamina) G.stamina = Math.min(G.max_stamina, G.stamina + item.stamina);
  toast('购买 ' + item.emoji + item.name + ' +' + item.heal + '生存', 'success');
  updateUI();
  afterEvent();
}

// ===== 消耗品使用 =====
function consumeFood(name) {
  const items = getItems('food');
  const item = items.find(i => i.name === name);
  if (!item) { toast('没有这个食物', 'error'); return; }
  const fx = FOOD_EFFECTS[name] || { heal: 3, stamina: 5 };
  const old = G.survival_score;
  G.survival_score = Math.min(100, G.survival_score + fx.heal);
  G.stamina = Math.min(G.max_stamina, G.stamina + fx.stamina);
  G.days_without_food = 0;
  item.durability--;
  if (item.durability <= 0) removeItem(name);
  toast('🍽️ 吃了 ' + name + ' +' + (G.survival_score - old) + '生存 +' + fx.stamina + '体力', 'success');
  floatText('+' + (G.survival_score - old) + '❤️ +' + fx.stamina + '⚡', 'heal');
  flashScreen('green');
  updateUI();
  showScreen('use-food');
}

function consumeWater(name) {
  const items = getItems('water');
  const item = items.find(i => i.name === name);
  if (!item) { toast('没有这个水', 'error'); return; }
  const wx = WATER_EFFECTS[name] || { heal: 3, stamina: 5 };
  const old = G.survival_score;
  G.survival_score = Math.min(100, G.survival_score + wx.heal);
  G.stamina = Math.min(G.max_stamina, G.stamina + wx.stamina);
  G.days_without_water = 0;
  item.durability--;
  if (item.durability <= 0) removeItem(name);
  toast('💧 喝了 ' + name + ' +' + (G.survival_score - old) + '生存 +' + wx.stamina + '体力', 'success');
  floatText('+' + (G.survival_score - old) + '❤️ +' + wx.stamina + '⚡', 'heal');
  flashScreen('green');
  updateUI();
  showScreen('use-food');
}

function consumeMed(name) {
  const items = getItems('med');
  const item = items.find(i => i.name === name);
  if (!item) { toast('没有这个药品', 'error'); return; }
  const mx = MED_EFFECTS[name] || { heal: 10 };
  const old = G.survival_score;
  G.survival_score = Math.min(100, G.survival_score + mx.heal);
  if (mx.clear_weak) { G.days_without_food = 0; G.days_without_water = 0; }
  item.durability--;
  if (item.durability <= 0) removeItem(name);
  toast('💊 使用 ' + name + ' +' + (G.survival_score - old) + '生存', 'success');
  floatText('+' + (G.survival_score - old) + '❤️', 'heal');
  flashScreen('green');
  updateUI();
  showScreen('use-med');
}

function useItem(name) {
  const item = G.inventory.find(i => i.name === name);
  if (!item) return;
  if (item.category === 'food') consumeFood(name);
  else if (item.category === 'water') consumeWater(name);
  else if (item.category === 'med') consumeMed(name);
  else toast('该物品无法直接使用', 'info');
}

// ===== 升级 =====
function buyUpgrade(id) {
  const upg = UPGRADES.find(u => u.id === id);
  if (!upg || G.money < upg.cost || G.upgrades.some(u => u.id === id)) return;
  G.money -= upg.cost;
  G.upgrades.push(upg);
  if (upg.effect === 'capacity') G.capacity += upg.value;
  else if (upg.effect === 'defense') G.defense = upg.value;
  else if (upg.effect === 'explore') G.explore_bonus += upg.value;
  else if (upg.effect === 'heal') G.heal_per_day += upg.value;
  else if (upg.effect === 'storage') {
    G.storage_efficiency = upg.value;
    G.current_weight = G.inventory.reduce((s, i) => s + i.weight * G.storage_efficiency, 0);
  }
  else if (upg.effect === 'auto') G.auto_collect += upg.value;
  else if (upg.effect === 'trade') G.trade_bonus += upg.value;
  toast('🔧 升级 ' + upg.name + '！', 'success');
  updateUI();
  showScreen('shop');
}

// ===== 成就 =====
function checkAchievements() {
  if (G.day >= 2 && !G.ach.includes('first_day')) G.pending_ach.push('first_day');
  if (G.day >= 5 && !G.ach.includes('survivor_5')) G.pending_ach.push('survivor_5');
  if (G.day >= 10 && !G.ach.includes('survivor_10')) G.pending_ach.push('survivor_10');
  if (G.money >= 200 && !G.ach.includes('rich')) G.pending_ach.push('rich');
  if (G.inventory.length >= 8 && !G.ach.includes('packrat')) G.pending_ach.push('packrat');
  if (G.zombie_kills >= 3 && !G.ach.includes('zombie_slayer')) G.pending_ach.push('zombie_slayer');
  if (G.market_buys >= 3 && !G.ach.includes('trader')) G.pending_ach.push('trader');
  if (G.pet && !G.ach.includes('pet_friend')) G.pending_ach.push('pet_friend');
  if (G.diff === 'hard' && G.survival_score > 0 && !G.ach.includes('hard_win')) G.pending_ach.push('hard_win');
}

function processPendingAch() {
  G.pending_ach.forEach(aid => {
    if (!G.ach.includes(aid)) {
      G.ach.push(aid);
      const a = ACHIEVEMENTS[aid];
      toast('🏆 成就解锁：' + a.emoji + ' ' + a.name, 'success');
    }
  });
  G.pending_ach = [];
}

// ===== 特效 =====
function floatText(text, type) {
  const wrapper = document.getElementById('charWrapper');
  if (!wrapper) return;
  const el = document.createElement('div');
  el.className = 'damage-float ' + (type === 'heal' ? 'heal-float' : 'damage-float-text');
  el.textContent = text;
  el.style.left = (Math.random() * 60 + 20) + '%';
  el.style.top = '30%';
  wrapper.appendChild(el);
  setTimeout(() => el.remove(), 1500);
}

function flashScreen(color) {
  const flash = document.createElement('div');
  flash.className = 'screen-flash' + (color === 'green' ? ' screen-flash-green' : '');
  document.body.appendChild(flash);
  setTimeout(() => flash.remove(), 400);
}

function toast(msg, type = 'info') {
  const container = document.getElementById('toasts');
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

// 事件处理
document.addEventListener('DOMContentLoaded', () => {
  showScreen('diff-select');
});
