import type { FormEvent, RefObject } from 'react'
import * as m from 'motion/react-m'
import { members } from '../../../shared/data/members'
import { projectsForMember } from '../../../shared/data/selectors'
import { PRISM_DURATION, PRISM_EASE, modalSheet } from '../../../shared/prism-design/animations/presets'
import { formatNumber, type Locale } from '../../../shared/prism-design/i18n'
import styles from '../pages/ProjectsListPage.module.css'

export type ProjectDeliveryFilter = '' | 'live' | 'repo'

interface MobileProjectsFilterSheetProps {
  english: boolean
  locale: Locale
  totalCountText: string
  topTags: readonly string[]
  teamTranslations: Readonly<Record<string, { readonly name?: string }>>
  sheetQuery: string
  sheetMemberSlug: string
  sheetType: ProjectDeliveryFilter
  sheetTags: readonly string[]
  closeButtonRef: RefObject<HTMLButtonElement | null>
  onQueryChange: (value: string) => void
  onMemberSlugChange: (slug: string) => void
  onTypeChange: (value: ProjectDeliveryFilter) => void
  onToggleTag: (tag: string) => void
  onClose: () => void
  onReset: () => void
  onApply: (event: FormEvent) => void
}

export function MobileProjectsFilterSheet({
  english,
  locale,
  totalCountText,
  topTags,
  teamTranslations,
  sheetQuery,
  sheetMemberSlug,
  sheetType,
  sheetTags,
  closeButtonRef,
  onQueryChange,
  onMemberSlugChange,
  onTypeChange,
  onToggleTag,
  onClose,
  onReset,
  onApply,
}: MobileProjectsFilterSheetProps) {
  return (
    <m.div className={styles.sheetBackdrop} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: PRISM_DURATION.fast, ease: PRISM_EASE }} onClick={onClose}>
      <m.form
        id="mobile-projects-filter-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-projects-filter-title"
        variants={modalSheet}
        initial="hidden"
        animate="visible"
        className={styles.mobileSheet}
        onClick={(e) => e.stopPropagation()}
        onSubmit={onApply}
      >
        <div className={styles.sheetHeader}>
          <h2 id="mobile-projects-filter-title" className={styles.sheetTitle}>
            {english ? 'Filter Projects' : 'فیلتر پروژه ها'}
          </h2>
          <button ref={closeButtonRef} type="button" onClick={onClose} aria-label={english ? 'Close filters' : 'بستن فیلترها'} className={styles.sheetCloseBtn}>
            ×
          </button>
        </div>

        <div className={styles.sheetBody}>
          <div className={styles.sheetGroup}>
            <label htmlFor="mobile-project-search" className={styles.sheetLabel}>
              {english ? 'Keyword search' : 'جستجوی کلیدواژه'}
            </label>
            <input
              id="mobile-project-search"
              type="search"
              value={sheetQuery}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder={english ? 'Search all 32 projects…' : 'جستجو در همه ۳۲ پروژه…'}
              className={styles.sheetInput}
            />
          </div>

          <div className={styles.sheetGroup}>
            <span className={styles.sheetLabel}>{english ? 'Project type' : 'نوع پروژه'}</span>
            <div className={styles.sheetChipGrid}>
              <button type="button" aria-pressed={sheetType === ''} onClick={() => onTypeChange('')} className={styles.sheetChip}>
                {english ? 'All' : 'همه'}
              </button>
              <button type="button" aria-pressed={sheetType === 'live'} onClick={() => onTypeChange(sheetType === 'live' ? '' : 'live')} className={styles.sheetChip}>
                {english ? 'Live Apps' : 'نسخه آنلاین'}
              </button>
              <button type="button" aria-pressed={sheetType === 'repo'} onClick={() => onTypeChange(sheetType === 'repo' ? '' : 'repo')} className={styles.sheetChip}>
                {english ? 'Repositories' : 'مخازن کد'}
              </button>
            </div>
          </div>

          <div className={styles.sheetGroup}>
            <span className={styles.sheetLabel}>{english ? 'Team member' : 'عضو تیم'}</span>
            <div className={styles.sheetChipGrid}>
              <button type="button" aria-pressed={sheetMemberSlug === ''} onClick={() => onMemberSlugChange('')} className={styles.sheetChip}>
                <span>{english ? 'All members' : 'همه اعضا'}</span>
                <span className={styles.sheetChipCount}>{totalCountText}</span>
              </button>
              {members.map((item) => {
                const displayName = (english ? teamTranslations[item.id]?.name : undefined) ?? item.name
                const memberProjectsCount = formatNumber(projectsForMember(item.id).length, locale)
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={sheetMemberSlug === item.slug}
                    onClick={() => onMemberSlugChange(sheetMemberSlug === item.slug ? '' : item.slug)}
                    className={styles.sheetChip}
                  >
                    {item.avatar?.src && <img src={item.avatar.src} alt="" width={22} height={22} loading="lazy" decoding="async" className={styles.sheetChipAvatar} />}
                    <span>{displayName}</span>
                    <span className={styles.sheetChipCount}>{memberProjectsCount}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className={styles.sheetGroup}>
            <span className={styles.sheetLabel}>{english ? 'Top technologies' : 'فناوری های پرتکرار'}</span>
            <div className={styles.sheetTagList}>
              {topTags.map((tag) => {
                const active = sheetTags.some((item) => item.trim().toLowerCase() === tag.trim().toLowerCase())
                return (
                  <button key={tag} type="button" aria-pressed={active} onClick={() => onToggleTag(tag)} className={styles.sheetChip}>
                    <bdi dir="ltr">{tag}</bdi>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className={styles.sheetFooter}>
          <button type="button" onClick={onReset} className={styles.clearBtn}>
            {english ? 'Reset' : 'پاک کردن'}
          </button>
          <button type="submit" className={styles.sheetApplyBtn}>
            {english ? 'Apply Filters' : 'اعمال فیلترها'}
          </button>
        </div>
      </m.form>
    </m.div>
  )
}
