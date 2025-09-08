import { useRouter } from 'next/router'

import { Icons } from '../icons'
import { removeStore } from '@/store'
import { cn } from '@/lib/utils'

import { useMenu } from '@/contexts/menu'

import { useGetProfile, useLogout } from '@/query/auth'

import IdxText from '../wppStreamText'
import { useMemo } from 'react'
import Link from 'next/link'

const Logout = () => {
  const router = useRouter()

  const { mutate, isPending } = useLogout({
    onSuccess: () => {
      removeStore()
      router.replace('/auth/login')
    },
  })

  const { isSidebarCollapse, isMobileMenuOpen } = useMenu()

  const { data } = useGetProfile()

  const profile = useMemo(() => {
    return {
      first_name: data?.data?.data?.first_name || 'Dimas',
      last_name: data?.data?.data?.last_name || 'Adhikoro',
      position: data?.data?.data?.position || 'Super Admin',
    }
  }, [data])

  return (
    <div
      className={cn('h-[126px] w-full pb-6 flex flex-col items-center gap-3', [
        isSidebarCollapse ? 'px-4' : 'px-6',
        isMobileMenuOpen ? '' : 'hidden lg:flex',
      ])}
    >
      <div className='h-[1px] w-full bg-greyscale-3'></div>
      <div
        className={cn(
          'w-full p-3 flex items-center gap-3   rounded-lg shadow-1 bg-greyscale-0',
          isSidebarCollapse ? 'justify-center' : 'justify-between',
        )}
      >
        {!isSidebarCollapse && (
          <Link href='/profile' className='flex items-center gap-3'>
            <div className='w-9 h-9 rounded-full bg-main'></div>
            <div className='flex flex-col text-left flex-1'>
              <div className='plabs-body-semibold-14 text-main'>{`${profile?.first_name} ${profile?.last_name}`}</div>
              <div className='plabs-title-regular-10 text-greyscale-6'>{profile?.position}</div>
            </div>
          </Link>
        )}
        <button onClick={mutate} disabled={isPending}>
          <Icons.Logout className='w-4 h-4' />
        </button>
      </div>

      {!isSidebarCollapse && <IdxText />}
    </div>
  )
}

export default Logout
