import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark px-6 md:px-16 py-16 border-t border-sage/10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-16">
        <div className="lg:col-span-2">
          <h4 className="font-display text-xl font-bold text-sage mb-6">AXIOM®</h4>
          <p className="text-sm leading-[1.8] text-sage/50 max-w-[300px]">
            Creative marketing agency pushing the boundaries of what's possible. Dubai headquarters, global impact.
          </p>
        </div>
        
        <div>
          <h5 className="text-[0.7rem] font-semibold tracking-[0.15em] uppercase text-sage/40 mb-6">Services</h5>
          <ul className="list-none space-y-3">
            {['Brand Strategy', 'Creative Campaigns', 'Digital Experience', 'Performance'].map((item) => (
              <li key={item}>
                <a href="#" className="text-sm text-sage/70 hover:text-sage transition-colors duration-300 hover-trigger">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h5 className="text-[0.7rem] font-semibold tracking-[0.15em] uppercase text-sage/40 mb-6">Company</h5>
          <ul className="list-none space-y-3">
            {['About', 'Careers', 'Insights', 'Contact'].map((item) => (
              <li key={item}>
                <a href="#" className="text-sm text-sage/70 hover:text-sage transition-colors duration-300 hover-trigger">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h5 className="text-[0.7rem] font-semibold tracking-[0.15em] uppercase text-sage/40 mb-6">Connect</h5>
          <ul className="list-none space-y-3">
            {['Dubai, UAE', 'London, UK', 'Singapore'].map((item) => (
              <li key={item}>
                <a href="#" className="text-sm text-sage/70 hover:text-sage transition-colors duration-300 hover-trigger">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-sage/10 gap-4">
        <p className="text-xs text-sage/40">© 2025 AXIOM Agency. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="text-sage/50 hover:text-sage transition-colors duration-300 hover-trigger">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/>
            </svg>
          </a>
          <a href="#" className="text-sage/50 hover:text-sage transition-colors duration-300 hover-trigger">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 11v6M7 7v.01M11 11v6m0-3a3 3 0 016 0v3"/>
            </svg>
          </a>
          <a href="#" className="text-sage/50 hover:text-sage transition-colors duration-300 hover-trigger">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 4l11.733 16h4.267l-11.733-16zM4 20l6.4-8M20 4l-6.4 8"/>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;