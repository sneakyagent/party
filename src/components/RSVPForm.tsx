import { useState } from 'react';
import { UserPlus, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function RSVPForm() {
  const [name, setName] = useState('');
  const [guestCount, setGuestCount] = useState(1);
  const [bringingGift, setBringingGift] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase
      .from('rsvps')
      .insert([{
        name,
        email: '',
        attending: true,
        guest_count: guestCount,
        bringing_gift: bringingGift
      }]);

    if (!error) {
      setSuccess(true);
      setName('');
      setGuestCount(1);
      setBringingGift(false);
      setTimeout(() => setSuccess(false), 3000);
    }

    setLoading(false);
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mb-8 border-4 border-green-600">
      <div className="flex items-center gap-3 mb-6">
        <UserPlus className="w-8 h-8 text-green-600" />
        <h2 className="text-3xl font-bold text-green-800">RSVP</h2>
      </div>

      {success && (
        <div className="bg-green-100 border-2 border-green-600 text-green-800 px-4 py-3 rounded-lg mb-6 font-semibold">
          Thank you! We can't wait to see you there!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Your Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Number of Guests
            </label>
            <select
              value={guestCount}
              onChange={(e) => setGuestCount(Number(e.target.value))}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
            >
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={bringingGift}
              onChange={(e) => setBringingGift(e.target.checked)}
              className="w-5 h-5 mt-0.5 text-red-600 border-2 border-gray-300 rounded focus:ring-2 focus:ring-red-500"
            />
            <div>
              <p className="font-semibold text-gray-800">I'll participate in Dirty Santa</p>
              <p className="text-sm text-gray-600">Check this if you're bringing a gift for the gift exchange</p>
            </div>
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Submitting...
            </>
          ) : (
            'Count Me In!'
          )}
        </button>
      </form>
    </div>
  );
}
