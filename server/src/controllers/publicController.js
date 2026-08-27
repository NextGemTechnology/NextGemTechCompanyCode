import Project from '../models/Project.js';
import Contact from '../models/Contact.js';
import Application from '../models/Application.js';
import Subscriber from '../models/Subscriber.js';
import { uploadToStorage } from '../services/storageService.js';

export async function healthCheck(req, res) {
  res.json({
    status: 'ok',
    service: 'nextgem-technology-api',
    timestamp: new Date().toISOString()
  });
}

export async function getPublishedProjects(req, res, next) {
  try {
    const projects = await Project.find({ visibility: 'published' })
      .sort({ featured: -1, createdAt: -1 })
      .lean();

    res.json({
      success: true,
      count: projects.length,
      projects
    });
  } catch (error) {
    next(error);
  }
}

export async function submitContact(req, res, next) {
  try {
    const { name, email, phone, company, subject, message } = req.body;

    const attachmentUrl = req.file ? await uploadToStorage(req.file, 'resumes') : '';

    const contact = await Contact.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      company: (company || '').trim(),
      subject: subject.trim(),
      message: message.trim(),
      attachmentUrl
    });

    res.status(201).json({
      success: true,
      message: 'Thank you! Your enquiry has been saved successfully.',
      contactId: contact._id
    });
  } catch (error) {
    next(error);
  }
}

export async function submitApplication(req, res, next) {
  try {
    const { name, email, phone, role, message } = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Resume document is required.' });
    }

    const resumeUrl = await uploadToStorage(req.file, 'resumes');

    const application = await Application.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      role: role.trim(),
      message: message.trim(),
      resumeUrl
    });

    res.status(201).json({
      success: true,
      message: 'Thank you! Your job application has been submitted successfully.',
      applicationId: application._id
    });
  } catch (error) {
    next(error);
  }
}

export async function subscribeNewsletter(req, res, next) {
  try {
    const { email } = req.body;

    await Subscriber.updateOne(
      { email },
      { $set: { active: true }, $setOnInsert: { email, subscribedAt: new Date() } },
      { upsert: true }
    );

    res.status(201).json({
      success: true,
      message: 'Thank you for subscribing to NEXTGEM updates!'
    });
  } catch (error) {
    next(error);
  }
}
