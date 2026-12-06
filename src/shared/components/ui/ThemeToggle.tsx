import { MoonIcon, SunIcon } from '@/shared/components/icons'
import { useI18n } from '@/shared/hooks/useI18n'
import { useTheme } from '@/shared/hooks/useTheme'
import { IconButton } from './IconButton'

/** Icon button that flips light/dark. Its name always says what a press will do. */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme()
  const { t } = useI18n()
  const isDark = theme === 'dark'
  return (
    <IconButton
      label={isDark ? t.a11y.switchToLight : t.a11y.switchToDark}
      variant="outline"
      onClick={toggleTheme}
      className={className}
    >
      {isDark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
    </IconButton>
  )
}
