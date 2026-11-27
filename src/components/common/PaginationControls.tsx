import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems?: number;
  pageSize?: number;
  startIndex?: number;
  endIndex?: number;
  className?: string;
}

export const PaginationControls: React.FC<PaginationControlsProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  startIndex,
  endIndex,
  className = "",
}) => {
  const { lang } = useLanguage();
  const isRtl = lang === "ar";

  if (totalPages <= 1) return null;

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
      }
    }
    return pages;
  };

  return (
    <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 py-8 mt-4 border-t border-border/30 ${className}`}>
      {totalItems !== undefined && startIndex !== undefined && endIndex !== undefined && (
        <span className="text-xs sm:text-sm text-muted-foreground font-medium">
          {lang === "ar"
            ? `عرض ${startIndex + 1} - ${endIndex} من أصل ${totalItems} عنصر`
            : lang === "zh"
            ? `显示 ${startIndex + 1} - ${endIndex} 共 ${totalItems} 项`
            : `Showing ${startIndex + 1} - ${endIndex} of ${totalItems} items`}
        </span>
      )}

      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Previous page button */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label={lang === "ar" ? "الصفحة السابقة" : "Previous Page"}
          className="p-2 sm:px-3 sm:py-2 rounded-xl text-xs sm:text-sm font-medium glass border border-border/50 text-foreground/80 hover:text-primary hover:border-primary/50 disabled:opacity-40 disabled:pointer-events-none transition-all flex items-center gap-1"
        >
          {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          <span className="hidden sm:inline">{lang === "ar" ? "السابق" : "Prev"}</span>
        </button>

        {/* Page numbers */}
        {getPageNumbers().map((p, idx) => {
          if (p === "...") {
            return (
              <span key={`ellipsis-${idx}`} className="px-2 text-muted-foreground text-xs select-none">
                ...
              </span>
            );
          }
          const pageNum = Number(p);
          const isActive = currentPage === pageNum;
          return (
            <button
              key={`page-${pageNum}`}
              onClick={() => onPageChange(pageNum)}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center justify-center ${
                isActive
                  ? "gradient-purple text-primary-foreground shadow-md shadow-primary/20 scale-105"
                  : "glass border border-border/40 text-muted-foreground hover:text-foreground hover:border-primary/40"
              }`}
            >
              {pageNum}
            </button>
          );
        })}

        {/* Next page button */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label={lang === "ar" ? "الصفحة التالية" : "Next Page"}
          className="p-2 sm:px-3 sm:py-2 rounded-xl text-xs sm:text-sm font-medium glass border border-border/50 text-foreground/80 hover:text-primary hover:border-primary/50 disabled:opacity-40 disabled:pointer-events-none transition-all flex items-center gap-1"
        >
          <span className="hidden sm:inline">{lang === "ar" ? "التالي" : "Next"}</span>
          {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};
