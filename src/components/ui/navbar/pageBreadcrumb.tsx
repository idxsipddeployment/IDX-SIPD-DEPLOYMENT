import { Fragment } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { useNavigation } from '@/contexts/navigation'

const PageBreadcrumb = () => {
  const { breadcrumbs } = useNavigation()

  return (
    <div className='flex items-center gap-3'>
      {breadcrumbs.map((breadcrumb, index) => {
        return (
          <Fragment key={breadcrumb.link}>
            <Breadcrumb
              link={breadcrumb.link}
              icon={breadcrumb.icon}
              title={breadcrumb.title}
              active={index === breadcrumbs.length - 1}
            />
            {breadcrumbs.length > 0 && breadcrumbs.length - 1 !== index && <div className='text-greyscale-4'>/</div>}
          </Fragment>
        )
      })}
    </div>
  )
}

const Breadcrumb = ({ icon, title, link, active }: { icon?: any; title?: string; link?: string; active?: boolean }) => (
  <Link
    href={link ?? '#'}
    className={cn('flex items-center gap-2 plabs-body-semibold-14 text-greyscale-4', active && 'text-greyscale-6')}
  >
    {icon}
    <div>{title}</div>
  </Link>
)

export default PageBreadcrumb
