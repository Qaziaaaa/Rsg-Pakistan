import mongoose, { Schema, Model } from "mongoose";

export interface IBlog {
  _id: mongoose.Types.ObjectId;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: {
    url: string;
    publicId?: string;
  };
  category:
    | "Bioinformatics"
    | "Genomics"
    | "Computational Biology"
    | "Community Stories"
    | "Tutorials"
    | "News";
  author: string;
  status: "published" | "draft";
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const BlogSchema = new Schema<IBlog>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    excerpt: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    featuredImage: {
      url: { type: String, required: true },
      publicId: { type: String, default: "" },
    },
    category: {
      type: String,
      enum: [
        "Bioinformatics",
        "Genomics",
        "Computational Biology",
        "Community Stories",
        "Tutorials",
        "News",
      ],
      default: "Bioinformatics",
    },
    author: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "draft",
    },
    publishedAt: { type: Date },
  },
  { timestamps: true }
);

BlogSchema.index({ status: 1, publishedAt: -1 });
BlogSchema.index({ category: 1, status: 1 });

export const Blog: Model<IBlog> =
  mongoose.models.Blog || mongoose.model<IBlog>("Blog", BlogSchema);
