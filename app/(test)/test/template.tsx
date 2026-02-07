"use client"
import React from 'react'
export default function TestTemplate({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
        我是test template
        {children}
    </div>
  );
}
