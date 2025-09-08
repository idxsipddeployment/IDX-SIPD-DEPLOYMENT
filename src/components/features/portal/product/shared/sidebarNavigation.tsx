
interface SidebarNavigationItem {
  key: string
  label: string
  icon?: React.ReactNode
}

interface SidebarNavigationProps {
  activeSection: string
  setActiveSection: (section: string) => void
  items?: SidebarNavigationItem[]
}

export const SidebarNavigation = ({ 
  activeSection, 
  setActiveSection, 
  items = [
    {
      key: 'data-provided',
      label: 'Data Provided',
      icon: <span className='hidden' />,
    },
    {
      key: 'suitable-for',
      label: 'Suitable for',
      icon: <span className='hidden' />,
    },
    {
      key: 'product-fee',
      label: 'Product Fee',
      icon: <span className='hidden' />,
    },
  ]
}: SidebarNavigationProps) => {
  return (
    <div className='w-[200px] flex-none space-y-2'>
      {items.map((item) => (
        <div
          key={item.key}
          onClick={() => setActiveSection(item.key)}
          className={`flex items-center gap-2 cursor-pointer px-0 py-1 rounded-none transition-colors
                  ${
                    activeSection === item.key
                      ? 'relative pl-4 text-greyscale-9 font-medium'
                      : 'pl-4 text-greyscale-6 hover:text-greyscale-8'
                  }
                `}
          style={{
            background: 'none',
          }}
        >
          {/* Red vertical bar for active */}
          {activeSection === item.key ? (
            <span className='absolute left-0 top-0 h-full w-1 bg-[#A23A36] rounded' />
          ) : (
            <span className='absolute left-0 top-0 h-full w-1 bg-transparent' />
          )}
          <span className='plabs-title-medium-18 relative z-10'>{item.label}</span>
        </div>
      ))}
    </div>
  )
}
