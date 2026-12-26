import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  ArrowLeft,
  Search,
  Download,
  X,
  LocateFixed,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  List
} from 'lucide-react';
import type { BookMeta, BookSection, BookChapter, ParagraphBlock } from '../types/book';
import {
  renderZhParagraph,
  renderGlossContent,
  type GlossIndexMap
} from '../utils/parseRichText';
import { FourColorSwatch, M3AppearanceControls } from './M3PaletteControls';
import BrandMark from './BrandMark';
import AiModelBadge from './AiModelBadge';
import {
  M3_PALETTE_PRESETS,
  type ColorMode,
  type PaletteId
} from '../styles/m3e-palettes';
import {
  loadPalettePreference,
  loadColorModePreference,
  applyAppearanceToDom,
  savePalettePreference,
  saveColorModePreference,
  loadProgressStore,
  updateBookProgress,
  clearBookProgress,
  SCALE_STORAGE_KEY
} from '../utils/readingProgress';

type FontScale = 'sm' | 'md' | 'lg' | 'xl';
type NoteFilter = 'all' | 'gloss' | 'authorNote';
type ReadingLayout = 'spread' | 'scroll';
type BookDrawerTab = 'toc' | 'notes' | 'intro';

interface SpreadDims {
  colWidth: number;
  gap: number;
  spreadWidth: number;
  spreadStride: number;
  height: number;
}

interface BookReaderAppProps {
  book: BookMeta;
}

export interface AnnotationCardItem {
  kind: 'gloss' | 'authorNote';
  id: string;
  numLabel: string;
  anchor?: string;
  authorLabel?: string;
  content: string;
  renderedContent: React.ReactNode[];
  sectionId: string;
  sectionLabel: string;
  aiModel: string;
}

interface FlatSectionEntry {
  chapterIndex: number;
  chapter: BookChapter;
  isFirstInChapter: boolean;
  globalIndex: number;
  section: BookSection;
  resolvedAiModel: string;
}

interface SectionMetric {
  id: string;
  title: string;
  top: number;
}

interface PopoverPosition {
  left: number;
  top?: number;
  bottom?: number;
  width: number;
  maxHeight: number;
  placement: 'bottom' | 'top';
}

interface BlockMetric {
  id: string;
  bottom: number;
}

interface SearchIndexItem {
  kind: 'prose' | 'gloss' | 'authorNote';
  targetId: string;
  title: string;
  text: string;
  lower: string;
}

function formatRomanLabel(roman: string): string {
  if (roman === 'Vorrede') return '序言';
  if (roman === 'Appendice') return '附录';
  return roman;
}

