import { useState } from 'react'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import Badge from '@/components/ui/badge'
import CardBorder from '@/components/ui/card/cardBorder'
import Export from '@/components/ui/button/export'
import TableSearch from '@/components/ui/table/core/tableSearch'

const STATUS = [
  { key: 'new', label: 'New Record', color: 'bg-blue-100' },
  { key: 'progress', label: 'On Progress', color: 'bg-yellow-100' },
  { key: 'completed', label: 'Completed', color: 'bg-green-100' },
  { key: 'spam', label: 'Spam or Cancel', color: 'bg-red-100' },
]

const DUMMY_DATA = [
  {
    id: '00136',
    uniqueId: 'inquiry-001',
    company: 'PT Bank Central Asia TBK',
    name: 'Edi Rahmadi',
    type: 'Foreign',
    message: 'I want to subscribe IDX Data License',
    product: '',
    status: 'new',
    date: '24 January 2025',
    time: '12:40:28',
    handler: '',
  },
  {
    id: '00137',
    uniqueId: 'inquiry-002',
    company: 'PT Bank Central Asia TBK',
    name: 'Edi Rahmadi',
    type: 'Local',
    message: `I'm trying to subscribe to a new product, but I'm having some trouble figuring out how to do it. I'm not entirely sure what steps I need to take, and I could really use some help or guidance to complete the subscription process. If someone could assist me or walk me through it, I'd really appreciate it.`,
    product: '',
    status: 'new',
    date: '24 January 2025',
    time: '12:40:28',
    handler: '',
  },
  {
    id: '00138',
    uniqueId: 'inquiry-003',
    company: 'PT Bank Central Asia TBK',
    name: 'Edi Rahmadi',
    type: 'Foreign',
    message: `I'm trying to subscribe to a new product, but I'm having some trouble figuring out how to do it. I'm not entirely sure what steps I need to take, and I could really use some help or guidance to complete the subscription process. If someone could assist me or walk me through it, I'd really appreciate it.\nProduct: IDX ITCH Total View`,
    product: 'IDX ITCH Total View',
    status: 'progress',
    date: '24 January 2025',
    time: '12:49:28',
    handler: 'Dimas Adhikoro',
  },
  {
    id: '00139',
    uniqueId: 'inquiry-004',
    company: 'PT Bank Central Asia TBK',
    name: 'Edi Rahmadi',
    type: 'Foreign',
    message: 'I want to subscribe IDX Data License\nProduct: IDX ITCH Total View',
    product: 'IDX ITCH Total View',
    status: 'completed',
    date: '24 January 2025',
    time: '12:40:28',
    handler: 'Dimas Adhikoro',
  },
  {
    id: '00140',
    uniqueId: 'inquiry-005',
    company: 'PT Bank Central Asia TBK',
    name: 'Edi Rahmadi',
    type: 'Foreign',
    message: `I'm trying to subscribe to a new product, but I'm having some trouble figuring out how to do it. I'm not entirely sure what steps I need to take, and I could really use some help or guidance to complete the subscription process. If someone could assist me or walk me through it, I'd really appreciate it.\nProduct: IDX ITCH Total View`,
    product: 'IDX ITCH Total View',
    status: 'spam',
    date: '24 January 2025',
    time: '12:40:28',
    handler: '',
  },
]

function groupByStatus(data: any) {
  return STATUS.reduce((acc, col) => {
    acc[col.key] = data.filter((d: any) => d.status === col.key)
    return acc
  }, {} as Record<string, typeof DUMMY_DATA>)
}

function InquiryCard({
  inquiry,
  onDragStart,
}: {
  inquiry: (typeof DUMMY_DATA)[0]
  onDragStart: (inquiry: any) => void
}) {
  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('text/plain', inquiry.uniqueId)
    e.dataTransfer.effectAllowed = 'move'
    onDragStart(inquiry)
  }

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className='bg-white rounded-lg shadow-sm border border-greyscale-3 overflow-hidden mb-4 cursor-move hover:shadow-md transition-shadow'
    >
      {/* Header with company name */}
      <div className='bg-red-800 text-white px-4 py-3'>
        <div className='plabs-title-medium-14'>{inquiry.company}</div>
      </div>

      {/* Content */}
      <div className='p-4 flex flex-col gap-3'>
        {/* ID and Type Badge */}
        <div className='flex items-center justify-between'>
          <span className='plabs-caption-regular-12 text-greyscale-7'>#{inquiry.id}</span>
          <Badge
            className={`text-xs ${
              inquiry.type === 'Local' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
            }`}
          >
            {inquiry.type}
          </Badge>
        </div>

        {/* Name */}
        <div className='plabs-title-medium-14 text-greyscale-10'>{inquiry.name}</div>

        {/* Message */}
        <div className='flex-1'>
          <p className='plabs-body-regular-14 text-greyscale-8 leading-relaxed'>{inquiry.message}</p>
        </div>

        {/* Footer with date/time */}
        <div className='flex items-center justify-between text-xs text-greyscale-6'>
          <div>{inquiry.date}</div>
          <div>{inquiry.time}</div>
        </div>
      </div>
    </div>
  )
}

