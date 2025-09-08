import { Route } from '../interfaces/route'
import { Icons } from '@/components/ui/icons'

export const portalRoutes: Route[] = [
  {
    id: 101,
    link: '/portal',
    mainPath: 'portal',
    title: 'Dashboard',
    icon: <Icons.DashboardIcon className='size-6' />,
    isShow: true,
    submenus: [],
  },
  {
    id: 102,
    link: '#',
    mainPath: 'billing',
    title: 'Billing',
    icon: <Icons.BillingIcon className='size-6' />,
    isShow: true,
    submenus: [
      {
        id: 1021,
        link: '/portal/billing/invoice-data',
        title: 'Invoice Data',
        icon: <Icons.BillingIcon className='size-6' />,

        submenus: [],
      },
    ],
  },
  {
    id: 103,
    link: '#',
    mainPath: 'report',
    title: 'Report',
    icon: <Icons.ReportIcon className='size-6' />,
    isShow: true,
    submenus: [
      {
        id: 1031,
        link: '/portal/report/unit-of-count',
        title: 'Unit of Count',
        icon: <Icons.ReportIcon className='size-6' />,
        submenus: [],
      },
      {
        id: 1032,
        link: '/portal/report/aum',
        title: 'AUM Report',
        icon: <Icons.ReportIcon className='size-6' />,
        submenus: [],
      },
    ],
  },
  {
    id: 104,
    link: '#',
    mainPath: 'record',
    title: 'Record',
    icon: <Icons.ContractIcon className='size-6' />,
    isShow: true,
    submenus: [
      {
        id: 1041,
        link: '/portal/record/approval',
        title: 'Approval',
        icon: <Icons.ContractIcon className='size-6' />,
        submenus: [],
      },
      {
        id: 1042,
        link: '/portal/record/inquiry',
        title: 'Inquiry',
        icon: <Icons.ContractIcon className='size-6' />,
        submenus: [],
      },
    ],
  },
  {
    id: 105,
    link: '#',
    mainPath: 'product',
    title: 'Product',
    icon: <Icons.ClipboardList className='size-6' />,
    isShow: true,
    submenus: [
      {
        id: 1051,
        link: '/portal/product/product-data',
        title: 'Market Data Product',
        icon: <Icons.ClipboardList className='size-6' />,
        submenus: [],
      },
      {
        id: 1052,
        link: '/portal/product/product-index-license',
        title: 'Index License Product',
        icon: <Icons.ClipboardList className='size-6' />,
        submenus: [],
      },
      {
        id: 1053,
        link: '/portal/product/product-one-time-purchase',
        title: 'Historical Product',
        icon: <Icons.ClipboardList className='size-6' />,
        submenus: [],
      },
      // {
      //   id: 1054,
      //   link: '/portal/product/product-subscription-order',
      //   title: 'Product Subscription & Order',
      //   icon: <Icons.ClipboardList className='size-6' />,
      //   submenus: [],
      // },
    ],
  },
]
