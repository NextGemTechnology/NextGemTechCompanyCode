import Project from '../models/Project.js';
import Contact from '../models/Contact.js';
import Application from '../models/Application.js';
import Subscriber from '../models/Subscriber.js';
import { uploadToStorage, deleteFromStorage } from '../services/storageService.js';
import { notifySubscribersNewProject } from '../services/emailService.js';

export async function getDashboard(req, res, next) {
  try {
    const [contactsCount, appsCount, projectsCount, subscribersCount, recentContacts, recentApps] = await Promise.all([
      Contact.countDocuments(),
      Application.countDocuments(),
      Project.countDocuments(),
      Subscriber.countDocuments({ active: true }),
      Contact.find().sort({ createdAt: -1 }).limit(5).lean(),
      Application.find().sort({ createdAt: -1 }).limit(5).lean()
    ]);

    res.json({
      success: true,
      counts: {
        contacts: contactsCount,
        applications: appsCount,
        projects: projectsCount,
        newsletter: subscribersCount
      },
      recent: {
        contacts: recentContacts,
        applications: recentApps
      }
    });
  } catch (error) {
    next(error);
  }
}

export async function getAllProjects(req, res, next) {
  try {
    const projects = await Project.find().sort({ createdAt: -1 }).lean();
    res.json({
      success: true,
      count: projects.length,
      projects
    });
  } catch (error) {
    next(error);
  }
}

export async function createProject(req, res, next) {
  try {
    const {
      title,
      shortDescription,
      description,
      technologies,
      liveUrl,
      githubUrl,
      status,
      visibility,
      featured
    } = req.body;

    if (!title || !shortDescription || !description) {
      return res.status(400).json({ success: false, message: 'Title, short description, and description are required.' });
    }

    const techArray = typeof technologies === 'string'
      ? technologies.split(',').map(t => t.trim()).filter(Boolean).slice(0, 25)
      : Array.isArray(technologies) ? technologies : [];

    const imageUrl = req.file ? await uploadToStorage(req.file, 'projects') : '';

    const project = await Project.create({
      title: title.trim(),
      shortDescription: shortDescription.trim(),
      description: description.trim(),
      technologies: techArray,
      liveUrl: (liveUrl || '').trim(),
      githubUrl: (githubUrl || '').trim(),
      status: status || 'In Development',
      visibility: visibility || 'draft',
      featured: featured === 'true' || featured === true,
      imageUrl,
      createdBy: req.admin._id
    });

    if (project.visibility === 'published') {
      notifySubscribersNewProject(project).catch(err => console.error('Email Broadcast Error:', err));
    }

    res.status(201).json({
      success: true,
      message: 'Project created successfully.',
      project
    });
  } catch (error) {
    next(error);
  }
}

export async function updateProject(req, res, next) {
  try {
    const { id } = req.params;
    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    const {
      title,
      shortDescription,
      description,
      technologies,
      liveUrl,
      githubUrl,
      status,
      visibility,
      featured
    } = req.body;

    if (title !== undefined) project.title = title.trim();
    if (shortDescription !== undefined) project.shortDescription = shortDescription.trim();
    if (description !== undefined) project.description = description.trim();
    if (technologies !== undefined) {
      project.technologies = typeof technologies === 'string'
        ? technologies.split(',').map(t => t.trim()).filter(Boolean).slice(0, 25)
        : Array.isArray(technologies) ? technologies : [];
    }
    if (liveUrl !== undefined) project.liveUrl = liveUrl.trim();
    if (githubUrl !== undefined) project.githubUrl = githubUrl.trim();
    if (status !== undefined) project.status = status;
    if (visibility !== undefined) project.visibility = visibility;
    if (featured !== undefined) project.featured = (featured === 'true' || featured === true);

    if (req.file) {
      if (project.imageUrl) {
        await deleteFromStorage(project.imageUrl);
      }
      project.imageUrl = await uploadToStorage(req.file, 'projects');
    }

    await project.save();

    if (project.visibility === 'published') {
      notifySubscribersNewProject(project).catch(err => console.error('Email Broadcast Error:', err));
    }

    res.json({
      success: true,
      message: 'Project updated successfully.',
      project
    });
  } catch (error) {
    next(error);
  }
}

export async function toggleProjectVisibility(req, res, next) {
  try {
    const { id } = req.params;
    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    project.visibility = project.visibility === 'published' ? 'draft' : 'published';
    await project.save();

    if (project.visibility === 'published') {
      notifySubscribersNewProject(project).catch(err => console.error('Email Broadcast Error:', err));
    }

    res.json({
      success: true,
      message: `Project visibility updated to ${project.visibility}.`,
      project
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteProject(req, res, next) {
  try {
    const { id } = req.params;
    const project = await Project.findByIdAndDelete(id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    if (project.imageUrl) {
      await deleteFromStorage(project.imageUrl);
    }

    res.json({
      success: true,
      message: 'Project deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
}

export async function getAllContacts(req, res, next) {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 }).limit(300).lean();
    res.json({
      success: true,
      count: contacts.length,
      contacts
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteContact(req, res, next) {
  try {
    const { id } = req.params;
    const contact = await Contact.findByIdAndDelete(id);

    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found.' });
    }

    if (contact.attachmentUrl) {
      await deleteFromStorage(contact.attachmentUrl);
    }

    res.json({
      success: true,
      message: 'Contact inquiry deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
}

export async function getAllApplications(req, res, next) {
  try {
    const applications = await Application.find().sort({ createdAt: -1 }).limit(300).lean();
    res.json({
      success: true,
      count: applications.length,
      applications
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteApplication(req, res, next) {
  try {
    const { id } = req.params;
    const application = await Application.findByIdAndDelete(id);

    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found.' });
    }

    if (application.resumeUrl) {
      await deleteFromStorage(application.resumeUrl);
    }

    res.json({
      success: true,
      message: 'Job application deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
}

export async function getAllSubscribers(req, res, next) {
  try {
    const subscribers = await Subscriber.find().sort({ subscribedAt: -1 }).lean();
    res.json({
      success: true,
      count: subscribers.length,
      subscribers
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteSubscriber(req, res, next) {
  try {
    const { id } = req.params;
    const subscriber = await Subscriber.findByIdAndDelete(id);

    if (!subscriber) {
      return res.status(404).json({ success: false, message: 'Subscriber not found.' });
    }

    res.json({
      success: true,
      message: 'Subscriber removed successfully.'
    });
  } catch (error) {
    next(error);
  }
}
