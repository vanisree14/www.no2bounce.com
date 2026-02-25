import { Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Home } from '@/pages/Home';
import { Platform } from '@/pages/Platform';
import { Integrations } from '@/pages/Integrations';
import { Resources } from '@/pages/Resources';
import { Pricing } from '@/pages/Pricing';
import { Compare } from '@/pages/Compare';
import { Login } from '@/pages/Login';
import { Signup } from '@/pages/Signup';
import { Dashboard } from '@/pages/Dashboard';
import { Privacy } from '@/pages/Privacy';
import { Terms } from '@/pages/Terms';
import { Contact } from '@/pages/Contact';
import { About } from '@/pages/About';
import { NotFound } from '@/pages/NotFound';

// Platform pages
import { EmailValidation } from '@/pages/platform/EmailValidation';
import { EmailScoring } from '@/pages/platform/EmailScoring';
import { ProxyVerifier } from '@/pages/platform/ProxyVerifier';
import { BulkEmailValidation } from '@/pages/platform/BulkEmailValidation';
import { EmailFinder } from '@/pages/platform/EmailFinder';
import { CatchAllVerification } from '@/pages/platform/CatchAllVerification';
import { EmailCleaning } from '@/pages/platform/EmailCleaning';

// Resource pages
import { Blogs } from '@/pages/resources/Blogs';
import { ApiDocumentation } from '@/pages/resources/ApiDocumentation';
import { Newsletter } from '@/pages/resources/Newsletter';
import { EmailDeliverability } from '@/pages/resources/EmailDeliverability';
import { KnowledgeBase } from '@/pages/resources/KnowledgeBase';

export const App = () => {
  return (
    <Routes>
      {/* Routes with Layout (Navbar + Footer) */}
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route path="/platform" element={<Layout><Platform /></Layout>} />
      <Route path="/integrations" element={<Layout><Integrations /></Layout>} />
      <Route path="/resources" element={<Layout><Resources /></Layout>} />
      <Route path="/pricing" element={<Layout><Pricing /></Layout>} />
      <Route path="/compare" element={<Layout><Compare /></Layout>} />
      <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
      <Route path="/privacy" element={<Layout><Privacy /></Layout>} />
      <Route path="/terms" element={<Layout><Terms /></Layout>} />
      <Route path="/contact" element={<Layout><Contact /></Layout>} />
      <Route path="/about" element={<Layout><About /></Layout>} />
      
      {/* Platform routes */}
      <Route path="/email-verification" element={<Layout><EmailValidation /></Layout>} />
      <Route path="/email-scoring" element={<Layout><EmailScoring /></Layout>} />
      <Route path="/proxy-verifier" element={<Layout><ProxyVerifier /></Layout>} />
      <Route path="/bulk-email-validation" element={<Layout><BulkEmailValidation /></Layout>} />
      <Route path="/email-finder" element={<Layout><EmailFinder /></Layout>} />
      <Route path="/catch-all-verification" element={<Layout><CatchAllVerification /></Layout>} />
      <Route path="/email-cleaning" element={<Layout><EmailCleaning /></Layout>} />
      
      {/* Resource routes */}
      <Route path="/blogs" element={<Layout><Blogs /></Layout>} />
      <Route path="/api-documentation" element={<Layout><ApiDocumentation /></Layout>} />
      <Route path="/newsletter" element={<Layout><Newsletter /></Layout>} />
      <Route path="/email-deliverability" element={<Layout><EmailDeliverability /></Layout>} />
      <Route path="/knowledge-base" element={<Layout><KnowledgeBase /></Layout>} />
      
      {/* Auth routes without Layout */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      
      {/* 404 route */}
      <Route path="*" element={<Layout><NotFound /></Layout>} />
    </Routes>
  );
};
