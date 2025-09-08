import { Icons } from '@/components/ui/icons'

const PermissionTable = ({
  permissions,
  onChange,
  disabled,
}: {
  permissions: any[]
  onChange: (idx: number, key: string, value: boolean) => void
  disabled?: boolean
}) => (
  <div className='overflow-x-auto'>
    <table className='min-w-full border-collapse'>
      <thead>
        <tr className='bg-gray-50'>
          <th className='text-left px-4 py-2'>Module</th>
          <th className='text-center px-4 py-2'>Create</th>
          <th className='text-center px-4 py-2'>Read</th>
          <th className='text-center px-4 py-2'>Update</th>
          <th className='text-center px-4 py-2'>Delete</th>
        </tr>
      </thead>
      <tbody>
        {permissions.map((perm, idx) => (
          <tr key={perm.module} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
            <td className='px-4 py-2'>{perm.module}</td>
            {['create', 'read', 'update', 'delete'].map((key) => (
              <td className='text-center px-4 py-2' key={key}>
                <button
                  type='button'
                  className='w-5 h-5'
                  onClick={() => onChange(idx, key, !perm[key])}
                  disabled={disabled}
                >
                  {perm[key] ? (
                    <Icons.CheckCircle className='w-5 h-5 text-green' />
                  ) : (
                    <Icons.X className='w-5 h-5 text-red' />
                  )}
                </button>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export default PermissionTable
