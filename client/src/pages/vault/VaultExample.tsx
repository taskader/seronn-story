/**
 * VaultExample - Demonstration of new Vault components
 * 
 * This is a standalone example showing how to use:
 * 1. VaultGate - Password entry screen
 * 2. VaultLayout - Sidebar navigation
 * 3. VaultTabNavigation - Tab-based navigation (alternative)
 * 
 * Usage in App.tsx:
 * 
 * import { VaultPage } from './pages/VaultPage';
 * 
 * // In your routing:
 * case 'vault':
 *   return <VaultPage onRequestAccess={() => handleNavigate('request-access')} />;
 */

import React, { useState } from 'react';
import { VaultGate } from '@/components/vault/VaultGate';
import { VaultLayout, VaultSection } from '@/components/vault/VaultLayout';

export function VaultExample() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [currentSection, setCurrentSection] = useState<VaultSection>('overview');

  const handleAuthenticate = async (code: string) => {
    await new Promise(resolve => setTimeout(resolve, 800));

    // Demo password: "DAYRADE2025" or "demo"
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

  const handleRequestAccess = () => {
    alert('Request Access clicked - redirect to access request page');
  };

  if (!isAuthenticated) {
    return (
      <VaultGate
        onAuthenticate={handleAuthenticate}
        onRequestAccess={handleRequestAccess}
        error={error}
      />
    );
  }

  return (
    <VaultLayout
      currentSection={currentSection}
      onSectionChange={setCurrentSection}
      onLogout={handleLogout}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-white text-3xl mb-2">
            {currentSection === 'overview' && 'Vault Overview'}
            {currentSection === 'ecosystem' && 'Ecosystem Architecture'}
            {currentSection === 'tournament' && 'Tournament Mode'}
            {currentSection === 'content-factory' && 'Content Factory'}
            {currentSection === 'social-engine' && 'Social Engine'}
            {currentSection === 'economics' && 'Economics Model'}
            {currentSection === 'deal-terms' && 'Deal Terms'}
          </h1>
          <p className="text-white/60">Section content goes here...</p>
        </div>
        
        <div className="bg-white/5 border border-white/10 rounded-xl p-8">
          <p className="text-white/60">
            This is a demonstration of the new Vault navigation system.
            <br />
            <br />
            The sidebar shows all 7 sections with locked aesthetic styling.
            <br />
            Try clicking different sections to see the navigation in action.
          </p>
        </div>
      </div>
    </VaultLayout>
  );
}
