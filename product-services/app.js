const express = require('express');
const app = express();

//Dummy data product
const products = [
    {id: 1, name: 'Realme', price: 100, description: 'Product 1 Realme'},
    {id: 2, name: 'Macbook', price: 200, description: 'Product 2 Macbook'},
    {id: 3, name: 'Iphone', price: 300, description: 'Product 3 Iphone'},
];

//Endpoint untuk mendapatkan semua produk
app.get('/products', (req, res) => {
    res.json(products);
});

//Endpoint untuk mendapatkan detail produk berdasarkan ID
app.get('/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const product = products.find(p => p.id === productId);
    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: 'Produk tidak ditemukan' });
    }
});

// Menjalankan server pada port 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});

//Cara Kedua
// app.listen(3000, () => {
//     console.log('Server berjalan di http://localhost:3000');
// });
