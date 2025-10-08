// Pembuatan class Enemys
class Enemys {
  constructor(name) {
    this.name = name;   // nama musuh
    this.speed = 2; // nilai kecepatan dasar musuh
    this.attackPower = 5; // kekuatan serangan musuh
    this.health = 100; // jumlah darah musuh
    this.defend = 2; // kemampuan bertahan musuh
  }

  // Method untuk menyerang
  attack() {
    console.log("enemy attack!, attack = " + this.attackPower);
  }

  // Method untuk berjalan
  walk() {
    console.log("enemy walk, speed = " + this.speed);
  }

  // Method untuk dash
  dash() {
    console.log("enemy dash, speed = 5");
  }

  // Method untuk menampilkan informasi musuh
  getInformation() {
    console.log(
      `${this.name} memiliki speed=${this.speed}, attack=${this.attackPower}, health=${this.health}, dan defend=${this.defend}`
    );
  }
}

// Contoh penggunaan inheritance pada class Enemys
const enemy1 = new Enemys("Goblin");
enemy1.walk();            // enemy walk, speed = 2
enemy1.attack();          // enemy attack!, attack = 5
enemy1.dash();            // enemy dash, speed = 5
enemy1.getInformation();  // Goblin memiliki speed=2, attack=5, health=100, dan defend=2
