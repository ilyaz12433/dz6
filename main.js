// 1. Моя анкета
const me = {
  name: "Алексей",
  age: 13,
  city: "Ош",
  hobbies: ["электроника", "игры", "кодинг"],
  school: {
    title: "Школа №1",
    grade: 7
  }
};

for (const key in me) {
  console.log(key, me[key]);
}
console.log(me.school.title);

// 2. Машина
const car = {
  brand: "Toyota",
  speed: 0,
  accelerate() {
    this.speed += 10;
  },
  brake() {
    this.speed = Math.max(0, this.speed - 10);
  },
  info() {
    console.log(`${this.brand}: ${this.speed} км/ч`);
  }
};

car.accelerate();
car.accelerate();
car.info();
car.brake();
car.info();
car.brake();
car.brake();
car.info();

// 3. Банковский счёт
const account = {
  balance: 1000,
  deposit(sum) {
    this.balance += sum;
  },
  withdraw(sum) {
    if (sum > this.balance) {
      console.log("Недостаточно средств");
      return;
    }
    this.balance -= sum;
  },
  show() {
    console.log(`Баланс: ${this.balance}`);
  }
};

account.show();
account.deposit(500);
account.withdraw(300);
account.withdraw(2000);
account.show();

// 4. Прямоугольник
const rect = {
  width: 12,
  height: 5,
  area() {
    return this.width * this.height;
  },
  perimeter() {
    return 2 * (this.width + this.height);
  }
};

console.log(rect.area());
console.log(rect.perimeter());

// 5. Битва героев
const hero = {
  name: "Рыцарь",
  hp: 100,
  attack: 15,
  superUsed: false,
  hit(target) {
    target.hp = Math.max(0, target.hp - this.attack);
    console.log(`${this.name} ударил ${target.name} на ${this.attack} (HP врага: ${target.hp})`);
  },
  superHit(target) {
    if (this.superUsed) {
      console.log("Суперудар уже использован!");
      return;
    }
    this.superUsed = true;
    const dmg = this.attack * 2;
    target.hp = Math.max(0, target.hp - dmg);
    console.log(`${this.name} применил СУПЕРУДАР на ${dmg} (HP врага: ${target.hp})`);
  }
};

const enemy = {
  name: "Дракон",
  hp: 120
};

hero.hit(enemy);
hero.superHit(enemy);
hero.superHit(enemy);
