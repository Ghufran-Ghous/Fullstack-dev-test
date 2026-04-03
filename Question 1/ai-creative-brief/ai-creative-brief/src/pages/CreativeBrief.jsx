
import { useState } from "react";
import Stepper from "../components/Stepper";
import Step1Client from "../components/Step1Client";
import Step2Objective from "../components/Step2Objective";
import Step3Creative from "../components/Step3Creative";
import Step4Review from "../components/Step4Review";
import AIOutput from "../components/AIOutput";

export default function CreativeBrief() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    client: { name: "", industry: "", website: "", competitors: "" },
    objective: { type: "", audience: "", budget: "" },
    creative: { tone: "", imagery: "", colors: "", dos: "", donts: "" },
  });

  const [aiOutput, setAiOutput] = useState(null);
  const [loading, setLoading] = useState(false);

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 space-y-6">
      <Stepper step={step} />

      {!aiOutput && (
        <div className="space-y-6">
          {step === 1 && <Step1Client formData={formData} setFormData={setFormData} />}
          {step === 2 && <Step2Objective formData={formData} setFormData={setFormData} />}
          {step === 3 && <Step3Creative formData={formData} setFormData={setFormData} />}
          {step === 4 && (
            <Step4Review
              formData={formData}
              nextStep={nextStep}
              prevStep={prevStep}
              setAiOutput={setAiOutput}
              loading={loading}
              setLoading={setLoading}
            />
          )}

          <div className="flex justify-between">
            {step > 1 && (
              <button
                onClick={prevStep}
                className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
              >
                Previous
              </button>
            )}
            {step < 4 && (
              <button
                onClick={nextStep}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition ml-auto"
              >
                Next
              </button>
            )}
          </div>
        </div>
      )}

      {aiOutput && <AIOutput aiOutput={aiOutput} />}
    </div>
  );
}