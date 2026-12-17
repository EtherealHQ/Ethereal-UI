import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "../utils/cn"

export interface PaginationProps {
  totalPages?: number
  initialPage?: number
  className?: string
}

export const Pagination: React.FC<PaginationProps> = ({
  totalPages = 5,
  initialPage = 1,
  className,
}) => {
  const [page, setPage] = React.useState(initialPage)
  return (
    <div className={cn("inline-flex items-center gap-1", className)}>
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:bg-accent disabled:opacity-40 cursor-pointer"
      >
        <ChevronLeft className="h-3.5 w-3.5" />
      </button>
      {Array.from({ length: totalPages }).map((_, idx) => {
        const num = idx + 1
        const active = num === page
        return (
          <button
            key={num}
            type="button"
            onClick={() => setPage(num)}
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium transition-colors cursor-pointer",
              active
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-card text-muted-foreground hover:bg-accent"
            )}
          >
            {num}
          </button>
        )
      })}
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:bg-accent disabled:opacity-40 cursor-pointer"
      >
        <ChevronRight className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
Pagination.displayName = "Pagination"

