import { cn } from '@/lib/utils'

const FormSubtitle = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return (
    <div
      className={cn(
        'plabs-title-medium-16 text-brand border border-greyscale-3 bg-greyscale-0.5 px-3 py-2 rounded-sm',
        className,
      )}
    >
      {children}
    </div>
  )
}

export default FormSubtitle
