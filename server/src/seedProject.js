import 'dotenv/config';
import mongoose from 'mongoose';
import Project from './models/Project.js';

const dbURIs = [
  process.env.MONGO_URI,
  'mongodb+srv://nextgemtechno_db_user:jBOsmiII2IypDUcs@cluster0.ywxtkrl.mongodb.net/nextgemtechnology?retryWrites=true&w=majority',
  'mongodb+srv://nextgemtechno_db_user:jBOsmiII2IypDUcs@cluster0.ywxtkrl.mongodb.net/test?retryWrites=true&w=majority'
].filter(Boolean);

async function seedAllDatabases() {
  for (const uri of dbURIs) {
    try {
      console.log(`Connecting to: ${uri}...`);
      await mongoose.connect(uri);
      console.log('✅ Connected to Atlas DB.');

      const projectData = {
        title: 'WorldTours - Travel & Hospitality Platform',
        shortDescription: 'Completed multi-modal travel platform for booking Hotels, Flights, Buses, and Trains with seamless Razorpay payment integration.',
        description: 'WorldTours (worldtours.com) is an enterprise travel booking web application engineered and owned by NEXTGEM-TECHNOLOGY. Features multi-service search, interactive booking engines, real-time availability, and instant Razorpay checkout.',
        technologies: ['React', 'Razorpay Payment Gateway', 'JavaScript', 'REST APIs', 'Firebase Hosting', 'Responsive UI'],
        liveUrl: 'https://worldtours-app.web.app',
        githubUrl: 'https://github.com/NextGemTechnology/NextGemTechCompanyCode',
        status: 'Available',
        visibility: 'published',
        featured: true
      };

      const existing = await Project.findOne({ title: projectData.title });

      if (!existing) {
        await Project.create(projectData);
        console.log('🎉 Published WorldTours Project Created successfully!');
      } else {
        existing.visibility = 'published';
        existing.status = 'Available';
        existing.liveUrl = 'https://worldtours-app.web.app';
        await existing.save();
        console.log('✅ Updated existing WorldTours project to Published status!');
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
