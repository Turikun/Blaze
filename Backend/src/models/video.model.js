import mongoose , { Schema } from 'mongoose';
import mongooseAggregatePaginate from 'mongoose-aggregate-paginate-v2';

const videoSchema = new Schema({

    tmdbId: {
        type: Number,
        required: [true, 'TMDB ID is required'],
        index: true,
    },

    mediaType: {
        type: String,
        required: [true, 'Media type is required'],
        enum: ['movie', 'tv']
    },

    posterPath: {
        type: String,
        trim: true,
        default: ''
    },

    title: {
        type: String,
        trim: true,
        required: [true, 'Title is required'],
    },

    description: {
        type: String,
        required: [true, 'Description is required']
    },

    releaseDate: {
        type: String,
        required: true,
        default: 'Unknown'
    },

    duration: {
        type: Number,
        required: [true, 'Duration is required']
    }

  },

  {
    timestamps: true
  }
)

videoSchema.plugin(mongooseAggregatePaginate);

export const Video = mongoose.model('Video', videoSchema);
