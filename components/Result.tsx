import React from 'react';
import { DiagnosisResult } from '../types';
import { AlertTriangle, CheckCircle, ListTodo, HelpCircle, BookOpen } from 'lucide-react';

interface ResultProps {
  result: DiagnosisResult;
  onStartQuiz: () => void;
  onMoreInfo: () => void;
}

const Result: React.FC<ResultProps> = ({ result, onStartQuiz, onMoreInfo }) => {
  const { role, isHighImpact, duties, badgeClass, badgeText, badgeIcon } = result;

  return (
    <div className="flex flex-col gap-5 pb-6 fade-in">
      {/* Result Card */}
      <div className="glass-card rounded-3xl p-6 relative overflow-hidden text-center border-t border-white/20">
        <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${isHighImpact ? 'from-red-500 to-orange-500' : 'from-blue-400 to-purple-400'}`}></div>
        <p className="text-gray-400 text-[10px] font-bold tracking-wider mb-2">DIAGNOSIS RESULT</p>
        <h2 className="text-2xl font-bold text-white mb-3">{role}</h2>
        <div className={`inline-flex items-center gap-1.5 px-3 py-1 ${badgeClass} rounded-full text-xs font-bold border border-current mx-auto`}>
          {badgeIcon === 'alert-triangle' ? <AlertTriangle className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
          {badgeText}
        </div>
      </div>

      {/* Checklist */}
      <div>
        <h3 className="text-sm font-bold mb-3 flex items-center gap-2 text-white/90">
          <ListTodo className="w-4 h-4 text-purple-400" />
          핵심 의무 사항
        </h3>
        <div>
          {duties.length > 0 ? (
            duties.map((d, idx) => (
              <div key={idx} className={`p-4 rounded-2xl border backdrop-blur-sm mb-3 ${d.type === 'critical' ? 'bg-red-500/5 border-red-500/20' : 'bg-blue-500/5 border-blue-500/20'}`}>
                <div className="flex justify-between items-start mb-1">
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${d.type === 'critical' ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'}`}>
                    {d.type === 'critical' ? '제34조 (필수)' : '제31조 (필수)'}
                  </span>
                </div>
                <h4 className="font-bold text-sm mb-1 text-gray-100">{d.title}</h4>
                <p className="text-xs text-gray-400 leading-relaxed">{d.desc}</p>
              </div>
            ))
          ) : (
            <div className="p-5 rounded-2xl border border-white/10 bg-white/5 text-center">
              <p className="text-gray-300 font-bold mb-1 text-sm">법적 규제 대상 아님</p>
              <p className="text-[10px] text-gray-500">귀하는 현재 AI 기본법상의 주요 규제 대상이 아닙니다.<br />기본적인 윤리만 준수하며 자유롭게 이용하세요.</p>
            </div>
          )}
        </div>
      </div>

      {/* Button Group */}
      <div className="mt-2 pt-5 border-t border-white/10 space-y-2">
        <button
          onClick={onStartQuiz}
          className="w-full py-3 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-colors shadow-lg flex items-center justify-center gap-2"
        >
          <HelpCircle className="w-4 h-4" /> 지식 점검 퀴즈
        </button>
        <button
          onClick={onMoreInfo}
          className="w-full py-3 bg-white/10 text-gray-200 font-bold rounded-xl hover:bg-white/15 transition-colors border border-white/10 flex items-center justify-center gap-2"
        >
          <BookOpen className="w-4 h-4 text-blue-400" /> 법령 내용 더보기
        </button>
      </div>
    </div>
  );
};

export default Result;