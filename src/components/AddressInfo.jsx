import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { addressSchema } from "../schemas/formSchema";

const AddressInfo = ({ nextStep, prevStep, formData, updateFormData }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(addressSchema),
    defaultValues: formData,
  });

  const onSubmit = (data) => {
    updateFormData(data);
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={styles.form}>
      <h2 style={styles.title}>Address Information</h2>
      
      <div style={styles.formGroup}>
        <label style={styles.label}>Street Address *</label>
        <input
          {...register("street")}
          style={{ ...styles.input, ...(errors.street && styles.inputError) }}
          placeholder="Enter street address"
        />
        {errors.street && (
          <span style={styles.error}>{errors.street.message}</span>
        )}
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>City *</label>
        <input
          {...register("city")}
          style={{ ...styles.input, ...(errors.city && styles.inputError) }}
          placeholder="Enter city"
        />
        {errors.city && (
          <span style={styles.error}>{errors.city.message}</span>
        )}
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>Zip Code *</label>
        <input
          {...register("zipCode")}
          style={{ ...styles.input, ...(errors.zipCode && styles.inputError) }}
          placeholder="5-digit zip code"
        />
        {errors.zipCode && (
          <span style={styles.error}>{errors.zipCode.message}</span>
        )}
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>Country *</label>
        <input
          {...register("country")}
          style={{ ...styles.input, ...(errors.country && styles.inputError) }}
          placeholder="Enter country"
        />
        {errors.country && (
          <span style={styles.error}>{errors.country.message}</span>
        )}
      </div>

      <div style={styles.buttonGroup}>
        <button type="button" onClick={prevStep} style={styles.buttonSecondary}>
          ← Back
        </button>
        <button type="submit" style={styles.button}>
          Next →
        </button>
      </div>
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
  },
  inputError: {
    borderColor: "#f44336",
  },
  error: {
    color: "#f44336",
    fontSize: "14px",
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
};

export default AddressInfo;