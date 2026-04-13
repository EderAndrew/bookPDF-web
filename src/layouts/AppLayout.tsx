import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  Bot,
  LayoutDashboard,
  FileText,
  FolderOpen,
  MessageSquare,
  Users,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
  Monitor,
} from 'lucide-react'
import { Button } from '@shared/components/ui/button'
import { Avatar, AvatarFallback } from '@shared/components/ui/avatar'
import { Separator } from '@shared/components/ui/separator'
import { cn } from '@shared/utils/cn'
import { useAppDispatch, useAppSelector } from '@/app/store'
import { clearCredentials } from '@features/auth/store/authSlice'
import { useTheme } from '@shared/hooks/useTheme'
import queryClient from '@shared/services/queryClient'

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/documents', label: 'Documents', icon: FileText },
  { to: '/categories', label: 'Categories', icon: FolderOpen },
  { to: '/chat', label: 'Chat', icon: MessageSquare },
]

const adminNavItems = [{ to: '/users', label: 'Users', icon: Users }]

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const user = useAppSelector((state) => state.auth.user)
  const { theme, changeTheme } = useTheme()

  const handleLogout = () => {
    dispatch(clearCredentials())
    queryClient.clear()
    navigate('/login', { replace: true })
  }

  const themeIcons = { light: Sun, dark: Moon, system: Monitor }
  const nextTheme = theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light'
  const ThemeIcon = themeIcons[theme]

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((w) => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : user?.email?.slice(0, 2).toUpperCase() ?? 'U'

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <aside
        className={cn(
          'flex flex-col border-r bg-sidebar transition-all duration-200',
          sidebarOpen ? 'w-60' : 'w-16',
        )}
      >
        {/* Logo */}
        <div className="flex h-14 items-center border-b px-3 gap-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary">
            <Bot className="h-5 w-5 text-primary-foreground" />
          </div>
          {sidebarOpen && <span className="font-semibold truncate">ChatBook</span>}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto p-2 space-y-1">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                )
              }
            >
              <Icon className="h-5 w-5 shrink-0" />
              {sidebarOpen && <span className="truncate">{label}</span>}
            </NavLink>
          ))}

          {user?.role === 'admin' &&
            adminNavItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                  )
                }
              >
                <Icon className="h-5 w-5 shrink-0" />
                {sidebarOpen && <span className="truncate">{label}</span>}
              </NavLink>
            ))}
        </nav>

        <Separator />

        {/* Footer */}
        <div className="p-2 space-y-1">
          <Button
            variant="ghost"
            size={sidebarOpen ? 'default' : 'icon'}
            className="w-full justify-start"
            onClick={() => changeTheme(nextTheme)}
            title={`Switch to ${nextTheme} mode`}
          >
            <ThemeIcon className="h-5 w-5 shrink-0" />
            {sidebarOpen && <span className="ml-1 text-sm">Toggle theme</span>}
          </Button>

          <Button
            variant="ghost"
            size={sidebarOpen ? 'default' : 'icon'}
            className="w-full justify-start text-destructive hover:text-destructive"
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5 shrink-0" />
            {sidebarOpen && <span className="ml-1 text-sm">Log out</span>}
          </Button>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Topbar */}
        <header className="flex h-14 items-center border-b px-4 gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen((v) => !v)}
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>

          <div className="flex-1" />

          <Avatar className="h-8 w-8">
            <AvatarFallback className="text-xs">{initials}</AvatarFallback>
          </Avatar>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
