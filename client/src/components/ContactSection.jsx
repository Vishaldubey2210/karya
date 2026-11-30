import { useState, useRef } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail,
  Phone,
  Clock,
  Send,
} from 'lucide-react';
import { submitContactForm } from '../services/api.js';

const INQUIRY_TOPICS = [
  'Order Support',
  'Product Inquiry',
  'Bulk / Wholesale',
  'Returns & Refunds',
  'General Support',
  'Other',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  budget: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s().-]{7,20}$/;

function validateForm(values) {
  const errors = {};

  const name = values.name.trim();
  if (!name) {
    errors.name = 'Full name is required.';
  } else if (name.length < 2 || name.length > 100) {
    errors.name = 'Full name must be between 2 and 100 characters.';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }

  const phone = values.phone.trim();
  if (!phone) {
    errors.phone = 'Phone number is required.';
  } else if (!PHONE_REGEX.test(phone)) {
    errors.phone = 'Please enter a valid phone number (7–20 digits/characters).';
  }

  if (!values.service) {
    errors.service = 'Please select an inquiry topic.';
  }

  const message = values.message.trim();
  if (!message) {
    errors.message = 'Message is required.';
  } else if (message.length < 10 || message.length > 2000) {
    errors.message = 'Message must be between 10 and 2000 characters.';
  }

  return errors;
}

export default function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusBanner, setStatusBanner] = useState(null);
  const lastSubmittedSignatureRef = useRef('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setStatusBanner(null);

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setStatusBanner({
        type: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      company: formData.company.trim(),
      service: formData.service,
      budget: formData.budget.trim(),
      message: formData.message.trim(),
    };

    const signature = JSON.stringify(payload);
    if (signature === lastSubmittedSignatureRef.current) {
      setStatusBanner({
        type: 'error',
        message: 'This message was already submitted.',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await submitContactForm(payload);
      lastSubmittedSignatureRef.current = signature;
      setFormData(INITIAL_FORM);
      setFieldErrors({});
      setStatusBanner({
        type: 'success',
        message: result.message || 'Thank you! Our support team has received your message.',
      });
    } catch (err) {
      const serverData = err.response?.data;
      if (Array.isArray(serverData?.errors)) {
        const mapped = {};
        serverData.errors.forEach((item) => {
          if (item.field) mapped[item.field] = item.message;
        });
        setFieldErrors(mapped);
      }

      setStatusBanner({
        type: 'error',
        message:
          serverData?.message ||
          'Unable to submit your message right now. Please try again later.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    'mt-1.5 block w-full border bg-[#F6F6F4] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] transition-colors focus:border-[#111827] focus:bg-white focus:outline-none';

  return (
    <section
      id="contact"
      className="border-t border-[#E5E5E0] bg-[#F6F6F4] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#6B7280] uppercase">
              Client Care
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
              Customer Support
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6B7280] sm:text-base">
              Have a question about a product, bulk order, or delivery status? Send us a message and our Bengaluru support team will respond promptly.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#E5E5E0] pt-8">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E5E5E0] bg-white text-[#16386D]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold tracking-wider text-[#111827] uppercase">
                    Support Email
                  </h3>
                  <p className="mt-0.5 text-sm text-[#6B7280]">support@nexorastore.example.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E5E5E0] bg-white text-[#16386D]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold tracking-wider text-[#111827] uppercase">
                    Store Helpline
                  </h3>
                  <p className="mt-0.5 text-sm text-[#6B7280]">+91 80 4123 9876</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E5E5E0] bg-white text-[#16386D]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold tracking-wider text-[#111827] uppercase">
                    Support Hours
                  </h3>
                  <p className="mt-0.5 text-sm text-[#6B7280]">Mon–Sat, 9:00 AM – 7:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-[#E5E5E0] bg-white p-6 sm:p-8">
              {statusBanner && (
                <div
                  role={statusBanner.type === 'error' ? 'alert' : 'status'}
                  className={`mb-6 flex items-start gap-3 border p-4 text-xs sm:text-sm ${
                    statusBanner.type === 'success'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-red-200 bg-red-50 text-red-900'
                  }`}
                >
                  {statusBanner.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                  )}
                  <span>{statusBanner.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-[11px] font-semibold tracking-wider text-[#111827] uppercase">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      maxLength={100}
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Aarav Sharma"
                      className={`${inputBaseClass} ${
                        fieldErrors.name ? 'border-red-500' : 'border-[#E5E5E0]'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-[11px] font-semibold tracking-wider text-[#111827] uppercase">
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      maxLength={160}
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="aarav@example.com"
                      className={`${inputBaseClass} ${
                        fieldErrors.email ? 'border-red-500' : 'border-[#E5E5E0]'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="block text-[11px] font-semibold tracking-wider text-[#111827] uppercase">
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      maxLength={20}
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className={`${inputBaseClass} ${
                        fieldErrors.phone ? 'border-red-500' : 'border-[#E5E5E0]'
                      }`}
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-[11px] font-semibold tracking-wider text-[#111827] uppercase">
                      Topic <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className={`${inputBaseClass} ${
                        fieldErrors.service ? 'border-red-500' : 'border-[#E5E5E0]'
                      }`}
                    >
                      <option value="">Select a topic...</option>
                      {INQUIRY_TOPICS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.service && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.service}</p>
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="message" className="block text-[11px] font-semibold tracking-wider text-[#111827] uppercase">
                      Message <span className="text-red-600">*</span>
                    </label>
                    <span className="text-xs text-[#6B7280] tabular-nums">
                      {formData.message.length} / 2000
                    </span>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    maxLength={2000}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we help with your order or product question?"
                    className={`${inputBaseClass} resize-y ${
                      fieldErrors.message ? 'border-red-500' : 'border-[#E5E5E0]'
                    }`}
                  />
                  {fieldErrors.message && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#16386D] px-8 py-3.5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#111827] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
