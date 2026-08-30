import 'dotenv/config';
import mongoose from 'mongoose';
import Project from './models/Project.js';

const dbURIs = [
  'mongodb+srv://nextgemtechno_db_user:jBOsmiII2IypDUcs@cluster0.ywxtkrl.mongodb.net/test?retryWrites=true&w=majority',
  'mongodb+srv://nextgemtechno_db_user:jBOsmiII2IypDUcs@cluster0.ywxtkrl.mongodb.net/nextgemtechnology?retryWrites=true&w=majority',
  'mongodb+srv://nextgemtechno_db_user:jBOsmiII2IypDUcs@cluster0.ywxtkrl.mongodb.net/?retryWrites=true&w=majority'
];

async function seedAllDatabases() {
  for (const uri of dbURIs) {
    try {
      console.log(`Connecting to: ${uri}...`);
      await mongoose.connect(uri);
      console.log('✅ Connected to Atlas DB.');

      const projectData = {
        title: 'HireMind-AI Enterprise Suite',
        shortDescription: 'AI-driven candidate screening, automated recruitment pipelines, and enterprise HR workflow platform.',
        description: 'HireMind-AI is NEXTGEM TECHNOLOGY flagship talent acquisition platform built with Java Spring Boot microservices, React + Vite web frontend, and intelligent AI candidate summarization.',
        technologies: ['React 18', 'Vite', 'Java Spring Boot', 'Node.js', 'MongoDB', 'Docker', 'AI Agents'],
        liveUrl: 'https://nextgem-technology.web.app/products',
        githubUrl: 'https://github.com/NextGemTechnology/NextGemTechCompanyCode',
        status: 'Production',
        visibility: 'published',
        featured: true
      };

      const existing = await Project.findOne({ title: projectData.title });

      if (!existing) {
        await Project.create(projectData);
        console.log('🎉 Published Project Created successfully!');
      } else {
        existing.visibility = 'published';
        existing.status = 'Production';
        existing.liveUrl = 'https://nextgem-technology.web.app/products';
        await existing.save();
        console.log('✅ Updated existing project to Published status!');
      }

      await mongoose.disconnect();
    } catch (err) {
      console.error('❌ Seeding error:', err.message);
      try { await mongoose.disconnect(); } catch {}
    }
  }

  console.log('🏁 All database seed attempts completed.');
  process.exit(0);
}

seedAllDatabases();
