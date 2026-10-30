import { RepeatIcon, Target, Zap, Clock, TrendingUp, AlertTriangle, Trophy, Star } from "lucide-react";
import { Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const CHART_COLORS = {
  primary: 'rgba(var(--p) / 0.8)',
  primaryBg: 'rgba(var(--p) / 0.15)',
  grid: 'rgba(var(--bc) / 0.08)',
  text: 'rgba(var(--bc) / 0.6)',
};

const PIE_COLORS = [
  'rgba(var(--p) / 0.9)',
  'rgba(var(--s) / 0.9)',
  'rgba(var(--a) / 0.9)',
  'rgba(var(--b2) / 0.9)',
  'rgba(var(--p) / 0.6)',
  'rgba(var(--s) / 0.6)',
  'rgba(var(--a) / 0.6)',
  'rgba(var(--b2) / 0.6)',
];

export default function Result({ 
  accuracy, 
  wpm, 
  wpmHistory = [], 
  currentErrorMap, 
  currentTotalErrors, 
  errorDetails = [] 
}: { 
  accuracy: number; 
  wpm: number; 
  wpmHistory?: number[];
  currentErrorMap: Map<string, number>;
  currentTotalErrors: number;
  errorDetails?: Array<{ expected: string; typed: string; position: number }>;
}) {
  const getLevel = () => {
    if (accuracy >= 90 && wpm >= 60) return { label: "Master", icon: Trophy, color: "text-warning" };
    if (accuracy >= 80 && wpm >= 50) return { label: "Pro", icon: Star, color: "text-primary" };
    if (accuracy >= 70 && wpm >= 40) return { label: "Good", icon: Star, color: "text-success" };
    return { label: "Learning", icon: Star, color: "text-base-content/60" };
  };

  const { label: levelLabel, icon: LevelIcon, color: levelColor } = getLevel();
  const stars = Math.max(1, Math.min(5, Math.floor((accuracy + wpm) / 30)));
  const errorRate = 100 - accuracy;
  const wordsPerError = errorRate > 0 ? (wpm / errorRate).toFixed(1) : "∞";

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, grid: { color: CHART_COLORS.grid }, ticks: { color: CHART_COLORS.text, maxTicksLimit: 4 } },
      x: { grid: { display: false }, ticks: { color: CHART_COLORS.text, maxTicksLimit: 5 } },
    },
    interaction: { mode: 'nearest' as const, axis: 'x' as const, intersect: false },
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' as const, labels: { color: CHART_COLORS.text, font: { size: 10, weight: 'bold' as const }, padding: 12, usePointStyle: true, pointStyle: 'circle' } },
      tooltip: { backgroundColor: 'rgba(0,0,0,0.8)', titleColor: 'white', bodyColor: 'white', padding: 10, callbacks: { label: (ctx: any) => { const v = ctx.raw as number; const t = ctx.dataset.data.reduce((a: number, b: number) => a + b, 0); return `${ctx.label}: ${v} (${Math.round(v/t*100)}%)`; } } },
    },
  };

  return (
    <div className="min-h-screen w-full bg-base-100 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        {/* Header Card */}
        <div className="bg-base-200 rounded-xl shadow-lg p-6 mb-4">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-xl">
                <LevelIcon className={`w-7 h-7 ${levelColor}`} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-base-content">{levelLabel}</h1>
                <p className="text-sm text-base-content/60">Typing Test Complete</p>
              </div>
            </div>
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < stars ? 'fill-current text-warning' : 'text-base-content/20'}`} />
              ))}
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <StatCard icon={Target} label="Accuracy" value={`${accuracy}%`} />
            <StatCard icon={Zap} label="WPM" value={wpm} />
            <StatCard icon={TrendingUp} label="Words/Error" value={wordsPerError} />
            <StatCard icon={Clock} label="Error Rate" value={`${errorRate}%`} />
          </div>
        </div>

        {/* Charts & Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          {/* WPM Chart */}
          {wpmHistory.length > 0 && (
            <div className="bg-base-200 rounded-xl shadow-lg p-5">
              <h3 className="text-sm font-semibold text-base-content mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" /> WPM Progress
              </h3>
              <div className="h-32">
                <Line
                  data={{
                    labels: wpmHistory.map((_, i) => i + 1),
                    datasets: [{ data: wpmHistory, borderColor: CHART_COLORS.primary, backgroundColor: CHART_COLORS.primaryBg, tension: 0.4, fill: true, pointRadius: 0 }],
                  }}
                  options={chartOptions}
                />
              </div>
            </div>
          )}

          {/* Error Analysis */}
          <div className="bg-base-200 rounded-xl shadow-lg p-5">
            <h3 className="text-sm font-semibold text-base-content mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-warning" /> Mistakes Analysis
            </h3>
            {currentTotalErrors > 0 ? (
              <>
                <div className="flex items-center justify-between text-sm mb-3">
                  <span className="text-base-content/60">Total Mistakes</span>
                  <span className="font-bold text-base-content">{currentTotalErrors}</span>
                </div>
                {currentErrorMap.size > 0 && (
                  <div className="h-40 mb-3">
                    <Pie
                      data={{
                        labels: Array.from(currentErrorMap.keys()).map(c => c === ' ' ? 'Space' : c === '\n' ? 'Enter' : c),
                        datasets: [{ data: Array.from(currentErrorMap.values()), backgroundColor: PIE_COLORS, borderWidth: 0 }],
                      }}
                      options={pieOptions}
                    />
                  </div>
                )}
                <div className="space-y-1.5">
                  <p className="text-xs text-base-content/60">Most Common</p>
                  <div className="flex flex-wrap gap-1.5">
                    {Array.from(currentErrorMap.entries())
                      .sort((a, b) => b[1] - a[1])
                      .slice(0, 6)
                      .map(([char, count]) => (
                        <span key={char} className="px-2 py-1 bg-base-100 rounded-lg text-xs font-mono flex items-center gap-1">
                          {char === ' ' ? '␣' : char === '\n' ? '⏎' : char}
                          <span className="text-warning">{count}x</span>
                        </span>
                      ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-4 text-success flex items-center justify-center gap-2">
                <Star className="w-5 h-5 fill-current" /> Perfect! No mistakes.
              </div>
            )}
          </div>
        </div>

        {/* Error Details Table */}
        {errorDetails && errorDetails.length > 0 && (
          <div className="bg-base-200 rounded-xl shadow-lg p-4 mb-4">
            <h3 className="text-sm font-semibold text-base-content mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-warning" /> Error Details
            </h3>
            <div className="overflow-x-auto">
              <table className="table table-xs w-full">
                <thead>
                  <tr className="text-xs text-base-content/50 border-b border-base-300">
                    <th className="text-left pb-1">Pos</th>
                    <th className="text-left pb-1">Expected</th>
                    <th className="text-left pb-1">Typed</th>
                  </tr>
                </thead>
                <tbody>
                  {errorDetails.slice(0, 12).map((err, idx) => (
                    <tr key={idx} className="hover:bg-base-100/50 border-b border-base-300/30 last:border-0">
                      <td className="font-mono text-xs py-1.5">{err.position}</td>
                      <td className="font-mono text-success text-xs py-1.5">{err.expected === ' ' ? '␣' : err.expected === '\n' ? '⏎' : err.expected}</td>
                      <td className="font-mono text-error text-xs py-1.5">{err.typed === ' ' ? '␣' : err.typed === '\n' ? '⏎' : err.typed}</td>
                    </tr>
                  ))}
                  {errorDetails.length > 12 && (
                    <tr>
                      <td colSpan={3} className="text-center text-xs text-base-content/50 py-2">
                        …and {errorDetails.length - 12} more
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button onClick={() => window.location.reload()} className="btn btn-primary w-full sm:w-auto gap-2 justify-center">
            <RepeatIcon className="w-4 h-4" /> Try Again
          </button>
          <button onClick={() => window.location.reload()} className="btn btn-outline w-full sm:w-auto gap-2 justify-center">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
            Restart
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: any; label: string; value: string | number }) {
  return (
    <div className="bg-base-100 rounded-lg p-3 flex items-center gap-2.5">
      <div className="p-1.5 bg-base-200 rounded-lg">
        <Icon className="w-4 h-4 text-base-content/60" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-base-content/60 truncate">{label}</p>
        <p className="text-lg font-bold text-base-content truncate">{value}</p>
      </div>
    </div>
  );
}