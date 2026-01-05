import React, { useState } from 'react';
import { QUIZ_LIST } from '../constants';
import { Check, X } from 'lucide-react';

interface QuizProps {
  stepIndex: number;
  onAnswer: (isCorrect: boolean) => void;
  onNext: () => void;
  totalSteps: number;
}

const Quiz: React.FC<QuizProps> = ({ stepIndex, onAnswer, onNext, totalSteps }) => {
  const quiz = QUIZ_LIST[stepIndex];
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleSelect = (id: string) => {
    if (isAnswered) return;
    
    setSelectedId(id);
    setIsAnswered(true);
    const correct = id === quiz.answer;
    onAnswer(correct);
  };

  const getButtonClass = (optId: string) => {
    const base = "w-full p-4 rounded-xl border text-left transition-all mb-2 flex items-center ";
    
    if (!isAnswered) {
      return base + "border-white/10 bg-white/5 hover:bg-white/10 text-gray-200";
    }

    if (optId === quiz.answer) {
      return base + "bg-green-500/20 border-green-500 text-green-400"; // Correct
    }

    if (selectedId === optId && optId !== quiz.answer) {
      return base + "bg-red-500/20 border-red-500 text-red-400 shake"; // Wrong & Selected
    }

    return base + "border-white/10 bg-white/5 opacity-40 text-gray-500"; // Others
  };

  return (
    <div className="flex flex-col h-full fade-in" key={stepIndex}>
      {/* Top Info */}
      <div className="flex justify-between items-center mb-6">
        <span className="text-[10px] font-bold bg-white/10 px-2 py-1 rounded text-gray-300">Q{stepIndex + 1}/{totalSteps}</span>
        <span className="text-[10px] text-purple-400 font-bold">{quiz.category}</span>
      </div>

      {/* Question */}
      <div className="mb-6">
        <h3 className="text-lg font-bold leading-relaxed">{quiz.question}</h3>
      </div>

      {/* Options */}
      <div>
        {quiz.options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => handleSelect(opt.id)}
            disabled={isAnswered}
            className={getButtonClass(opt.id)}
          >
            <span className={`font-bold mr-2 ${!isAnswered ? 'text-blue-400' : ''}`}>{opt.id}.</span> 
            <span className="text-sm">{opt.text}</span>
          </button>
        ))}
      </div>

      {/* Feedback */}
      {isAnswered && (
        <div className="mt-4 bg-gray-900/80 border border-white/10 rounded-2xl p-4 fade-in">
          <div className="flex items-center gap-2 mb-2 font-bold text-sm">
            {selectedId === quiz.answer ? (
              <>
                <Check className="w-4 h-4 text-green-400" />
                <span className="text-green-400">정답입니다!</span>
              </>
            ) : (
              <>
                <X className="w-4 h-4 text-red-400" />
                <span className="text-red-400">오답입니다.</span>
              </>
            )}
          </div>
          <p className="text-xs text-gray-300 leading-relaxed">{quiz.explanation}</p>
          <button
            onClick={onNext}
            className="w-full mt-4 py-2.5 bg-blue-600 rounded-lg text-sm font-bold hover:bg-blue-500 transition-colors"
          >
            {stepIndex < totalSteps - 1 ? '다음 문제' : '결과 확인'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;