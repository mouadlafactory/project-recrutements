import mongoose from "mongoose";

const applicantSchema = new mongoose.Schema({
  nom: { 
    type: String, 
    required: true, 
    trim: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true, 
    trim: true,
    lowercase: true,
  },
  niveau: { 
    type: String, 
    required: true,
    enum: ['Bac', 'Bac1', 'Bac2', 'Bac3', 'Bac4', 'Bac5', 'Doctorat'],
    trim: true 
  },
  domaine: { 
    type: String, 
    required: true,
    trim: true 
  },
  status: {
    type: String,
    enum: ['En attente', 'En cours', 'Accepté', 'Refusé'],
    default: 'En attente'
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Update the updatedAt timestamp before saving
applicantSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

export const Applicant = mongoose.model("Applicant", applicantSchema);