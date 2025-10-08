// Membuat class FruitBasket
class FruitBasket {
  constructor() {
    // Property untuk menyimpan daftar buah
    this.fruitsBasket = [];
  }

  // Method untuk menambahkan buah
  addItem(fruitName) {
    this.fruitsBasket.push(fruitName);
    console.log(`${fruitName} telah ditambahkan ke dalam keranjang.`);
  }

  // Method untuk menghapus buah yang terakhir dimasukkan dalam keranjang
  removeLastItem() {
    const removed = this.fruitsBasket.pop();
    if (removed) {
      console.log(`${removed} telah dihapus dari keranjang.`);
    } else {
      console.log("Keranjang kosong, tidak ada buah yang bisa dihapus.");
    }
  }

  // Method untuk menampilkan isi keranjang
  getInformation() {
    if (this.fruitsBasket.length > 0) {
      console.log("Buah dalam keranjang:", this.fruitsBasket.join(", "));
    } else {
      console.log("Keranjang buah kosong.");
    }
  }
}

// Contoh implementasi inheritance (pewarisan)
const fruit = new FruitBasket();
fruit.addItem("Mangga");
fruit.addItem("Manggis");
fruit.addItem("Markisa");
fruit.addItem("Jeruk");
fruit.getInformation();     // Menampilkan semua buah
fruit.removeLastItem();     // Menghapus buah terakhir
fruit.getInformation();     // Menampilkan sisa buah
