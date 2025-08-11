import { Applicant } from "../models/applicants.model.js";

export const getStats = async (req, res) => {
  try {
    // Get total number of applicants
    const totalStudents = await Applicant.countDocuments();

    // Get daily signups for the last 7 days
    const today = new Date();
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(today.getDate() - 7);

    const dailySignupsData = await Applicant.find({
      createdAt: { $gte: sevenDaysAgo }
    }).sort({ createdAt: 1 });

    // Process daily signups
    const dailySignups = [];
    const dateMap = new Map();

    dailySignupsData.forEach(applicant => {
      const date = applicant.createdAt.toISOString().split('T')[0];
      dateMap.set(date, (dateMap.get(date) || 0) + 1);
    });

    // Fill in all days, even those with zero signups
    for (let d = new Date(sevenDaysAgo); d <= today; d.setDate(d.getDate() + 1)) {
      const date = d.toISOString().split('T')[0];
      dailySignups.push({
        date,
        count: dateMap.get(date) || 0
      });
    }

    // Get education levels count
    const niveauCounts = {};
    const niveauData = await Applicant.find({}, 'niveau');
    niveauData.forEach(applicant => {
      niveauCounts[applicant.niveau] = (niveauCounts[applicant.niveau] || 0) + 1;
    });

    const educationLevels = Object.entries(niveauCounts).map(([name, value]) => ({
      name,
      value
    }));

    // Get study domains count
    const domaineCounts = {};
    const domaineData = await Applicant.find({}, 'domaine');
    domaineData.forEach(applicant => {
      domaineCounts[applicant.domaine] = (domaineCounts[applicant.domaine] || 0) + 1;
    });

    const studyDomains = Object.entries(domaineCounts).map(([name, value]) => ({
      name,
      value
    }));

    // Return formatted stats
    const stats = {
      totalStudents,
      dailySignups,
      educationLevels,
      studyDomains
    };

    res.status(200).json(stats);
  } catch (error) {
    console.error('Error getting stats:', error);
    res.status(500).json({ 
      message: "Erreur lors de la récupération des statistiques",
      error: error.message 
    });
  }
};