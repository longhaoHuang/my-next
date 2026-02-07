import React from 'react'
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div lang="en">
        我是test layout
        {children}
    </div>
  );
}
