import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="ambient-light">
        <div className="blob blob-blue"></div>
        <div className="blob blob-purple"></div>
      </div>

      <div className="w-full max-w-md glass-card rounded-3xl overflow-hidden flex flex-col min-h-[750px] shadow-2xl relative">
        {children}
      </div>
    </div>
  );
};

export default Layout;