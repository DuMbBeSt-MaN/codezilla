import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function TokensPage() {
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
          <Link to="/" className="text-white hover:text-gray-300">HOME</Link>
          <Link to="/about" className="text-white hover:text-gray-300">ABOUT</Link>
          <Link to="/pricing" className="text-white hover:text-gray-300">PRICING</Link>
          <Link to="/tokens" className="text-white hover:text-gray-300 font-semibold">TOKENS</Link>
          <Link to="/blog" className="text-white hover:text-gray-300">BLOG</Link>
          <Link to="/contact" className="text-white hover:text-gray-300">CONTACT US</Link>
        </nav>
      </header>

      {/* Tokens Section */}
      <section className="container mx-auto py-16">
        <h1 className="text-5xl font-bold mb-16">Our Token Economy</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-6">TRUSTLENS Token (TLT)</h2>
            <p className="text-gray-300 mb-6">
              The TRUSTLENS Token (TLT) powers our ecosystem by incentivizing security contributions 
              and enabling premium features across our platform.
            </p>
            
            <div className="bg-[#0a1854] p-6 rounded-lg mb-8">
              <div className="flex justify-between mb-4">
                <span>Total Supply</span>
                <span className="font-bold">100,000,000 TLT</span>
              </div>
              <div className="flex justify-between mb-4">
                <span>Current Price</span>
                <span className="font-bold">$0.15 USD</span>
              </div>
              <div className="flex justify-between">
                <span>Market Cap</span>
                <span className="font-bold">$15,000,000 USD</span>
              </div>
            </div>
            
            <h3 className="text-xl font-bold mb-4">Token Utility</h3>
            <ul className="space-y-3 mb-8 list-disc pl-5">
              <li>Access premium fraud detection features</li>
              <li>Governance voting on platform updates</li>
              <li>Staking rewards for security providers</li>
              <li>Reduced fees for enterprise clients</li>
            </ul>
            
            <Button className="bg-blue-600 hover:bg-blue-700">Buy TLT Tokens</Button>
          </div>
          
          <div>
            <div className="bg-[#0a1854] p-6 rounded-lg mb-8">
              <h3 className="text-xl font-bold mb-4">Token Distribution</h3>
              <div className="h-64 flex items-center justify-center">
                {/* Placeholder for chart/graph */}
                <div className="w-48 h-48 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 bg-[#0a1854] rounded-full"></div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-blue-500 rounded-full mr-2"></div>
                  <span>Public Sale (40%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-blue-700 rounded-full mr-2"></div>
                  <span>Team (15%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-indigo-500 rounded-full mr-2"></div>
                  <span>Ecosystem (25%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-indigo-700 rounded-full mr-2"></div>
                  <span>Reserve (20%)</span>
                </div>
              </div>
            </div>
            
            <div className="bg-[#0a1854] p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Token Vesting</h3>
              <p className="text-gray-300 mb-4">
                Our token release schedule ensures long-term alignment with our roadmap and protects early investors.
              </p>
              <ul className="space-y-2 mb-4">
                <li className="flex justify-between">
                  <span>Seed Investors:</span>
                  <span>6-month lock, 18-month vesting</span>
                </li>
                <li className="flex justify-between">
                  <span>Private Sale:</span>
                  <span>3-month lock, 12-month vesting</span>
                </li>
                <li className="flex justify-between">
                  <span>Team & Advisors:</span>
                  <span>12-month lock, 24-month vesting</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#01052e] py-12 mt-16">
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