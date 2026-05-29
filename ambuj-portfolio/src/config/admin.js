const fallbackAdminEmail = '202518021@dau.ac.in'

export const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || fallbackAdminEmail

export function isAdminUser(user) {
  return Boolean(user?.email && user.email.toLowerCase() === adminEmail.toLowerCase())
}
