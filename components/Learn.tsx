import React, { useState } from 'react';
import { BookOpenCheck, ChevronDown, CalendarClock, Users, AlertTriangle, Stamp } from 'lucide-react';
import { LAW_LEARNING_DATA } from '../constants';

interface LearnProps {
  onBack: () => void;
}

const iconMap: Record<string, React.ReactNode> = {
  'calendar-clock': <CalendarClock className="w-4 h-4" />,
  'users': <Users className="w-4 h-4" />,
  'alert-triangle': <AlertTriangle className="w-4 h-4" />,
  'stamp': <Stamp className="w-4 h-4" />,
};

const Learn: React.FC<LearnProps> = ({ onBack }) => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="flex flex-col h-full fade-in">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <BookOpenCheck className="w-5 h-5 text-purple-400" />
          핵심 요약 노트
        </h2>
      </div>

      <p className="text-sm text-gray-400 mb-4 leading-relaxed">
        복잡한 법령, 꼭 알아야 할<br />
        <strong>4가지 포인트</strong>만 정리했습니다.
      </p>

      <div className="flex-1 overflow-y-auto custom-scrollbar pb-4">
        {LAW_LEARNING_DATA.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="border border-white/10 rounded-2xl bg-white/5 overflow-hidden mb-3">
              <button
                onClick={() => toggleAccordion(item.id)}
                className="w-full p-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-300">
                    {iconMap[item.icon]}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-100">{item.title}</h3>
                    <p className="text-[10px] text-gray-400 mt-0.5">{item.summary}</p>
                  </div>
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              <div 
                className={`accordion-content bg-black/20 transition-all duration-300 ease-out overflow-hidden ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div 
                  className="p-4 text-sm text-gray-300 leading-relaxed border-t border-white/5"
                  dangerouslySetInnerHTML={{ __html: item.content }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-white/10">
        <button
          onClick={onBack}
          className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-bold transition-colors"
        >
          메인으로 돌아가기
        </button>
      </div>
    </div>
  );
};

export default Learn;