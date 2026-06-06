import React, { useState } from "react";

const ReviewSubmit = ({ prevStep, formData, onSubmit }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    console.log("Submitting form data:", formData);
    onSubmit(formData);
    
    setIsSubmitting(false);
    setSubmitSuccess(true);
    
    // Reset success message after 3 seconds
    setTimeout(() => setSubmitSuccess(false), 3000);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Review Your Information</h2>
      
      <div style={styles.reviewCard}>
        <h3 style={styles.sectionTitle}>Personal Information</h3>
        <div style={styles.infoRow}>
          <strong>Full Name:</strong> <span>{formData.fullName || "—"}</span>
        </div>
        <div style={styles.infoRow}>
          <strong>Email:</strong> <span>{formData.email || "—"}</span>
        </div>
        <div style={styles.infoRow}>
          <strong>Phone:</strong> <span>{formData.phone || "—"}</span>
        </div>
      </div>

      <div style={styles.reviewCard}>
        <h3 style={styles.sectionTitle}>Address Information</h3>
        <div style={styles.infoRow}>
          <strong>Street:</strong> <span>{formData.street || "—"}</span>
        </div>
        <div style={styles.infoRow}>
          <strong>City:</strong> <span>{formData.city || "—"}</span>
        </div>
        <div style={styles.infoRow}>
          <strong>Zip Code:</strong> <span>{formData.zipCode || "—"}</span>
        </div>
        <div style={styles.infoRow}>
          <strong>Country:</strong> <span>{formData.country || "—"}</span>
        </div>
      </div>

      {submitSuccess && (
        <div style={styles.successMessage}>
          ✓ Form submitted successfully!
        </div>
      )}

      <div style={styles.buttonGroup}>
        <button onClick={prevStep} style={styles.buttonSecondary}>
          ← Back
        </button>
        <button 
          onClick={handleSubmit} 
          style={styles.button}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit Registration"}
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  title: {
    marginBottom: "10px",
    color: "#333",
  },
  reviewCard: {
    backgroundColor: "#f9f9f9",
    padding: "20px",
    borderRadius: "8px",
    border: "1px solid #e0e0e0",
  },
  sectionTitle: {
    marginBottom: "15px",
    color: "#4CAF50",
    fontSize: "18px",
  },
  infoRow: {
    padding: "8px 0",
    borderBottom: "1px solid #eee",
    display: "flex",
    justifyContent: "space-between",
  },
  buttonGroup: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },
  button: {
    flex: 1,
    padding: "12px 24px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "4px",
    fontSize: "16px",
    cursor: "pointer",
  },
  buttonSecondary: {
    flex: 1,
    padding: "12px 24px",
    backgroundColor: "#666",
    color: "white",
    border: "none",
    borderRadius: "4px",
    fontSize: "16px",
    cursor: "pointer",
  },
  successMessage: {
    padding: "12px",
    backgroundColor: "#d4edda",
    color: "#155724",
    borderRadius: "4px",
    textAlign: "center",
    animation: "fadeIn 0.5s",
  },
};

export default ReviewSubmit;