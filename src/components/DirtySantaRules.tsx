import { Gift } from 'lucide-react';

export default function DirtySantaRules() {
  const rules = [
    { number: 1, text: "Buy your gift at pre-agreed price." },
    { number: 2, text: "Wrap your gift. Do not mark or label it!" },
    { number: 3, text: "Put your wrapped gift at the central location." },
    { number: 4, text: "Pick a number from the pile." },
    { number: 5, text: "Number 1 picks a gift and unwraps it." },
    { number: 6, text: "Number 2 and subsequent players can choose to unwrap a new gift or steal from the previous players." },
    { number: 7, text: "If someone steals from you, choose to unwrap a new gift or steal from anyone! (You are not allowed to steal from people who stole from you)" },
    { number: 8, text: "All gifts can only be stolen for 3 times.", highlight: true },
    { number: 9, text: "After everyone's turn, number 1 can choose to keep his gift or steal from anyone." },
    { number: 10, text: "The game ends when number 1 decides to keep his gift or after all the stealing is complete." }
  ];

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mb-8 border-4 border-green-600">
      <div className="flex items-center gap-3 mb-6">
        <Gift className="w-8 h-8 text-green-600" />
        <h2 className="text-3xl font-bold text-green-800">Dirty Santa Rules</h2>
      </div>

      <div className="mb-6">
        <img
          src="/image000001.jpg"
          alt="Dirty Santa Rules"
          className="w-full rounded-xl shadow-lg border-4 border-red-300"
        />
      </div>

      <div className="bg-gradient-to-br from-red-50 to-green-50 p-6 rounded-xl border-2 border-green-200">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          How to Play
        </h3>

        <div className="space-y-3">
          {rules.map((rule) => (
            <div
              key={rule.number}
              className={`flex gap-4 p-4 rounded-lg transition-all ${
                rule.highlight
                  ? 'bg-red-100 border-2 border-red-500 shadow-md'
                  : 'bg-white border border-gray-200'
              }`}
            >
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                rule.highlight
                  ? 'bg-red-600 text-white'
                  : 'bg-green-600 text-white'
              }`}>
                {rule.number}
              </div>
              <p className={`text-gray-800 leading-relaxed ${
                rule.highlight ? 'font-bold text-lg' : ''
              }`}>
                {rule.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-yellow-100 border-2 border-yellow-400 rounded-lg p-4">
          <p className="text-center text-gray-800 font-semibold">
            <span className="text-xl">🎁</span> Suggested Gift Price: $20-$30 <span className="text-xl">🎁</span>
          </p>
        </div>
      </div>
    </div>
  );
}
