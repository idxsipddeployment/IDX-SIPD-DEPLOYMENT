import { Icons } from '@/components/ui/icons'

interface StatCardProps {
  title: string
  fileCount: string
  fileSize: string
  color: string
}

const StatCard = ({ title, fileCount, fileSize, color }: StatCardProps) => {
  return (
    <div className='bg-white rounded-lg p-4 flex items-center gap-4 border border-greyscale-3'>
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center`}>
        <Icons.FolderIcon className='w-10 h-10 text-blue-base' />
      </div>
      <div className='flex-1'>
        <h3 className='plabs-title-medium-16 text-greyscale-10 mb-1'>{title}</h3>
        <div className='flex items-center gap-4 text-sm text-greyscale-6'>
          <span>{fileCount} Files</span>
          <span>•</span>
          <span>{fileSize} MB</span>
        </div>
      </div>
    </div>
  )
}

export const DocumentStats = () => {
  const stats = [
    {
      title: 'Personal Document',
      fileCount: '1.930',
      fileSize: '56',
      color: 'bg-blue-500',
    },
    {
      title: 'Constitutive Document',
      fileCount: '1.930',
      fileSize: '56',
      color: 'bg-blue-500',
    },
    {
      title: 'Administration Document',
      fileCount: '1.930',
      fileSize: '56',
      color: 'bg-blue-500',
    },
    {
      title: 'Application Form',
      fileCount: '1.930',
      fileSize: '56',
      color: 'bg-blue-500',
    },
  ]

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6'>
      {stats.map((stat, index) => (
        <StatCard
          key={index}
          title={stat.title}
          fileCount={stat.fileCount}
          fileSize={stat.fileSize}
          color={stat.color}
        />
      ))}
    </div>
  )
}
