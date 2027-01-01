import LandingHero from '@/components/landing/LandingHero';
import ProblemSolution from '@/components/landing/ProblemSolution';
import BenefitsSection from '@/components/landing/BenefitsSection';
import SocialProof from '@/components/landing/SocialProof';
import FeaturesShowcase from '@/components/landing/FeaturesShowcase';
import PortfolioShowcase from '@/components/landing/PortfolioShowcase';
import PricingSection from '@/components/landing/PricingSection';
import FAQSection from '@/components/landing/FAQSection';
import FinalCTA from '@/components/landing/FinalCTA';
import ContactForm from '@/components/landing/ContactForm';
import { NOINDEX_ROBOTS } from '@/lib/route-config';

export const metadata = {
  title: 'Custom Software & Web Development | FormiqStudio',
  description: 'FormiqStudio designs and builds custom web apps, MVPs, e-commerce stores and automation for growing businesses. Fixed quote after a free 30-minute call.',
  keywords: 'custom software development, web development, digital transformation, business automation',
  openGraph: {
    title: 'Custom Software & Web Development | FormiqStudio',
    description: 'FormiqStudio designs and builds custom web apps, MVPs, e-commerce stores and automation for growing businesses. Fixed quote after a free 30-minute call.',
    type: 'website',
  },  robots: NOINDEX_ROBOTS,
};

export default function LandingPage() {
  return (
    <div className="overflow-hidden">
      <LandingHero />
      <SocialProof />
      <BenefitsSection />
      <FeaturesShowcase />
      <PortfolioShowcase />
      {/* <ProblemSolution /> */}
      {/* <PricingSection /> */}
      {/* <FAQSection /> */}
      {/* <ContactForm /> */}
      {/* <FinalCTA /> */}
    </div>
  );
}
