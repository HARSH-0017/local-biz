'use client';

import { CategoryContext, useCategory } from '@/hooks/useCategory';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp';
import CategorySwitcher from '@/components/shared/CategorySwitcher';

interface PageWrapperProps {
  children: React.ReactNode;
  showSwitcher?: boolean;
}

export default function PageWrapper({ children, showSwitcher = true }: PageWrapperProps) {
  const categoryState = useCategory('clinic');

  return (
    <CategoryContext.Provider value={categoryState}>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        {showSwitcher && (
          <div className="bg-surface border-b border-border py-3">
            <div className="container-pad flex justify-center">
              <CategorySwitcher />
            </div>
          </div>
        )}
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </CategoryContext.Provider>
  );
}
