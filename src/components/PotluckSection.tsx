import { useState } from 'react';
import { UtensilsCrossed, Plus, Loader2 } from 'lucide-react';
import { supabase, PotluckItem } from '../lib/supabase';

interface PotluckSectionProps {
  items: PotluckItem[];
  onUpdate: () => void;
}

const categories = [
  { value: 'appetizer', label: 'Appetizer', emoji: '🥨' },
  { value: 'main', label: 'Main Dish', emoji: '🍗' },
  { value: 'side', label: 'Side Dish', emoji: '🥗' },
  { value: 'dessert', label: 'Dessert', emoji: '🍰' },
  { value: 'beverage', label: 'Beverage', emoji: '🥤' },
  { value: 'other', label: 'Other', emoji: '🍽️' }
];

export default function PotluckSection({ items, onUpdate }: PotluckSectionProps) {
  const [guestName, setGuestName] = useState('');
  const [itemName, setItemName] = useState('');
  const [category, setCategory] = useState('appetizer');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase
      .from('potluck_items')
      .insert([{
        guest_name: guestName,
        item_name: itemName,
        category
      }]);

    if (!error) {
      setGuestName('');
      setItemName('');
      setCategory('appetizer');
      onUpdate();
    }

    setLoading(false);
  };

  const getItemsByCategory = (cat: string) => {
    return items.filter(item => item.category === cat);
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mb-8 border-4 border-red-600">
      <div className="flex items-center gap-3 mb-6">
        <UtensilsCrossed className="w-8 h-8 text-red-600" />
        <h2 className="text-3xl font-bold text-red-800">Potluck Sign-Up</h2>
      </div>

      <div className="mb-6 bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4">
        <p className="text-gray-800 font-semibold text-center">
          You don't have to bring food, but when the party is over, please bring your food back home!
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mb-8 bg-red-50 p-6 rounded-xl border-2 border-red-200">
        <h3 className="text-xl font-bold text-red-800 mb-4">What are you bringing?</h3>

        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Your Name *
            </label>
            <input
              type="text"
              required
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Food/Drink Item *
            </label>
            <input
              type="text"
              required
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
              placeholder="e.g., Chocolate Chip Cookies"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Category *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
            >
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.emoji} {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Adding...
            </>
          ) : (
            <>
              <Plus className="w-5 h-5" />
              Add Your Item
            </>
          )}
        </button>
      </form>

      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-gray-800">What's on the Menu</h3>

        {categories.map((cat) => {
          const categoryItems = getItemsByCategory(cat.value);
          if (categoryItems.length === 0) return null;

          return (
            <div key={cat.value} className="bg-gradient-to-r from-red-50 to-green-50 p-4 rounded-xl border-2 border-red-200">
              <h4 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                <span className="text-2xl">{cat.emoji}</span>
                {cat.label}
              </h4>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                {categoryItems.map((item) => (
                  <div key={item.id} className="bg-white p-3 rounded-lg shadow-sm border border-gray-200">
                    <p className="font-semibold text-gray-800">{item.item_name}</p>
                    <p className="text-sm text-gray-600">by {item.guest_name}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {items.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p className="text-lg">No items yet. Be the first to sign up!</p>
          </div>
        )}
      </div>
    </div>
  );
}
