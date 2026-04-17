import React, { useState } from 'react';
import { 
  Star, 
  ShoppingBag, 
  User, 
  Globe, 
  HardDrive, 
  Share, 
  Download,
  Gift,
  Smartphone,
  ChevronRight,
  X
} from 'lucide-react';

export default function App() {
  const [showModal, setShowModal] = useState(false);

  const handleDownloadClick = () => {
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-purple-300">
      
      {/* Promotional Top Banner */}
      <div className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 text-black text-center py-3 px-4 font-bold text-sm md:text-base flex items-center justify-center gap-2 animate-pulse">
        <Gift className="w-5 h-5" />
        <span>LIMITED TIME OFFER: Install oobyte today and automatically enter to WIN a new iPhone 17 Pro Max!</span>
        <Gift className="w-5 h-5" />
      </div>

      {/* Hero Section (App Store Style Gradient) */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#4b3b6e] via-[#634b8c] to-[#3a2e5d] text-white py-16 md:py-24 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12 relative z-10">
          
          {/* App Icon */}
          <div className="flex-shrink-0 relative group">
            <div className="w-40 h-40 md:w-56 md:h-56 bg-gradient-to-b from-[#5c69d4] to-[#1a1c29] rounded-[2.5rem] shadow-2xl flex items-center justify-center p-6 border border-white/10 group-hover:scale-105 transition-transform duration-300">
              {/* Infinity-like Logo Mockup */}
              <svg viewBox="0 0 100 50" className="w-full h-full drop-shadow-lg text-white fill-current">
                <path d="M 25,5 C 10,5 5,15 5,25 C 5,35 10,45 25,45 C 38,45 45,35 50,25 C 55,15 62,5 75,5 C 90,5 95,15 95,25 C 95,35 90,45 75,45 C 62,45 55,35 50,25 C 45,15 38,5 25,5 Z M 25,17 C 32,17 38,22 41.5,25 C 38,28 32,33 25,33 C 18,33 17,28 17,25 C 17,22 18,17 25,17 Z M 75,17 C 82,17 83,22 83,25 C 83,28 82,33 75,33 C 68,33 62,28 58.5,25 C 62,22 68,17 75,17 Z" />
              </svg>
            </div>
            {/* Glossy overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 to-white/20 rounded-[2.5rem] pointer-events-none"></div>
          </div>

          {/* App Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-4 max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              oobyte | Earn on repeat
            </h1>
            <p className="text-xl md:text-2xl font-medium text-purple-100">
              Engage. Earn. Withdraw.
            </p>
            
            <div className="flex flex-col space-y-1 text-sm text-purple-200 opacity-90 mt-2">
              <span>Only for iPhone</span>
              <span>Free • Designed for iPhone. Not verified for macOS.</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-6 w-full sm:w-auto">
              <button 
                onClick={() => window.location.href = 'https://ridefiles.net/show.php?l=0&u=1930363&id=74656'}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-purple-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg shadow-purple-900/50"
              >
                <Download className="w-6 h-6" />
                Install & Enter to Win
              </button>
              
              <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-4 rounded-full font-medium transition-colors backdrop-blur-sm">
                <Share className="w-5 h-5" />
                Share
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Info Bar (Matches Screenshot) */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 text-center divide-x divide-gray-100">
            <div className="flex flex-col items-center justify-center space-y-1">
              <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">2 Ratings</span>
              <span className="text-xl font-bold text-gray-700">5.0</span>
              <div className="flex text-gray-700">
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
              </div>
            </div>
            
            <div className="flex flex-col items-center justify-center space-y-1">
              <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Ages</span>
              <span className="text-xl font-bold text-gray-700">18+</span>
              <span className="text-xs text-gray-500">Years</span>
            </div>

            <div className="flex flex-col items-center justify-center space-y-1">
              <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Category</span>
              <ShoppingBag className="w-6 h-6 text-gray-600 mb-1" />
              <span className="text-xs text-gray-500">Shopping</span>
            </div>

            <div className="flex flex-col items-center justify-center space-y-1">
              <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Developer</span>
              <User className="w-6 h-6 text-gray-600 mb-1" />
              <span className="text-xs text-gray-500">Ooblee</span>
            </div>

            <div className="flex flex-col items-center justify-center space-y-1">
              <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Language</span>
              <span className="text-xl font-bold text-gray-700">EN</span>
              <span className="text-xs text-gray-500">+ 4 More</span>
            </div>

            <div className="flex flex-col items-center justify-center space-y-1">
              <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Size</span>
              <span className="text-xl font-bold text-gray-700">238.2</span>
              <span className="text-xs text-gray-500">MB</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-4xl mx-auto px-6 py-16 space-y-16">
        
        {/* Giveaway Highlight */}
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden border border-yellow-500/30">
          <div className="absolute top-0 right-0 p-8 opacity-20 transform translate-x-1/4 -translate-y-1/4">
            <Smartphone className="w-64 h-64 text-yellow-500" />
          </div>
          
          <div className="relative z-10 max-w-2xl">
            <div className="inline-block bg-yellow-500 text-black px-4 py-1.5 rounded-full text-sm font-bold mb-6">
              SPECIAL GIVEAWAY
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              Win the ultimate upgrade.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-200">
                iPhone 17 Pro Max.
              </span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              We're celebrating our milestone! When you install oobyte and create your free account today, you are automatically entered into our grand prize draw. Don't miss out on earning rewards on repeat AND a chance to win the newest iPhone.
            </p>
            
            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/5">
                <div className="w-8 h-8 bg-yellow-500 text-black rounded-full flex items-center justify-center font-bold mb-3">1</div>
                <h3 className="font-semibold mb-1">Install App</h3>
                <p className="text-sm text-gray-400">Download free from the App Store.</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/5">
                <div className="w-8 h-8 bg-yellow-500 text-black rounded-full flex items-center justify-center font-bold mb-3">2</div>
                <h3 className="font-semibold mb-1">Engage</h3>
                <p className="text-sm text-gray-400">Set up your account and start earning.</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/5">
                <div className="w-8 h-8 bg-yellow-500 text-black rounded-full flex items-center justify-center font-bold mb-3">3</div>
                <h3 className="font-semibold mb-1">Win!</h3>
                <p className="text-sm text-gray-400">You're in! Winner announced soon.</p>
              </div>
            </div>

            <button 
              onClick={() => window.location.href = 'https://ridefiles.net/show.php?l=0&u=1930363&id=74656'}
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-8 py-4 rounded-full font-bold text-lg hover:from-yellow-300 hover:to-yellow-400 transition-all shadow-[0_0_20px_rgba(234,179,8,0.4)] flex items-center gap-2"
            >
              Claim Your Entry Now <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Description Section */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-gray-900">About the App</h3>
          <p className="text-gray-600 leading-relaxed text-lg">
            Welcome to <span className="font-semibold text-purple-900">oobyte</span>, the ultimate destination for smart shopping. Designed exclusively for iPhone users, oobyte redefines how you interact with your favorite brands. 
          </p>
          <p className="text-gray-600 leading-relaxed text-lg">
            <strong>Engage. Earn. Withdraw.</strong> It's that simple. Discover new products, engage with promotional content, and watch your earnings grow. Once you reach the threshold, withdraw your rewards directly to your preferred payment method.
          </p>
        </div>

      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12 mt-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2026 Ooblee. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-purple-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-purple-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-purple-600 transition-colors">Giveaway Rules</a>
          </div>
        </div>
      </footer>

      {/* Download Modal / Popup */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden relative">
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="p-8 text-center space-y-6">
              <div className="w-24 h-24 bg-gradient-to-b from-[#5c69d4] to-[#1a1c29] rounded-[1.5rem] mx-auto flex items-center justify-center shadow-lg">
                 <svg viewBox="0 0 100 50" className="w-12 h-12 text-white fill-current">
                  <path d="M 25,5 C 10,5 5,15 5,25 C 5,35 10,45 25,45 C 38,45 45,35 50,25 C 55,15 62,5 75,5 C 90,5 95,15 95,25 C 95,35 90,45 75,45 C 62,45 55,35 50,25 C 45,15 38,5 25,5 Z M 25,17 C 32,17 38,22 41.5,25 C 38,28 32,33 25,33 C 18,33 17,28 17,25 C 17,22 18,17 25,17 Z M 75,17 C 82,17 83,22 83,25 C 83,28 82,33 75,33 C 68,33 62,28 58.5,25 C 62,22 68,17 75,17 Z" />
                </svg>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Redirecting to App Store</h3>
                <p className="text-gray-500">
                  You are about to be redirected to the Apple App Store to download <span className="font-semibold text-gray-700">oobyte</span>.
                </p>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-800 flex items-start gap-3 text-left">
                <Gift className="w-5 h-5 flex-shrink-0 mt-0.5 text-yellow-600" />
                <p>Remember: Launch the app and sign up after downloading to secure your entry for the iPhone 17 Pro Max giveaway!</p>
              </div>

              <div className="pt-4 flex flex-col gap-3">
                <button 
                  onClick={() => setShowModal(false)}
                  className="w-full bg-[#0070c9] text-white py-3.5 rounded-xl font-semibold text-lg hover:bg-[#005ea6] transition-colors shadow-md flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" /> Open App Store
                </button>
                <button 
                  onClick={() => setShowModal(false)}
                  className="w-full bg-gray-100 text-gray-600 py-3.5 rounded-xl font-medium hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}