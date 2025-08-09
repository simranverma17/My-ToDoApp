const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');
const path = require('path');


const serviceAccount = require(path.join(__dirname, '..', 'firebase', 'serviceAccountKey.json'));

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

const db = admin.firestore();
const TODOS_COLLECTION = 'todos';


router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection(TODOS_COLLECTION).orderBy('createdAt', 'desc').get();
    const todos = [];
    snapshot.forEach(doc => {
      todos.push({ id: doc.id, ...doc.data() });
    });
    res.json(todos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
});


router.post('/', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) return res.status(400).json({ error: 'Text required' });

    const newTodo = {
      text: text.trim(),
      completed: false,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    };
    const ref = await db.collection(TODOS_COLLECTION).add(newTodo);
    const doc = await ref.get();
    res.status(201).json({ id: doc.id, ...doc.data() });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add todo' });
  }
});


router.put('/:id/toggle', async (req, res) => {
  try {
    const { id } = req.params;
    const docRef = db.collection(TODOS_COLLECTION).doc(id);
    const doc = await docRef.get();
    if (!doc.exists) return res.status(404).json({ error: 'Todo not found' });
    const current = doc.data();
    await docRef.update({ completed: !current.completed });
    const updated = await docRef.get();
    res.json({ id: updated.id, ...updated.data() });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to toggle todo' });
  }
});


router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await db.collection(TODOS_COLLECTION).doc(id).delete();
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete' });
  }
});

module.exports = router;
