import React from 'react';
import { Twitter, Youtube, Linkedin, Facebook } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-darker-bg border-t border-border-gray mt-16">
      <div className="max-w-6xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <span className="text-xl font-bold text-text-light">dnsimple</span>
            </div>
            <h3 className="text-xl font-semibold text-text-light mb-4">Get Help From Developers</h3>
            <p className="text-text-gray mb-4">
              Everyone at DNSimple enjoys writing developer docs.
            </p>
            <p className="text-text-gray mb-6">
              We love answering your emails, too.
            </p>
            <button className="bg-coral hover:bg-coral-hover text-white px-6 py-3 rounded-lg font-medium transition-colors">
              Try us free for 30 days
            </button>
            
            <div className="flex items-center space-x-4 mt-8">
              <a href="#" className="text-text-gray hover:text-blue-link transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-text-gray hover:text-blue-link transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="text-text-gray hover:text-blue-link transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-text-gray hover:text-blue-link transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div className="md:text-right">
            <nav className="space-y-3">
              <a href="#" className="block text-blue-link hover:text-blue-hover transition-colors">
                DNSimple.com
              </a>
              <a href="#" className="block text-blue-link hover:text-blue-hover transition-colors">
                Support
              </a>
              <a href="#" className="block text-blue-link hover:text-blue-hover transition-colors">
                Blog
              </a>
              <a href="#" className="block text-blue-link hover:text-blue-hover transition-colors">
                Contact
              </a>
              <a href="#" className="block text-blue-link hover:text-blue-hover transition-colors">
                Status
              </a>
            </nav>
            
            <div className="mt-8">
              <button className="text-blue-link hover:text-blue-hover transition-colors text-sm">
                🌙 Light mode
              </button>
            </div>
            
            <div className="mt-4 text-sm text-text-gray">
              © 2025 DNSimple Corporation
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;