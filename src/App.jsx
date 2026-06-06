import React, { useState } from "react";
import ProgressIndicator from "./components/ProgressIndicator";
import PersonalInfo from "./components/PersonalInfo";
import AddressInfo from "./components/AddressInfo";
import ReviewSubmit from "./components/ReviewSubmit";
import "./App.css";

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    zipCode: "",
    country: "",
  });

  const nextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, 3));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const updateFormData = (data) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const handleFinalSubmit = (data) => {
    console.log("Final submission:", data);
    alert("Registration submitted successfully! Check console for details.");
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <PersonalInfo
            nextStep={nextStep}
            formData={formData}
            updateFormData={updateFormData}
          />
        );
      case 2:
        return (
          <AddressInfo
            nextStep={nextStep}
            prevStep={prevStep}
            formData={formData}
            updateFormData={updateFormData}
          />
        );
      case 3:
        return (
          <ReviewSubmit
            prevStep={prevStep}
            formData={formData}
            onSubmit={handleFinalSubmit}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="App">
      <div style={styles.container}>
        <h1 style={styles.mainTitle}>Registration Form</h1>
        <ProgressIndicator currentStep={currentStep} />
        <div style={styles.formContainer}>{renderStep()}</div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "0 auto",
    padding: "40px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  mainTitle: {
    textAlign: "center",
    color: "#333",
    marginBottom: "30px",
  },
  formContainer: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "8px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
};

export default App;