import React from 'react';
import { Search, Menu } from 'lucide-react';

function Header() {
  return (
    <header className="bg-darker-bg border-b border-border-gray">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center space-x-4">
          <button className="lg:hidden text-text-gray hover:text-text-light">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-text-light">dnsimple</span>
            <span className="text-sm text-text-gray bg-dark-bg px-2 py-1 rounded">DEVELOPER</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative hidden md:block">
            <div className="flex items-center bg-dark-bg border border-border-gray rounded-lg px-3 py-2 min-w-64">
              <Search className="w-4 h-4 text-text-gray mr-2" />
              <input 
                type="text" 
                placeholder="Search..."
                className="bg-transparent text-text-light placeholder-text-gray outline-none flex-1 text-sm"
              />
              <span className="text-xs text-text-gray ml-2 bg-border-gray px-1.5 py-0.5 rounded">⌘ K</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="bg-purple-accent hover:bg-purple-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors">
              We're Hiring!
            </button>
            <button className="bg-coral hover:bg-coral-hover text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Get Started
            </button>
            <button className="text-text-gray hover:text-text-light text-sm font-medium">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;