const LicenseeInquiryPipelines = () => {
  const [search, setSearch] = useState('')
  const [pipelines, setPipelines] = useState(() => groupByStatus(DUMMY_DATA))
  const [draggedItem, setDraggedItem] = useState<any>(null)

  // Filtered data by search
  const filtered = Object.fromEntries(
    Object.entries(pipelines).map(([status, arr]) => [
      status,
      arr.filter(
        (d) =>
          d.company.toLowerCase().includes(search.toLowerCase()) ||
          d.name.toLowerCase().includes(search.toLowerCase()) ||
          d.id.includes(search) ||
          d.product.toLowerCase().includes(search.toLowerCase()),
      ),
    ]),
  )

  const handleDragStart = (inquiry: any) => {
    setDraggedItem(inquiry)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e: React.DragEvent, targetStatus: string) => {
    e.preventDefault()

    const draggedId = e.dataTransfer.getData('text/plain')
    if (!draggedItem || draggedItem.uniqueId !== draggedId) return

    // Don't move if same status
    if (draggedItem.status === targetStatus) return

    setPipelines((prev) => {
      const newPipelines = { ...prev }

      // Remove from source
      newPipelines[draggedItem.status] = newPipelines[draggedItem.status].filter((item) => item.uniqueId !== draggedId)

      // Add to target with updated status
      const updatedItem = { ...draggedItem, status: targetStatus }
      newPipelines[targetStatus] = [...newPipelines[targetStatus], updatedItem]

      return newPipelines
    })

    setDraggedItem(null)
  }

  const handleDragEnd = () => {
    setDraggedItem(null)
  }

  return (
    <div className='flex flex-col gap-6'>
      <CardBorder className='w-full h-max space-y-6 bg-greyscale-0'>
        <div className='w-full flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Icons.FolderIcon className='w-5 h-5 text-brand' />
            <div className='plabs-title-medium-16 text-greyscale-10'>Inquiry Sales Pipeline Record</div>
          </div>
          <div className='flex items-center gap-3'>
            <Button className='btn-brand btn-sm' icon={<Icons.Plus className='w-4 h-4' />} iconPosition='left'>
              Add New Record
            </Button>
            <Export />
          </div>
        </div>

        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-4'>
            <TableSearch placeholder='Search Inquiry Record' />
            <Button
              icon={<Icons.Filter className='w-4 h-4' />}
              className='btn-outline-greyscale btn-sm'
              iconPosition='left'
              onClick={() => {}}
            >
              Filter
            </Button>
          </div>
        </div>

        {/* Kanban Board */}
        <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4'>
          {STATUS.map((col) => (
            <div
              key={col.key}
              className='flex flex-col rounded-lg min-h-[200px] bg-greyscale-1 p-2'
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, col.key)}
            >
              <div className={`plabs-title-medium-16 mb-2 px-4 py-4 rounded-t-lg ${col.color}`}>{col.label}</div>
              <div
                className={`flex flex-col gap-2 p-2 ${col.color} bg-opacity-50`}
                style={{ backgroundColor: undefined }}
              >
                {filtered[col.key].length === 0 ? (
                  <div className='text-greyscale-5 text-center py-8 border-2 border-dashed border-greyscale-3 rounded-lg'>
                    Drop cards here
                  </div>
                ) : (
                  filtered[col.key].map((inquiry) => (
                    <InquiryCard key={inquiry.uniqueId} inquiry={inquiry} onDragStart={handleDragStart} />
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </CardBorder>
    </div>
  )
}

export default LicenseeInquiryPipelines
