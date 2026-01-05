import React from 'react';
import { DIAGNOSIS_STEPS } from '../constants';

interface DiagnosisProps {
  stepIndex: number;
  onAnswer: (value: string) => void;
  totalSteps: number;
}

const Diagnosis: React.FC<DiagnosisProps> = ({ stepIndex, onAnswer, totalSteps }) => {
  const step = DIAGNOSIS_STEPS[stepIndex];
  const progress = ((stepIndex + 1) / totalSteps) * 100;

  return (
    <div className="flex flex-col h-full fade-in">
      <div className="h-1 w-full bg-gray-800 rounded-full mb-8">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="mb-6">
        <span className="text-blue-400 font-bold text-xs mb-2 block">STEP 0{stepIndex + 1}</span>
        <h2 className="text-xl font-bold mb-2 leading-snug">{step.question}</h2>
        {step.subtext && <p className="text-xs text-gray-400">{step.subtext}</p>}
      </div>

      <div className="space-y-3 mt-auto mb-4">
        {step.options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onAnswer(opt.value)}
            className="w-full p-4 text-left bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/50 rounded-2xl transition-all active:scale-[0.98] group"
          >
            <span className="text-gray-200 group-hover:text-white font-medium text-sm">{opt.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Diagnosis;