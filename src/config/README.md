# Application Routes Configuration

## Overview

Aplikasi ini dibagi menjadi dua bagian utama:

- **Core Application**: Aplikasi utama yang berisi fitur auth, billing, licensee, mailbox, product, dan report
- **Portal Application**: Aplikasi terpisah untuk portal yang akan dikembangkan secara bertahap

## Structure

```
src/config/
├── routes.tsx           # DEPRECATED - Gunakan routes-core.tsx dan routes-portal.tsx
├── routes-core.tsx      # Routes untuk Core Application
├── routes-portal.tsx    # Routes untuk Portal Application
└── README.md           # Dokumentasi ini
```

## Usage

### Core Application Routes

```typescript
import { coreRoutes } from '@/config/routes-core'
```

**Available Routes:**

- `/` - Home Dashboard
- `/billing/*` - Billing management
- `/mailbox/*` - Email management
- `/licensee/*` - Licensee management
- `/product/*` - Product management (including product-control)
- `/report/*` - Reporting features

### Portal Application Routes

```typescript
import { portalRoutes } from '@/config/routes-portal'
```

**Available Routes:**

- `/portal` - Portal Dashboard
- `/portal/registration/*` - Registration management (coming soon)

## Automatic Route Detection

System secara otomatis mendeteksi aplikasi berdasarkan URL:

- URL yang dimulai dengan `/portal` → Portal Application
- URL lainnya → Core Application

```typescript
import { getCurrentApp } from '@/utils/appUtils'

const app = getCurrentApp('/portal/registration') // returns 'portal'
const app = getCurrentApp('/billing/invoices') // returns 'core'
```

## Navigation Context

Navigation context secara otomatis memuat routes yang sesuai berdasarkan aplikasi saat ini:

```typescript
// src/contexts/navigation.tsx
const currentApp = getCurrentApp(pathname)
const routes = currentApp === 'portal' ? portalRoutes : coreRoutes
```

## Layout Components

### Core Application

```typescript
import Dashboard from '@/components/ui/layout/dashboard'

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}
```

### Portal Application

```typescript
import PortalDashboard from '@/components/ui/layout/portalDashboard'

Page.getLayout = function getLayout(page: any) {
  return <PortalDashboard>{page}</PortalDashboard>
}
```

## Adding New Routes

### For Core Application

Edit `src/config/routes-core.tsx` dan tambahkan route baru:

```typescript
{
  id: 10,
  link: '/new-feature',
  mainPath: 'new-feature',
  title: 'New Feature',
  icon: <Icons.NewIcon className='size-6' />,
  isCollapse: false,
  isShow: true,
  submenus: [],
}
```

### For Portal Application

Edit `src/config/routes-portal.tsx` dan tambahkan route baru:

```typescript
{
  id: 103,
  link: '/portal/new-portal-feature',
  mainPath: 'portal/new-portal-feature',
  title: 'New Portal Feature',
  icon: <Icons.NewIcon className='size-6' />,
  isCollapse: false,
  isShow: true,
  submenus: [],
}
```

## Migration Guide

Jika Anda memiliki kode yang menggunakan `routes.tsx` lama:

**Before:**

```typescript
import { routes } from '@/config/routes'
```

**After:**

```typescript
import { coreRoutes } from '@/config/routes-core'
import { portalRoutes } from '@/config/routes-portal'
import { getCurrentApp } from '@/utils/appUtils'

// Dalam component:
const pathname = usePathname()
const currentApp = getCurrentApp(pathname)
const routes = currentApp === 'portal' ? portalRoutes : coreRoutes
```

## Best Practices

1. **Consistent ID Numbering**:

   - Core routes: 1-99
   - Portal routes: 100+

2. **Path Conventions**:

   - Core paths: `/feature-name`
   - Portal paths: `/portal/feature-name`

3. **Layout Usage**:
   - Always gunakan layout yang sesuai (Dashboard vs PortalDashboard)
   - Portal pages harus menggunakan PortalDashboard layout
