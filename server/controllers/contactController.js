import Contact from '../models/Contact.js';
import { sendContactEmails } from '../services/emailService.js';

export const createContactController = (emailSender = sendContactEmails) => ({
  submitContact: async (req, res, next) => {
    try {
      const { name, email, phone, company, service, budget, message } = req.body;

      const contact = await Contact.create({
        name,
        email,
        phone,
        company: company || '',
        service,
        budget: budget || '',
        message,
      });

      let emailSent = true;
      try {
        await emailSender(contact);
      } catch (emailErr) {
        emailSent = false;
        // Log securely without exposing SMTP credentials or customer PII
        console.error(
          `[EmailNotificationError] ContactId=${contact._id} Code=${emailErr.code || 'UNKNOWN'} Message=${emailErr.message}`
        );
      }

      return res.status(201).json({
        success: true,
        emailSent,
        message: emailSent
          ? 'Thank you! Your inquiry has been received and our team has been notified.'
          : 'Your inquiry has been saved, though the email notification could not be sent right now. Our team will still review your submission.',
        data: {
          id: contact._id,
          createdAt: contact.createdAt,
        },
      });
    } catch (err) {
      return next(err);
    }
  },

  getContacts: async (req, res, next) => {
    try {
      const page = Math.max(1, parseInt(req.query.page, 10) || 1);
      const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20));
      const skip = (page - 1) * limit;

      const filter = {};
      if (req.query.status && ['new', 'contacted', 'closed'].includes(req.query.status)) {
        filter.status = req.query.status;
      }

      const [contacts, total] = await Promise.all([
        Contact.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
        Contact.countDocuments(filter),
      ]);

      return res.status(200).json({
        success: true,
        data: contacts,
        pagination: {
          total,
          page,
          limit,
          pages: Math.ceil(total / limit),
        },
      });
    } catch (err) {
      return next(err);
    }
  },
});

