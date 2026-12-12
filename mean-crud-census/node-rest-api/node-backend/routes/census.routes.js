const express = require('express');
const Census = require('../model/Census');
const router = express.Router();

function handleError(res, error) {
  const status = ['ValidationError', 'CastError'].includes(error.name) ? 400 : 500;
  res.status(status).json({ message: error.message });
}

// Read all census records.
router.get('/', async (req, res) => {
  try { res.json(await Census.find()); }
  catch (error) { handleError(res, error); }
});

// Create a census record.
router.post('/add-census', async (req, res) => {
  try { res.status(201).json(await Census.create(req.body)); }
  catch (error) { handleError(res, error); }
});

// Read one census record for editing.
router.get('/read-census/:id', async (req, res) => {
  try {
    const record = await Census.findById(req.params.id);
    if (!record) return res.status(404).json({ message: 'Record not found.' });
    res.json(record);
  } catch (error) { handleError(res, error); }
});

// Update an existing census record.
router.put('/update-census/:id', async (req, res) => {
  try {
    const record = await Census.findByIdAndUpdate(req.params.id, { $set: req.body },
      { new: true, runValidators: true });
    if (!record) return res.status(404).json({ message: 'Record not found.' });
    res.json(record);
  } catch (error) { handleError(res, error); }
});

// Delete a census record.
router.delete('/delete-census/:id', async (req, res) => {
  try {
    const record = await Census.findByIdAndDelete(req.params.id);
    if (!record) return res.status(404).json({ message: 'Record not found.' });
    res.json({ message: 'Census record deleted.' });
  } catch (error) { handleError(res, error); }
});
module.exports = router;