function stripMarkupForSearch(raw: string): string {
  return raw
    .replace(/\[([^\]]+)\]\{#[a-zA-Z0-9_-]+\}/g, '$1')
    .replace(/\[\^[a-zA-Z0-9_-]+\]/g, '')
    .replace(/\*\*/g, '');
}

/** 二分查找最后一个满足 top <= threshold 的索引 */
function findLastLe<T>(arr: T[], threshold: number, getVal: (item: T) => number): number {
  let lo = 0;
  let hi = arr.length - 1;
  let ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    if (getVal(arr[mid]) <= threshold) {
      ans = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return ans;
}

/** 二分查找第一个满足 val > threshold 的索引 */
function findFirstGt<T>(arr: T[], threshold: number, getVal: (item: T) => number): number {
  let lo = 0;
  let hi = arr.length - 1;
  let ans = arr.length;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    if (getVal(arr[mid]) > threshold) {
      ans = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  return ans;
}

interface BookProseStreamProps {
  flatSections: FlatSectionEntry[];
  glossIndexMap: GlossIndexMap;
  footnoteMap: Record<string, number>;
  authorNoteLabel: string;
  fontSizeClass: string;
  onSelectGloss: (noteId: string) => void;
}

/**
 * 独立记忆化的正文流组件：
 * 滚动进度、注疏高亮（通过 data-active 属性直改 DOM）、弹窗开关均不触发全书正文重渲染。
 */
const BookProseStream = React.memo(function BookProseStream({
  flatSections,
  glossIndexMap,
  footnoteMap,
  authorNoteLabel,
  fontSizeClass,
  onSelectGloss
}: BookProseStreamProps) {
  return (
    <div className="space-y-20">
      {flatSections.map((entry) => {
        const { chapter, isFirstInChapter, section, resolvedAiModel } = entry;

        return (
          <article
            key={section.id}
            id={`section-${section.id}`}
            data-reader-section={section.id}
            className="space-y-8 scroll-mt-20 reader-contain"
          >
            {isFirstInChapter && (chapter.dedication || chapter.epigraph) && (
              <div className="rounded-[24px] bg-[var(--md-sys-color-surface-container-low)] p-6 sm:p-8 space-y-6">
                {chapter.dedication && (
                  <div className="space-y-4">
                    <div className={chapter.dedication.noteZh ? '' : 'text-center py-1'}>
                      <p className="zh-emphasis text-lg sm:text-xl text-[var(--md-sys-color-on-surface)]">
                        {chapter.dedication.toZh}
                      </p>
                      {chapter.dedication.toOriginal && (
                        <p className="fr-prose italic text-sm text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
                          {chapter.dedication.toOriginal}
                        </p>
                      )}
                    </div>

                    {chapter.dedication.noteZh && (
                      <div>
                        {renderZhParagraph(chapter.dedication.noteZh, {
                          glossIndexMap,
                          onSelectGloss,
                          authorNoteLabel,
                          fontSizeClass
                        })}
                        {chapter.dedication.signatureZh && (
                          <p className="zh-emphasis text-base mt-4 text-right text-[var(--md-sys-color-on-surface-variant)]">
                            {chapter.dedication.signatureZh}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {chapter.epigraph && (
                  <blockquote
                    className={`${
                      chapter.dedication
                        ? 'pt-6 border-t border-[var(--md-sys-color-outline-variant)]/45'
                        : ''
                    } text-center px-2 sm:px-6 space-y-2.5`}
                  >
                    <p className="zh-emphasis text-[17px] sm:text-[19px] leading-relaxed">
                      「{chapter.epigraph.quoteZh}」
                    </p>
                    <footer className="text-xs sm:text-[13px] text-[var(--md-sys-color-on-surface-variant)]">
                      —— {chapter.epigraph.authorZh} {chapter.epigraph.sourceZh}
                    </footer>
                  </blockquote>
                )}
              </div>
            )}

            <header className="space-y-1.5 pt-2 pb-4 border-b border-[var(--md-sys-color-outline-variant)]/50">
              <div className="flex items-center justify-between gap-2">
                <span className="fr-prose text-sm font-semibold tracking-wide text-[var(--md-sys-color-primary)]">
                  {formatRomanLabel(section.roman)}
                </span>
                <AiModelBadge model={resolvedAiModel} variant="inline" />
              </div>
              <h2 className="zh-display-serif text-2xl sm:text-[26px] leading-snug text-[var(--md-sys-color-on-surface)]">
                {section.titleZh}
              </h2>
              <p className="fr-prose italic text-sm sm:text-base text-[var(--md-sys-color-on-surface-variant)]">
                {section.titleOriginal}
              </p>
            </header>

            {section.epigraph && (
              <blockquote className="rounded-[20px] bg-[var(--md-sys-color-surface-container-low)] py-5 px-6 text-center space-y-2">
                <p className="zh-emphasis text-base sm:text-[17.5px] leading-relaxed">
                  「{section.epigraph.quoteZh}」
                </p>
                <footer className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
                  —— {section.epigraph.authorZh} {section.epigraph.sourceZh}
                </footer>
              </blockquote>
            )}

            <div className="space-y-5">
              {section.blocks.map((blk: ParagraphBlock) => {
                if (blk.type === 'divider') {
                  return (
                    <div
                      key={blk.id}
                      className="py-5 flex items-center justify-center gap-3 select-none text-[var(--md-sys-color-outline)]"
                      aria-hidden="true"
                    >
                      <span className="w-10 h-[1px] bg-[var(--md-sys-color-outline-variant)]" />
                      <span className="fr-prose text-sm text-[var(--md-sys-color-primary)]">
                        ✦
                      </span>
                      <span className="w-10 h-[1px] bg-[var(--md-sys-color-outline-variant)]" />
                    </div>
                  );
                }

                return (
                  <div key={blk.id} id={blk.id} data-reading-block={blk.id}>
                    {renderZhParagraph(blk.zh, {
                      glossIndexMap,
                      onSelectGloss,
                      footnoteMap,
                      authorNoteLabel,
                      fontSizeClass,
                      isVerse: blk.type === 'verse'
                    })}
                  </div>
                );
              })}
            </div>
          </article>
        );
      })}
    </div>
  );
});

function computePopoverPosition(anchorEl: HTMLElement): PopoverPosition | null {
  const rect = anchorEl.getBoundingClientRect();
  const vh = window.innerHeight;
  const vw = window.innerWidth;
  if (rect.bottom < 56 || rect.top > vh - 12) return null;

  const width = Math.min(372, vw - 24);
  const gap = 10;
  const centerX = rect.left + rect.width / 2;
  const left = Math.min(vw - width - 12, Math.max(12, centerX - width / 2));

  const spaceBelow = vh - rect.bottom - gap - 12;
  const spaceAbove = rect.top - 72 - gap;
  const placement: 'bottom' | 'top' =
    spaceBelow >= 210 || spaceBelow >= spaceAbove ? 'bottom' : 'top';

  if (placement === 'bottom') {
    return {
      left,
      top: rect.bottom + gap,
      width,
      maxHeight: Math.min(360, Math.max(140, spaceBelow)),
      placement
    };
  }

  return {
    left,
    bottom: vh - rect.top + gap,
    width,
    maxHeight: Math.min(360, Math.max(140, spaceAbove)),
    placement
  };
}

interface RichNotePopoverProps {
  note: AnnotationCardItem;
  position: PopoverPosition;
  defaultBookModel: string;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
}

/**
 * 桌面指针设备 M3E Rich Tooltip：
 * 悬停词条即时浮现（不遮挡当前行），移入卡片可自由滚动长注或复制，移出自然收起。
 */
function RichNotePopover({
  note,
  position,
  defaultBookModel,
  onPointerEnter,
  onPointerLeave
}: RichNotePopoverProps) {
  const hasCustomModel = note.aiModel !== defaultBookModel;

  return (
    <div
      role="tooltip"
      aria-label={note.kind === 'authorNote' ? (note.authorLabel ?? '原注') : note.anchor}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onClick={(e) => e.stopPropagation()}
      style={{
        left: `${position.left}px`,
        top: position.top !== undefined ? `${position.top}px` : undefined,
        bottom: position.bottom !== undefined ? `${position.bottom}px` : undefined,
        width: `${position.width}px`,
        maxHeight: `${position.maxHeight}px`
      }}
      className="anim-m3e-popover fixed z-40 rounded-[16px] bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface)] shadow-[var(--md-sys-elevation-2)] ring-1 ring-[var(--md-sys-color-outline-variant)]/55 flex flex-col overflow-hidden"
    >
      <div className="px-4 pt-3 pb-2 flex items-start justify-between gap-2 shrink-0 border-b border-[var(--md-sys-color-outline-variant)]/30">
        {note.kind === 'authorNote' ? (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] tabular-nums-ui">
            {note.authorLabel} {note.numLabel}
          </span>
        ) : (
          <div className="flex items-baseline gap-2 min-w-0">
            <span className="inline-flex items-center justify-center min-w-[21px] h-[21px] px-1.5 rounded-full text-[11px] font-semibold tabular-nums-ui bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] shrink-0">
              {note.numLabel}
            </span>
            <span className="zh-emphasis text-[14px] leading-snug text-[var(--md-sys-color-on-surface)]">
              {note.anchor}
            </span>
          </div>
        )}
      </div>

      <div className="px-4 py-3 overflow-y-auto overscroll-contain">
        <p className="gloss-prose text-[13.5px] leading-[1.82] cursor-text">
          {note.renderedContent}
        </p>
        {hasCustomModel && (
          <div className="mt-2.5 pt-2 border-t border-[var(--md-sys-color-outline-variant)]/30 flex items-center">
            <AiModelBadge model={note.aiModel} variant="inline" />
          </div>
        )}
      </div>
    </div>
  );
}

interface TouchNoteSheetProps {
  note: AnnotationCardItem;
  mode: 'bottom' | 'side';
  defaultBookModel: string;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}

/**
 * 触屏统一自适应 M3E Secondary Surface：
 * - 竖屏触屏：ModalBottomSheet（底部大圆角抽屉，支持下滑手势关闭）
 * - 横屏触屏（横屏手机 / 横屏平板）：Detached ModalSideSheet（右侧圆角悬浮抽屉，不压扁纵向视野，支持右滑手势关闭）
 */
function TouchNoteSheet({
  note,
  mode,
  defaultBookModel,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  onClose
}: TouchNoteSheetProps) {
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const dragDeltaRef = useRef<number>(0);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [note.id]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    if (mode === 'bottom' && bodyRef.current && bodyRef.current.scrollTop > 0) return;
    dragStartRef.current = { x: touch.clientX, y: touch.clientY };
    dragDeltaRef.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || !sheetRef.current) return;
    const touch = e.touches[0];
    if (!touch) return;
    const dx = touch.clientX - dragStartRef.current.x;
    const dy = touch.clientY - dragStartRef.current.y;

    if (mode === 'bottom') {
      if (dy > 0 && dy > Math.abs(dx)) {
        dragDeltaRef.current = dy;
        sheetRef.current.style.transition = 'none';
        sheetRef.current.style.transform = `translateY(${dy}px)`;
      }
    } else if (dx > 0 && dx > Math.abs(dy) * 1.2) {
      dragDeltaRef.current = dx;
      sheetRef.current.style.transition = 'none';
      sheetRef.current.style.transform = `translateX(${dx}px)`;
    }
  };

  const handleTouchEnd = () => {
    if (!dragStartRef.current || !sheetRef.current) return;
    const delta = dragDeltaRef.current;
    dragStartRef.current = null;
    dragDeltaRef.current = 0;
    if (delta > 56) {
      onClose();
    } else {
      sheetRef.current.style.transition = 'transform 220ms var(--md-sys-motion-spring-spatial)';
      sheetRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const hasCustomModel = note.aiModel !== defaultBookModel;

  const headerContent = (
    <div className="px-5 py-3 flex items-start justify-between gap-2 shrink-0 border-b border-[var(--md-sys-color-outline-variant)]/35">
      {note.kind === 'authorNote' ? (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] tabular-nums-ui mt-0.5">
          {note.authorLabel} {note.numLabel}
        </span>
      ) : (
        <div className="flex items-baseline gap-2 min-w-0">
          <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full text-[11px] font-semibold tabular-nums-ui bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] shrink-0">
            {note.numLabel}
          </span>
          <span className="zh-emphasis text-[15px] leading-snug text-[var(--md-sys-color-on-surface)]">
            {note.anchor}
          </span>
        </div>
      )}

      <div className="flex items-center gap-0.5 shrink-0 -mr-1.5 -mt-0.5">
        <button
          type="button"
          disabled={!hasPrev}
          onClick={onPrev}
          aria-label="上一条注疏"
          className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[var(--md-sys-color-on-surface-variant)] active:bg-[var(--md-sys-color-surface-container-highest)] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          disabled={!hasNext}
          onClick={onNext}
          aria-label="下一条注疏"
          className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[var(--md-sys-color-on-surface-variant)] active:bg-[var(--md-sys-color-surface-container-highest)] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="关闭注疏"
          className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[var(--md-sys-color-on-surface-variant)] active:bg-[var(--md-sys-color-surface-container-highest)] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  if (mode === 'side') {
    return (
      <div
        className="fixed inset-0 z-50 bg-[color-mix(in_srgb,var(--md-sys-color-scrim)_55%,transparent)] flex justify-end"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={note.kind === 'authorNote' ? (note.authorLabel ?? '原注') : '伴读旁注'}
      >
        <div
          ref={sheetRef}
          onClick={(e) => e.stopPropagation()}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="anim-m3e-side-sheet w-[min(390px,48vw)] h-dvh rounded-l-[24px] bg-[var(--md-sys-color-surface-container-low)] text-[var(--md-sys-color-on-surface)] shadow-[var(--md-sys-elevation-2)] flex flex-col overflow-hidden"
        >
          {headerContent}
          <div
            ref={bodyRef}
            className="flex-1 px-5 py-4 overflow-y-auto overscroll-contain pb-[calc(1.25rem+env(safe-area-inset-bottom))]"
          >
            <p className="gloss-prose text-[14.5px] leading-[1.85] text-[var(--md-sys-color-on-surface)]">
              {note.renderedContent}
            </p>
            {hasCustomModel && (
              <div className="mt-3 pt-2 border-t border-[var(--md-sys-color-outline-variant)]/30">
                <AiModelBadge model={note.aiModel} variant="inline" />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-[var(--md-sys-color-scrim)] flex flex-col justify-end"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={note.kind === 'authorNote' ? (note.authorLabel ?? '原注') : '伴读旁注'}
    >
      <div
        ref={sheetRef}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="anim-m3e-sheet w-full max-w-[600px] mx-auto max-h-[72dvh] rounded-t-[28px] bg-[var(--md-sys-color-surface-container-low)] text-[var(--md-sys-color-on-surface)] shadow-[var(--md-sys-elevation-3)] flex flex-col overflow-hidden"
      >
        <div
          className="pt-3 pb-1 flex justify-center cursor-pointer shrink-0"
          onClick={onClose}
          aria-hidden="true"
        >
          <span className="w-8 h-1 rounded-full bg-[var(--md-sys-color-outline)]/40" />
        </div>

        {headerContent}

        <div
          ref={bodyRef}
          className="px-5 pt-3.5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] overflow-y-auto overscroll-contain"
        >
          <p className="gloss-prose text-[15px] leading-[1.85] text-[var(--md-sys-color-on-surface)]">
            {note.renderedContent}
          </p>
          {hasCustomModel && (
            <div className="mt-3 pt-2 border-t border-[var(--md-sys-color-outline-variant)]/30">
              <AiModelBadge model={note.aiModel} variant="inline" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BookReaderApp({ book }: BookReaderAppProps) {
  const defaultBookModel = book.aiModel ?? 'Gemini-4-Carbon';
  const introAiModel = book.descriptionAiModel ?? defaultBookModel;

  // 展平全书各部分并解析每节专属 AI 译注模型署名
  const flatSections = useMemo<FlatSectionEntry[]>(() => {
    const list: FlatSectionEntry[] = [];
    let gIdx = 0;
    book.chapters.forEach((ch, cIdx) => {
      ch.sections.forEach((sec, sIdx) => {
        const resolvedAiModel = sec.aiModel ?? ch.aiModel ?? defaultBookModel;
        list.push({
          chapterIndex: cIdx,
          chapter: ch,
          isFirstInChapter: sIdx === 0,
          globalIndex: gIdx++,
          section: sec,
          resolvedAiModel
        });
      });
    });
    return list;
  }, [book, defaultBookModel]);

  // 汇总本书涉及的所有 AI 译注模型（去重保序）
  const bookAllModels = useMemo(() => {
    const set = new Set<string>();
    set.add(introAiModel);
    for (const entry of flatSections) {
      set.add(entry.resolvedAiModel);
      for (const blk of entry.section.blocks) {
        if (blk.aiModel) set.add(blk.aiModel);
        for (const g of blk.glosses ?? []) {
          if (g.aiModel) set.add(g.aiModel);
        }
      }
    }
    return Array.from(set);
  }, [flatSections, introAiModel]);

  // 全书统一编号映射与注疏列表（预解析释文 ReactNode，避免后续重渲染重复正则切分）
  const { glossIndexMap, footnoteMap, allAnnotations, annotationById } = useMemo(() => {
    const gMap: GlossIndexMap = {};
    const fnMap: Record<string, number> = {};
    const notes: AnnotationCardItem[] = [];
    const byId = new Map<string, AnnotationCardItem>();
    let gCounter = 1;
    let fnCounter = 1;

    for (const entry of flatSections) {
      const { chapter, isFirstInChapter, section, resolvedAiModel } = entry;
      const secLabel = `${formatRomanLabel(section.roman)} ${section.titleZh}`;

      if (isFirstInChapter && chapter.dedication?.glosses) {
        for (const g of chapter.dedication.glosses) {
          const idx = gCounter++;
          const formatted = String(idx).padStart(2, '0');
          gMap[g.id] = { index: idx, formattedIndex: formatted };
          const item: AnnotationCardItem = {
            kind: 'gloss',
            id: g.id,
            numLabel: String(idx),
            anchor: g.anchor,
            content: g.content,
            renderedContent: renderGlossContent(g.content),
            sectionId: section.id,
            sectionLabel: '卷首献辞',
            aiModel: g.aiModel ?? chapter.aiModel ?? defaultBookModel
          };
          notes.push(item);
          byId.set(item.id, item);
        }
      }

      for (const blk of section.blocks) {
        if (blk.type === 'divider') continue;
        const blockModel = blk.aiModel ?? resolvedAiModel;
        const localEntries: { pos: number; item: AnnotationCardItem }[] = [];

        if (blk.glosses) {
          for (const g of blk.glosses) {
            const idx = gCounter++;
            const formatted = String(idx).padStart(2, '0');
            gMap[g.id] = { index: idx, formattedIndex: formatted };
            const pos = blk.zh.indexOf(`{#${g.id}}`);
            localEntries.push({
              pos: pos >= 0 ? pos : 99999,
              item: {
                kind: 'gloss',
                id: g.id,
                numLabel: String(idx),
                anchor: g.anchor,
                content: g.content,
                renderedContent: renderGlossContent(g.content),
                sectionId: section.id,
                sectionLabel: secLabel,
                aiModel: g.aiModel ?? blockModel
              }
            });
          }
        }

        if (blk.authorNotes) {
          for (const fn of blk.authorNotes) {
            const num = fnCounter++;
            fnMap[fn.id] = num;
            const pos = blk.zh.indexOf(`[^${fn.id}]`);
            localEntries.push({
              pos: pos >= 0 ? pos : 99999,
              item: {
                kind: 'authorNote',
                id: fn.id,
                numLabel: String(num),
                authorLabel: book.authorNoteLabel,
                content: fn.zh,
                renderedContent: renderGlossContent(fn.zh),
                sectionId: section.id,
                sectionLabel: secLabel,
                aiModel: blockModel
              }
            });
          }
        }

        localEntries.sort((a, b) => a.pos - b.pos);
        for (const le of localEntries) {
          notes.push(le.item);
          byId.set(le.item.id, le.item);
        }
      }
    }

    return {
      glossIndexMap: gMap,
      footnoteMap: fnMap,
      allAnnotations: notes,
      annotationById: byId
    };
  }, [book.authorNoteLabel, defaultBookModel, flatSections]);

  const [palette, setPalette] = useState<PaletteId>('terracotta');
  const [colorMode, setColorMode] = useState<ColorMode>('light');
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [readingLayout, setReadingLayout] = useState<ReadingLayout>('spread');

  // 响应式布局断点：>= 960×500 支持双页对开；横屏宽视口自动选用 Detached Side Sheet
  const [canUseSpread, setCanUseSpread] = useState<boolean>(false);
  const [isLandscapeSheet, setIsLandscapeSheet] = useState<boolean>(false);

  const [spreadDims, setSpreadDims] = useState<SpreadDims>({
    colWidth: 520,
    gap: 64,
    spreadWidth: 1104,
    spreadStride: 1168,
    height: 620
  });
  const [spreadIndex, setSpreadIndex] = useState<number>(0);
  const [totalSpreads, setTotalSpreads] = useState<number>(1);

  const [introExpanded, setIntroExpanded] = useState<boolean>(false);
  const [bookDrawerOpen, setBookDrawerOpen] = useState<boolean>(false);
  const [bookDrawerTab, setBookDrawerTab] = useState<BookDrawerTab>('toc');
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [inBookQuery, setInBookQuery] = useState<string>('');
  const [noteFilter, setNoteFilter] = useState<NoteFilter>('all');

  // 桌面指针悬停轻浮层；触屏自适应（竖屏 BottomSheet / 横屏 Detached SideSheet）
  const [hoverPopoverNoteId, setHoverPopoverNoteId] = useState<string | null>(null);
  const [popoverPos, setPopoverPos] = useState<PopoverPosition | null>(null);
  const [touchSheetNoteId, setTouchSheetNoteId] = useState<string | null>(null);

  const [currentSectionId, setCurrentSectionId] = useState<string>(
    () => flatSections[0]?.section.id ?? ''
  );
  const [currentSectionTitle, setCurrentSectionTitle] = useState<string>('');

  const spreadStageRef = useRef<HTMLDivElement | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const tocActiveItemRef = useRef<HTMLButtonElement | null>(null);
  const settingsRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const activeDomTriggerRef = useRef<HTMLElement | null>(null);

  const sectionMetricsRef = useRef<SectionMetric[]>([]);
  const blockMetricsRef = useRef<BlockMetric[]>([]);
  const docScrollableHeightRef = useRef<number>(1);
  const currentSectionIdRef = useRef<string>('');
  const currentSectionTitleRef = useRef<string>('');

  const isSpreadMode = readingLayout === 'spread' && canUseSpread;
  const isSpreadModeRef = useRef<boolean>(false);
  isSpreadModeRef.current = isSpreadMode;
  const spreadDimsRef = useRef<SpreadDims>(spreadDims);
  spreadDimsRef.current = spreadDims;
  const spreadIndexRef = useRef<number>(0);
  spreadIndexRef.current = spreadIndex;
  const totalSpreadsRef = useRef<number>(1);
  totalSpreadsRef.current = totalSpreads;
  const pendingRestoreTargetRef = useRef<string | null>(null);
  const lastWheelTurnRef = useRef<number>(0);
  const spreadSwipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const lastPointerTypeRef = useRef<string>('mouse');
  const hoverPopoverNoteIdRef = useRef<string | null>(null);
  hoverPopoverNoteIdRef.current = hoverPopoverNoteId;
  const touchSheetNoteIdRef = useRef<string | null>(null);
  touchSheetNoteIdRef.current = touchSheetNoteId;
  const hoverOpenTimerRef = useRef<number | null>(null);
  const hoverCloseTimerRef = useRef<number | null>(null);

  const filteredNotes = useMemo(() => {
    if (noteFilter === 'all') return allAnnotations;
    return allAnnotations.filter((n) => n.kind === noteFilter);
  }, [allAnnotations, noteFilter]);

  const annotationIndexById = useMemo(() => {
    const map = new Map<string, number>();
    allAnnotations.forEach((n, idx) => map.set(n.id, idx));
    return map;
  }, [allAnnotations]);

  const clearHoverTimers = useCallback(() => {
    if (hoverOpenTimerRef.current !== null) {
      window.clearTimeout(hoverOpenTimerRef.current);
      hoverOpenTimerRef.current = null;
    }
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  }, []);

  const getTriggerElement = useCallback((noteId: string): HTMLElement | null => {
    return (
      mainRef.current?.querySelector<HTMLElement>(`[data-gloss-trigger="${noteId}"]`) ?? null
    );
  }, []);

  const updatePopoverPositionForId = useCallback(
    (noteId: string): boolean => {
      const el = getTriggerElement(noteId);
      if (!el) return false;
      const pos = computePopoverPosition(el);
      if (!pos) return false;
      setPopoverPos(pos);
      return true;
    },
    [getTriggerElement]
  );

  const jumpSpreadToElement = useCallback((el: HTMLElement): boolean => {
    const main = mainRef.current;
    if (!main) return false;
    const { spreadStride } = spreadDimsRef.current;
    if (spreadStride <= 0) return false;
    const relX = el.getBoundingClientRect().left - main.getBoundingClientRect().left;
    const target = Math.max(
      0,
      Math.min(totalSpreadsRef.current - 1, Math.floor((relX + 4) / spreadStride))
    );
    setSpreadIndex(target);
    return true;
  }, []);

  const captureCurrentSpreadAnchor = useCallback(() => {
    if (!isSpreadModeRef.current || pendingRestoreTargetRef.current) return;
    if (spreadIndexRef.current <= 0) return;
    const blocks = blockMetricsRef.current;
    if (blocks.length === 0) return;
    const pageLeftX = spreadIndexRef.current * spreadDimsRef.current.spreadStride;
    const bIdx = findFirstGt(blocks, pageLeftX - 8, (b) => b.bottom);
    if (bIdx < blocks.length) {
      pendingRestoreTargetRef.current = blocks[bIdx].id;
    }
  }, []);

  const turnSpread = useCallback(
    (delta: -1 | 1) => {
      clearHoverTimers();
      setHoverPopoverNoteId(null);
      setPopoverPos(null);
      setSpreadIndex((prev) =>
        Math.max(0, Math.min(totalSpreadsRef.current - 1, prev + delta))
      );
    },
    [clearHoverTimers]
  );

  // 批量测量并缓存正文小节、段落坐标或双页分页尺寸
  const measureLayout = useCallback(() => {
    const main = mainRef.current;
    if (!main) return;

    const secTitleMap = new Map<string, string>();
    for (const entry of flatSections) {
      secTitleMap.set(
        entry.section.id,
        `${formatRomanLabel(entry.section.roman)} ${entry.section.titleZh}`
      );
    }

    if (isSpreadModeRef.current) {
      const stage = spreadStageRef.current;
      if (stage) {
        const availW = Math.min(1260, Math.max(640, Math.floor(stage.clientWidth)));
        const availH = Math.max(360, Math.floor(stage.clientHeight));
        const gap = availW >= 1040 ? 64 : 48;
        const colWidth = Math.floor((availW - gap) / 2);
        const spreadWidth = colWidth * 2 + gap;
        const spreadStride = spreadWidth + gap;

        const prev = spreadDimsRef.current;
        if (
          prev.colWidth !== colWidth ||
          prev.gap !== gap ||
          prev.height !== availH
        ) {
          captureCurrentSpreadAnchor();
          setSpreadDims({ colWidth, gap, spreadWidth, spreadStride, height: availH });
          return;
        }

        const nextTotal = Math.max(1, Math.ceil((main.scrollWidth + gap - 4) / spreadStride));
        const prevTotal = totalSpreadsRef.current;
        if (nextTotal !== prevTotal) {
          totalSpreadsRef.current = nextTotal;
          setTotalSpreads(nextTotal);
          setSpreadIndex((idx) => Math.min(nextTotal - 1, idx));
        }

        const flowLeft = main.getBoundingClientRect().left;
        const sections: SectionMetric[] = [];
        main.querySelectorAll<HTMLElement>('[data-reader-section]').forEach((el) => {
          const id = el.dataset.readerSection;
          if (!id) return;
          sections.push({
            id,
            title: secTitleMap.get(id) ?? '',
            top: el.getBoundingClientRect().left - flowLeft
          });
        });
        sectionMetricsRef.current = sections;

        const blocks: BlockMetric[] = [];
        main.querySelectorAll<HTMLElement>('[data-reading-block]').forEach((el) => {
          const id = el.dataset.readingBlock;
          if (!id) return;
          blocks.push({
            id,
            bottom: el.getBoundingClientRect().left - flowLeft
          });
        });
        blockMetricsRef.current = blocks;

        if (pendingRestoreTargetRef.current) {
          const targetEl = document.getElementById(pendingRestoreTargetRef.current);
          pendingRestoreTargetRef.current = null;
          if (targetEl) {
            jumpSpreadToElement(targetEl);
          }
        }
      }
      return;
    }

    const scrollY = window.scrollY;
    docScrollableHeightRef.current = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );

    const sections: SectionMetric[] = [];
    main.querySelectorAll<HTMLElement>('[data-reader-section]').forEach((el) => {
      const id = el.dataset.readerSection;
      if (!id) return;
      sections.push({
        id,
        title: secTitleMap.get(id) ?? '',
        top: el.getBoundingClientRect().top + scrollY
      });
    });
    sectionMetricsRef.current = sections;

    const blocks: BlockMetric[] = [];
    main.querySelectorAll<HTMLElement>('[data-reading-block]').forEach((el) => {
      const id = el.dataset.readingBlock;
      if (!id) return;
      blocks.push({
        id,
        bottom: el.getBoundingClientRect().bottom + scrollY
      });
    });
    blockMetricsRef.current = blocks;

    if (hoverPopoverNoteIdRef.current) {
      if (!updatePopoverPositionForId(hoverPopoverNoteIdRef.current)) {
        setHoverPopoverNoteId(null);
        setPopoverPos(null);
      }
    }
  }, [flatSections, captureCurrentSpreadAnchor, jumpSpreadToElement, updatePopoverPositionForId]);

  useEffect(() => {
    return () => clearHoverTimers();
  }, [clearHoverTimers]);

  // 监听视口尺寸与横竖屏变化（含横屏手机紧凑高度守卫）
  useEffect(() => {
    const updateViewport = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setCanUseSpread(w >= 960 && h >= 500);
      setIsLandscapeSheet(w > h && w >= 560);
    };
    updateViewport();
    window.addEventListener('resize', updateViewport, { passive: true });
    window.addEventListener('orientationchange', updateViewport, { passive: true });
    return () => {
      window.removeEventListener('resize', updateViewport);
      window.removeEventListener('orientationchange', updateViewport);
    };
  }, []);

  // 初始化偏好与上次阅读进度恢复
  useEffect(() => {
    const initPalette = loadPalettePreference();
    const initMode = loadColorModePreference();
    setPalette(initPalette);
    setColorMode(initMode);
    applyAppearanceToDom(initPalette, initMode);

    const mql = window.matchMedia?.('(prefers-color-scheme: dark)');
    const onSystemChange = () => {
      if (loadColorModePreference() === 'system') {
        applyAppearanceToDom(loadPalettePreference(), 'system');
      }
    };
    mql?.addEventListener?.('change', onSystemChange);

    try {
      const savedScale = localStorage.getItem(SCALE_STORAGE_KEY) as FontScale | null;
      if (savedScale && ['sm', 'md', 'lg', 'xl'].includes(savedScale)) {
        setFontScale(savedScale);
      }
      const savedLayout = localStorage.getItem('ebr-m3e-layout') as ReadingLayout | null;
      if (savedLayout === 'spread' || savedLayout === 'scroll') {
        setReadingLayout(savedLayout);
      }
    } catch {
      // ignore
    }

    const params = new URLSearchParams(window.location.search);
    const secParam = params.get('sec');
    const saved = loadProgressStore().items[book.slug];

    if (secParam) {
      pendingRestoreTargetRef.current = `section-${secParam}`;
      window.requestAnimationFrame(() => {
        if (isSpreadModeRef.current) return;
        const secEl = document.getElementById(`section-${secParam}`);
        if (secEl) {
          const y = Math.max(0, secEl.getBoundingClientRect().top + window.scrollY - 84);
          window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
        }
      });
    } else if (saved && saved.progress > 1 && saved.progress < 99) {
      pendingRestoreTargetRef.current = saved.blockId || `section-${saved.sectionId}`;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${saved.progress / 100})`;
      }
      window.requestAnimationFrame(() => {
        if (isSpreadModeRef.current) return;
        const target =
          (saved.blockId ? document.getElementById(saved.blockId) : null) ||
          document.getElementById(`section-${saved.sectionId}`);
        if (target) {
          const y = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 92);
          window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
        }
      });
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setBookDrawerOpen(false);
        setSettingsOpen(false);
        setHoverPopoverNoteId(null);
        setPopoverPos(null);
        setTouchSheetNoteId(null);
      } else if (isSpreadModeRef.current) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
          e.preventDefault();
          turnSpread(1);
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
          e.preventDefault();
          turnSpread(-1);
        }
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (settingsRef.current && !settingsRef.current.contains(target)) {
        setSettingsOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      mql?.removeEventListener?.('change', onSystemChange);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [book.slug]);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  useEffect(() => {
    if (bookDrawerOpen && bookDrawerTab === 'toc') {
      window.requestAnimationFrame(() => {
        tocActiveItemRef.current?.scrollIntoView({ block: 'nearest' });
      });
    }
  }, [bookDrawerOpen, bookDrawerTab, currentSectionId]);

  useEffect(() => {
    if (!touchSheetNoteId && !bookDrawerOpen && !searchOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [touchSheetNoteId, bookDrawerOpen, searchOpen]);

  // 当版式、字号、导读展开状态或字体加载完成时重新测量缓存坐标 / 分页尺寸
  useEffect(() => {
    let measureRaf: number | null = null;
    const scheduleMeasure = () => {
      if (measureRaf !== null) return;
      measureRaf = window.requestAnimationFrame(() => {
        measureRaf = null;
        measureLayout();
      });
    };

    scheduleMeasure();

    const observeTarget = isSpreadMode ? spreadStageRef.current : mainRef.current;
    const ro =
      typeof ResizeObserver !== 'undefined' && observeTarget
        ? new ResizeObserver(scheduleMeasure)
        : null;
    if (ro && observeTarget) {
      ro.observe(observeTarget);
    }

    window.addEventListener('resize', scheduleMeasure, { passive: true });
    document.fonts?.ready?.then(scheduleMeasure);

    return () => {
      if (measureRaf !== null) window.cancelAnimationFrame(measureRaf);
      ro?.disconnect();
      window.removeEventListener('resize', scheduleMeasure);
    };
  }, [measureLayout, fontScale, introExpanded, isSpreadMode, spreadDims]);

  // 双页模式页码变化：更新进度条、当前小节并记录阅读进度
  useEffect(() => {
    if (!isSpreadMode) return;
    const pct = totalSpreads <= 1 ? 100 : ((spreadIndex + 1) / totalSpreads) * 100;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.min(1, pct / 100)})`;
    }

    const { spreadStride, spreadWidth } = spreadDimsRef.current;
    const pageRightX = spreadIndex * spreadStride + spreadWidth;
    const pageLeftX = spreadIndex * spreadStride;

    const sections = sectionMetricsRef.current;
    let activeSecId = flatSections[0]?.section.id ?? '';
    let activeSecTitle = flatSections[0]
      ? `${formatRomanLabel(flatSections[0].section.roman)} ${flatSections[0].section.titleZh}`
      : '';
    if (sections.length > 0) {
      const idx = findLastLe(sections, pageRightX, (s) => s.top);
      const hit = idx >= 0 ? sections[idx] : sections[0];
      activeSecId = hit.id;
      activeSecTitle = hit.title;
    }
    if (activeSecId && activeSecId !== currentSectionIdRef.current) {
      currentSectionIdRef.current = activeSecId;
      setCurrentSectionId(activeSecId);
    }
    if (activeSecTitle && activeSecTitle !== currentSectionTitleRef.current) {
      currentSectionTitleRef.current = activeSecTitle;
      setCurrentSectionTitle(activeSecTitle);
    }

    const timer = window.setTimeout(() => {
      if (spreadIndex >= totalSpreads - 1 && totalSpreads > 1) {
        clearBookProgress(book.slug);
        return;
      }
      if (spreadIndex === 0) return;

      const blocks = blockMetricsRef.current;
      let currentBlockId: string | null = null;
      if (blocks.length > 0) {
        const bIdx = findFirstGt(blocks, pageLeftX - 8, (b) => b.bottom);
        if (bIdx < blocks.length) {
          currentBlockId = blocks[bIdx].id;
        }
      }
      if (activeSecId) {
        updateBookProgress({
          slug: book.slug,
          blockId: currentBlockId,
          sectionId: activeSecId,
          sectionTitle: activeSecTitle,
          progress: Math.min(99, Math.max(1, Math.round(pct))),
          updatedAt: Date.now()
        });
      }
    }, 240);

    return () => window.clearTimeout(timer);
  }, [isSpreadMode, spreadIndex, totalSpreads, book.slug, flatSections]);

  // 滚动模式监听：驱动阅读进度条与小节感知
  useEffect(() => {
    if (isSpreadMode) return;
    let rafPending = false;
    let saveTimer: number | null = null;

    const handleScrollFrame = () => {
      rafPending = false;
      const scrollTop = Math.max(0, window.scrollY);
      const docH = docScrollableHeightRef.current;
      const pct = Math.min(100, Math.max(0, (scrollTop / docH) * 100));

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${pct / 100})`;
      }

      // 悬停浮层随滚动立即收起
      if (hoverPopoverNoteIdRef.current) {
        clearHoverTimers();
        setHoverPopoverNoteId(null);
        setPopoverPos(null);
      }

      // O(log S) 二分查找当前小节
      const sections = sectionMetricsRef.current;
      let activeSecId = flatSections[0]?.section.id ?? '';
      let activeSecTitle = flatSections[0]
        ? `${formatRomanLabel(flatSections[0].section.roman)} ${flatSections[0].section.titleZh}`
        : '';
      if (sections.length > 0) {
        const idx = findLastLe(sections, scrollTop + 160, (s) => s.top);
        const hit = idx >= 0 ? sections[idx] : sections[0];
        activeSecId = hit.id;
        activeSecTitle = hit.title;
      }
      if (activeSecId && activeSecId !== currentSectionIdRef.current) {
        currentSectionIdRef.current = activeSecId;
        setCurrentSectionId(activeSecId);
      }
      if (activeSecTitle && activeSecTitle !== currentSectionTitleRef.current) {
        currentSectionTitleRef.current = activeSecTitle;
        setCurrentSectionTitle(activeSecTitle);
      }

      if (saveTimer !== null) window.clearTimeout(saveTimer);
      saveTimer = window.setTimeout(() => {
        if (pct >= 99.2) {
          clearBookProgress(book.slug);
          return;
        }
        if (scrollTop < 60) return;

        const blocks = blockMetricsRef.current;
        let currentBlockId: string | null = null;
        if (blocks.length > 0) {
          const bIdx = findFirstGt(blocks, scrollTop + 88, (b) => b.bottom);
          if (bIdx < blocks.length) {
            currentBlockId = blocks[bIdx].id;
          }
        }

        if (activeSecId) {
          updateBookProgress({
            slug: book.slug,
            blockId: currentBlockId,
            sectionId: activeSecId,
            sectionTitle: activeSecTitle,
            progress: Math.min(99, Math.max(1, Math.round(pct))),
            updatedAt: Date.now()
          });
        }
      }, 180);
    };

    const onWindowScroll = () => {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(handleScrollFrame);
      }
    };

    window.addEventListener('scroll', onWindowScroll, { passive: true });
    handleScrollFrame();

    return () => {
      window.removeEventListener('scroll', onWindowScroll);
      if (saveTimer !== null) window.clearTimeout(saveTimer);
    };
  }, [isSpreadMode, book.slug, flatSections, clearHoverTimers, updatePopoverPositionForId]);

  // 直改单个 DOM 元素的 data-active 属性实现词条高亮，零正文树 React 重渲染
  const activeHighlightId = touchSheetNoteId ?? hoverPopoverNoteId;

  useEffect(() => {
    if (activeDomTriggerRef.current) {
      activeDomTriggerRef.current.removeAttribute('data-active');
      activeDomTriggerRef.current = null;
    }
    if (!activeHighlightId || !mainRef.current) return;
    const el = mainRef.current.querySelector<HTMLElement>(
      `[data-gloss-trigger="${activeHighlightId}"]`
    );
    if (el) {
      el.setAttribute('data-active', 'true');
      activeDomTriggerRef.current = el;
    }
  }, [activeHighlightId]);

  const scheduleHoverClose = useCallback(() => {
    if (hoverOpenTimerRef.current !== null) {
      window.clearTimeout(hoverOpenTimerRef.current);
      hoverOpenTimerRef.current = null;
    }
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
    }
    hoverCloseTimerRef.current = window.setTimeout(() => {
      hoverCloseTimerRef.current = null;
      setHoverPopoverNoteId(null);
      setPopoverPos(null);
    }, 220);
  }, []);

  const handleProsePointerDownCapture = useCallback((e: React.PointerEvent<HTMLElement>) => {
    lastPointerTypeRef.current = e.pointerType || 'mouse';
  }, []);

  const handleProsePointerOver = useCallback((e: React.PointerEvent<HTMLElement>) => {
    // 严格仅响应鼠标精确指针，防止触屏轻触误触发悬停浮层
    if (e.pointerType !== 'mouse') return;
    if (window.innerWidth < 720 || window.innerHeight < 500) return;
    if (touchSheetNoteIdRef.current) return;

    const trigger = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-gloss-trigger]');
    const nextId = trigger?.dataset.glossTrigger ?? null;
    if (!nextId || !trigger) return;

    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }

    if (hoverPopoverNoteIdRef.current === nextId) return;

    const openNow = () => {
      const pos = computePopoverPosition(trigger);
      if (!pos) return;
      setHoverPopoverNoteId(nextId);
      setPopoverPos(pos);
    };

    // 已有浮层打开时无缝即时切换；首次悬停给 110ms 防抖避免扫过正文时乱闪
    if (hoverPopoverNoteIdRef.current) {
      openNow();
    } else {
      if (hoverOpenTimerRef.current !== null) {
        window.clearTimeout(hoverOpenTimerRef.current);
      }
      hoverOpenTimerRef.current = window.setTimeout(() => {
        hoverOpenTimerRef.current = null;
        openNow();
      }, 110);
    }
  }, []);

  const handleProsePointerOut = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType !== 'mouse') return;
      const fromTrigger = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-gloss-trigger]'
      );
      if (!fromTrigger) return;
      const relatedTrigger = (e.relatedTarget as HTMLElement | null)?.closest<HTMLElement>(
        '[data-gloss-trigger]'
      );
      if (relatedTrigger === fromTrigger) return;
      scheduleHoverClose();
    },
    [scheduleHoverClose]
  );

  const handleSelectTrigger = useCallback(
    (noteId: string) => {
      clearHoverTimers();
      const isMouse = lastPointerTypeRef.current === 'mouse';
      const canUseDesktopPopover =
        isMouse && window.innerWidth >= 720 && window.innerHeight >= 500;

      if (canUseDesktopPopover) {
        setTouchSheetNoteId(null);
        setHoverPopoverNoteId(noteId);
        if (!updatePopoverPositionForId(noteId)) {
          window.requestAnimationFrame(() => updatePopoverPositionForId(noteId));
        }
        return;
      }

      // 触屏（竖屏 BottomSheet / 横屏 Detached SideSheet）或紧凑视口
      setHoverPopoverNoteId(null);
      setPopoverPos(null);
      setTouchSheetNoteId(noteId);
    },
    [clearHoverTimers, updatePopoverPositionForId]
  );

  const navigateTouchNote = useCallback(
    (delta: -1 | 1) => {
      const currentId = touchSheetNoteIdRef.current;
      if (!currentId) return;
      const idx = annotationIndexById.get(currentId);
      if (idx === undefined) return;
      const next = allAnnotations[idx + delta];
      if (!next) return;

      const trigger = getTriggerElement(next.id);
      if (trigger) {
        const r = trigger.getBoundingClientRect();
        if (r.top < 84 || r.bottom > window.innerHeight - 60) {
          const y = Math.max(0, r.top + window.scrollY - Math.round(window.innerHeight * 0.32));
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
      setTouchSheetNoteId(next.id);
    },
    [allAnnotations, annotationIndexById, getTriggerElement]
  );

  const scrollProseToTrigger = useCallback(
    (noteId: string) => {
      setBookDrawerOpen(false);
      const trigger = getTriggerElement(noteId);
      if (trigger) {
        if (isSpreadModeRef.current) {
          jumpSpreadToElement(trigger);
          window.setTimeout(() => handleSelectTrigger(noteId), 340);
        } else {
          const y = Math.max(0, trigger.getBoundingClientRect().top + window.scrollY - 120);
          window.scrollTo({ top: y, behavior: 'smooth' });
          window.setTimeout(() => handleSelectTrigger(noteId), 260);
        }
      } else {
        handleSelectTrigger(noteId);
      }
    },
    [getTriggerElement, handleSelectTrigger, jumpSpreadToElement]
  );

  const openBookDrawer = useCallback((tab: BookDrawerTab) => {
    setSettingsOpen(false);
    setBookDrawerTab(tab);
    setBookDrawerOpen(true);
  }, []);

  const jumpToSection = useCallback(
    (sectionId: string) => {
      setBookDrawerOpen(false);
      const el = document.getElementById(`section-${sectionId}`);
      if (!el) return;
      if (isSpreadModeRef.current) {
        jumpSpreadToElement(el);
      } else {
        const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 84);
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    },
    [jumpSpreadToElement]
  );

  const handleLayoutChange = (next: ReadingLayout) => {
    setReadingLayout(next);
    try {
      localStorage.setItem('ebr-m3e-layout', next);
    } catch {
      // ignore
    }
  };

  const handleSpreadWheel = useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      if (!isSpreadModeRef.current) return;
      if ((e.target as HTMLElement | null)?.closest('[role="tooltip"]')) return;
      const now = Date.now();
      if (now - lastWheelTurnRef.current < 260) return;
      const primaryDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(primaryDelta) < 12) return;
      lastWheelTurnRef.current = now;
      turnSpread(primaryDelta > 0 ? 1 : -1);
    },
    [turnSpread]
  );

  const handleSpreadTouchStart = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    spreadSwipeStartRef.current = { x: t.clientX, y: t.clientY };
  }, []);

  const handleSpreadTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const start = spreadSwipeStartRef.current;
      spreadSwipeStartRef.current = null;
      const t = e.changedTouches[0];
      if (!start || !t) return;
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        turnSpread(dx < 0 ? 1 : -1);
      }
    },
    [turnSpread]
  );

  const handleSelectPalette = (nextPalette: PaletteId) => {
    setPalette(nextPalette);
    savePalettePreference(nextPalette, colorMode);
  };

  const handleSelectColorMode = (nextMode: ColorMode) => {
    setColorMode(nextMode);
    saveColorModePreference(nextMode, palette);
  };

  const activePreset = useMemo(
    () => M3_PALETTE_PRESETS.find((p) => p.id === palette) ?? M3_PALETTE_PRESETS[0],
    [palette]
  );

  const handleScaleChange = (next: FontScale) => {
    captureCurrentSpreadAnchor();
    setFontScale(next);
    try {
      localStorage.setItem(SCALE_STORAGE_KEY, next);
    } catch {
      // ignore
    }
  };

  // 惰性构建书内检索索引：仅在打开检索弹窗时首次剥离标记
  const searchIndex = useMemo<SearchIndexItem[] | null>(() => {
    if (!searchOpen) return null;
    const list: SearchIndexItem[] = [];
    for (const entry of flatSections) {
      const { section } = entry;
      const secLabel = `${formatRomanLabel(section.roman)} ${section.titleZh}`;

      for (const blk of section.blocks) {
        if (blk.type === 'divider') continue;
        const cleanZh = stripMarkupForSearch(blk.zh);
        list.push({
          kind: 'prose',
          targetId: blk.id,
          title: secLabel,
          text: cleanZh,
          lower: cleanZh.toLowerCase()
        });

        for (const g of blk.glosses ?? []) {
          const cleanG = `${g.anchor} — ${stripMarkupForSearch(g.content)}`;
          list.push({
            kind: 'gloss',
            targetId: g.id,
            title: g.anchor,
            text: cleanG,
            lower: cleanG.toLowerCase()
          });
        }

        for (const fn of blk.authorNotes ?? []) {
          const cleanFn = stripMarkupForSearch(fn.zh);
          list.push({
            kind: 'authorNote',
            targetId: fn.id,
            title: `${book.authorNoteLabel} (${secLabel})`,
            text: cleanFn,
            lower: cleanFn.toLowerCase()
          });
        }
      }
    }
    return list;
  }, [searchOpen, book.authorNoteLabel, flatSections]);

  const searchResults = useMemo(() => {
    const q = inBookQuery.trim().toLowerCase();
    if (!q || !searchIndex) return [];
    const hits: {
      kind: 'prose' | 'gloss' | 'authorNote';
      targetId: string;
      title: string;
      snippet: string;
    }[] = [];

    for (const item of searchIndex) {
      const idx = item.lower.indexOf(q);
      if (idx >= 0) {
        const padBefore = item.kind === 'prose' ? 28 : 20;
        const padAfter = item.kind === 'prose' ? 52 : 56;
        const start = Math.max(0, idx - padBefore);
        const end = Math.min(item.text.length, idx + q.length + padAfter);
        hits.push({
          kind: item.kind,
          targetId: item.targetId,
          title: item.title,
          snippet: `${start > 0 ? '…' : ''}${item.text.slice(start, end)}${end < item.text.length ? '…' : ''}`
        });
        if (hits.length >= 40) break;
      }
    }

    return hits;
  }, [searchIndex, inBookQuery]);

  const fontSizeClass =
    fontScale === 'sm'
      ? 'text-[16.5px] sm:text-[17px]'
      : fontScale === 'lg'
        ? 'text-[19.5px] sm:text-[20.5px]'
        : fontScale === 'xl'
          ? 'text-[21px] sm:text-[22.5px]'
          : 'text-[17.5px] sm:text-[18.5px]';

  const activePopoverNote = hoverPopoverNoteId
    ? (annotationById.get(hoverPopoverNoteId) ?? null)
    : null;
  const activeTouchNote = touchSheetNoteId ? (annotationById.get(touchSheetNoteId) ?? null) : null;
  const activeTouchIndex = touchSheetNoteId ? (annotationIndexById.get(touchSheetNoteId) ?? -1) : -1;

  const introParagraphs = useMemo(
    () => book.descriptionZh.split('\n\n').map((para) => renderGlossContent(para)),
    [book.descriptionZh]
  );

  const firstIntroSnippet = useMemo(
    () => (book.descriptionZh.split('\n\n')[0] ?? '').replace(/\*\*/g, ''),
    [book.descriptionZh]
  );

  // 滚动模式正文收敛至 680px 黄金中文阅读行宽（约 34–36 字/行）
  const readerGridClass = 'grid grid-cols-[minmax(0,680px)]';

  const renderTocItems = () =>
    book.chapters.map((ch) => {
      const isMultiChapter = book.chapters.length > 1;
      const isSingleRedundantSec =
        isMultiChapter && ch.sections.length === 1 && ch.sections[0].titleZh === ch.titleZh;

      return (
        <div key={ch.id} className="space-y-0.5">
          {isMultiChapter && !isSingleRedundantSec && (
            <div className="px-3 pt-2.5 pb-1 text-[11px] font-medium text-[var(--md-sys-color-primary)]">
              {ch.number ? `${ch.number} ` : ''}
              {ch.titleZh}
            </div>
          )}

          {ch.sections.map((sec) => {
            const isActive = currentSectionId === sec.id;
            const labelRoman = formatRomanLabel(sec.roman);
            return (
              <button
                key={sec.id}
                ref={isActive ? tocActiveItemRef : undefined}
                type="button"
                onClick={() => jumpToSection(sec.id)}
                className={`w-full text-left px-3 py-2 rounded-[14px] flex items-baseline gap-2 text-xs transition-colors cursor-pointer ${
                  isMultiChapter && !isSingleRedundantSec ? 'pl-4' : ''
                } ${
                  isActive
                    ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] font-medium'
                    : 'text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container)] hover:text-[var(--md-sys-color-on-surface)]'
                }`}
              >
                <span
                  className={`fr-prose text-[12px] tabular-nums shrink-0 ${
                    isActive
                      ? 'text-[var(--md-sys-color-primary)] font-semibold'
                      : 'text-[var(--md-sys-color-on-surface-variant)]/85'
                  }`}
                >
                  {isSingleRedundantSec && ch.number ? ch.number : labelRoman}
                </span>
                <span className="leading-snug line-clamp-2">{sec.titleZh}</span>
              </button>
            );
          })}
        </div>
      );
    });

  return (
    <div
      className={`${
        isSpreadMode ? 'h-dvh overflow-hidden' : 'min-h-screen'
      } flex flex-col bg-[var(--md-sys-color-background)] text-[var(--md-sys-color-on-surface)] selection:bg-[var(--md-sys-color-primary-container)] selection:text-[var(--md-sys-color-on-primary-container)]`}
    >
      {/* ==================== M3 Expressive 极简居中 Top App Bar ==================== */}
      <header className="sticky top-0 z-30 bg-[color-mix(in_srgb,var(--md-sys-color-background)_92%,transparent)] backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-10 h-14 sm:h-15 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div className="flex items-center gap-1 justify-start">
            <a
              href="/"
              title="返回书架"
              aria-label="返回书架"
              className="w-10 h-10 rounded-full inline-flex items-center justify-center text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)]/75 hover:text-[var(--md-sys-color-on-surface)] transition-colors"
            >
              <ArrowLeft className="w-[18px] h-[18px]" />
            </a>

            <button
              type="button"
              onClick={() => {
                setSettingsOpen(false);
                setBookDrawerOpen((v) => !v);
              }}
              aria-expanded={bookDrawerOpen}
              aria-label="目录、注疏与导读"
              title="目录、注疏与导读"
              className={`w-10 h-10 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer ${
                bookDrawerOpen
                  ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                  : 'text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)]/75 hover:text-[var(--md-sys-color-on-surface)]'
              }`}
            >
              <List className="w-[18px] h-[18px]" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              if (isSpreadMode) {
                setSpreadIndex(0);
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="zh-display-serif text-[15px] sm:text-[16px] text-[var(--md-sys-color-on-surface)] hover:text-[var(--md-sys-color-primary)] transition-colors truncate max-w-[52vw] sm:max-w-[440px] cursor-pointer"
          >
            {book.titleZh}
          </button>

          <div className="flex items-center gap-1 justify-end">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              title="检索本书正文与注疏 (Ctrl+K)"
              aria-label="检索本书"
              className="w-10 h-10 rounded-full inline-flex items-center justify-center text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)]/75 hover:text-[var(--md-sys-color-on-surface)] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <div ref={settingsRef} className="relative">
              <button
                type="button"
                onClick={() => setSettingsOpen((v) => !v)}
                aria-expanded={settingsOpen}
                aria-label="色板与版式设置"
                title="色板与版式设置"
                className={`w-10 h-10 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer ${
                  settingsOpen
                    ? 'bg-[var(--md-sys-color-secondary-container)]'
                    : 'hover:bg-[var(--md-sys-color-surface-container-high)]/75'
                }`}
              >
                <FourColorSwatch quadrants={activePreset.quadrants} sizeClass="w-5 h-5" />
              </button>

              {settingsOpen && (
                <div className="anim-m3e-dialog absolute right-0 mt-2 w-[288px] max-h-[calc(100dvh-76px)] overflow-y-auto overscroll-contain rounded-[24px] bg-[var(--md-sys-color-surface-container)] p-4 shadow-[var(--md-sys-elevation-3)] space-y-4 z-50">
                  <M3AppearanceControls
                    palette={palette}
                    colorMode={colorMode}
                    onSelectPalette={handleSelectPalette}
                    onSelectColorMode={handleSelectColorMode}
                  />

                  {canUseSpread && (
                    <div className="pt-2 border-t border-[var(--md-sys-color-outline-variant)]/40 space-y-2">
                      <span className="text-xs font-medium text-[var(--md-sys-color-on-surface-variant)]">
                        宽屏排版
                      </span>
                      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-[var(--md-sys-color-surface-container-high)]">
                        {(
                          [
                            { id: 'spread', label: '双页翻页' },
                            { id: 'scroll', label: '单栏滚动' }
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleLayoutChange(opt.id)}
                            className={`h-8 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                              readingLayout === opt.id
                                ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                                : 'text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-2 border-t border-[var(--md-sys-color-outline-variant)]/40 space-y-2">
                    <span className="text-xs font-medium text-[var(--md-sys-color-on-surface-variant)]">
                      正文字号
                    </span>
                    <div className="grid grid-cols-4 gap-1.5 p-1 rounded-full bg-[var(--md-sys-color-surface-container-high)]">
                      {(
                        [
                          { id: 'sm', label: '紧凑' },
                          { id: 'md', label: '标准' },
                          { id: 'lg', label: '舒朗' },
                          { id: 'xl', label: '大字' }
                        ] as const
                      ).map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => handleScaleChange(s.id)}
                          className={`h-8 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                            fontScale === s.id
                              ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                              : 'text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]'
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-1 border-t border-[var(--md-sys-color-outline-variant)]/40 space-y-2">
                    <span className="text-xs font-medium text-[var(--md-sys-color-on-surface-variant)]">
                      电子书副本下载
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={`/ebooks/${book.slug}.epub`}
                        download={`${book.titleZh}.epub`}
                        className="h-9 rounded-full inline-flex items-center justify-center gap-1.5 text-xs font-medium bg-[var(--md-sys-color-surface-container-high)] hover:bg-[var(--md-sys-color-surface-container-highest)] transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>EPUB</span>
                      </a>
                      <a
                        href={`/ebooks/${book.slug}.azw3`}
                        download={`${book.titleZh}.azw3`}
                        className="h-9 rounded-full inline-flex items-center justify-center gap-1.5 text-xs font-medium bg-[var(--md-sys-color-surface-container-high)] hover:bg-[var(--md-sys-color-surface-container-highest)] transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>AZW3</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {!isSpreadMode && (
          <div className="h-[1.5px] w-full bg-[var(--md-sys-color-surface-container-high)]/70 overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full bg-[var(--md-sys-color-primary)]/75 origin-left will-change-transform"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        )}
      </header>

      {/* ==================== 阅读画布：宽屏双页对开 / 紧凑单栏滚动 ==================== */}
      {isSpreadMode ? (
        <div
          onWheel={handleSpreadWheel}
          onTouchStart={handleSpreadTouchStart}
          onTouchEnd={handleSpreadTouchEnd}
          className="flex-1 min-h-0 flex flex-col items-center px-4 sm:px-6 lg:px-10 pt-4 pb-3 select-text"
        >
          <div className="relative flex-1 min-h-0 w-full max-w-[1400px] flex items-center justify-center">
            {/* 左翻页轻触区 */}
            <button
              type="button"
              disabled={spreadIndex <= 0}
              onClick={() => turnSpread(-1)}
              aria-label="上一页"
              title="上一页 (←)"
              className="hidden lg:inline-flex mr-3 w-10 h-10 rounded-full items-center justify-center bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] disabled:opacity-25 disabled:pointer-events-none transition-colors shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* 书页纸面承托容器（轻点左右外缘留白可直接翻页） */}
            <div
              onClick={(e) => {
                if ((e.target as HTMLElement | null)?.closest('a,button,[data-gloss-trigger]')) {
                  return;
                }
                const sel = window.getSelection();
                if (sel && !sel.isCollapsed && sel.toString().trim().length > 0) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const relX = e.clientX - rect.left;
                if (relX <= 44) {
                  turnSpread(-1);
                } else if (rect.width - relX <= 44) {
                  turnSpread(1);
                }
              }}
              className="relative flex-1 min-w-0 h-full max-w-[1320px] rounded-[28px] bg-[var(--ebr-spread-paper)] ring-1 ring-[var(--md-sys-color-outline-variant)]/35 shadow-[var(--md-sys-elevation-1)] px-8 lg:px-12 py-7 lg:py-8 flex items-center justify-center overflow-hidden"
            >
              <div
                ref={spreadStageRef}
                className="w-full h-full flex items-start justify-center overflow-hidden"
              >
                <div
                  style={{
                    width: `${spreadDims.spreadWidth}px`,
                    height: `${spreadDims.height}px`
                  }}
                  className="overflow-hidden"
                >
                  <main
                    ref={mainRef}
                    onPointerDownCapture={handleProsePointerDownCapture}
                    onPointerOver={handleProsePointerOver}
                    onPointerOut={handleProsePointerOut}
                    onClick={() => {
                      if (!hoverPopoverNoteIdRef.current) return;
                      const sel = window.getSelection();
                      if (sel && !sel.isCollapsed && sel.toString().trim().length > 0) return;
                      clearHoverTimers();
                      setHoverPopoverNoteId(null);
                      setPopoverPos(null);
                    }}
                    style={{
                      height: `${spreadDims.height}px`,
                      columnWidth: `${spreadDims.colWidth}px`,
                      columnGap: `${spreadDims.gap}px`,
                      columnFill: 'auto',
                      transform: `translate3d(${-spreadIndex * spreadDims.spreadStride}px, 0, 0)`,
                      transition: 'transform 320ms var(--md-sys-motion-spring-effects)'
                    }}
                    className="spread-flow will-change-transform"
                  >
                    <header className="mb-8 space-y-4 spread-keep-together">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div className="flex items-center gap-2 text-xs text-[var(--md-sys-color-on-surface-variant)]">
                            <span className="font-medium text-[var(--md-sys-color-on-surface)]">
                              {book.authorZh}
                            </span>
                            <span className="fr-prose">{book.authorOriginal}</span>
                            <span className="tabular-nums-ui text-[var(--md-sys-color-primary)] font-medium">
                              {book.year}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {bookAllModels.map((m) => (
                              <AiModelBadge
                                key={m}
                                model={m}
                                suffix={bookAllModels.length === 1 ? '译注' : undefined}
                              />
                            ))}
                          </div>
                        </div>

                        <h1 className="zh-display-serif text-3xl leading-snug text-[var(--md-sys-color-on-surface)]">
                          {book.titleZh}
                        </h1>

                        <p className="fr-prose italic text-base text-[var(--md-sys-color-on-surface-variant)]">
                          {book.titleOriginal}
                          {book.subtitleZh ? (
                            <span className="not-italic text-sm ml-2 text-[var(--md-sys-color-on-surface-variant)]/85">
                              —— {book.subtitleZh}
                            </span>
                          ) : null}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => openBookDrawer('intro')}
                        className="w-full rounded-[18px] bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
                      >
                        <div className="min-w-0 flex-1 flex items-center gap-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] shrink-0">
                            作品导读
                          </span>
                          <span className="text-xs text-[var(--md-sys-color-on-surface-variant)] truncate">
                            {firstIntroSnippet}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-[var(--md-sys-color-primary)] shrink-0">
                          阅读
                        </span>
                      </button>
                    </header>

                    <BookProseStream
                      flatSections={flatSections}
                      glossIndexMap={glossIndexMap}
                      footnoteMap={footnoteMap}
                      authorNoteLabel={book.authorNoteLabel}
                      fontSizeClass={fontSizeClass}
                      onSelectGloss={handleSelectTrigger}
                    />

                    <footer className="mt-12 pt-6 border-t border-[var(--md-sys-color-outline-variant)]/50 space-y-4 spread-keep-together">
                      <div className="rounded-[20px] bg-[var(--md-sys-color-surface-container-low)] p-5 space-y-3">
                        <div className="space-y-1">
                          <p className="fr-prose italic text-sm text-[var(--md-sys-color-primary)]">
                            {book.titleOriginal}
                          </p>
                          <p className="text-sm font-medium">《{book.titleZh}》全文完</p>
                          <div className="pt-1 flex items-center gap-1.5 flex-wrap">
                            {bookAllModels.map((m) => (
                              <AiModelBadge
                                key={m}
                                model={m}
                                suffix={bookAllModels.length === 1 ? '译注' : undefined}
                              />
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSpreadIndex(0)}
                            className="h-9 px-3.5 rounded-full text-xs font-medium bg-[var(--md-sys-color-surface-container-high)] hover:bg-[var(--md-sys-color-surface-container-highest)] transition-colors cursor-pointer"
                          >
                            回到卷首
                          </button>
                          <a
                            href="/"
                            className="h-9 px-4 rounded-full inline-flex items-center gap-1.5 text-xs font-medium bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:brightness-105 transition-all"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>返回书架</span>
                          </a>
                        </div>
                      </div>
                    </footer>
                  </main>
                </div>
              </div>
            </div>

            {/* 右翻页轻触区 */}
            <button
              type="button"
              disabled={spreadIndex >= totalSpreads - 1}
              onClick={() => turnSpread(1)}
              aria-label="下一页"
              title="下一页 (→)"
              className="hidden lg:inline-flex ml-3 w-10 h-10 rounded-full items-center justify-center bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] disabled:opacity-25 disabled:pointer-events-none transition-colors shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* 底部极简页码与可拖动跳页滑轨 */}
          <div className="w-full max-w-[1320px] pt-2.5 px-2 grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-xs text-[var(--md-sys-color-on-surface-variant)] shrink-0">
            <span className="truncate">{currentSectionTitle || book.titleZh}</span>

            <div className="flex items-center gap-2.5 tabular-nums-ui">
              <button
                type="button"
                disabled={spreadIndex <= 0}
                onClick={() => turnSpread(-1)}
                aria-label="上一页"
                className="lg:hidden w-7 h-7 rounded-full inline-flex items-center justify-center bg-[var(--md-sys-color-surface-container)] disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {totalSpreads > 1 && (
                <div className="hidden sm:flex relative items-center w-32 md:w-44 h-6 group/slider select-none">
                  {(() => {
                    const pct = (spreadIndex / Math.max(1, totalSpreads - 1)) * 100;
                    return (
                      <>
                        {/* Active Track (M3E Expressive: outer full, inner 2px, 5px gap before handle) */}
                        <div
                          className="h-[8px] rounded-l-full rounded-r-[2px] bg-[var(--md-sys-color-primary)] transition-[width] duration-75"
                          style={{
                            width: `max(0px, calc(${pct}% - 6px))`
                          }}
                        />

                        {/* Vertical Pill Handle (4px -> 2px when pressed/focused) */}
                        <div
                          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[4px] group-active/slider:w-[2.5px] h-[20px] rounded-full bg-[var(--md-sys-color-primary)] transition-[width,left] duration-100 pointer-events-none"
                          style={{ left: `${pct}%` }}
                        />

                        {/* Inactive Track (M3E Expressive: inner 2px, outer full + trailing stop dot) */}
                        <div
                          className="relative ml-auto h-[8px] rounded-l-[2px] rounded-r-full bg-[var(--md-sys-color-secondary-container)] transition-[width] duration-75"
                          style={{
                            width: `max(0px, calc(${100 - pct}% - 6px))`
                          }}
                        >
                          {spreadIndex < totalSpreads - 1 && (
                            <span
                              aria-hidden="true"
                              className="absolute right-[2.5px] top-1/2 -translate-y-1/2 w-[3px] h-[3px] rounded-full bg-[var(--md-sys-color-primary)]/80"
                            />
                          )}
                        </div>
                      </>
                    );
                  })()}

                  <input
                    type="range"
                    min={0}
                    max={totalSpreads - 1}
                    value={spreadIndex}
                    aria-label="拖动跳转页码"
                    onChange={(e) => {
                      clearHoverTimers();
                      setHoverPopoverNoteId(null);
                      setPopoverPos(null);
                      setSpreadIndex(Number(e.target.value));
                    }}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                </div>
              )}

              <span className="shrink-0">
                第 {spreadIndex + 1} / {totalSpreads} 页
              </span>

              <button
                type="button"
                disabled={spreadIndex >= totalSpreads - 1}
                onClick={() => turnSpread(1)}
                aria-label="下一页"
                className="lg:hidden w-7 h-7 rounded-full inline-flex items-center justify-center bg-[var(--md-sys-color-surface-container)] disabled:opacity-35 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <span className="hidden lg:inline text-right opacity-75">← → 或滚轮翻页</span>
          </div>
        </div>
      ) : (
        <div
          className={`max-w-[1780px] w-full mx-auto px-4 sm:px-6 lg:px-10 flex-1 ${readerGridClass} justify-center items-start py-6 sm:py-9`}
        >
        {/* 中栏：黄金行宽正文连续流（桌面指针悬停浮层 + 触屏自适应抽屉） */}
        <main
          ref={mainRef}
          onPointerDownCapture={handleProsePointerDownCapture}
          onPointerOver={handleProsePointerOver}
          onPointerOut={handleProsePointerOut}
          onClick={() => {
            if (!hoverPopoverNoteIdRef.current) return;
            const sel = window.getSelection();
            if (sel && !sel.isCollapsed && sel.toString().trim().length > 0) return;
            clearHoverTimers();
            setHoverPopoverNoteId(null);
            setPopoverPos(null);
          }}
          className="w-full min-w-0 anim-m3e-enter pb-20"
        >
          <header className="mb-10 space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2.5 text-xs text-[var(--md-sys-color-on-surface-variant)]">
                  <span className="font-medium text-[var(--md-sys-color-on-surface)]">
                    {book.authorZh}
                  </span>
                  <span className="fr-prose">{book.authorOriginal}</span>
                  <span className="tabular-nums-ui text-[var(--md-sys-color-primary)] font-medium">
                    {book.year}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {bookAllModels.map((m) => (
                    <AiModelBadge
                      key={m}
                      model={m}
                      suffix={bookAllModels.length === 1 ? '译注' : undefined}
                    />
                  ))}
                </div>
              </div>

              <h1 className="zh-display-serif text-3xl sm:text-[34px] leading-snug text-[var(--md-sys-color-on-surface)]">
                {book.titleZh}
              </h1>

              <p className="fr-prose italic text-base sm:text-lg text-[var(--md-sys-color-on-surface-variant)]">
                {book.titleOriginal}
                {book.subtitleZh ? (
                  <span className="not-italic text-sm ml-2 text-[var(--md-sys-color-on-surface-variant)]/85">
                    —— {book.subtitleZh}
                  </span>
                ) : null}
              </p>
            </div>

            {/* 卷首内联折叠「作品导读」 */}
            <div className="rounded-[22px] bg-[var(--md-sys-color-surface-container-low)] overflow-hidden transition-colors">
              <button
                type="button"
                onClick={() => setIntroExpanded((v) => !v)}
                aria-expanded={introExpanded}
                className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-[var(--md-sys-color-surface-container)]/70 transition-colors cursor-pointer"
              >
                <div className="min-w-0 flex-1 flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] shrink-0">
                    作品导读
                  </span>
                  {!introExpanded ? (
                    <span className="text-xs text-[var(--md-sys-color-on-surface-variant)] truncate">
                      {firstIntroSnippet}
                    </span>
                  ) : (
                    <span className="text-[11px] text-[var(--md-sys-color-on-surface-variant)]">
                      {introAiModel} 撰写
                    </span>
                  )}
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--md-sys-color-primary)] shrink-0">
                  <span>{introExpanded ? '收起' : '展开'}</span>
                  {introExpanded ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </span>
              </button>

              {introExpanded && (
                <div className="px-5 sm:px-6 pb-5 pt-2 space-y-3.5 border-t border-[var(--md-sys-color-outline-variant)]/35">
                  {introParagraphs.map((nodes, idx) => (
                    <p
                      key={idx}
                      className="zh-prose zh-indent text-[15px] sm:text-[15.5px] leading-relaxed"
                    >
                      {nodes}
                    </p>
                  ))}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--md-sys-color-on-surface-variant)]">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span>{book.publisher}</span>
                      <span>{book.collection}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={`/ebooks/${book.slug}.epub`}
                        download={`${book.titleZh}.epub`}
                        className="px-3 py-1 rounded-full bg-[var(--md-sys-color-surface-container-high)] hover:bg-[var(--md-sys-color-surface-container-highest)] text-[var(--md-sys-color-on-surface)] inline-flex items-center gap-1 transition-colors"
                      >
                        <Download className="w-3 h-3" />
                        EPUB
                      </a>
                      <a
                        href={`/ebooks/${book.slug}.azw3`}
                        download={`${book.titleZh}.azw3`}
                        className="px-3 py-1 rounded-full bg-[var(--md-sys-color-surface-container-high)] hover:bg-[var(--md-sys-color-surface-container-highest)] text-[var(--md-sys-color-on-surface)] inline-flex items-center gap-1 transition-colors"
                      >
                        <Download className="w-3 h-3" />
                        AZW3
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </header>

          {/* 全书正文章节流（独立记忆化） */}
          <BookProseStream
            flatSections={flatSections}
            glossIndexMap={glossIndexMap}
            footnoteMap={footnoteMap}
            authorNoteLabel={book.authorNoteLabel}
            fontSizeClass={fontSizeClass}
            onSelectGloss={handleSelectTrigger}
          />

          <footer className="mt-20 pt-8 border-t border-[var(--md-sys-color-outline-variant)]/50 space-y-6">
            <div className="rounded-[24px] bg-[var(--md-sys-color-surface-container-low)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="fr-prose italic text-sm text-[var(--md-sys-color-primary)]">
                  {book.titleOriginal}
                </p>
                <p className="text-sm font-medium">《{book.titleZh}》全文完</p>
                <div className="pt-1 flex items-center gap-1.5 flex-wrap">
                  {bookAllModels.map((m) => (
                    <AiModelBadge
                      key={m}
                      model={m}
                      suffix={bookAllModels.length === 1 ? '译注' : undefined}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="h-10 px-4 rounded-full text-xs font-medium bg-[var(--md-sys-color-surface-container-high)] hover:bg-[var(--md-sys-color-surface-container-highest)] transition-colors cursor-pointer"
                >
                  返回顶部
                </button>
                <a
                  href="/"
                  className="h-10 px-5 rounded-full inline-flex items-center gap-1.5 text-xs font-medium bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:brightness-105 transition-all"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>返回书架</span>
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--md-sys-color-on-surface-variant)] px-1">
              <div className="flex items-center gap-2 min-w-0">
                <BrandMark className="w-5 h-5 shrink-0" />
                <span className="text-[13px] font-medium text-[var(--md-sys-color-on-surface)] tracking-[-0.01em] shrink-0">
                  Even Better Reads
                </span>
                <span
                  className="hidden sm:inline-block h-3 w-px bg-[var(--md-sys-color-outline-variant)]"
                  aria-hidden="true"
                />
                <span className="truncate">大语言模型据外文原典译注</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="https://creativecommons.org/publicdomain/zero/1.0/deed.zh-hans"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 px-3 rounded-full inline-flex items-center gap-1.5 font-medium bg-[var(--md-sys-color-surface-container)] hover:bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="w-3.5 h-3.5 shrink-0"
                  >
                    <circle cx="12" cy="12" r="9.5" />
                    <rect x="9" y="7.5" width="6" height="9" rx="3" />
                  </svg>
                  <span>CC0 1.0</span>
                </a>
                <a
                  href="https://github.com/NihilDigit/EvenBetterReads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 px-3 rounded-full inline-flex items-center gap-1.5 font-medium bg-[var(--md-sys-color-surface-container)] hover:bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="w-3.5 h-3.5 shrink-0"
                  >
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                  </svg>
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </footer>
        </main>
        </div>
      )}

      {/* ==================== 桌面指针 M3E Rich Tooltip（悬停即现，移出即收） ==================== */}
      {activePopoverNote && popoverPos && !touchSheetNoteId && (
        <RichNotePopover
          note={activePopoverNote}
          position={popoverPos}
          defaultBookModel={defaultBookModel}
          onPointerEnter={() => {
            if (hoverCloseTimerRef.current !== null) {
              window.clearTimeout(hoverCloseTimerRef.current);
              hoverCloseTimerRef.current = null;
            }
          }}
          onPointerLeave={scheduleHoverClose}
        />
      )}

      {/* ==================== 触屏自适应 M3E Sheet（竖屏底部抽屉 / 横屏右侧悬浮抽屉） ==================== */}
      {activeTouchNote && (
        <TouchNoteSheet
          note={activeTouchNote}
          mode={isLandscapeSheet ? 'side' : 'bottom'}
          defaultBookModel={defaultBookModel}
          hasPrev={activeTouchIndex > 0}
          hasNext={activeTouchIndex >= 0 && activeTouchIndex < allAnnotations.length - 1}
          onPrev={() => navigateTouchNote(-1)}
          onNext={() => navigateTouchNote(1)}
          onClose={() => setTouchSheetNoteId(null)}
        />
      )}

      {/* ==================== 统一本书导览抽屉（目录 / 注疏 / 导读） ==================== */}
      {bookDrawerOpen && (
        <div
          className={`fixed inset-0 z-50 bg-[var(--md-sys-color-scrim)] flex ${
            isLandscapeSheet ? 'justify-start' : 'flex-col justify-end'
          }`}
          onClick={() => setBookDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="目录、注疏与导读"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`${
              isLandscapeSheet
                ? 'anim-m3e-left-sheet w-[min(380px,44vw)] h-dvh rounded-r-[24px]'
                : 'anim-m3e-sheet w-full max-w-[640px] mx-auto max-h-[82dvh] rounded-t-[28px]'
            } bg-[var(--md-sys-color-surface-container-low)] text-[var(--md-sys-color-on-surface)] shadow-[var(--md-sys-elevation-2)] flex flex-col overflow-hidden`}
          >
            {!isLandscapeSheet && (
              <div
                className="pt-3 pb-1 flex justify-center cursor-pointer shrink-0"
                onClick={() => setBookDrawerOpen(false)}
                aria-hidden="true"
              >
                <span className="w-8 h-1 rounded-full bg-[var(--md-sys-color-outline)]/40" />
              </div>
            )}

            <div className="px-4 py-3 bg-[var(--md-sys-color-surface-container)] flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-1 p-1 rounded-full bg-[var(--md-sys-color-surface-container-high)]">
                {(
                  [
                    { id: 'toc', label: '目录' },
                    { id: 'notes', label: `注疏 ${allAnnotations.length}` },
                    { id: 'intro', label: '导读' }
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setBookDrawerTab(tab.id)}
                    className={`h-7 px-3 rounded-full text-xs font-medium tabular-nums-ui transition-colors cursor-pointer ${
                      bookDrawerTab === tab.id
                        ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                        : 'text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setBookDrawerOpen(false)}
                aria-label="关闭导览抽屉"
                className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)] hover:text-[var(--md-sys-color-on-surface)] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {bookDrawerTab === 'toc' && (
              <div className="flex-1 overflow-y-auto overscroll-contain p-3 space-y-0.5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
                {renderTocItems()}
              </div>
            )}

            {bookDrawerTab === 'notes' && (
              <>
                <div className="px-4 pt-3 pb-1.5 flex items-center gap-1.5 flex-wrap shrink-0">
                  {(
                    [
                      { id: 'all', label: '全部' },
                      { id: 'gloss', label: '伴读旁注' },
                      { id: 'authorNote', label: book.authorNoteLabel }
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setNoteFilter(tab.id)}
                      className={`h-7 px-3 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        noteFilter === tab.id
                          ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                          : 'text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex-1 overflow-y-auto overscroll-contain p-3 space-y-2 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
                  {filteredNotes.length === 0 ? (
                    <div className="py-12 text-center text-xs text-[var(--md-sys-color-on-surface-variant)]">
                      暂无此类注疏
                    </div>
                  ) : (
                    filteredNotes.map((item) => (
                      <article
                        key={item.id}
                        onClick={() => scrollProseToTrigger(item.id)}
                        className="rounded-[18px] p-3.5 bg-[var(--md-sys-color-surface-container)] hover:bg-[var(--md-sys-color-surface-container-high)] transition-colors cursor-pointer"
                      >
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          {item.kind === 'authorNote' ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] tabular-nums-ui">
                              {item.authorLabel} {item.numLabel}
                            </span>
                          ) : (
                            <div className="flex items-baseline gap-2 min-w-0">
                              <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full text-[11px] font-semibold tabular-nums-ui bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] shrink-0">
                                {item.numLabel}
                              </span>
                              <span className="zh-emphasis text-[14px] leading-snug text-[var(--md-sys-color-on-surface)]">
                                {item.anchor}
                              </span>
                            </div>
                          )}
                          <span className="w-7 h-7 rounded-full inline-flex items-center justify-center text-[var(--md-sys-color-on-surface-variant)] shrink-0">
                            <LocateFixed className="w-3.5 h-3.5" />
                          </span>
                        </div>
                        <p className="gloss-prose text-[13.5px] leading-relaxed">
                          {item.renderedContent}
                        </p>
                      </article>
                    ))
                  )}
                </div>
              </>
            )}

            {bookDrawerTab === 'intro' && (
              <>
                <div className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-4">
                  <div>
                    <h2 className="zh-display-serif text-lg">《{book.titleZh}》导读</h2>
                    <p className="text-xs text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
                      {introAiModel} 撰写
                    </p>
                  </div>
                  {introParagraphs.map((nodes, idx) => (
                    <p key={idx} className="zh-prose zh-indent text-[15px] leading-relaxed">
                      {nodes}
                    </p>
                  ))}
                </div>

                <div className="px-5 py-3.5 bg-[var(--md-sys-color-surface-container)] flex items-center justify-between gap-3 text-xs shrink-0 pb-[calc(0.875rem+env(safe-area-inset-bottom))]">
                  <span className="text-[var(--md-sys-color-on-surface-variant)] truncate">
                    {book.publisher} ({book.year})
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`/ebooks/${book.slug}.epub`}
                      download={`${book.titleZh}.epub`}
                      className="h-8 px-3 rounded-full inline-flex items-center gap-1.5 font-medium bg-[var(--md-sys-color-surface-container-highest)]"
                    >
                      <Download className="w-3.5 h-3.5" />
                      EPUB
                    </a>
                    <a
                      href={`/ebooks/${book.slug}.azw3`}
                      download={`${book.titleZh}.azw3`}
                      className="h-8 px-3 rounded-full inline-flex items-center gap-1.5 font-medium bg-[var(--md-sys-color-surface-container-highest)]"
                    >
                      <Download className="w-3.5 h-3.5" />
                      AZW3
                    </a>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ==================== 书内全文与注疏检索弹窗 ==================== */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-[var(--md-sys-color-scrim)] flex items-start justify-center p-4 sm:pt-16"
          onClick={() => setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="检索本书"
        >
          <div
            className="anim-m3e-dialog w-full max-w-[600px] max-h-[78vh] rounded-[28px] bg-[var(--md-sys-color-surface-container-low)] shadow-[var(--md-sys-elevation-3)] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-[var(--md-sys-color-surface-container)] flex items-center gap-3">
              <Search className="w-4 h-4 text-[var(--md-sys-color-primary)] shrink-0" />
              <input
                ref={searchInputRef}
                type="search"
                value={inBookQuery}
                onChange={(e) => setInBookQuery(e.target.value)}
                placeholder={`在《${book.titleZh}》全文与注疏中检索…`}
                className="flex-1 bg-transparent text-sm text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/75 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="关闭检索"
                className="w-8 h-8 rounded-full inline-flex items-center justify-center hover:bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 overflow-y-auto space-y-1.5">
              {!inBookQuery.trim() ? (
                <p className="py-10 text-center text-xs text-[var(--md-sys-color-on-surface-variant)]">
                  输入关键词、人名或术语，即时检索本书全部译文与考据旁注
                </p>
              ) : searchResults.length === 0 ? (
                <p className="py-10 text-center text-xs text-[var(--md-sys-color-on-surface-variant)]">
                  本书中未找到「{inBookQuery}」
                </p>
              ) : (
                searchResults.map((hit, idx) => (
                  <button
                    key={`${hit.targetId}-${idx}`}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      if (hit.kind === 'prose') {
                        const el = document.getElementById(hit.targetId);
                        if (el) {
                          if (isSpreadModeRef.current) {
                            jumpSpreadToElement(el);
                          } else {
                            const y = Math.max(
                              0,
                              el.getBoundingClientRect().top + window.scrollY - 96
                            );
                            window.scrollTo({ top: y, behavior: 'smooth' });
                          }
                        }
                      } else {
                        scrollProseToTrigger(hit.targetId);
                      }
                    }}
                    className="w-full p-3.5 rounded-[16px] hover:bg-[var(--md-sys-color-surface-container-high)] text-left space-y-1 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[var(--md-sys-color-primary)] truncate">
                        {hit.title}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface-variant)] shrink-0">
                        {hit.kind === 'prose' ? '正文' : hit.kind === 'gloss' ? '旁注' : '原注'}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--md-sys-color-on-surface-variant)] line-clamp-2 leading-relaxed">
                      {(() => {
                        const q = inBookQuery.trim();
                        if (!q) return hit.snippet;
                        const lower = hit.snippet.toLowerCase();
                        const matchIdx = lower.indexOf(q.toLowerCase());
                        if (matchIdx < 0) return hit.snippet;
                        return (
                          <>
                            {hit.snippet.slice(0, matchIdx)}
                            <mark className="rounded-[4px] px-0.5 bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]">
                              {hit.snippet.slice(matchIdx, matchIdx + q.length)}
                            </mark>
                            {hit.snippet.slice(matchIdx + q.length)}
                          </>
                        );
                      })()}
                    </p>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
