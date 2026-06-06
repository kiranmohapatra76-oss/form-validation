import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { personalInfoSchema } from "../schemas/formSchema";

const PersonalInfo = ({ nextStep, formData, updateFormData }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(personalInfoSchema),
    defaultValues: formData,
  });

  const onSubmit = (data) => {
    updateFormData(data);
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={styles.form}>
      <h2 style={styles.title}>Personal Information</h2>
      
      <div style={styles.formGroup}>
        <label style={styles.label}>Full Name *</label>
        <input
          {...register("fullName")}
          style={{ ...styles.input, ...(errors.fullName && styles.inputError) }}
          placeholder="Enter your full name"
        />
        {errors.fullName && (
          <span style={styles.error}>{errors.fullName.message}</span>
        )}
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>Email *</label>
        <input
          {...register("email")}
          type="email"
          style={{ ...styles.input, ...(errors.email && styles.inputError) }}
          placeholder="Enter your email"
        />
        {errors.email && (
          <span style={styles.error}>{errors.email.message}</span>
        )}
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>Phone Number *</label>
        <input
          {...register("phone")}
          style={{ ...styles.input, ...(errors.phone && styles.inputError) }}
          placeholder="10-digit phone number"
        />
        {errors.phone && (
          <span style={styles.error}>{errors.phone.message}</span>
        )}
      </div>

      <button type="submit" style={styles.button}>
        Next →
      </button>
    </form>
  );
};

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  title: {
    marginBottom: "10px",
    color: "#333",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontWeight: "bold",
    color: "#555",
  },
  input: {
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "16px",
    transition: "border-color 0.3s",
  },
  inputError: {
    borderColor: "#f44336",
  },
  error: {
    color: "#f44336",
    fontSize: "14px",
  },
  button: {
    padding: "12px 24px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "4px",
    fontSize: "16px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
};

export default PersonalInfo;
