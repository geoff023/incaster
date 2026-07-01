import { Languages } from 'lucide-react'
import { useGame } from '../../engine/GameProvider.jsx'
import { LANGUAGE_LABEL } from '../../i18n.js'

// Toggles between English and 中文. The label shows the language you'll switch TO.
export default function LanguageToggle({ size = 'sm' }) {
  const { language, toggleLanguage } = useGame()
  const next = language === 'zh' ? 'en' : 'zh'
  const pad = size === 'lg' ? 'px-4 py-3 text-base' : 'px-3 py-2 text-sm'
  return (
    <button
      onClick={toggleLanguage}
      className={`btn inline-flex items-center gap-2 rounded-lg ${pad}`}
      title="Switch language · 切换语言"
    >
      <Languages size={15} /> {LANGUAGE_LABEL[next]}
    </button>
  )
}
