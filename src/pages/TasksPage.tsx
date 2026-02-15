import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSession } from '../services/auth'
import { localStorageAdapter } from '../services/storage'
import { seedDefaultTasks } from '../data/defaultTasks'
import type { Task } from '../types'
import { LifeArea } from '../types'

const ENERGY_LEVELS = ['low', 'medium', 'high'] as const
const FREQUENCIES = ['daily', 'weekly', 'monthly', 'onetime', 'custom'] as const
const LIFE_AREAS = Object.values(LifeArea)

function getMonthDays(year: number, month: number): (number | null)[] {
  const first = new Date(year, month, 1)
  const last = new Date(year, month + 1, 0)
  const startPad = first.getDay()
  const daysInMonth = last.getDate()
  const arr: (number | null)[] = []
  for (let i = 0; i < startPad; i++) arr.push(null)
  for (let d = 1; d <= daysInMonth; d++) arr.push(d)
  return arr
}

function toDateKey(year: number, month: number, day: number): string {
  const m = String(month + 1).padStart(2, '0')
  const d = String(day).padStart(2, '0')
  return `${year}-${m}-${d}`
}

export default function TasksPage() {
  const navigate = useNavigate()
  const [tasks, setTasks] = useState<Task[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [titleError, setTitleError] = useState('')
  const [category, setCategory] = useState<string>(LIFE_AREAS[0])
  const [energy, setEnergy] = useState<string>('medium')
  const [frequency, setFrequency] = useState<string>('daily')
  const [customDates, setCustomDates] = useState<string[]>([])
  const [calendarMonth, setCalendarMonth] = useState(() => ({
    year: new Date().getFullYear(),
    month: new Date().getMonth(),
  }))
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [groupBy, setGroupBy] = useState<'category' | 'energy'>('category')

  useEffect(() => {
    const user = getSession()
    if (!user) {
      navigate('/login', { replace: true })
      return
    }
    const stored = localStorageAdapter.getTasks(user.id)
    if (stored.length === 0) {
      const seeded = seedDefaultTasks()
      localStorageAdapter.saveTasks(user.id, seeded)
      setTasks(seeded)
    } else {
      setTasks(stored)
    }
  }, [navigate])

  const openModal = useCallback((task?: Task) => {
    if (task) {
      setEditingTask(task)
      setTitle(task.title)
      setCategory(task.category)
      setEnergy(task.energy)
      setFrequency(task.frequency)
      setCustomDates(task.customRecurrenceDates ?? [])
    } else {
      setEditingTask(null)
      setTitle('')
      setCategory(LIFE_AREAS[0])
      setEnergy('medium')
      setFrequency('daily')
      setCustomDates([])
    }
    setTitleError('')
    setCalendarMonth({ year: new Date().getFullYear(), month: new Date().getMonth() })
    setModalOpen(true)
  }, [])

  const closeModal = useCallback(() => {
    setModalOpen(false)
    setEditingTask(null)
  }, [])

  useEffect(() => {
    if (!modalOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [modalOpen, closeModal])

  const handleSubmitTask = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) {
      setTitleError('Please enter a task title.')
      return
    }
    setTitleError('')
    if (editingTask) {
      const updated: Task = {
        ...editingTask,
        title: trimmed,
        category: category as Task['category'],
        energy: energy as Task['energy'],
        frequency: frequency as Task['frequency'],
        ...(frequency === 'custom' && customDates.length > 0
          ? { customRecurrenceDates: [...customDates] }
          : { customRecurrenceDates: undefined }),
      }
      const next = tasks.map((t) => (t.id === updated.id ? updated : t))
      setTasks(next)
      if (user) localStorageAdapter.saveTasks(user.id, next)
    } else {
      const newTask: Task = {
        id: crypto.randomUUID(),
        title: trimmed,
        category: category as Task['category'],
        energy: energy as Task['energy'],
        frequency: frequency as Task['frequency'],
        ...(frequency === 'custom' && customDates.length > 0
          ? { customRecurrenceDates: [...customDates] }
          : {}),
      }
      const next = [...tasks, newTask]
      setTasks(next)
      if (user) localStorageAdapter.saveTasks(user.id, next)
    }
    closeModal()
  }

  const toggleCustomDate = (dateKey: string) => {
    setCustomDates((prev) =>
      prev.includes(dateKey) ? prev.filter((d) => d !== dateKey) : [...prev, dateKey].sort()
    )
  }

  const handleRemove = (id: string) => {
    const next = tasks.filter((t) => t.id !== id)
    setTasks(next)
    if (user) localStorageAdapter.saveTasks(user.id, next)
  }

  const user = getSession()
  if (!user) return null

  const filteredTasks =
    categoryFilter === 'all'
      ? tasks
      : tasks.filter((t) => t.category === categoryFilter)

  const groupedTasks: { key: string; label: string; tasks: Task[] }[] =
    groupBy === 'category'
      ? LIFE_AREAS.map((area) => ({
          key: area,
          label: area.charAt(0).toUpperCase() + area.slice(1),
          tasks: filteredTasks.filter((t) => t.category === area),
        })).filter((g) => g.tasks.length > 0)
      : (['low', 'medium', 'high'] as const).map((level) => ({
          key: level,
          label: level.charAt(0).toUpperCase() + level.slice(1) + ' energy',
          tasks: filteredTasks.filter((t) => t.energy === level),
        })).filter((g) => g.tasks.length > 0)

  const monthDays = getMonthDays(calendarMonth.year, calendarMonth.month)
  const monthLabel = new Date(calendarMonth.year, calendarMonth.month).toLocaleString('default', {
    month: 'long',
    year: 'numeric',
  })

  return (
    <div style={styles.container}>
      <div style={styles.toolbar}>
        <label style={styles.filterLabel}>Filter by category</label>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          style={styles.filterSelect}
        >
          <option value="all">All</option>
          {LIFE_AREAS.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>

        <label style={styles.filterLabel}>Display by</label>
        <div style={styles.groupByRow}>
          <button
            type="button"
            onClick={() => setGroupBy('category')}
            style={groupBy === 'category' ? styles.groupByBtnActive : styles.groupByBtn}
          >
            Category
          </button>
          <button
            type="button"
            onClick={() => setGroupBy('energy')}
            style={groupBy === 'energy' ? styles.groupByBtnActive : styles.groupByBtn}
          >
            Energy
          </button>
        </div>
      </div>

      {groupedTasks.length === 0 ? (
        <p style={styles.empty}>
          {tasks.length === 0
            ? 'No tasks yet. Tap the button below to add one.'
            : 'No tasks in this category.'}
        </p>
      ) : (
        groupedTasks.map((group) => (
          <section key={group.key} style={styles.groupSection}>
            <h3 style={styles.groupHeading}>{group.label}</h3>
            <ul style={styles.list}>
              {group.tasks.map((task) => (
                <li key={task.id} style={styles.item}>
                  <span style={styles.itemTitle}>{task.title}</span>
                  <span style={styles.itemMeta}>
                    {task.category} · {task.energy} · {task.frequency === 'onetime' ? 'One-time' : task.frequency}
                    {task.frequency === 'custom' && task.customRecurrenceDates?.length
                      ? ` (${task.customRecurrenceDates.length} dates)`
                      : ''}
                  </span>
                  <div style={styles.itemActions}>
                    <button
                      type="button"
                      onClick={() => openModal(task)}
                      style={styles.editBtn}
                      aria-label="Edit task"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemove(task.id)}
                      style={styles.removeBtn}
                      aria-label="Remove task"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}

      <button
        type="button"
        onClick={() => openModal()}
        style={styles.fab}
        aria-label="Add task"
      >
        Add task
      </button>

      {modalOpen && (
        <div
          style={styles.overlay}
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-task-title"
        >
          <div
            style={styles.modal}
            onClick={(e) => e.stopPropagation()}
            role="document"
          >
            <div style={styles.modalHeader}>
              <h2 id="add-task-title" style={styles.modalTitle}>
                {editingTask ? 'Edit task' : 'Add task'}
              </h2>
              <button
                type="button"
                onClick={closeModal}
                style={styles.modalClose}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmitTask} style={styles.form}>
              <label style={styles.label}>
                Task title <span style={styles.required}>*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Morning walk"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value)
                  setTitleError('')
                }}
                style={styles.input}
                autoFocus
              />
              {titleError ? <p style={styles.error}>{titleError}</p> : null}

              <label style={styles.label}>Category</label>
              <div style={styles.optionGrid}>
                {LIFE_AREAS.map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setCategory(area)}
                    style={category === area ? styles.optionBtnActive : styles.optionBtn}
                  >
                    {area}
                  </button>
                ))}
              </div>

              <label style={styles.label}>Energy</label>
              <div style={styles.optionRow}>
                {ENERGY_LEVELS.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setEnergy(l)}
                    style={energy === l ? styles.optionBtnActive : styles.optionBtn}
                  >
                    {l}
                  </button>
                ))}
              </div>

              <label style={styles.label}>Recurrence</label>
              <div style={styles.optionGrid}>
                {FREQUENCIES.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFrequency(f)}
                    style={frequency === f ? styles.optionBtnActive : styles.optionBtn}
                  >
                    {f === 'custom' ? 'Custom' : f === 'onetime' ? 'One-time' : f}
                  </button>
                ))}
              </div>

              {frequency === 'custom' && (
                <div style={styles.calendarSection}>
                  <p style={styles.calendarHint}>
                    Tap dates to select or deselect. Selected: {customDates.length}
                  </p>
                  <div style={styles.calendarNav}>
                    <button
                      type="button"
                      onClick={() =>
                        setCalendarMonth((prev) =>
                          prev.month === 0
                            ? { year: prev.year - 1, month: 11 }
                            : { year: prev.year, month: prev.month - 1 }
                        )
                      }
                      style={styles.calendarNavBtn}
                      aria-label="Previous month"
                    >
                      ‹
                    </button>
                    <span style={styles.calendarMonthLabel}>{monthLabel}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setCalendarMonth((prev) =>
                          prev.month === 11
                            ? { year: prev.year + 1, month: 0 }
                            : { year: prev.year, month: prev.month + 1 }
                        )
                      }
                      style={styles.calendarNavBtn}
                      aria-label="Next month"
                    >
                      ›
                    </button>
                  </div>
                  <div style={styles.calendarWeekdays}>
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                      <span key={d} style={styles.weekday}>
                        {d}
                      </span>
                    ))}
                  </div>
                  <div style={styles.calendarGrid}>
                    {monthDays.map((day, i) => {
                      if (day === null) return <div key={`e-${i}`} style={styles.calendarCell} />
                      const dateKey = toDateKey(calendarMonth.year, calendarMonth.month, day)
                      const selected = customDates.includes(dateKey)
                      return (
                        <button
                          key={dateKey}
                          type="button"
                          onClick={() => toggleCustomDate(dateKey)}
                          style={{
                            ...styles.calendarCell,
                            ...styles.calendarDay,
                            ...(selected ? styles.calendarDaySelected : {}),
                          }}
                        >
                          {day}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              <div style={styles.formActions}>
                <button type="button" onClick={closeModal} style={styles.cancelBtn}>
                  Cancel
                </button>
                <button type="submit" style={styles.submitBtn}>
                  {editingTask ? 'Save changes' : 'Add task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    paddingBottom: 88,
    boxSizing: 'border-box',
  },
  toolbar: {
    marginBottom: 16,
  },
  filterLabel: {
    display: 'block',
    fontSize: 13,
    fontWeight: 500,
    color: '#6b7b6b',
    marginBottom: 6,
  },
  filterSelect: {
    width: '100%',
    padding: '12px 14px',
    fontSize: 16,
    border: '1px solid #c5d0c5',
    borderRadius: 10,
    background: '#fff',
    minHeight: 48,
  },
  groupByRow: {
    display: 'flex',
    gap: 8,
    marginTop: 12,
  },
  groupByBtn: {
    flex: 1,
    minHeight: 48,
    padding: '12px 16px',
    fontSize: 15,
    color: '#6b7b6b',
    background: '#fff',
    border: '1px solid #c5d0c5',
    borderRadius: 10,
    cursor: 'pointer',
  },
  groupByBtnActive: {
    flex: 1,
    minHeight: 48,
    padding: '12px 16px',
    fontSize: 15,
    fontWeight: 600,
    color: '#fff',
    background: '#4a7c59',
    border: '1px solid #4a7c59',
    borderRadius: 10,
    cursor: 'pointer',
  },
  groupSection: {
    marginBottom: 24,
  },
  groupHeading: {
    margin: '0 0 10px',
    fontSize: 15,
    fontWeight: 600,
    color: '#2d3a2d',
    paddingLeft: 4,
  },
  list: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
  },
  item: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    background: '#fff',
    borderRadius: 10,
    marginBottom: 10,
    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
  },
  itemTitle: {
    flex: '1 1 100%',
    fontWeight: 500,
    fontSize: 16,
    color: '#2d3a2d',
  },
  itemMeta: {
    flex: '1 1 100%',
    fontSize: 13,
    color: '#6b7b6b',
  },
  itemActions: {
    flex: '1 1 100%',
    display: 'flex',
    gap: 8,
    marginTop: 4,
  },
  editBtn: {
    minHeight: 40,
    padding: '8px 14px',
    fontSize: 14,
    color: '#4a7c59',
    background: 'transparent',
    border: '1px solid #4a7c59',
    borderRadius: 8,
    cursor: 'pointer',
  },
  removeBtn: {
    minHeight: 40,
    padding: '8px 14px',
    fontSize: 14,
    color: '#6b7b6b',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
  },
  empty: {
    color: '#6b7b6b',
    fontSize: 15,
    marginTop: 8,
  },
  fab: {
    position: 'fixed',
    bottom: 'max(20px, env(safe-area-inset-bottom))',
    left: '50%',
    transform: 'translateX(-50%)',
    width: 'calc(100% - 32px)',
    maxWidth: 448,
    minHeight: 52,
    padding: '14px 24px',
    fontSize: 16,
    fontWeight: 600,
    color: '#fff',
    background: '#4a7c59',
    border: 'none',
    borderRadius: 14,
    cursor: 'pointer',
    boxShadow: '0 4px 14px rgba(74, 124, 89, 0.35)',
  },
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.4)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: 20,
    boxSizing: 'border-box',
  },
  modal: {
    background: '#fff',
    borderRadius: 20,
    width: '100%',
    maxWidth: 440,
    maxHeight: '85dvh',
    overflowY: 'auto',
    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
    padding: '20px max(20px, env(safe-area-inset-right)) max(20px, env(safe-area-inset-bottom)) max(20px, env(safe-area-inset-left))',
  },
  modalHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  modalTitle: {
    margin: 0,
    fontSize: 20,
    fontWeight: 600,
    color: '#2d3a2d',
  },
  modalClose: {
    width: 44,
    height: 44,
    padding: 0,
    fontSize: 28,
    lineHeight: 1,
    color: '#6b7b6b',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: 500,
    color: '#2d3a2d',
  },
  required: {
    color: '#8b6914',
  },
  input: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '14px 16px',
    fontSize: 16,
    border: '1px solid #c5d0c5',
    borderRadius: 10,
    outline: 'none',
    minHeight: 48,
  },
  optionRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionBtn: {
    minHeight: 44,
    padding: '10px 14px',
    fontSize: 14,
    color: '#6b7b6b',
    background: '#fff',
    border: '1px solid #c5d0c5',
    borderRadius: 10,
    cursor: 'pointer',
  },
  optionBtnActive: {
    minHeight: 44,
    padding: '10px 14px',
    fontSize: 14,
    fontWeight: 600,
    color: '#fff',
    background: '#4a7c59',
    border: '1px solid #4a7c59',
    borderRadius: 10,
    cursor: 'pointer',
  },
  error: {
    margin: 0,
    fontSize: 13,
    color: '#8b6914',
    background: '#faf6e8',
    padding: '10px 12px',
    borderRadius: 8,
  },
  calendarSection: {
    marginTop: 8,
    padding: 16,
    background: '#f8faf8',
    borderRadius: 12,
  },
  calendarHint: {
    margin: '0 0 12px',
    fontSize: 13,
    color: '#6b7b6b',
  },
  calendarNav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  calendarNavBtn: {
    minWidth: 44,
    minHeight: 44,
    padding: 0,
    fontSize: 20,
    color: '#4a7c59',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
  },
  calendarMonthLabel: {
    fontSize: 15,
    fontWeight: 600,
    color: '#2d3a2d',
  },
  calendarWeekdays: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: 4,
    marginBottom: 6,
  },
  weekday: {
    fontSize: 11,
    fontWeight: 500,
    color: '#6b7b6b',
    textAlign: 'center',
  },
  calendarGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: 4,
  },
  calendarCell: {
    aspectRatio: '1',
    minHeight: 36,
  },
  calendarDay: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 14,
    color: '#2d3a2d',
    background: '#fff',
    border: '1px solid #e0e8e0',
    borderRadius: 8,
    cursor: 'pointer',
    padding: 0,
  },
  calendarDaySelected: {
    background: '#4a7c59',
    color: '#fff',
    borderColor: '#4a7c59',
  },
  formActions: {
    display: 'flex',
    gap: 12,
    marginTop: 8,
  },
  cancelBtn: {
    flex: 1,
    minHeight: 48,
    padding: '14px 20px',
    fontSize: 16,
    color: '#6b7b6b',
    background: '#f0f4f0',
    border: 'none',
    borderRadius: 10,
    cursor: 'pointer',
  },
  submitBtn: {
    flex: 1,
    minHeight: 48,
    padding: '14px 20px',
    fontSize: 16,
    fontWeight: 600,
    color: '#fff',
    background: '#4a7c59',
    border: 'none',
    borderRadius: 10,
    cursor: 'pointer',
  },
}
