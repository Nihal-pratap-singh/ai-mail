
const mongoose = require('mongoose');

const emailHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    prompt: {
      type: String,
      required: true,
      trim: true,
    },
    subject: {
      type: String,
      required: true,
      trim: true,
    },
    emailBody: {
      type: String,
      required: true,
      trim: true,
    },
    linkedInDM: {
      type: String,
      required: true,
      trim: true,
    },
    followUpEmail: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

// Helpful for retrieving one user's newest emails first
emailHistorySchema.index({ userId: 1, createdAt: -1 });

const EmailHistory = mongoose.model('EmailHistory', emailHistorySchema);

module.exports = EmailHistory;
