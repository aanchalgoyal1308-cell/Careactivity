/**
 * Mock auth for phone + OTP (MVP).
 * Replace with real OTP provider (e.g. Twilio, Firebase) later.
 */

import { localStorageAdapter } from './storage'
import type { User } from '../types'

const PENDING_OTP_KEY = 'careactivity_pending_otp'
const OTP_TTL_MS = 5 * 60 * 1000 // 5 minutes

interface PendingOtp {
  phone: string
  otp: string
  expiresAt: number
}

function getPendingOtp(): PendingOtp | null {
  try {
    const raw = sessionStorage.getItem(PENDING_OTP_KEY)
    if (!raw) return null
    const data = JSON.parse(raw) as PendingOtp
    if (Date.now() > data.expiresAt) {
      sessionStorage.removeItem(PENDING_OTP_KEY)
      return null
    }
    return data
  } catch {
    return null
  }
}

function setPendingOtp(phone: string, otp: string): void {
  sessionStorage.setItem(
    PENDING_OTP_KEY,
    JSON.stringify({
      phone,
      otp,
      expiresAt: Date.now() + OTP_TTL_MS,
    })
  )
}

function clearPendingOtp(): void {
  sessionStorage.removeItem(PENDING_OTP_KEY)
}

/** Generate a 6-digit OTP (mock). */
export function generateOtp(): string {
  return String(Math.floor(100000 + Math.random() * 900000))
}

/**
 * "Send" OTP to the given phone (mock: store locally and return the OTP for demo).
 * In production, call your backend/SMS provider here.
 */
export function sendOtp(phone: string): { success: boolean; demoOtp?: string } {
  const normalized = phone.replace(/\D/g, '')
  if (normalized.length < 10) {
    return { success: false }
  }
  const otp = generateOtp()
  setPendingOtp(phone, otp)
  return { success: true, demoOtp: otp }
}

/**
 * Verify OTP and log the user in. Creates or reuses user by phone.
 */
export function verifyOtp(phone: string, otp: string): { success: boolean; user?: User } {
  const pending = getPendingOtp()
  if (!pending || pending.phone !== phone || pending.otp !== otp) {
    return { success: false }
  }
  clearPendingOtp()

  const existing = localStorageAdapter.getUser()
  if (existing?.phone === phone) {
    return { success: true, user: existing }
  }

  const user: User = {
    id: crypto.randomUUID(),
    phone,
    createdAt: new Date().toISOString(),
  }
  localStorageAdapter.saveUser(user)
  return { success: true, user }
}

export function getSession(): User | null {
  return localStorageAdapter.getUser()
}

export function logout(): void {
  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem('careactivity_user')
  }
}