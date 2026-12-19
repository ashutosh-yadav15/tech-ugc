import mongoose, { type InferSchemaType, type Model } from "mongoose";

const contactEnquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 160,
    },
    company: {
      type: String,
      required: false,
      trim: true,
      maxlength: 120,
    },
    category: {
      type: String,
      required: true,
      enum: ["AI", "SaaS", "Tech", "Travel", "Other"],
      default: "Other",
    },
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 12,
      maxlength: 2000,
    },
    status: {
      type: String,
      required: true,
      enum: ["new", "read", "replied", "archived"],
      default: "new",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

contactEnquirySchema.index({ createdAt: -1 });
contactEnquirySchema.index({ status: 1, createdAt: -1 });

export type ContactEnquiryDoc = InferSchemaType<typeof contactEnquirySchema>;

export const ContactEnquiry: Model<ContactEnquiryDoc> =
  (mongoose.models.ContactEnquiry as Model<ContactEnquiryDoc> | undefined) ??
  mongoose.model<ContactEnquiryDoc>("ContactEnquiry", contactEnquirySchema);
