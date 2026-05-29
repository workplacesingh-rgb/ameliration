import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brand-900 border-t border-brand-800 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <a href="/" className="text-2xl font-bold font-display text-white tracking-tight flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-sm" />
              </div>
              <span>Amelioration, Inc.</span>
            </a>
            <p className="text-brand-100/70 max-w-sm mb-6 leading-relaxed">
              We help for-profit companies increase profits by enhancing the capabilities of their teams. The proof is in the process.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-brand-100/70 hover:text-white transition-colors">Services</a></li>
              <li><a href="#team" className="text-brand-100/70 hover:text-white transition-colors">Our Team</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-brand-100/70 hover:text-white transition-colors flex items-center gap-1 group">LinkedIn <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" /></a></li>
              <li><a href="#" className="text-brand-100/70 hover:text-white transition-colors flex items-center gap-1 group">Contact Us <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" /></a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-brand-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-brand-100/50">
          <p>© {new Date().getFullYear()} Amelioration, Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
