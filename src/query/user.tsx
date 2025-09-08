import { BaseTableResponse } from '@/schemas/shared'
import { useTableQuery } from './table'
import { TableUser } from '@/schemas/user'

export const useGetUsers = () => {
  return useTableQuery<BaseTableResponse<TableUser>>({
    filterKeys: ['status', 'start_created_at', 'end_created_at'],
    path: `/`,
    key: ['list-user'],
  })
}

export const useGetUsersDND = () => {
  return useTableQuery<BaseTableResponse<TableUser>>({
    filterKeys: ['status', 'start_created_at', 'end_created_at'],
    path: `/`,
    key: ['list-user'],
    params: {
      limit: 9999,
    },
  })
}
