// Utility functions for handling images and profile photos

const API_BASE_URL = "http://localhost:5000";

/**
 * Get the profile photo URL for a user
 * @param {string} profilePhoto - The profile photo filename from the database
 * @param {string} name - The user's name for fallback avatar
 * @returns {string} The complete URL for the profile photo
 */
export const getProfilePhotoUrl = (profilePhoto, name = "default") => {
  if (profilePhoto) {
    return `${API_BASE_URL}/uploads/${profilePhoto}`;
  }
  // Fallback to generated avatar
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`;
};

/**
 * Handle image load errors by setting a fallback avatar
 * @param {Event} e - The error event
 * @param {string} name - The user's name for fallback avatar
 */
export const handleImageError = (e, name = "default") => {
  e.target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`;
}; 