import React from 'react'
import { ArrowLeft, Award, CheckCircle2, Lock, Trophy } from 'lucide-react'
import type { PlayerStats } from '../utils/stats'
import {
  getAchievementsWithProgress,
  type AchievementTier
} from '../utils/achievements'

interface AchievementsPageProps {
  stats: PlayerStats
  onBack: () => void
}

const TIER_STYLES: Record<
  AchievementTier,
  {
    border: string
    glow: string
    iconBg: string
    badgeText: string
    progressBar: string
    label: string
  }
> = {
  bronze: {
    border: 'border-amber-700/60',
    glow: 'shadow-amber-950/40',
    iconBg: 'from-amber-800/30 to-orange-900/30 border-amber-600/50',
    badgeText: 'text-amber-300',
    progressBar: 'from-amber-600 to-orange-500',
    label: 'Bronze'
  },
  silver: {
    border: 'border-slate-400/50',
    glow: 'shadow-slate-900/50',
    iconBg: 'from-slate-500/25 to-slate-700/30 border-slate-400/50',
    badgeText: 'text-slate-200',
    progressBar: 'from-slate-300 to-slate-500',
    label: 'Prata'
  },
  gold: {
    border: 'border-yellow-500/60',
    glow: 'shadow-yellow-950/40',
    iconBg: 'from-yellow-500/25 to-amber-600/30 border-yellow-400/60',
    badgeText: 'text-yellow-300',
    progressBar: 'from-yellow-400 to-amber-500',
    label: 'Ouro'
  },
  crimson: {
    border: 'border-orange-500/70',
    glow: 'shadow-orange-950/50',
    iconBg: 'from-orange-600/30 to-red-700/30 border-orange-500/70',
    badgeText: 'text-orange-300',
    progressBar: 'from-orange-500 to-red-500',
    label: 'Chama'
  },
  legendary: {
    border: 'border-purple-400/70',
    glow: 'shadow-purple-950/50',
    iconBg: 'from-purple-600/30 via-amber-500/20 to-red-600/30 border-purple-400/70',
    badgeText: 'text-purple-200',
    progressBar: 'from-purple-400 via-amber-400 to-orange-500',
    label: 'Lendária'
  }
}

export const AchievementsPage: React.FC<AchievementsPageProps> = ({ stats, onBack }) => {
  const achievements = getAchievementsWithProgress(stats)
  const unlockedCount = achievements.filter((a) => a.unlocked).length
  const totalCount = achievements.length
  const overallPercent = Math.round((unlockedCount / totalCount) * 100)

  return (
    <div className="w-full max-w-md flex flex-col flex-1 px-2 py-3 select-none animate-fade-in">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          className="px-3 py-1.5 rounded-xl bg-[#0e1017] hover:bg-[#181c2b] text-amber-300 border border-amber-900/40 flex items-center gap-1.5 text-xs font-cinzel font-bold transition shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Voltar
        </button>

        <span className="text-[10px] font-mono tracking-widest text-amber-500/70 uppercase">
          PANEM • CONQUISTAS
        </span>
      </div>

      {/* Header Card */}
      <div className="bg-gradient-to-b from-[#131622] to-[#0b0d14] border border-amber-700/40 rounded-2xl p-4 mb-4 shadow-xl shadow-black/50">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center">
              <Award className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h1 className="text-base font-black font-cinzel text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-orange-400">
                Conquistas da Arena
              </h1>
              <p className="text-[11px] text-slate-400">
                Tributo: <span className="text-amber-200 font-semibold">{stats.name || 'Tributo'}</span> •{' '}
                <span className="text-emerald-400 font-mono font-bold">{stats.wins} vitórias</span>
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-sm font-black font-mono text-amber-300">
              {unlockedCount}/{totalCount}
            </span>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider">Desbloqueadas</p>
          </div>
        </div>

        {/* Overall Progress */}
        <div className="w-full h-2 bg-[#07080c] rounded-full overflow-hidden border border-slate-800/80 mt-2">
          <div
            className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400 transition-all duration-500"
            style={{ width: `${overallPercent}%` }}
          />
        </div>
      </div>

      {/* Achievements List */}
      <div className="flex flex-col gap-2.5 overflow-y-auto pb-4">
        {achievements.map((achievement) => {
          const style = TIER_STYLES[achievement.tier]
          const isUnlocked = achievement.unlocked

          return (
            <div
              key={achievement.id}
              className={`rounded-2xl p-3.5 border transition shadow-lg ${
                isUnlocked
                  ? `bg-gradient-to-r from-[#121521] to-[#0c0e17] ${style.border} ${style.glow}`
                  : 'bg-[#0b0d14]/80 border-slate-800/80 opacity-85'
              }`}
            >
              <div className="flex items-start gap-3">
                {/* Badge / Icon */}
                <div
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 text-2xl ${
                    isUnlocked
                      ? `bg-gradient-to-br ${style.iconBg}`
                      : 'bg-[#08090e] border-slate-800 grayscale opacity-60'
                  }`}
                >
                  {isUnlocked ? achievement.badge : <Lock className="w-5 h-5 text-slate-500" />}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h2
                      className={`text-sm font-bold font-cinzel truncate ${
                        isUnlocked ? 'text-amber-100' : 'text-slate-300'
                      }`}
                    >
                      {achievement.title}
                    </h2>

                    {isUnlocked ? (
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950/70 border border-emerald-700/60 text-emerald-300 shrink-0`}
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        Obtida
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#07080c] border border-slate-800 text-slate-400 shrink-0">
                        <Trophy className="w-2.5 h-2.5 text-amber-500/60" />
                        {achievement.targetWins} {achievement.targetWins === 1 ? 'vitória' : 'vitórias'}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                    {achievement.description}
                  </p>

                  {/* Progress Bar */}
                  <div className="mt-2.5 flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-[#07080c] rounded-full overflow-hidden border border-slate-800/80">
                      <div
                        className={`h-full transition-all duration-500 ${
                          isUnlocked
                            ? `bg-gradient-to-r ${style.progressBar}`
                            : 'bg-slate-600'
                        }`}
                        style={{ width: `${achievement.percent}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 shrink-0">
                      {achievement.progress}/{achievement.targetWins}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
