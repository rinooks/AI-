import React from 'react';
import { Scale, ArrowRight, BookOpen } from 'lucide-react';

interface LandingProps {
  onStartDiagnosis: () => void;
  onStartLearn: () => void;
}

const Landing: React.FC<LandingProps> = ({ onStartDiagnosis, onStartLearn }) => {
  return (
    <div className="flex flex-col items-center justify-center flex-1 text-center space-y-8 fade-in">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-1000"></div>
        <div className="relative w-24 h-24 bg-gray-900/90 rounded-full flex items-center justify-center border border-white/10 shadow-2xl">
          <Scale className="w-10 h-10 text-white" />
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-2xl font-bold text-white">
          AI 기본법 자가점검
          <span className="block text-sm font-normal text-purple-400 mt-1">2026.1.22 시행 대비</span>
        </h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          나의 법적 의무를 진단하고<br />
          핵심 내용을 알기 쉽게 학습하세요.
        </p>
      </div>

      <div className="w-full space-y-3 pt-2">
        {/* Diagnosis Button */}
        <button
          onClick={onStartDiagnosis}
          className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl font-bold text-base text-white shadow-lg btn-hover flex items-center justify-center gap-2 group"
        >
          내 역할 진단하기 <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Learn Button */}
        <button
          onClick={onStartLearn}
          className="w-full py-4 px-6 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl font-bold text-base text-gray-200 transition-colors flex items-center justify-center gap-2"
        >
          <BookOpen className="w-4 h-4 text-blue-400" /> AI 기본법 핵심 요약
        </button>
      </div>
    </div>
  );
};

export default Landing;