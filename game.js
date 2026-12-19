// Гра «Битва з монстром» — лабораторна робота (JavaScript, Node.js)

// ===== Об'єкти =====
const player = {
  name: "Герой",
  health: 100,
  attackPower: 20,
};

const monster = {
  name: "Гоблін",
  health: 80,
  attackPower: 15,
};

// ===== Масив інвентаря =====
const inventory = ["меч", "щит", "зілля здоров'я"];

const HEAL_AMOUNT = 30; // скільки HP відновлює зілля
const HEAL_THRESHOLD = 60; // коли гравець п'є зілля

// ===== Функції =====

// Гравець атакує монстра
function attack() {
  monster.health -= player.attackPower;
  if (monster.health < 0) monster.health = 0;
  console.log(`${player.name} атакує монстра!`);
  console.log(`Здоров'я монстра: ${monster.health} HP\n`);
}

// Монстр атакує гравця
function monsterAttack() {
  player.health -= monster.attackPower;
  if (player.health < 0) player.health = 0;
  console.log(`Монстр атакує героя!`);
  console.log(`Здоров'я героя: ${player.health} HP\n`);
}

// Виведення поточного стану
function showStatus() {
  console.log(`Гравець: ${player.name}`);
  console.log(`Здоров'я: ${player.health} HP\n`);
  console.log(`Монстр: ${monster.name}`);
  console.log(`Здоров'я: ${monster.health} HP\n`);
}

// Використання предмета з інвентаря
function useItem(item) {
  const index = inventory.indexOf(item);
  if (index === -1) return;

  switch (item) {
    case "зілля здоров'я":
      player.health += HEAL_AMOUNT;
      console.log(`${player.name} п'є зілля здоров'я (+${HEAL_AMOUNT} HP).`);
      console.log(`Здоров'я героя: ${player.health} HP\n`);
      inventory.splice(index, 1); // предмет витрачено
      break;
    default:
      console.log(`Предмет «${item}» не можна використати зараз.\n`);
  }
}

// ===== Початок гри =====
console.log("Гра «Битва з монстром»\n");
console.log("Інвентар:");
for (let i = 0; i < inventory.length; i++) {
  console.log(`  ${i + 1}. ${inventory[i]}`);
}
console.log();
showStatus();

let round = 1;

// Основний цикл битви
while (player.health > 0 && monster.health > 0) {
  console.log(`=== Раунд ${round} ===`);

  // Логічні оператори: п'ємо зілля, якщо здоров'я низьке і зілля є
  if (player.health <= HEAL_THRESHOLD && inventory.includes("зілля здоров'я")) {
    useItem("зілля здоров'я");
  }

  attack();

  // Монстр атакує лише якщо ще живий
  if (monster.health > 0) {
    monsterAttack();
  }

  round++;
}

// ===== Результат =====
if (player.health > 0) {
  console.log("🏆 Перемога!");
  console.log(`${player.name} переміг монстра!`);
} else {
  console.log("💀 Поразка!");
  console.log(`${monster.name} переміг героя...`);
}