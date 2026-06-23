import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

export const metadata = {
  title: 'Premium Barbershop | Elevate Your Style',
  description: 'Experience the best grooming and haircut services at our premium barbershop. Master barbers, premium products, and a relaxing vibe. Book your appointment today.',
  keywords: ['barbershop', 'haircut', 'beard trim', 'grooming', 'premium barber'],
};

export default function MainLayout({ children }) {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col">{children}</main>
      <SiteFooter />
    </>
  );
}
