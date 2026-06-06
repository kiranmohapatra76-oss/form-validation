import React from "react";

const ProgressIndicator = ({ currentStep }) => {
  const steps = ["Personal Info", "Address", "Review & Submit"];

  return (
    <div style={styles.container}>
      {steps.map((step, index) => (
        <div key={index} style={styles.step}>
          <div
            style={{
              ...styles.stepCircle,
              ...(index + 1 === currentStep && styles.activeStep),
              ...(index + 1 < currentStep && styles.completedStep),
            }}
          >
            {index + 1 < currentStep ? "✓" : index + 1}
          </div>
          <div
            style={{
              ...styles.stepLabel,
              ...(index + 1 === currentStep && styles.activeLabel),
            }}
          >
            {step}
          </div>
          {index < steps.length - 1 && <div style={styles.stepLine} />}
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "40px",
    position: "relative",
  },
  step: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
  },
  stepCircle: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    backgroundColor: "#e0e0e0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "18px",
    color: "#666",
    marginBottom: "8px",
    transition: "all 0.3s ease",
  },
  activeStep: {
    backgroundColor: "#4CAF50",
    color: "white",
    transform: "scale(1.1)",
  },
  completedStep: {
    backgroundColor: "#4CAF50",
    color: "white",
  },
  stepLabel: {
    fontSize: "14px",
    color: "#666",
    textAlign: "center",
  },
  activeLabel: {
    color: "#4CAF50",
    fontWeight: "bold",
  },
  stepLine: {
    position: "absolute",
    top: "20px",
    left: "50%",
    width: "100%",
    height: "2px",
    backgroundColor: "#e0e0e0",
    zIndex: -1,
  },
};

export default ProgressIndicator;