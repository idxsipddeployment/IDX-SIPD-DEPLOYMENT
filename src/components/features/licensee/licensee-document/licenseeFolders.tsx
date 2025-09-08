import CardBorder from '@/components/ui/card/cardBorder'
import Image from 'next/image'

const FOLDERS = [
  {
    name: 'Personal Document',
    files: 1930,
    size: 56,
  },
  {
    name: 'Constitutive Document',
    files: 1930,
    size: 56,
  },
  {
    name: 'Administration Document',
    files: 1930,
    size: 56,
  },
  {
    name: 'Application Form',
    files: 1930,
    size: 56,
  },
]

const FolderCard = ({ title, files, size }: { title: string; files: number; size: number }) => (
  <CardBorder className='p-4 bg-greyscale-0'>
    <div className='flex items-center gap-4'>
      <Image src='/folder.png' alt='folder' width={48} height={48} />
      <div className='flex flex-col gap-1'>
        <div className='plabs-title-medium-16 text-greyscale-10'>{title}</div>
        <div className='plabs-caption-regular-14 text-greyscale-6 flex items-center gap-3'>
          <div>{files} Files</div>
          <div>•</div>
          <div>{size} MB</div>
        </div>
      </div>
    </div>
  </CardBorder>
)

const LicenseeFolders = () => {
  return (
    <div className='grid grid-cols-4 gap-4'>
      {FOLDERS.map((folder) => (
        <FolderCard key={folder.name} title={folder.name} files={folder.files} size={folder.size} />
      ))}
    </div>
  )
}

export default LicenseeFolders
