const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const upload = require('./middleware/upload');
const mongoose = require('mongoose');
const User = require('./model/user.model');
const MenuItem = require('./model/menu.model');

mongoose
  .connect('mongodb://127.0.0.1:27017/clarita-christine-db')
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('Connection error:', err));

const app = express();
app.use(cors());
app.use(express.json());

app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

const uploadsDir = path.join(__dirname, 'public/uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

function deletePhotoFile(photoPath) {
  if (!photoPath) return;
  const fullPath = path.join(__dirname, 'public/uploads', path.basename(photoPath));
  if (fs.existsSync(fullPath)) {
    try { fs.unlinkSync(fullPath); } catch (e) { console.error('Could not delete file:', e); }
  }
}

app.get('/', (req, res) => res.send("Clarita & Christine's Eatery API running!"));

// ── AUTH ──
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: 'Email and password are required.' });
    const user = await User.findOne({ email });
    if (!user || user.password !== password)
      return res.status(401).json({ message: 'Invalid email or password.' });
    res.json({
      message: 'Login successful',
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (error) {
    res.status(500).json({ message: 'Error logging in', error: error.message });
  }
});

// ── MENU ──
app.get('/menu', async (req, res) => {
  try {
    const items = await MenuItem.find().sort({ category: 1, name: 1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching menu', error: error.message });
  }
});

app.post('/menu', async (req, res) => {
  try {
    const newItem = new MenuItem(req.body);
    await newItem.save();
    res.status(201).json({ message: 'Menu item added successfully', item: newItem });
  } catch (error) {
    res.status(500).json({ message: 'Error adding menu item', error: error.message });
  }
});

app.put('/menu/:id', async (req, res) => {
  try {
    const { name, description, price, category, available, photo } = req.body;
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Menu item not found' });
    if (photo === null && item.photo) {
      deletePhotoFile(item.photo);
      item.photo = null;
    } else if (photo !== undefined && photo !== null) {
      item.photo = photo;
    }
    item.name = name;
    item.description = description;
    item.price = price;
    item.category = category;
    if (available !== undefined) item.available = available;
    await item.save();
    res.json({ message: 'Menu item updated successfully', item });
  } catch (error) {
    res.status(500).json({ message: 'Error updating menu item', error: error.message });
  }
});

app.delete('/menu/:id', async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Menu item not found' });
    deletePhotoFile(item.photo);
    await MenuItem.findByIdAndDelete(req.params.id);
    res.json({ message: 'Menu item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting menu item', error: error.message });
  }
});

app.post('/menu/:id/photo', upload.single('photo'), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Menu item not found' });
    deletePhotoFile(item.photo);
    item.photo = `/uploads/${req.file.filename}`;
    await item.save();
    res.json({ photoUrl: item.photo });
  } catch (error) {
    res.status(500).json({ message: 'Error uploading photo', error: error.message });
  }
});

// ── USERS ──
app.get('/users-db', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
});

app.post('/add-user-db', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const newUser = new User({ name, email, password });
    await newUser.save();
    res.status(201).json({ message: 'User added successfully', user: newUser });
  } catch (error) {
    res.status(500).json({ message: 'Error adding user', error: error.message });
  }
});

app.put('/edit-user-db/:id', async (req, res) => {
  try {
    const { name, email, password, photo } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (photo === null && user.photo) {
      deletePhotoFile(user.photo);
      user.photo = null;
    } else if (photo !== undefined && photo !== null) {
      user.photo = photo;
    }
    user.name = name;
    user.email = email;
    user.password = password;
    await user.save();
    res.json({ message: 'User updated successfully', user });
  } catch (error) {
    res.status(500).json({ message: 'Error updating user', error: error.message });
  }
});

app.delete('/delete-user-db/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    deletePhotoFile(user.photo);
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting user', error: error.message });
  }
});

app.post('/upload-user-photo-db/:id', upload.single('photo'), async (req, res) => {
  if (!req.file) return res.status(400).send('No file uploaded');
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    deletePhotoFile(user.photo);
    user.photo = `/uploads/${req.file.filename}`;
    await user.save();
    res.json({ photoUrl: user.photo });
  } catch (error) {
    res.status(500).json({ message: 'Error uploading photo', error: error.message });
  }
});

const port = 1337;
app.listen(port, () => {
  console.log(`Clarita & Christine's Eatery server running on port ${port}`);
});