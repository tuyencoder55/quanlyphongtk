import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore'
import { 
  LayoutDashboard,
  CalendarDays, 
  Users, 
  Clock,
  LogOut, 
  User, 
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Shield,
  ShieldCheck,
  Layers,
  KeyRound,
  UtensilsCrossed,
  Sun,
  Moon
} from 'lucide-react'
import toast from 'react-hot-toast'
import lapthinhLogo from '@/assets/logo/lapthinh.png'
import SelfChangePasswordModal from '@/features/users/SelfChangePasswordModal'
import SupabaseStorageWidget from './SupabaseStorageWidget'

export default function Layout({ children }) {
  const { user, profile, signOut } = useAuthStore()
  const location = useLocation()
  const navigate = useNavigate()

  // Thu nhỏ / mở rộng sidebar (rất hữu ích khi xem bảng chấm công nhiều cột)
  const [collapsed, setCollapsed] = useState(false)
  // Mở menu trên thiết bị di động
  const [mobileOpen, setMobileOpen] = useState(false)
  // Modal đổi mật khẩu cá nhân
  const [changePasswordOpen, setChangePasswordOpen] = useState(false)
  // Chuyển đổi chế độ Sáng / Tối (lưu vào localStorage)
  const [isDark, setIsDark] = useState(() => {
    if (typeof document === 'undefined') return true
    return document.documentElement.classList.contains('dark')
  })

  const toggleTheme = () => {
    const nextDark = !isDark
    setIsDark(nextDark)
    document.documentElement.classList.toggle('dark', nextDark)
    try {
      localStorage.setItem('quanlyphongtk_theme', nextDark ? 'dark' : 'light')
    } catch {}
  }

  const handleSignOut = async () => {
    try {
      await signOut()
      toast.success('Đã đăng xuất')
      navigate('/login')
    } catch (err) {
      toast.error('Lỗi khi đăng xuất')
    }
  }

  const isAdmin = profile?.role === 'admin'
  const canEdit = isAdmin || profile?.can_edit
  const canDelete = isAdmin || profile?.can_delete

  const primaryNavItems = [
    {
      name: 'Trang Chủ',
      path: '/',
      icon: LayoutDashboard,
    },
    {
      name: 'Bảng Chấm Công',
      path: '/timesheet',
      icon: CalendarDays,
    },
    {
      name: 'Đề Nghị Tăng Ca',
      path: '/overtime',
      icon: Clock,
    },
    {
      name: 'Biểu Báo Cơm',
      path: '/meal-report',
      icon: UtensilsCrossed,
    },
  ]

  const adminNavItems = isAdmin
    ? [
        {
          name: 'Quản Lý Nhân Viên',
          path: '/employees',
          icon: Users,
        },
        {
          name: 'Tài Khoản & Phân Quyền',
          path: '/admin',
          icon: ShieldCheck,
        },
      ]
    : []

  const navItems = [...primaryNavItems, ...adminNavItems]

  // Xác định tiêu đề trang hiện tại
  const currentPage = navItems.find((item) => item.path === location.pathname) || {
    name: 'Tổng Quan',
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex overflow-hidden">
      {/* Backdrop cho mobile */}
      {mobileOpen && (
        <div 
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* SIDEBAR BÊN TRÁI */}
      <aside
        className={`fixed lg:static top-0 bottom-0 left-0 z-50 flex flex-col bg-card border-r border-border/70 transition-all duration-300 ease-in-out ${
          collapsed ? 'w-20' : 'w-64'
        } ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Phần Logo / Brand */}
        <div className="h-14 px-4 flex items-center justify-between border-b border-border/60">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-white border border-border/70 p-1 flex items-center justify-center shadow-sm shrink-0">
              <img
                src={lapthinhLogo}
                alt="Logo Lập Thịnh"
                className="w-full h-full object-contain"
              />
            </div>
            {!collapsed && (
              <div className="flex flex-col overflow-hidden">
                <span className="font-bold text-sm tracking-tight text-foreground truncate">
                  PHÒNG THIẾT KẾ
                </span>
                <span className="text-[11px] text-muted-foreground truncate">
                  Hệ thống Quản lý Nội bộ
                </span>
              </div>
            )}
          </div>

          {/* Nút đóng trên mobile */}
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Menu Điều Hướng */}
        <div className="flex-1 py-4 px-3 space-y-4 overflow-y-auto">
          <div className="space-y-1">
            {!collapsed && (
              <div className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/75">
                Vận Hành
              </div>
            )}

            {primaryNavItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  title={collapsed ? item.name : undefined}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-sm font-semibold'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary/70'
                  } ${collapsed ? 'justify-center px-0' : ''}`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {!collapsed && <span className="truncate">{item.name}</span>}
                </Link>
              )
            })}
          </div>

          {adminNavItems.length > 0 && (
            <div className="space-y-1 pt-2 border-t border-border/50">
              {!collapsed && (
                <div className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/75">
                  Quản Trị
                </div>
              )}

              {adminNavItems.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    title={collapsed ? item.name : undefined}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-primary text-primary-foreground shadow-sm font-semibold'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary/70'
                    } ${collapsed ? 'justify-center px-0' : ''}`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    {!collapsed && <span className="truncate">{item.name}</span>}
                  </Link>
                )
              })}
            </div>
          )}
        </div>

        {/* Chỉ số dung lượng Supabase đã dùng */}
        <div className="border-t border-border/50">
          <SupabaseStorageWidget collapsed={collapsed} />
        </div>

        {/* Nút Thu nhỏ / Mở rộng Sidebar (dành cho Desktop) */}
        <div className="hidden lg:flex px-3 py-2 border-t border-border/50 justify-end">
          <button
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? 'Mở rộng menu' : 'Thu nhỏ menu (tiện xem bảng rộng)'}
            className="w-full flex items-center justify-center gap-2 p-2 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition-colors"
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <>
                <ChevronLeft className="w-4 h-4" />
                <span className="text-xs">Thu nhỏ menu</span>
              </>
            )}
          </button>
        </div>

        {/* Thông tin User & Đăng xuất ở chân Sidebar */}
        <div className="p-3 border-t border-border/60 bg-secondary/30">
          <div className={`flex items-center gap-3 ${collapsed ? 'flex-col items-center' : ''}`}>
            {/* Avatar */}
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-500/20 to-indigo-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-semibold text-sm shrink-0">
              <User className="w-4 h-4" />
            </div>

            {/* Tên & Role */}
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-foreground truncate">
                  {profile?.full_name || user?.user_metadata?.username || user?.email?.replace('@lapthinh.com', '') || 'Người dùng'}
                </div>
                <div className="flex items-center gap-1 mt-0.5">
                  <span
                    className={`px-1.5 py-0.5 rounded text-[11px] font-semibold leading-none ${
                      isAdmin
                        ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                        : 'bg-secondary text-muted-foreground border border-border'
                    }`}
                  >
                    {isAdmin ? 'Admin' : 'Thành viên'}
                  </span>
                  {canEdit && !isAdmin && (
                    <span className="px-1.5 py-0.5 rounded text-[11px] font-semibold leading-none bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                      Sửa
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Các nút hành động: Đổi mật khẩu & Đăng xuất */}
            <div className={`flex items-center gap-1 shrink-0 ${collapsed ? 'flex-col' : ''}`}>
              <button
                onClick={() => setChangePasswordOpen(true)}
                title="Đổi mật khẩu tài khoản của bạn"
                className="p-2 rounded-lg text-muted-foreground hover:text-amber-400 hover:bg-amber-500/10 transition-colors shrink-0"
              >
                <KeyRound className="w-4 h-4" />
              </button>

              <button
                onClick={handleSignOut}
                title="Đăng xuất"
                className="p-2 rounded-lg text-muted-foreground hover:text-rose-400 hover:bg-rose-500/10 transition-colors shrink-0"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* VÙNG NỘI DUNG CHÍNH (BÊN PHẢI) */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Topbar gọn gàng */}
        <header className="h-14 border-b border-border/70 bg-background/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            {/* Nút mở menu trên mobile */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Mở menu điều hướng"
              className="lg:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-baseline gap-2.5 min-w-0">
              <h2 className="text-base font-bold text-foreground truncate">
                {currentPage.name}
              </h2>
              <span className="text-xs text-muted-foreground hidden md:inline truncate">
                • Công ty TNHH Bao Bì Lập Thịnh
              </span>
            </div>
          </div>

          {/* Khu vực thông tin ngắn & Công tắc Sáng/Tối góc phải */}
          <div className="flex items-center gap-2.5 text-xs text-muted-foreground shrink-0">
            <span className="hidden sm:inline font-medium text-foreground/80">
              {profile?.full_name || user?.user_metadata?.username || ''}
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              title={isDark ? 'Chuyển sang nền sáng (Light Mode)' : 'Chuyển sang nền tối (Dark Mode)'}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-secondary/80 hover:bg-secondary text-foreground border border-border/70 transition-colors cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden sm:inline font-medium">Nền sáng</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-blue-600" />
                  <span className="hidden sm:inline font-medium">Nền tối</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Nội dung Page (Cuộn độc lập) */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-5 bg-background">
          <div className="max-w-[1750px] mx-auto w-full">
            {children}
          </div>
        </main>
      </div>

      {/* Modal Đổi Mật Khẩu Cá Nhân cho thành viên */}
      <SelfChangePasswordModal
        isOpen={changePasswordOpen}
        onClose={() => setChangePasswordOpen(false)}
        user={user}
        profile={profile}
      />
    </div>
  )
}
