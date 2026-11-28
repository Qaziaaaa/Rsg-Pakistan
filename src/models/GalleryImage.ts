import mongoose, { Schema, Model } from "mongoose";

export interface IGalleryImage {
  _id: mongoose.Types.ObjectId;
  imageUrl: string;
  cloudinaryPublicId: string;
  title: string;
  eventId?: mongoose.Types.ObjectId;
  album:
    | "Workshops"
    | "Webinars"
    | "Seminars"
    | "Conferences"
    | "Community Activities";
  createdAt: Date;
}

const GalleryImageSchema = new Schema<IGalleryImage>(
  {
    imageUrl: { type: String, required: true },
    cloudinaryPublicId: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    eventId: { type: Schema.Types.ObjectId, ref: "Event", required: false },
    album: {
      type: String,
      enum: [
        "Workshops",
        "Webinars",
        "Seminars",
        "Conferences",
        "Community Activities",
      ],
      default: "Community Activities",
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

GalleryImageSchema.index({ album: 1, createdAt: -1 });
GalleryImageSchema.index({ eventId: 1 });

export const GalleryImage: Model<IGalleryImage> =
  mongoose.models.GalleryImage ||
  mongoose.model<IGalleryImage>("GalleryImage", GalleryImageSchema);
