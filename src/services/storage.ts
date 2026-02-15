/**
 * Storage layer (Section 15.3).
 * Abstracted interface for LocalStorage MVP; swappable for Supabase later.
 */

import type { User } from '../types'
import type { Task } from '../types'
import type { EnergyLog } from '../types'

/** Consistent storage keys for persistence and future migration */
export const STORAGE_KEYS = {
  USER: 'careactivity_user',
  TASKS: 'careactivity_tasks',
  ENERGY_LOGS: 'careactivity_energy_logs',
} as const

export interface StorageService {
  saveUser(user: User): void
  getUser(): User | null
  /** Get tasks for a specific user. Pass userId so each user has their own task list. */
  getTasks(userId: string): Task[]
  /** Save tasks for a specific user. */
  saveTasks(userId: string, tasks: Task[]): void
  saveEnergyLogs(logs: EnergyLog[]): void
  getEnergyLogs(): EnergyLog[]
}

function tasksKey(userId: string): string {
  return `${STORAGE_KEYS.TASKS}_${userId}`
}

function safeGetItem<T>(key: string, parse: (raw: string) => T): T | null {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null
    if (raw == null) return null
    return parse(raw) as T
  } catch {
    return null
  }
}

function safeSetItem(key: string, value: string): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, value)
    }
  } catch {
    // Ignore quota / security errors in unsupported environments
  }
}

/**
 * LocalStorage adapter. Safe when storage is empty or unavailable.
 */
export const localStorageAdapter: StorageService = {
  saveUser(user: User): void {
    safeSetItem(STORAGE_KEYS.USER, JSON.stringify(user))
  },

  getUser(): User | null {
    const parsed = safeGetItem(STORAGE_KEYS.USER, (raw) => JSON.parse(raw) as User)
    if (parsed == null) return null
    if (typeof parsed.id !== 'string') return null
    if (typeof parsed.email !== 'string' && typeof parsed.phone !== 'string') return null
    return parsed
  },

  saveTasks(userId: string, tasks: Task[]): void {
    safeSetItem(tasksKey(userId), JSON.stringify(tasks))
  },

  getTasks(userId: string): Task[] {
    const parsed = safeGetItem(tasksKey(userId), (raw) => JSON.parse(raw))
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (t): t is Task =>
        t != null &&
        typeof t === 'object' &&
        typeof t.id === 'string' &&
        typeof t.title === 'string' &&
        typeof t.category === 'string' &&
        typeof t.energy === 'string' &&
        typeof t.frequency === 'string'
    )
  },

  saveEnergyLogs(logs: EnergyLog[]): void {
    safeSetItem(STORAGE_KEYS.ENERGY_LOGS, JSON.stringify(logs))
  },

  getEnergyLogs(): EnergyLog[] {
    const parsed = safeGetItem(STORAGE_KEYS.ENERGY_LOGS, (raw) => JSON.parse(raw))
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (l): l is EnergyLog =>
        l != null &&
        typeof l === 'object' &&
        typeof l.dateKey === 'string' &&
        typeof l.mood === 'number' &&
        (l.energy === 'low' || l.energy === 'medium' || l.energy === 'high')
    )
  },
}
