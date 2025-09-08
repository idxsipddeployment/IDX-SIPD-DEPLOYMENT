# Utility Functions

## App Utils (`appUtils.ts`)

Utility functions untuk menentukan konteks aplikasi saat ini (Core vs Portal).

### Functions

#### `getCurrentApp(pathname: string): AppType`

Menentukan tipe aplikasi berdasarkan pathname.

```typescript
import { getCurrentApp } from '@/utils/appUtils'

const app = getCurrentApp('/portal/auth/login') // returns 'portal'
const app = getCurrentApp('/billing/invoices') // returns 'core'
const app = getCurrentApp('/') // returns 'core'
```

#### `isPortalApp(pathname: string): boolean`

Mengecek apakah path saat ini adalah aplikasi portal.

```typescript
import { isPortalApp } from '@/utils/appUtils'

if (isPortalApp(pathname)) {
  // Handle portal-specific logic
}
```

#### `isCoreApp(pathname: string): boolean`

Mengecek apakah path saat ini adalah aplikasi core.

```typescript
import { isCoreApp } from '@/utils/appUtils'

if (isCoreApp(pathname)) {
  // Handle core-specific logic
}
```

#### `getAppBaseUrl(appType: AppType): string`

Mendapatkan base URL untuk aplikasi.

```typescript
import { getAppBaseUrl } from '@/utils/appUtils'

const coreBaseUrl = getAppBaseUrl('core') // returns '/'
const portalBaseUrl = getAppBaseUrl('portal') // returns '/portal'
```

### Types

```typescript
export type AppType = 'core' | 'portal'
```

### Usage Examples

#### In Components

```typescript
'use client'
import { usePathname } from 'next/navigation'
import { getCurrentApp, isPortalApp } from '@/utils/appUtils'

const MyComponent = () => {
  const pathname = usePathname()
  const currentApp = getCurrentApp(pathname)

  return (
    <div>
      <h1>Current App: {currentApp}</h1>
      {isPortalApp(pathname) && <div>Portal-specific content</div>}
    </div>
  )
}
```

#### In Navigation Logic

```typescript
import { getCurrentApp } from '@/utils/appUtils'
import { coreRoutes } from '@/config/routes-core'
import { portalRoutes } from '@/config/routes-portal'

const getAppropriateRoutes = (pathname: string) => {
  const app = getCurrentApp(pathname)
  return app === 'portal' ? portalRoutes : coreRoutes
}
```

#### In Conditional Styling

```typescript
import { isCoreApp } from '@/utils/appUtils'

const getLayoutClass = (pathname: string) => {
  return isCoreApp(pathname) ? 'core-layout-style' : 'portal-layout-style'
}
```
