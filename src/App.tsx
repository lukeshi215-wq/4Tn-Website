import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PreOrder from './components/PreOrder';
import Problem from './components/Problem';
import Solution from './components/Solution';
import HowItWorks from './components/HowItWorks';
import Why4Tn from './components/Why4Tn';
import VehicleCompatibility from './components/VehicleCompatibility';
import MaterialsCosts from './components/MaterialsCosts';
import Funding from './components/Funding';
import Mission from './components/Mission';
import Team from './components/Team';
import CTA from './components/CTA';
import Footer from './components/Footer';
import SiteAnnouncement, { announcementConfig, shouldShowAnnouncement } from './components/SiteAnnouncement';

const pageTitles: Record<string, string> = {
  '/home': '4Tn LLC | Rapid Frost Remover',
  '/preorder': 'Pre-order | 4Tn LLC Rapid Frost Remover',
  '/product': 'Our Product | 4Tn LLC Rapid Frost Remover',
  '/mission': 'Our Mission | 4Tn LLC',
  '/team': 'Our Team | 4Tn LLC',
  '/terms': 'Terms of Service | 4Tn LLC',
};

function TermsPage() {
  const sections = [
    { title: '1. Eligibility', paragraphs: ['You must be at least 13 years of age to browse our website, and at least 18 years old (or have the involvement of a parent or legal guardian) to place orders or enter into purchase agreements.', 'If you are entering into these Terms on behalf of a business or organization, you confirm that you have the legal authority to bind that entity.'] },
    { title: '2. User Responsibilities', paragraphs: ['You are responsible for providing accurate and complete contact, shipping, or inquiry information when interacting with our website.', 'You are responsible for ensuring that your use of our website and the Rapid Frost Remover complies with applicable laws, vehicle safety regulations, and these Terms.'] },
    { title: '3. Acceptable Use Policy', paragraphs: ['We have a zero-tolerance policy for harmful or malicious activity. If you engage in—or we have reasonable suspicion that you are engaging in—prohibited behaviour, we reserve the right to suspend or block your access to our website. Prohibited behaviour includes:'], bullets: ['Distributing harmful, unlawful, or malicious content through our contact channels or website.', 'Doxxing or sharing another person’s personal information without consent.', 'Attempting unauthorized access, spreading malicious code, scraping data, or bypassing website security.', 'Any other action that compromises the safety, availability, or integrity of our website.'] },
    { title: '4. Product Information, Installation, and Safety', paragraphs: ['We strive to describe the Rapid Frost Remover and its specifications accurately, but website descriptions may not be complete and do not guarantee vehicle compatibility.', 'Follow all installation instructions, operating guidelines, and safety warnings provided with the product. Do not operate or adjust the attachment while driving, and ensure it does not obstruct your view of the road. You are responsible for checking compatibility with your vehicle before installation.', 'We may correct errors or update product specifications and pricing. Any such change is subject to applicable law.'] },
    { title: '5. Product Availability, Orders, and Payments', paragraphs: ['Pre-launch status: This website is currently an informational showcase. We are not processing live orders or payments, and nothing on this website constitutes a binding offer to sell.', 'Products, models, and accessories displayed are subject to availability. We may limit quantities, discontinue a product, or modify product features, subject to applicable law.', 'When ordering becomes available, orders or pre-orders will be subject to acceptance and availability. We may refuse or cancel an order where permitted by law, including for stock shortages, pricing errors, or suspected fraud. Any refund rights required by law will be honored. Please provide current, complete, and accurate purchase and billing information for transactions.'] },
    { title: '6. Intellectual Property', paragraphs: ['All website content—including the 4Tn LLC name and logos, the Rapid Frost Remover brand and product designs, text, graphics, and images—is owned by 4Tn LLC or its licensors and protected by applicable intellectual property laws. You may not copy, reproduce, or use our branding or product designs without prior written permission.'] },
    { title: '7. Website Availability', paragraphs: ['We aim to keep our website accessible and reliable, but cannot guarantee uninterrupted access. To the extent permitted by law, we are not responsible for downtime, outages, data loss, or interruptions caused by maintenance, hosting or network failures, external attacks, or events beyond our reasonable control.'] },
    { title: '8. Suspension and Termination', paragraphs: ['We may suspend or terminate website access if you violate these Terms or the Acceptable Use Policy, or engage in abusive, fraudulent, or illegal activity, subject to applicable law.'] },
    { title: '9. Disclaimers and Limitation of Liability', paragraphs: ['The website and its information are provided “as is” and “as available,” to the extent permitted by law. Nothing in these Terms excludes or limits any warranty, right, remedy, or liability that cannot lawfully be excluded or limited.', 'To the extent permitted by law, 4Tn LLC is not liable for indirect, incidental, or consequential damages, lost profits, lost data, website interruptions, or third-party shipping or service failures. These Terms do not limit liability where such limitation is prohibited by law.'] },
    { title: '10. Indemnification', paragraphs: ['To the extent permitted by law, you agree to indemnify and hold harmless 4Tn LLC and its founders, team members, and partners from claims, damages, liabilities, or losses resulting from your unlawful use of the website, your violation of applicable vehicle safety laws, or your breach of these Terms.'] },
    { title: '11. Governing Law', paragraphs: ['These Terms are governed by the laws of the Commonwealth of Massachusetts, USA, without regard to conflict of law principles, except where applicable law requires otherwise.'] },
    { title: '12. Changes to These Terms', paragraphs: ['We may update these Terms from time to time, including when we transition from pre-launch to accepting orders. We will post updated Terms on this website and revise the “Last Updated” date. Where required, we will provide notice. Continued use after changes are posted constitutes acceptance to the extent permitted by law.'] },
    { title: '13. Contact Us', paragraphs: ['If you have questions about these Terms or the Rapid Frost Remover, contact us at 4tnnecinayes@gmail.com.'] },
  ];

  return (
    <main className="section min-h-[70vh] bg-brand-light pt-36">
      <div className="container">
        <article className="mx-auto max-w-4xl rounded-3xl border border-brand-primary/15 bg-white p-8 shadow-sm sm:p-12">
          <span className="section-label mb-5">Legal</span>
          <h1 className="mb-3 text-4xl font-bold text-brand-dark sm:text-5xl">Terms of Service</h1>
          <p className="mb-10 text-sm text-brand-dark/65">Last updated: 23 November 2026</p>
          <p className="mb-8 text-brand-dark/80">Welcome to 4Tn LLC (“we,” “us,” or “our”). These Terms apply when you access or use this website, inquire about our products, or use related features (collectively, the “Services”). By using the Services, you agree to these Terms. If you do not agree, do not use the Services.</p>
          <div className="space-y-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-3 text-xl font-bold text-brand-dark">{section.title}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph} className="mb-3 text-base leading-relaxed text-brand-dark/80">{paragraph}</p>)}
                {section.bullets && <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed text-brand-dark/80">{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
              </section>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}

