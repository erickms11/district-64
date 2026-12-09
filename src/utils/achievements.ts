import type { PlayerStats } from './stats'

export type AchievementTier = 'bronze' | 'silver' | 'gold' | 'crimson' | 'legendary'

export interface AchievementDefinition {
  id: string
  title: string
  description: string
  targetWins: number
  tier: AchievementTier
  badge: string
}

export interface AchievementStatus extends AchievementDefinition {
  unlocked: boolean
  progress: number
  percent: number
}

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'wins_1',
    title: 'Sobrevivente do Banho de Sangue',
    description: 'Você sobreviveu ao primeiro combate na arena.',
    targetWins: 1,
    tier: 'bronze',
    badge: '🗡️'
  },
  {
    id: 'wins_5',
    title: 'Favorito dos Patrocinadores',
    description: 'A Capital começou a notar suas jogadas.',
    targetWins: 5,
    tier: 'silver',
    badge: '🎁'
  },
  {
    id: 'wins_30',
    title: 'Estrategista Carreira',
    description: 'Poucos tributos resistem à sua leitura do tabuleiro.',
    targetWins: 30,
    tier: 'gold',
    badge: '⚔️'
  },
  {
    id: 'wins_50',
    title: 'O Tordo em Chamas',
    description: 'Um símbolo de resistência e domínio absoluto nos 64 distritos.',
    targetWins: 50,
    tier: 'crimson',
    badge: '🔥'
  },
  {
    id: 'wins_100',
    title: 'Lenda do Massacre Quaternário',
    description: 'Cem batalhas vencidas. Nem a Capital ousa desafiá-lo.',
    targetWins: 100,
    tier: 'legendary',
    badge: '👑'
  }
]

/**
 * Retorna todas as conquistas com seu estado atual de desbloqueio e progresso.
 */
export function getAchievementsWithProgress(stats: PlayerStats): AchievementStatus[] {
  const wins = Math.max(0, stats.wins || 0)

  return ACHIEVEMENTS.map((achievement) => {
    const progress = Math.min(wins, achievement.targetWins)
    const unlocked = wins >= achievement.targetWins
    const percent = Math.min(100, Math.round((progress / achievement.targetWins) * 100))

    return {
      ...achievement,
      unlocked,
      progress,
      percent
    }
  })
}

export function getUnlockedAchievementsCount(stats: PlayerStats): number {
  const wins = Math.max(0, stats.wins || 0)
  return ACHIEVEMENTS.filter((a) => wins >= a.targetWins).length
}

/**
 * Retorna a conquista recém-desbloqueada quando o número de vitórias cruza um marco.
 */
export function getNewlyUnlockedAchievement(
  previousWins: number,
  newWins: number
): AchievementDefinition | null {
  if (newWins <= previousWins) return null
  return (
    ACHIEVEMENTS.find(
      (a) => previousWins < a.targetWins && newWins >= a.targetWins
    ) ?? null
  )
}
