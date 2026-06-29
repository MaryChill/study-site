import React from 'react';
import Header from '@/widgets/Header/Header';
import Footer from '@/widgets/Footer/Footer';

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
