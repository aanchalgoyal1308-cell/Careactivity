/**
 * Core domain types for Careactivity.
 * Reusable across the app with strict typing.
 */

export type EnergyLevel = 'low' | 'medium' | 'high'

export const LifeArea = {
  Health: 'health',
  Home: 'home',
  Career: 'career',
  Digital: 'digital',
  Finance: 'finance',
  Relationships: 'relationships',
  Self: 'self',
} as const

export type LifeArea = (typeof LifeArea)[keyof typeof LifeArea]

export type TaskFrequency = 'daily' | 'weekly' | 'monthly' | 'onetime' | 'custom'

export interface Task {
  id: string
  title: string
  category: LifeArea
  energy: EnergyLevel
  frequency: TaskFrequency
  /** When frequency is 'custom', selected recurrence dates (YYYY-MM-DD). */
  customRecurrenceDates?: string[]
  lastCompleted?: string
  emotionalImpactScore?: number
}

export interface User {
  id: string
  /** Email (optional when using phone + OTP login) */
  email?: string
  /** Phone number (e.g. E.164) for OTP login */
  phone?: string
  createdAt: string
  selectedLifeAreas?: LifeArea[]
  balanceRatings?: Partial<Record<LifeArea, number>>
}

/**
 * Emotional feedback after task completion (Section 11).
 * Used to adjust emotionalImpactScore and weight future suggestions.
 */
export type EmotionalFeedback = 'positive' | 'neutral' | 'draining'

/**
 * Daily energy log (Section 6.1).
 * User logs mood, energy, and optional sleep quality.
 */
export interface EnergyLog {
  dateKey: string
  mood: number
  energy: EnergyLevel
  sleepQuality?: number
}
