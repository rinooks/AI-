import React from 'react';
import { Trophy, ThumbsUp, BookOpen } from 'lucide-react';

interface QuizResultProps {
  score: number;
  total: number;
  onReset: () => void;
}

const QuizResult: React.FC<QuizResultProps> = ({ score, total, onReset }) => {
  let message = "";
  let iconNode: React.ReactNode;

  if (score === total) {
    message = "완벽합니다! AI 기본법 마스터시네요.";
    iconNode = <Trophy className="w-10 h-10 text-white" />;
  } else if (score >= total - 1) {
    message = "훌륭해요! 헷갈리는 부분만 다시 확인해보세요.";
    iconNode = <ThumbsUp className="w-10 h-10 text-white" />;
  } else {
    message = "조금 더 공부가 필요해요. 다시 도전해보세요!";
    iconNode = <BookOpen className="w-10 h-10 text-white" />;
  }

  return (
    <div className="flex flex-col items-center justify-center flex-1 text-center space-y-6 fade-in">
      <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/30">
        {iconNode}
      </div>
      
      <div>
        <p className="text-gray-400 text-xs font-bold mb-1">FINAL SCORE</p>
        <h2 className="text-4xl font-bold text-white mb-2">{score} / {total}</h2>
        <p className="text-sm text-gray-300">{message}</p>
      </div>

      <div className="w-full pt-6 border-t border-white/10">
        <button
          onClick={onReset}
          className="w-full py-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-sm font-bold transition-colors"
        >
          처음으로 돌아가기
        </button>
      </div>
    </div>
  );
};

export default QuizResult;