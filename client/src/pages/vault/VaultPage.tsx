import React, { useState } from 'react';
import { VaultGate } from '@/components/vault/VaultGate';
import { VaultLayout, VaultSection } from '@/components/vault/VaultLayout';
import { VaultOverviewPage } from './VaultOverviewPage';
import { VaultDealTermsPage } from './VaultDealTermsPage';
import { VaultEconomicsPage } from './VaultEconomicsPage';
// import { VaultTabNavigation, VaultSection } from '@/components/vault/VaultTabNavigation'; // Alternative

interface VaultPageProps {
  onRequestAccess: () => void;
}

/**
 * VaultPage - Password-protected vault with section navigation
 * Manages authentication state and content routing
 */
export function VaultPage({ onRequestAccess }: VaultPageProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [currentSection, setCurrentSection] = useState<VaultSection>('overview');

  // Mock authentication (replace with real auth)
  const handleAuthenticate = async (code: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    // Check code (replace with real validation)
    if (code === 'DAYRADE2025' || code === 'demo') {
      setIsAuthenticated(true);
      setError(undefined);
    } else {
      setError('Invalid access code. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentSection('overview');
    setError(undefined);
  };

  // If not authenticated, show gate
  if (!isAuthenticated) {
    return (
      <VaultGate
        onAuthenticate={handleAuthenticate}
        onRequestAccess={onRequestAccess}
        error={error}
      />
    );
  }

  // If authenticated, show vault content
  return (
    <VaultLayout
      currentSection={currentSection}
      onSectionChange={setCurrentSection}
      onLogout={handleLogout}
    >
      {/* Content based on current section */}
      {currentSection === 'overview' && <VaultOverviewPage onNavigate={setCurrentSection} />}
      {currentSection === 'ecosystem' && <VaultEcosystem />}
      {currentSection === 'tournament' && <VaultTournament />}
      {currentSection === 'content-factory' && <VaultContentFactory />}
      {currentSection === 'social-engine' && <VaultSocialEngine />}
      {currentSection === 'economics' && <VaultEconomicsPage />}
      {currentSection === 'deal-terms' && <VaultDealTermsPage />}
    </VaultLayout>
  );
}

/**
 * Placeholder sections (to be built later)
 */
function VaultEcosystem() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-white text-3xl mb-2">Ecosystem Architecture</h1>
        <p className="text-white/60">15-node journey from signal to advocate.</p>
      </div>
      <div className="bg-white/5 border border-white/10 rounded-xl p-8">
        <p className="text-white/60">Content coming soon...</p>
      </div>
    </div>
  );
}

function VaultTournament() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-white text-3xl mb-2">Tournament Mode</h1>
        <p className="text-white/60">Career progression and gamification system.</p>
      </div>
      <div className="bg-white/5 border border-white/10 rounded-xl p-8">
        <p className="text-white/60">Content coming soon...</p>
      </div>
    </div>
  );
}

function VaultContentFactory() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-white text-3xl mb-2">Content Factory</h1>
        <p className="text-white/60">Autonomous content generation pipeline.</p>
      </div>
      <div className="bg-white/5 border border-white/10 rounded-xl p-8">
        <p className="text-white/60">Content coming soon...</p>
      </div>
    </div>
  );
}

function VaultSocialEngine() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-white text-3xl mb-2">Social Engine</h1>
        <p className="text-white/60">Multi-platform distribution and engagement.</p>
      </div>
      <div className="bg-white/5 border border-white/10 rounded-xl p-8">
        <p className="text-white/60">Content coming soon...</p>
      </div>
    </div>
  );
}