export default function App() {
  const [announcementVisible, setAnnouncementVisible] = useState(shouldShowAnnouncement);
  const dismissAnnouncement = useCallback(() => {
    try {
      window.localStorage.setItem(`4tn-announcement-dismissed-${announcementConfig.id}`, 'true');
    } catch {
      // Dismissal still applies for this page view if browser storage is unavailable.
    }
    setAnnouncementVisible(false);
  }, []);
  const path = window.location.pathname.replace(/\/+$/, '') || '/home';
  const pageTitle = pageTitles[path] ?? pageTitles['/home'];

  useEffect(() => {
    document.title = pageTitle;
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pageTitle]);

  let page;
  if (path === '/product') {
    page = <main className="flex-grow"><Solution /><HowItWorks /><VehicleCompatibility /><Why4Tn /><Problem /></main>;
  } else if (path === '/mission') {
    page = <main className="flex-grow"><Mission /><MaterialsCosts /><Funding /><CTA /></main>;
  } else if (path === '/team') {
    page = <main className="flex-grow pt-20 lg:pt-24"><Team /></main>;
  } else if (path === '/terms') {
    page = <TermsPage />;
  } else if (path === '/preorder') {
    page = <main className="flex-grow pt-24 lg:pt-28"><PreOrder /></main>;
  } else {
    page = <main className="flex-grow"><Hero /><PreOrder /><Problem /><CTA /></main>;
  }

  return (
    <div className={`relative flex min-h-screen flex-col bg-brand-light text-brand-dark ${announcementVisible ? 'pt-12' : ''}`}>
      <SiteAnnouncement visible={announcementVisible} onDismiss={dismissAnnouncement} />
      <Navbar announcementVisible={announcementVisible} currentPath={path} />
      {page}
      <Footer />
    </div>
  );
}
