import React from 'react';

const Analyzing: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center flex-1 space-y-6 fade-in">
      <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
      <div className="text-center">
        <h3 className="text-lg font-bold mb-1">결과 분석 중...</h3>
        <p className="text-xs text-gray-500">입력된 정보를 법령 기준과 대조하고 있습니다.</p>
      </div>
    </div>
  );
};

export default Analyzing;