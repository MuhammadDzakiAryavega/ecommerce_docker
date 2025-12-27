const express = require('express');
const app = express();

// Dummy data user
const users = [
    { id: 1, name: 'aku', email: 'kita@example.com' },
    { id: 2, name: 'kamu', email: 'kami@example.com' },
    { id: 3, name: 'samudra', email: 'kalian@example.com' },
];

// Endpoint untuk semua user
app.get('/users', (req, res) => {
    res.json(users);
});

// Endpoint untuk detail user berdasarkan ID
app.get('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);

    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ message: 'User tidak ditemukan' });
    }
});

// Jalankan server pada port 4000
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`User Service berjalan di http://localhost:${PORT}`);
});
