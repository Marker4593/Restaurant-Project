// server/serv.js
const express = require('express');
const fs = require('fs');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 5000;

// เปิด CORS และ body-parser
app.use(cors());
app.use(bodyParser.json());

// ไฟล์ menu.json อยู่ในโฟลเดอร์เดียวกับ serv.js
const MENU_FILE = path.join(__dirname, 'menu.json');

// Route หน้าแรก
app.get('/', (req, res) => {
    res.send('Server is running. ใช้ /menu เพื่อดูเมนู');
});

// GET /menu → ดึงเมนูทั้งหมด
app.get('/menu', (req, res) => {
    fs.readFile(MENU_FILE, 'utf-8', (err, data) => {
        if (err) return res.status(500).json({ error: err.message });
        try {
            res.json(JSON.parse(data));
        } catch (parseErr) {
            res.status(500).json({ error: 'ไฟล์ JSON ผิดพลาด' });
        }
    });
});

// PUT /menu/:id → แก้ไขเมนูตาม id
app.put('/menu/:id', (req, res) => {
    fs.readFile(MENU_FILE, 'utf-8', (err, data) => {
        if (err) return res.status(500).json({ error: err.message });

        let menuData;
        try {
            menuData = JSON.parse(data);
        } catch (parseErr) {
            return res.status(500).json({ error: 'ไฟล์ JSON ผิดพลาด' });
        }

        const index = menuData.menu_items.findIndex(item => String(item.id) === req.params.id);
        if (index === -1) return res.status(404).json({ error: 'ไม่พบเมนู' });

        // Merge ข้อมูลใหม่ลงในเมนู
        menuData.menu_items[index] = { ...menuData.menu_items[index], ...req.body };

        // เขียนทับไฟล์ menu.json
        fs.writeFile(MENU_FILE, JSON.stringify(menuData, null, 2), (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(menuData.menu_items[index]);
        });
    });
});

// DELETE /menu/:id → ลบเมนูตาม id
app.delete('/menu/:id', (req, res) => {
    fs.readFile(MENU_FILE, 'utf-8', (err, data) => {
        if (err) return res.status(500).json({ error: err.message });

        let menuData;
        try {
            menuData = JSON.parse(data);
        } catch (parseErr) {
            return res.status(500).json({ error: 'ไฟล์ JSON ผิดพลาด' });
        }

        const index = menuData.menu_items.findIndex(item => String(item.id) === req.params.id);
        if (index === -1) return res.status(404).json({ error: 'ไม่พบเมนู' });

        // ลบเมนูออกจาก array
        const deletedItem = menuData.menu_items.splice(index, 1)[0];

        // เขียนไฟล์ใหม่
        fs.writeFile(MENU_FILE, JSON.stringify(menuData, null, 2), (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'ลบข้อมูลเรียบร้อย', deleted: deletedItem });
        });
    });
});

// POST /menu → เพิ่มเมนูใหม่
app.post('/menu', (req, res) => {
    fs.readFile(MENU_FILE, 'utf-8', (err, data) => {
        if (err) return res.status(500).json({ error: err.message });

        let menuData;
        try {
            menuData = JSON.parse(data);
        } catch (parseErr) {
            return res.status(500).json({ error: 'ไฟล์ JSON ผิดพลาด' });
        }

        const newItem = req.body;

        // generate id ใหม่ (ต่อจากอันล่าสุด)
        const lastItem = menuData.menu_items[menuData.menu_items.length - 1];
        const lastIdNum = lastItem ? parseInt(lastItem.id.split("_")[1]) : 0;
        newItem.id = `menu_${String(lastIdNum + 1).padStart(3, "0")}`;

        // push เข้า array
        menuData.menu_items.push(newItem);

        // เขียนไฟล์ทับ
        fs.writeFile(MENU_FILE, JSON.stringify(menuData, null, 2), (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(newItem);
        });
    });
});

// ====== ORDER API ======
const ORDER_FILE = path.join(__dirname, 'orders.json');

// ดึงออเดอร์ทั้งหมด
app.get('/orders', (req, res) => {
    fs.readFile(ORDER_FILE, 'utf-8', (err, data) => {
        if (err) return res.status(500).json({ error: err.message });

        try {
            const orderData = JSON.parse(data);
            res.json(orderData);
        } catch (parseErr) {
            res.status(500).json({ error: 'ไฟล์ JSON ผิดพลาด' });
        }
    });
});

// เพิ่มออเดอร์ใหม่
app.post('/orders', (req, res) => {
    fs.readFile(ORDER_FILE, 'utf-8', (err, data) => {
        if (err) return res.status(500).json({ error: err.message });

        let orderData;
        try {
            orderData = JSON.parse(data);
        } catch (parseErr) {
            return res.status(500).json({ error: 'ไฟล์ JSON ผิดพลาด' });
        }

        const newOrder = req.body;

        // สร้าง order_id ใหม่ต่อจากอันล่าสุด
        const last = orderData.orders[orderData.orders.length - 1];
        const lastNum = last ? parseInt(last.order_id.split("_")[1]) : 0;
        newOrder.order_id = `order_${String(lastNum + 1).padStart(3, "0")}`;
        newOrder.order_date = new Date().toISOString();

        orderData.orders.push(newOrder);

        fs.writeFile(ORDER_FILE, JSON.stringify(orderData, null, 2), (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(newOrder);
        });
    });
});

// ลบออเดอร์
app.delete('/orders/:id', (req, res) => {
    fs.readFile(ORDER_FILE, 'utf-8', (err, data) => {
        if (err) return res.status(500).json({ error: err.message });

        let orderData;
        try {
            orderData = JSON.parse(data);
        } catch (parseErr) {
            return res.status(500).json({ error: 'ไฟล์ JSON ผิดพลาด' });
        }

        const index = orderData.orders.findIndex(o => o.order_id === req.params.id);
        if (index === -1) return res.status(404).json({ error: 'ไม่พบออเดอร์' });

        const deleted = orderData.orders.splice(index, 1)[0];

        fs.writeFile(ORDER_FILE, JSON.stringify(orderData, null, 2), (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "ลบเรียบร้อย", deleted });
        });
    });
});

// PUT /orders/:id → แก้ไขออเดอร์
app.put('/orders/:id', (req, res) => {
    fs.readFile(ORDER_FILE, 'utf-8', (err, data) => {
        if (err) return res.status(500).json({ error: err.message });

        let orderData;
        try {
            orderData = JSON.parse(data);
        } catch (parseErr) {
            return res.status(500).json({ error: 'ไฟล์ JSON ผิดพลาด' });
        }

        const index = orderData.orders.findIndex(o => o.order_id === req.params.id);
        if (index === -1) return res.status(404).json({ error: 'ไม่พบออเดอร์' });

        // Merge ข้อมูลใหม่ลงในออเดอร์
        orderData.orders[index] = { ...orderData.orders[index], ...req.body };

        fs.writeFile(ORDER_FILE, JSON.stringify(orderData, null, 2), (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(orderData.orders[index]);
        });
    });
});


// เริ่ม server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
