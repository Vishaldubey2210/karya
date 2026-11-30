import mongoose from 'mongoose';

export const ALLOWED_SERVICES = [
  'Order Support',
  'Product Inquiry',
  'Bulk / Wholesale',
  'Returns & Refunds',
  'General Support',
  'Web Development',
  'AI & Machine Learning',
  'SEO & Digital Marketing',
  'UI/UX Design',
  'Business Automation',
  'Full Stack Development',
  'Other',
];

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      maxlength: [160, 'Email cannot exceed 160 characters'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: [30, 'Phone number cannot exceed 30 characters'],
    },
    company: {
      type: String,
      trim: true,
      maxlength: [120, 'Company name cannot exceed 120 characters'],
      default: '',
    },
    service: {
      type: String,
      required: [true, 'Topic selection is required'],
      enum: {
        values: ALLOWED_SERVICES,
        message: 'Selected topic is not valid',
      },
    },
    budget: {
      type: String,
      trim: true,
      maxlength: [60, 'Budget cannot exceed 60 characters'],
      default: '',
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
      minlength: [10, 'Message must be at least 10 characters'],
      maxlength: [2000, 'Message cannot exceed 2000 characters'],
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'closed'],
      default: 'new',
    },
  },
  {
    timestamps: true,
  }
);

contactSchema.index({ createdAt: -1 });
contactSchema.index({ status: 1 });

const Contact = mongoose.model('Contact', contactSchema);

export default Contact;
