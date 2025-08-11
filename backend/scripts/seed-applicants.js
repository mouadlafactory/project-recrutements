import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Applicant } from '../models/applicants.model.js';
import { connectDB } from '../db/db-connect.js';

dotenv.config();

// Arrays for generating random but realistic data
const domaines = [
  'Développement Web',
  'Intelligence Artificielle',
  'Cybersécurité',
  'DevOps',
  'Data Science',
  'Design UI/UX',
  'Développement Mobile',
  'Cloud Computing'
];

const niveaux = [
  'Bac',
  'Bac1',
  'Bac2',
  'Bac3',
  'Bac4',
  'Bac5',
  'Doctorat'
];

const status = [
  'En attente',
  'En cours',
  'Accepté',
  'Refusé'
];

const prenoms = [
  'Adam', 'Sarah', 'Mohamed', 'Yasmine', 'Ali', 'Fatima', 'Omar', 'Leila',
  'Karim', 'Nadia', 'Hassan', 'Amira', 'Youssef', 'Sofia', 'Mehdi', 'Ines'
];

const noms = [
  'Benali', 'El Amrani', 'Idrissi', 'Benjelloun', 'Alaoui', 'Berrada',
  'Tazi', 'El Fassi', 'Chraibi', 'Bennani', 'Tahiri', 'Ziani'
];

// Helper function to generate a random date within the last week
const getRandomDate = () => {
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - 7); // Last 7 days
  
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
};

// Helper function to get random element from array
const getRandomElement = (array) => array[Math.floor(Math.random() * array.length)];

// Helper function to generate random email based on name
const generateEmail = (prenom, nom) => {
  const randomNum = Math.floor(Math.random() * 1000);
  return `${prenom.toLowerCase()}.${nom.toLowerCase()}${randomNum}@email.com`;
};

// Function to generate a single applicant
const generateApplicant = () => {
  const prenom = getRandomElement(prenoms);
  const nom = getRandomElement(noms);
  const date = getRandomDate();
  
  return {
    nom: `${prenom} ${nom}`,
    email: generateEmail(prenom, nom),
    niveau: getRandomElement(niveaux),
    domaine: getRandomElement(domaines),
    status: getRandomElement(status),
    createdAt: date,
    updatedAt: date
  };
};

// Main seeding function
const seedApplicants = async () => {
  try {
    // Connect to database
    await connectDB();
    
    // Clear existing applicants
    await Applicant.deleteMany({});
    console.log('🗑️  Cleared existing applicants');

    // Generate 50 applicants
    const applicants = Array.from({ length: 50 }, generateApplicant);
    
    // Insert applicants
    await Applicant.insertMany(applicants);
    console.log('✅ Successfully inserted 50 applicants');

    // Log some statistics
    const stats = await Applicant.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    console.log('\nApplication Status Statistics:');
    stats.forEach(stat => {
      console.log(`${stat._id}: ${stat.count} applicants`);
    });

    const domaineStats = await Applicant.aggregate([
      {
        $group: {
          _id: '$domaine',
          count: { $sum: 1 }
        }
      }
    ]);

    console.log('\nDomain Statistics:');
    domaineStats.forEach(stat => {
      console.log(`${stat._id}: ${stat.count} applicants`);
    });

  } catch (error) {
    console.error('❌ Error seeding data:', error);
  } finally {
    // Close database connection
    await mongoose.connection.close();
    console.log('\n📝 Database connection closed');
  }
};

// Run the seeding function
seedApplicants();