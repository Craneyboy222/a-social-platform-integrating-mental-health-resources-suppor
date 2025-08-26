import React from 'react';

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <head>
        <title>Mental Health Platform</title>
      </head>
      <body>
        {children}
      </body>
    </html>
  );
};

export default Layout;