import { useState, useEffect } from 'react';
import { Gift, Calendar, MapPin, Clock, UtensilsCrossed } from 'lucide-react';
import { supabase, PotluckItem } from './lib/supabase';
import PotluckSection from './components/PotluckSection';
import DirtySantaRules from './components/DirtySantaRules';
import RSVPForm from './components/RSVPForm';

function App() {
  const [potluckItems, setPotluckItems] = useState<PotluckItem[]>([]);

  useEffect(() => {
    fetchPotluckItems();
  }, []);

  const fetchPotluckItems = async () => {
    const { data, error } = await supabase
      .from('potluck_items')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setPotluckItems(data);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-900 via-green-900 to-red-900">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9InNub3ciIHg9IjAiIHk9IjAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGNpcmNsZSBjeD0iMTAiIGN5PSIxMCIgcj0iMiIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjMpIi8+PGNpcmNsZSBjeD0iNDAiIGN5PSIzMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjIpIi8+PGNpcmNsZSBjeD0iMjUiIGN5PSI1MCIgcj0iMS41IiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMikiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc25vdykiLz48L3N2Zz4=')] opacity-50"></div>

      <div className="relative max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="inline-block">
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 drop-shadow-2xl" style={{ textShadow: '4px 4px 8px rgba(0,0,0,0.5), 0 0 40px rgba(255,215,0,0.5)' }}>
              Holiday Party
            </h1>
            <div className="flex justify-center gap-4 text-4xl mb-6">
              <span className="animate-bounce">🎄</span>
              <span className="animate-bounce delay-100">🎅</span>
              <span className="animate-bounce delay-200">⛄</span>
              <span className="animate-bounce delay-300">🎁</span>
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mb-8 border-4 border-red-600">
            <h2 className="text-3xl font-bold text-red-800 mb-6">You're Invited!</h2>

            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="flex items-start gap-3">
                <Calendar className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-800">Date</p>
                  <p className="text-gray-600">Saturday, December 14th, 2024</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-800">Time</p>
                  <p className="text-gray-600">10:30 AM - 2:30 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-800">Location</p>
                  <p className="text-gray-600">Triston's House</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <UtensilsCrossed className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-800">Potluck Style</p>
                  <p className="text-gray-600">Please bring a dish to share!</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <RSVPForm />

        <PotluckSection items={potluckItems} onUpdate={fetchPotluckItems} />

        <DirtySantaRules />

        <div className="text-center mt-12 text-white">
          <p className="text-xl font-semibold">Can't wait to celebrate with you!</p>
          <p className="text-lg mt-2">🎄 Happy Holidays! 🎄</p>
        </div>
      </div>
    </div>
  );
}

export default App;
