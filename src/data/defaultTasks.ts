import type { Task } from '../types'

/**
 * Preloaded default tasks from specification (Section 5.2).
 * Seeded once per user when they have no tasks.
 */
export const DEFAULT_TASKS: Omit<Task, 'id'>[] = [
  { title: 'Wipe kitchen counter', category: 'home', energy: 'low', frequency: 'daily' },
  { title: 'Do laundry', category: 'home', energy: 'medium', frequency: 'weekly' },
  { title: 'Deep clean bathroom', category: 'home', energy: 'high', frequency: 'weekly' },
  { title: 'Change bedsheets', category: 'home', energy: 'medium', frequency: 'weekly' },
  { title: 'Clean 20 gallery photos', category: 'digital', energy: 'low', frequency: 'weekly' },
  { title: 'Unsubscribe from 5 emails', category: 'digital', energy: 'low', frequency: 'weekly' },
  { title: 'Organize downloads folder', category: 'digital', energy: 'medium', frequency: 'monthly' },
  { title: 'Backup files', category: 'digital', energy: 'medium', frequency: 'monthly' },
  { title: 'Update passwords', category: 'digital', energy: 'high', frequency: 'monthly' },
  { title: '10 min stretch', category: 'health', energy: 'low', frequency: 'daily' },
  { title: '20 min walk', category: 'health', energy: 'medium', frequency: 'daily' },
  { title: 'Strength workout', category: 'health', energy: 'high', frequency: 'weekly' },
  { title: 'Meal prep for week', category: 'health', energy: 'high', frequency: 'weekly' },
  { title: 'Review expenses', category: 'finance', energy: 'low', frequency: 'weekly' },
  { title: 'Update budget sheet', category: 'finance', energy: 'medium', frequency: 'monthly' },
  { title: 'Cancel unused subscription', category: 'finance', energy: 'low', frequency: 'monthly' },
  { title: 'Call family', category: 'relationships', energy: 'low', frequency: 'weekly' },
  { title: 'Plan friend meetup', category: 'relationships', energy: 'medium', frequency: 'monthly' },
  { title: 'Write gratitude message', category: 'relationships', energy: 'low', frequency: 'weekly' },
  { title: 'Journal 5 mins', category: 'self', energy: 'low', frequency: 'daily' },
  { title: 'Read 10 pages', category: 'self', energy: 'low', frequency: 'daily' },
  { title: 'Long-form reflection', category: 'self', energy: 'medium', frequency: 'weekly' },
]

export function seedDefaultTasks(): Task[] {
  return DEFAULT_TASKS.map((t) => ({
    ...t,
    id: crypto.randomUUID(),
  }))
}
