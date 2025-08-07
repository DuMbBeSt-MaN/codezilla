import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#050a24] text-white">
      {/* Header */}
      <header className="container mx-auto flex items-center justify-between py-6">
        <div className="flex items-center">
          <Link to="/" className="text-white">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 24L20 14M10 24L20 34M30 14L40 24M30 34L40 24" stroke="white" strokeWidth="3" strokeLinecap="round"/>
            </svg>
          </Link>
        </div>
        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-white hover:text-gray-300 font-semibold">HOME</Link>
          <Link to="/about" className="text-white hover:text-gray-300">ABOUT</Link>
          <Link to="/pricing" className="text-white hover:text-gray-300">PRICING</Link>
          <Link to="/tokens" className="text-white hover:text-gray-300">TOKENS</Link>
          <Link to="/blog" className="text-white hover:text-gray-300">BLOG</Link>
          <Link to="/contact" className="text-white hover:text-gray-300">CONTACT US</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Protecting Financial Transactions with AI
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              TRUSTLENS provides intelligent, real-time fraud detection that protects users, 
              prevents losses, and promotes trust in financial systems.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Link to="/about">Learn More</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-full">
                <div className="relative w-full h-full">
                  <svg viewBox="0 0 500 500" className="w-full h-full opacity-80">
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style={{stopColor: '#0a84ff', stopOpacity: 0.6}} />
                        <stop offset="100%" style={{stopColor: '#0a84ff', stopOpacity: 0.2}} />
                      </linearGradient>
                    </defs>
                    <circle cx="250" cy="250" r="200" fill="none" stroke="url(#gradient)" strokeWidth="1" />
                    {Array.from({length: 100}).map((_, i) => {
                      const angle = Math.random() * Math.PI * 2;
                      const radius = 150 + Math.random() * 50;
                      const x = 250 + Math.cos(angle) * radius;
                      const y = 250 + Math.sin(angle) * radius;
                      return (
                        <circle key={i} cx={x} cy={y} r={Math.random() * 2 + 1} fill="#0a84ff" />
                      )
                    })}
                    {Array.from({length: 20}).map((_, i) => {
                      const angle1 = Math.random() * Math.PI * 2;
                      const angle2 = Math.random() * Math.PI * 2;
                      const radius1 = 150 + Math.random() * 50;
                      const radius2 = 150 + Math.random() * 50;
                      const x1 = 250 + Math.cos(angle1) * radius1;
                      const y1 = 250 + Math.sin(angle1) * radius1;
                      const x2 = 250 + Math.cos(angle2) * radius2;
                      const y2 = 250 + Math.sin(angle2) * radius2;
                      return (
                        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0a84ff" strokeWidth="0.5" />
                      )
                    })}
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-[#030619] py-20">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Our Key Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#0a1854] p-6 rounded-lg">
              <div className="bg-blue-600 p-3 rounded-lg inline-block mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Real-Time Protection</h3>
              <p className="text-gray-300">
                Detect and prevent fraudulent transactions before they're completed, protecting both users and businesses.
              </p>
            </div>
            
            <div className="bg-[#0a1854] p-6 rounded-lg">
              <div className="bg-blue-600 p-3 rounded-lg inline-block mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">AI-Powered Intelligence</h3>
              <p className="text-gray-300">
                Our advanced AI algorithms learn and adapt to new fraud patterns, staying one step ahead of threats.
              </p>
            </div>
            
            <div className="bg-[#0a1854] p-6 rounded-lg">
              <div className="bg-blue-600 p-3 rounded-lg inline-block mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Transparent Reporting</h3>
              <p className="text-gray-300">
                Clear, explainable results that provide insights into why transactions were flagged or approved.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto py-20">
        <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-12 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Secure Your Financial Transactions?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of businesses and millions of users who trust TRUSTLENS for their fraud prevention needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link to="/pricing">See Pricing</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              <Link to="/contact">Schedule Demo</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#01052e] py-12">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start mb-12">
            <div>
              <Link to="/" className="text-white">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 24L20 14M10 24L20 34M30 14L40 24M30 34L40 24" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </Link>
              
              <div className="mt-8">
                <h3 className="text-gray-500 uppercase text-sm mb-4">MENU</h3>
                <ul className="space-y-4">
                  <li><Link to="/" className="text-white hover:text-gray-300">HOME</Link></li>
                  <li><Link to="/about" className="text-white hover:text-gray-300">ABOUT</Link></li>
                  <li><Link to="/blog" className="text-white hover:text-gray-300">BLOG</Link></li>
                  <li><Link to="/contact" className="text-white hover:text-gray-300">CONTACT US</Link></li>
                </ul>
              </div>
            </div>
            
            <div className="flex space-x-4 mt-8 md:mt-0">
              <a href="#" className="p-2 bg-gray-700 rounded-full hover:bg-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z"/>
                </svg>
              </a>
              <a href="#" className="p-2 bg-gray-700 rounded-full hover:bg-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z"/>
                </svg>
              </a>
              <a href="#" className="p-2 bg-gray-700 rounded-full hover:bg-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 text-sm text-gray-600">
            <p>All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}