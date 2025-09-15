const Entry = require('../models/Entry');

exports.getEntries = async (req, res) => {
  const entries = await Entry.find({ userId: req.user._id }).sort({ date: -1 });
  res.json(entries);
};

exports.createEntry = async (req, res) => {
  const { date, content } = req.body;
  const entry = new Entry({ userId: req.user._id, date, content });
  const createdEntry = await entry.save();
  res.status(201).json(createdEntry);
};

exports.updateEntry = async (req, res) => {
  const { content } = req.body;
  const entry = await Entry.findById(req.params.id);
  if (entry && entry.userId.equals(req.user._id)) {
    entry.content = content || entry.content;
    const updatedEntry = await entry.save();
    res.json(updatedEntry);
  } else {
    res.status(404).json({ message: 'Entry not found or not authorized' });
  }
};

exports.deleteEntry = async (req, res) => {
  const entry = await Entry.findById(req.params.id);
  if (entry && entry.userId.equals(req.user._id)) {
    await entry.deleteOne();
    res.json({ message: 'Entry removed' });
  } else {
    res.status(404).json({ message: 'Entry not found or not authorized' });
  }
};