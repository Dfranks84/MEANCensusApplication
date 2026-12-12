const mongoose = require('mongoose');
const censusSchema = new mongoose.Schema({
  people: { type: Number, required: true, min: 1, validate: Number.isInteger },
  street: { type: String, required: true, trim: true },
  city: { type: String, required: true, trim: true },
  state: { type: String, required: true, trim: true },
  zip: { type: String, required: true, match: /^\d{5}(-\d{4})?$/ },
  year: { type: Number, required: true, min: 1, max: 9999, validate: Number.isInteger },
  censusTaker: { type: String, required: true, trim: true }
}, { collection: 'census' });
module.exports = mongoose.model('Census', censusSchema);
