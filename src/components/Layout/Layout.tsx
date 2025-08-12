import React from 'react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* HEADER */}
      <header className="bg-blue-700 text-white p-4">WebBank</header>
      
      {/* MAIN */}
      <main className="flex-1 bg-gray-50">{children}</main>
      
      {/* FOOTER */}
      <footer className="bg-gray-800 text-white p-2 text-sm text-center">
        © {new Date().getFullYear()} WebBank
      </footer>
    </div>
  );
};

export default Layout;
