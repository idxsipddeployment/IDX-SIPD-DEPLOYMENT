import { Route } from '../interfaces/route'
import { Icons } from '@/components/ui/icons'

// DEPRECATED: This file is kept for backward compatibility
// Use routes-core.tsx and routes-portal.tsx instead
export const routes: Route[] = [
  {
    id: 1,
    link: '/',
    mainPath: '/',
    title: 'Home',
    icon: <Icons.DashboardIcon className='size-6' />,
    isCollapse: false,
    isShow: true,
    submenus: [],
  },
  {
    id: 2,
    link: '/billing',
    mainPath: 'billing',
    title: 'Billing',
    icon: <Icons.BillingIcon className='size-6' />,
    isCollapse: true,
    isShow: true,
    submenus: [
      {
        id: 21,
        link: '/billing/invoice-data',
        title: 'Invoice Data',
        submenus: [],
      },
      {
        id: 22,
        link: '/billing/generate-invoice',
        title: 'Generate Invoice',
        submenus: [],
      },
      {
        id: 23,
        link: '/billing/payment-history',
        title: 'Payment History',
        submenus: [],
      },
      {
        id: 24,
        link: '/billing/security-deposit',
        title: 'Security Deposit',
        submenus: [],
      },
    ],
  },
  // {
  //   id: 3,
  //   link: '/mailbox',
  //   mainPath: 'mailbox',
  //   title: 'Mailbox',
  //   icon: <Icons.MailIcon className='size-6' />,
  //   isCollapse: true,
  //   isShow: true,
  //   submenus: [
  //     // {
  //     //   id: 30,
  //     //   link: '/mailbox/broadcast',
  //     //   title: 'Broadcast',
  //     //   submenus: [],
  //     // },
  //     // {
  //     //   id: 32,
  //     //   link: '/mailbox/mail',
  //     //   title: 'Mail',
  //     //   submenus: [],
  //     // },
  //     {
  //       id: 33,
  //       link: '/mailbox/user-email-database',
  //       title: 'User Email Database',
  //       submenus: [],
  //     },
  //   ],
  // },
  {
    id: 4,
    link: '/licensee',
    mainPath: 'licensee',
    title: 'Licensee',
    icon: <Icons.UsersIcon className='size-6' />,
    isCollapse: true,
    isShow: true,
    submenus: [
      {
        id: 41,
        link: '/licensee/data',
        title: 'Licensee Data',
        submenus: [
          {
            id: 411,
            link: '/licensee/data/[id]',
            title: 'Licensee Data Detail',
            isDetailPage: true,
            submenus: [
              {
                id: 4111,
                link: '/licensee/data/[id]/address/[addressId]',
                title: 'Address Detail',
                isDetailPage: true,
                submenus: [],
              },
              {
                id: 4112,
                link: '/licensee/data/[id]/pic/[picId]',
                title: 'PIC Detail',
                isDetailPage: true,
                submenus: [],
              },
              {
                id: 4113,
                link: '/licensee/data/[id]/subscription/[subscriptionId]',
                title: 'Subscription Detail',
                isDetailPage: true,
                submenus: [],
              },
            ],
          },
        ],
      },
      {
        id: 42,
        link: '/licensee/document',
        title: 'Document',
        submenus: [
          {
            id: 421,
            link: '/licensee/document/add-document',
            title: 'Add Document',
            submenus: [],
          },
          {
            id: 422,
            link: '/licensee/document/[id]',
            title: 'Document Detail',
            isDetailPage: true,
            submenus: [],
          },
        ],
      },
      {
        id: 43,
        link: '/licensee/control',
        title: 'Licensee Control',
        isVirtual: true,
        submenus: [
          {
            id: 431,
            link: '/licensee/control/account-type',
            title: 'Account Type',
            submenus: [
              {
                id: 4311,
                link: '/licensee/control/account-type/[id]',
                title: 'Account Type Detail',
                isDetailPage: true,
                submenus: [],
              },
              {
                id: 4312,
                link: '/licensee/control/account-type/add',
                title: 'Add Account Type',
                submenus: [],
              },
            ],
          },
          {
            id: 432,
            link: '/licensee/control/company-type',
            title: 'Company Type',
            submenus: [
              {
                id: 4321,
                link: '/licensee/control/company-type/[id]',
                title: 'Company Type Detail',
                isDetailPage: true,
                submenus: [],
              },
              {
                id: 4322,
                link: '/licensee/control/company-type/add',
                title: 'Add Company Type',
                submenus: [],
              },
            ],
          },
          {
            id: 433,
            link: '/licensee/control/constitutive-document',
            title: 'Constitutive Document',
            submenus: [
              {
                id: 4311,
                link: '/licensee/control/constitutive-document/[id]',
                title: 'Constitutive Document Detail',
                isDetailPage: true,
                submenus: [
                  {
                    id: 43311,
                    link: '/licensee/control/constitutive-document/[id]/[docId]',
                    title: 'Constitutive CLAS Detail',
                    isDetailPage: true,
                    submenus: [],
                  },
                  {
                    id: 43312,
                    link: '/licensee/control/constitutive-document/[id]/new',
                    title: 'Add Constitutive CLAS',
                    submenus: [],
                  },
                ],
              },
              {
                id: 4332,
                link: '/licensee/control/constitutive-document/add',
                title: 'Add Constitutive Document',
                submenus: [],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 5,
    link: '/record',
    mainPath: 'record',
    title: 'Record',
    icon: <Icons.ContractIcon className='size-6' />,
    isCollapse: true,
    isShow: true,
    submenus: [
      {
        id: 51,
        link: '/record/approval-record',
        title: 'Approval Record',
        submenus: [
          {
            id: 511,
            link: '/record/approval-record',
            title: 'Approval Record List',
            submenus: [],
          },
          {
            id: 512,
            link: '/record/approval-record/add-approval-record',
            title: 'Add Approval Record',
            submenus: [],
          },
          {
            id: 513,
            link: '/record/approval-record/[id]',
            title: 'Approval Record Detail',
            isDetailPage: true,
            submenus: [],
          },
        ],
      },
      {
        id: 52,
        link: '/record/licensee-inquiry',
        title: 'Licensee Inquiry',
        submenus: [
          {
            id: 521,
            link: '/record/licensee-inquiry',
            title: 'Licensee Inquiry List',
            submenus: [],
          },
          {
            id: 522,
            link: '/record/licensee-inquiry/add-licensee-inquiry',
            title: 'Add Licensee Inquiry',
            submenus: [],
          },
          {
            id: 523,
            link: '/record/licensee-inquiry/[id]',
            title: 'Licensee Inquiry Detail',
            isDetailPage: true,
            submenus: [],
          },
        ],
      },
      {
        id: 53,
        link: '/record/inquiry-sales-pipeline-record',
        title: 'Inquiry Sales Pipeline Record',
        submenus: [
          {
            id: 531,
            link: '/record/inquiry-sales-pipeline-record',
            title: 'Inquiry Sales Pipeline Record List',
            submenus: [],
          },
          {
            id: 532,
            link: '/record/inquiry-sales-pipeline-record/add-inquiry-sales-pipeline-record',
            title: 'Add Inquiry Sales Pipeline Record',
            submenus: [],
          },
          {
            id: 533,
            link: '/record/inquiry-sales-pipeline-record/[id]',
            title: 'Inquiry Sales Pipeline Record Detail',
            isDetailPage: true,
            submenus: [],
          },
        ],
      },
      {
        id: 54,
        link: '/record/internal-inquiry',
        title: 'Internal Inquiry',
        submenus: [
          {
            id: 541,
            link: '/record/internal-inquiry',
            title: 'Internal Inquiry List',
            submenus: [],
          },
          {
            id: 542,
            link: '/record/internal-inquiry/add-internal-inquiry',
            title: 'Add Internal Inquiry',
            submenus: [],
          },
          {
            id: 543,
            link: '/record/internal-inquiry/[id]',
            title: 'Internal Inquiry Detail',
            isDetailPage: true,
            submenus: [],
          },
        ],
      },
      {
        id: 55,
        link: '/record/user-email-database',
        title: 'User Email Database',
        submenus: [
          {
            id: 551,
            link: '/record/user-email-database',
            title: 'User Email Database List',
            submenus: [],
          },
          {
            id: 552,
            link: '/record/user-email-database/add-user-email-database',
            title: 'Add User Email Database',
            submenus: [],
          },
          {
            id: 553,
            link: '/record/user-email-database/[id]',
            title: 'User Email Database Detail',
            isDetailPage: true,
            submenus: [],
          },
        ],
      },
    ],
  },
  {
    id: 6,
    link: '/report',
    mainPath: 'report',
    title: 'Report',
    icon: <Icons.ReportIcon className='size-6' />,
    isCollapse: true,
    isShow: true,
    submenus: [
      {
        id: 61,
        link: '/report/unit-of-count',
        title: 'Unit of Count',
        submenus: [
          {
            id: 611,
            link: '/report/unit-of-count/[id]',
            title: 'Unit of Count Detail',
            isDetailPage: true,
            submenus: [],
          },
        ],
      },
      {
        id: 62,
        link: '/report/asset-under-management',
        title: 'AUM Report',
        submenus: [
          {
            id: 621,
            link: '/report/asset-under-management/[id]',
            title: 'AUM Report Detail',
            isDetailPage: true,
            submenus: [],
          },
        ],
      },
    ],
  },
  {
    id: 7,
    link: '/approval',
    mainPath: 'approval',
    title: 'Approval',
    icon: <Icons.FileCheck className='size-6' />,
    isCollapse: true,
    isShow: true,
    submenus: [
      {
        id: 71,
        link: '/approval/product-approval',
        title: 'Product Approval',
        submenus: [
          {
            id: 711,
            link: '/approval/product-approval/[id]',
            title: 'Product Approval Detail',
            isDetailPage: true,
            submenus: [],
          },
        ],
      },
      {
        id: 72,
        link: '/approval/billing-approval',
        title: 'Billing Approval',
        submenus: [
          {
            id: 721,
            link: '/approval/billing-approval/[id]',
            title: 'Billing Approval Detail',
            isDetailPage: true,
            submenus: [],
          },
        ],
      },
      {
        id: 73,
        link: '/approval/landing-page-content',
        title: 'Landing Page Content',
        submenus: [
          {
            id: 731,
            link: '/approval/landing-page-content/[id]',
            title: 'Landing Page Content Detail',
            isDetailPage: true,
            submenus: [],
          },
        ],
      },
    ],
  },
  {
    id: 8,
    link: '/licensee-approval',
    mainPath: 'licensee-approval',
    title: 'Licensee Approval',
    icon: <Icons.UserCheck2Icon className='size-6' />,
    isCollapse: true,
    isShow: true,
    submenus: [
      {
        id: 81,
        link: '/licensee-approval/subscription',
        title: 'Subscription',
        submenus: [],
      },
      {
        id: 82,
        link: '/licensee-approval/approval-record',
        title: 'Approval Record',
        submenus: [],
      },
      {
        id: 84,
        link: '/licensee-approval/internal-inquiry',
        title: 'Internal Inquiry',
        submenus: [],
      },
      {
        id: 85,
        link: '/licensee-approval/termination',
        title: 'Termination',
        submenus: [],
      },
    ],
  },
  {
    id: 9,
    link: '/product',
    mainPath: 'product',
    title: 'Product',
    icon: <Icons.ClipboardList className='size-6' />,
    isCollapse: true,
    isShow: true,
    submenus: [
      {
        id: 91,
        link: '/product/product-data',
        title: 'Product Data',
        submenus: [
          {
            id: 911,
            link: '/product/product-data/add-product-data',
            title: 'Add New Product',
            isDetailPage: true,
            submenus: [],
          },
          {
            id: 912,
            link: '/product/product-data/[id]',
            title: 'Product Data Detail',
            isDetailPage: true,
            submenus: [],
          },
          {
            id: 913,
            link: '/product/product-data/custom/[id]',
            title: 'Custom Product Data Detail',
            isDetailPage: true,
            submenus: [],
          },
        ],
      },
      {
        id: 92,
        link: '/product/product-index-license',
        title: 'Product Index License',
        submenus: [
          {
            id: 921,
            link: '/product/product-index-license/add-product-index-license',
            title: 'Add New Product',
            isDetailPage: true,
            submenus: [],
          },
          {
            id: 922,
            link: '/product/product-index-license/[id]',
            title: 'Product Index License Detail',
            isDetailPage: true,
            submenus: [],
          },
        ],
      },
      {
        id: 93,
        link: '/product/product-one-time-purchase',
        title: 'Product One Time Purchase',
        submenus: [
          {
            id: 931,
            link: '/product/product-one-time-purchase/add-one-time-purchase',
            title: 'Add New Product',
            submenus: [],
          },
          {
            id: 932,
            link: '/product/product-one-time-purchase/[id]',
            title: 'Product Detail',
            isDetailPage: true,
            submenus: [],
          },
          {
            id: 933,
            link: '/product/product-one-time-purchase/order/[id]',
            title: 'Order Detail',
            isDetailPage: true,
            submenus: [],
          },
        ],
      },
      {
        id: 94,
        link: '/product/product-control',
        title: 'Product Control',
        isVirtual: true,
        submenus: [
          {
            id: 941,
            link: '/product/product-control/usage-purpose',
            title: 'Usage Purpose',
            submenus: [
              {
                id: 9411,
                link: '/product/product-control/usage-purpose/[id]',
                title: 'Usage Purpose Detail',
                isDetailPage: true,
                submenus: [
                  {
                    id: 94110,
                    link: '/product/product-control/usage-purpose/[id]/add-intended-use',
                    title: 'Add New Intended Use',
                    submenus: [],
                  },
                  {
                    id: 94111,
                    link: '/product/product-control/usage-purpose/[id]/intended-use/[useId]',
                    title: 'Intended Use Detail',
                    isDetailPage: true,
                    submenus: [
                      {
                        id: 9411110,
                        link: '/product/product-control/usage-purpose/[id]/intended-use/[useId]/add-tier',
                        title: 'Add New Tier',
                        submenus: [],
                      },
                      {
                        id: 9411111,
                        link: '/product/product-control/usage-purpose/[id]/intended-use/[useId]/tier/[tierId]',
                        title: 'Tier Detail',
                        isDetailPage: true,
                        submenus: [],
                      },
                    ],
                  },
                ],
              },
              {
                id: 9412,
                link: '/product/product-control/usage-purpose/add-usage-purpose',
                title: 'Add New Usage Purpose',
                submenus: [],
              },
            ],
          },
          {
            id: 942,
            link: '/product/product-control/distribution-method',
            title: 'Distribution Method',
            submenus: [
              {
                id: 9421,
                link: '/product/product-control/distribution-method/[id]',
                title: 'Distribution Method Detail',
                isDetailPage: true,
                submenus: [],
              },
              {
                id: 9422,
                link: '/product/product-control/distribution-method/add-distribution-method',
                title: 'Add New Distribution Method',
                submenus: [],
              },
            ],
          },
          {
            id: 943,
            link: '/product/product-control/time-of-distribution',
            title: 'Time of Distribution',
            submenus: [
              {
                id: 9431,
                link: '/product/product-control/time-of-distribution/[id]',
                title: 'Time of Distribution Detail',
                isDetailPage: true,
                submenus: [],
              },
              {
                id: 9432,
                link: '/product/product-control/time-of-distribution/add-time-of-distribution',
                title: 'Add New Time of Distribution',
                submenus: [],
              },
            ],
          },
          {
            id: 944,
            link: '/product/product-control/market-category',
            title: 'Market Category',
            submenus: [
              {
                id: 9441,
                link: '/product/product-control/market-category/[id]',
                title: 'Market Category Detail',
                isDetailPage: true,
                submenus: [],
              },
              {
                id: 9442,
                link: '/product/product-control/market-category/add-market-category',
                title: 'Add New Market Category',
                submenus: [],
              },
            ],
          },
          {
            id: 945,
            link: '/product/product-control/income-classification',
            title: 'Income Classification',
            submenus: [
              {
                id: 9451,
                link: '/product/product-control/income-classification/[id]',
                title: 'Income Classification Detail',
                isDetailPage: true,
                submenus: [],
              },
              {
                id: 9452,
                link: '/product/product-control/income-classification/add-income-classification',
                title: 'Add New Income Classification',
                submenus: [],
              },
            ],
          },
          {
            id: 946,
            link: '/product/product-control/index-classification',
            title: 'Index Classification',
            submenus: [
              {
                id: 9461,
                link: '/product/product-control/index-classification/add-passive-fund',
                title: 'Add New Passive Fund',
                submenus: [],
              },
              {
                id: 9462,
                link: '/product/product-control/index-classification/[id]',
                title: 'Passive Fund Detail',
                isDetailPage: true,
                submenus: [],
              },
            ],
          },
          {
            id: 947,
            link: '/product/product-control/one-time-purchase',
            title: 'One Time Purchase Price Cell',
            submenus: [
              {
                id: 9471,
                link: '/product/product-control/one-time-purchase/equity/add-new-equity',
                title: 'Add New Equity',
                submenus: [],
              },
              {
                id: 9472,
                link: '/product/product-control/one-time-purchase/equity/[id]',
                title: 'Equity Detail',
                isDetailPage: true,
                submenus: [],
              },
              {
                id: 9473,
                link: '/product/product-control/one-time-purchase/cell-price/add-cell-price',
                title: 'Add New Cell Price',
                submenus: [],
              },
              {
                id: 9474,
                link: '/product/product-control/one-time-purchase/cell-price/[id]',
                title: 'Cell Price Detail',
                isDetailPage: true,
                submenus: [],
              },
            ],
          },
          {
            id: 948,
            link: '/product/product-control/terms-conditions',
            title: 'Terms & Conditions',
            submenus: [
              {
                id: 9481,
                link: '/product/product-control/terms-conditions/add-terms-conditions',
                title: 'Add New Terms & Conditions',
                submenus: [],
              },
              {
                id: 9482,
                link: '/product/product-control/terms-conditions/[id]',
                title: 'Terms & Conditions Detail',
                isDetailPage: true,
                submenus: [],
              },
            ],
          },
        ],
      },
      // {
      //   id: 95,
      //   link: '/product/product-transaction',
      //   title: 'EOD Data',
      //   submenus: [],
      // },
    ],
  },
  {
    id: 10,
    link: '/cms',
    mainPath: 'cms',
    title: 'CMS',
    icon: <Icons.Books className='size-6' />,
    isCollapse: true,
    isShow: true,
    submenus: [
      {
        id: 101,
        link: '/cms/home',
        title: 'Home',
        submenus: [
          {
            id: 1011,
            link: '/cms/home/add-slider',
            title: 'Add Home Page Content',
            submenus: [],
          },
          {
            id: 1012,
            link: '/cms/home/[id]',
            title: 'Home Page Content Detail',
            isDetailPage: true,
            submenus: [],
          },
        ],
      },
    ],
  },
  {
    id: 12,
    link: '/guide-and-help',
    mainPath: 'guide-and-help',
    title: 'Guide & Help',
    icon: <Icons.Bookmark2 className='size-6' />,
    isCollapse: true,
    isShow: true,
    submenus: [
      {
        id: 121,
        link: '/guide-and-help/manual-book',
        title: 'Manual Book',
        isVirtual: true,
        submenus: [
          {
            id: 1211,
            link: '/guide-and-help/manual-book/manual-billing',
            title: 'Manual Billing',
            submenus: [
              {
                id: 12111,
                link: '/guide-and-help/manual-book/manual-billing',
                title: 'Manual Billing List',
                submenus: [],
              },
              {
                id: 12112,
                link: '/guide-and-help/manual-book/manual-billing/add-manual-billing',
                title: 'Add Manual Billing',
                submenus: [],
              },
              {
                id: 12113,
                link: '/guide-and-help/manual-book/manual-billing/[id]',
                title: 'Manual Billing Detail',
                isDetailPage: true,
                submenus: [],
              },
            ],
          },
          {
            id: 1212,
            link: '/guide-and-help/manual-book/manual-licensee',
            title: 'Manual Licensee',
            submenus: [
              {
                id: 12121,
                link: '/guide-and-help/manual-book/manual-licensee',
                title: 'Manual Licensee List',
                submenus: [],
              },
              {
                id: 12122,
                link: '/guide-and-help/manual-book/manual-licensee/add-manual-licensee',
                title: 'Add Manual Licensee',
                submenus: [],
              },
              {
                id: 12123,
                link: '/guide-and-help/manual-book/manual-licensee/[id]',
                title: 'Manual Licensee Detail',
                isDetailPage: true,
                submenus: [],
              },
            ],
          },
          {
            id: 1213,
            link: '/guide-and-help/manual-book/manual-product',
            title: 'Manual Product',
            submenus: [
              {
                id: 12131,
                link: '/guide-and-help/manual-book/manual-product',
                title: 'Manual Product List',
                submenus: [],
              },
              {
                id: 12132,
                link: '/guide-and-help/manual-book/manual-product/add-manual-product',
                title: 'Add Manual Product',
                submenus: [],
              },
              {
                id: 12133,
                link: '/guide-and-help/manual-book/manual-product/[id]',
                title: 'Manual Product Detail',
                isDetailPage: true,
                submenus: [],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 13,
    link: '/setting',
    mainPath: 'setting',
    title: 'Settings',
    icon: <Icons.Setting className='size-6' />,
    isCollapse: true,
    isShow: true,
    submenus: [
      {
        id: 131,
        link: '/setting/user',
        title: 'User',
        submenus: [
          {
            id: 1311,
            link: '/setting/user/[id]',
            title: 'User Detail',
            isDetailPage: true,
            submenus: [],
          },
          {
            id: 1312,
            link: '/setting/user/add-user',
            title: 'Add User',
            submenus: [],
          },
        ],
      },
      {
        id: 132,
        link: '/setting/role',
        title: 'Role',
        submenus: [
          {
            id: 1321,
            link: '/setting/role/[id]',
            title: 'Role Detail',
            isDetailPage: true,
            submenus: [],
          },
          {
            id: 1322,
            link: '/setting/role/add-role',
            title: 'Add Role',
            submenus: [],
          },
        ],
      },
      {
        id: 133,
        link: '/setting/system-parameter',
        title: 'System Parameter',
        submenus: [
          {
            id: 1331,
            link: '/setting/system-parameter/edit',
            title: 'Edit',
            isDetailPage: true,
            submenus: [],
          },
        ],
      },
      {
        id: 134,
        link: '/setting/history-log',
        title: 'History Log',
        submenus: [],
      },
    ],
  },

  {
    id: 14,
    link: '/profile',
    title: 'Profile',
    isShow: false,
    mainPath: 'profile',
    icon: <Icons.UsersIcon className='size-6' />,
    isCollapse: true,
    submenus: [
      {
        id: 141,
        link: '/profile/delegate',
        title: 'Delegate',
        isDetailPage: true,
        submenus: [],
      },
    ],
  },
]
