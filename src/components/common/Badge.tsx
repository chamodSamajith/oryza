import { cn } from '@/utils/cn'

export const Badge = ({ count, className }: { count: number; className?: string }) => {
  if (count <= 0) return null
  return (
    <span
      className={cn(
        'absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[10px] font-medium text-white',
        className,
      )}
    >
      {count > 9 ? '9+' : count}
    </span>
  )
}
