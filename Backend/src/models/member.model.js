import mongoose , { Schema } from 'mongoose';

const memberSchema = new Schema({
  follower: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  channel: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
}, {timestamps: true})

export const Member = mongoose.model('Member', memberSchema);
