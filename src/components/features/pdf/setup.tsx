import { useEffect, useState } from 'react'
import { Font } from '@react-pdf/renderer'

const Setup = ({ children }: any) => {
  const [isRendered, setRendered] = useState(false)
  useEffect(() => {
    if (isRendered) return

    Font.register({
      family: 'Open Sans',
      fonts: [
        {
          src: '/pdf-assets/openSans/OpenSans-Regular.ttf',
        },
        {
          src: '/pdf-assets/openSans/OpenSans-Italic.ttf',
          fontWeight: 400,
          fontStyle: 'italic',
        },
        {
          src: '/pdf-assets/openSans/OpenSans-Light.ttf',
          fontWeight: 300,
        },
        {
          src: '/pdf-assets/openSans/OpenSans-LightItalic.ttf',
          fontWeight: 300,
          fontStyle: 'italic',
        },
        {
          src: '/pdf-assets/openSans/OpenSans-Medium.ttf',
          fontWeight: 500,
        },
        {
          src: '/pdf-assets/openSans/OpenSans-MediumItalic.ttf',
          fontWeight: 500,
          fontStyle: 'italic',
        },
        {
          src: '/pdf-assets/openSans/OpenSans-Bold.ttf',
          fontWeight: 700,
        },
        {
          src: '/pdf-assets/openSans/OpenSans-BoldItalic.ttf',
          fontWeight: 700,
          fontStyle: 'italic',
        },
      ],
    })

    if (!isRendered) {
      setRendered(true)
    }
  }, [])

  if (!isRendered) return null
  return children
}

export default Setup
