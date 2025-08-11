import { Applicant } from "../models/applicants.model.js";

// Create a new applicant
export const createApplicant = async (req, res) => {
  try {
    const applicant = new Applicant(req.body);
    const savedApplicant = await applicant.save();
    res.status(201).json(savedApplicant);
  } catch (error) {
    res.status(400).json({ 
      message: "Erreur lors de la création du candidat", 
      error: error.message 
    });
  }
};

// Get all applicants with optional filtering and pagination
export const getApplicants = async (req, res) => {
  try {
    const { niveau, domaine, status, page = 1, limit = 10 } = req.query;
    const filter = {};
    
    // Handle niveau with proper decoding
    if (niveau) {
      // Replace '+' with space and decode
      const decodedNiveau = decodeURIComponent(niveau.replace(/\+/g, ' '));
      filter.niveau = decodedNiveau;
    }
    
    if (domaine) filter.domaine = domaine;
    if (status) filter.status = status;

    // Convert page and limit to numbers
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    
    // Calculate skip value for pagination
    const skip = (pageNum - 1) * limitNum;

    // Get total count for pagination info
    const total = await Applicant.countDocuments(filter);
    
    // Get paginated results
    const applicants = await Applicant.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    // Calculate pagination metadata
    const totalPages = Math.ceil(total / limitNum);
    const hasNextPage = pageNum < totalPages;
    const hasPrevPage = pageNum > 1;

    res.status(200).json({
      applicants,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages,
        hasNextPage,
        hasPrevPage
      }
    });
  } catch (error) {
    res.status(500).json({ 
      message: "Erreur lors de la récupération des candidats", 
      error: error.message 
    });
  }
};

// Get a single applicant by ID
export const getApplicantById = async (req, res) => {
  try {
    const applicant = await Applicant.findById(req.params.id);
    if (!applicant) {
      return res.status(404).json({ message: "Candidat non trouvé" });
    }
    res.status(200).json(applicant);
  } catch (error) {
    res.status(500).json({ 
      message: "Erreur lors de la récupération du candidat", 
      error: error.message 
    });
  }
};

// Update an applicant
export const updateApplicant = async (req, res) => {
  try {
    const applicant = await Applicant.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!applicant) {
      return res.status(404).json({ message: "Candidat non trouvé" });
    }
    
    res.status(200).json(applicant);
  } catch (error) {
    res.status(400).json({ 
      message: "Erreur lors de la mise à jour du candidat", 
      error: error.message 
    });
  }
};

// Delete an applicant
export const deleteApplicant = async (req, res) => {
  try {
    const applicant = await Applicant.findByIdAndDelete(req.params.id);
    
    if (!applicant) {
      return res.status(404).json({ message: "Candidat non trouvé" });
    }
    
    res.status(200).json({ message: "Candidat supprimé avec succès" });
  } catch (error) {
    res.status(500).json({ 
      message: "Erreur lors de la suppression du candidat", 
      error: error.message 
    });
  }
};