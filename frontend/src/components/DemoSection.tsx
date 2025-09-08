import { useState, useEffect } from 'react';
import { getStats } from '../lib/icAgent';

export default function DemoSection() {
  const [stats, setStats] = useState({ total_signed: 0n, total_verified: 0n });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const statsData = await getStats();
        setStats(statsData);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
    // Refresh stats every 10 seconds
    const interval = setInterval(fetchStats, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white py-16 animate-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold mb-4">
            Live on Internet Computer
          </h2>
          <p className="text-xl text-blue-100">
            Real-time statistics from our decentralized network
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
              <div className="text-4xl font-bold mb-2">
                {loading ? '...' : stats.total_signed.toString()}
              </div>
              <div className="text-blue-200">Assets Signed</div>
            </div>
          </div>

          <div className="text-center">
            <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
              <div className="text-4xl font-bold mb-2">
                {loading ? '...' : stats.total_verified.toString()}
              </div>
              <div className="text-blue-200">Verifications</div>
            </div>
          </div>

          <div className="text-center">
            <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-blue-200">Decentralized</div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold mb-3">Why ProofPix Matters</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                <span>Privacy-First Design</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                <span>Zero Gas Fees</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                <span>Permanent Storage</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                <span>Global Verification</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 