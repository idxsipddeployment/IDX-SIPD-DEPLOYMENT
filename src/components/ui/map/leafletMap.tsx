'use client'

import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

interface LeafletMapProps {
  className?: string
}

const LeafletMap = ({ className = '' }: LeafletMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return

    // IDX Office coordinates (Gedung Bursa Efek Indonesia)
    const idxLat = -6.2088
    const idxLng = 106.8456

    // Initialize map
    const map = L.map(mapRef.current).setView([idxLat, idxLng], 16)
    mapInstanceRef.current = map

    // Add Google Maps style tiles (CartoDB Positron - clean, minimal style similar to Google Maps)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap contributors © CARTO',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map)

    // Alternative: Mapbox Streets style (more similar to Google Maps)
    // L.tileLayer('https://api.mapbox.com/styles/v1/mapbox/streets-v11/tiles/{z}/{x}/{y}?access_token=YOUR_MAPBOX_TOKEN', {
    //   attribution: '© Mapbox',
    //   maxZoom: 18,
    // }).addTo(map)

    // Custom icon for IDX office (Google Maps style red pin)
    const idxIcon = L.divIcon({
      className: 'custom-div-icon',
      html: `<div style="background-color: #ea4335; width: 24px; height: 24px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; position: relative;">
        <div style="background-color: white; width: 8px; height: 8px; border-radius: 50%; transform: rotate(45deg);"></div>
      </div>`,
      iconSize: [24, 24],
      iconAnchor: [12, 24],
    })

    // Add IDX office marker
    const idxMarker = L.marker([idxLat, idxLng], { icon: idxIcon }).addTo(map)
    idxMarker.bindPopup(`
      <div style="font-family: 'Google Sans', Arial, sans-serif; font-size: 13px; line-height: 1.4; color: #333;">
        <div style="font-weight: 600; color: #1a73e8; margin-bottom: 4px;">Gedung Bursa Efek Indonesia</div>
        <div style="color: #5f6368; font-size: 12px;">
          Tower 1, Lantai 6<br/>
          Jl. Jend. Sudirman Kav 52-53<br/>
          Jakarta Selatan 12190, Indonesia
        </div>
      </div>
    `)

    // Add nearby landmarks with Google Maps style
    const landmarks = [
      {
        name: 'Pacific Place Mall',
        lat: -6.2095,
        lng: 106.844,
        color: '#4285f4',
        icon: '🏢',
        category: 'Shopping Center',
      },
      {
        name: 'The Ritz-Carlton Jakarta, Pacific Place',
        lat: -6.209,
        lng: 106.8435,
        color: '#ea4335',
        icon: '🏨',
        category: 'Hotel',
      },
      {
        name: 'Menara Mandiri',
        lat: -6.208,
        lng: 106.8465,
        color: '#34a853',
        icon: '🏢',
        category: 'Office Building',
      },
      {
        name: 'Assembly Hall',
        lat: -6.2075,
        lng: 106.847,
        color: '#fbbc04',
        icon: '🏛️',
        category: 'Government Building',
      },
    ]

    landmarks.forEach((landmark) => {
      const icon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div style="background-color: ${landmark.color}; width: 20px; height: 20px; border-radius: 50%; border: 2px solid white; box-shadow: 0 1px 3px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; font-size: 10px; color: white;">
          ${landmark.icon}
        </div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      })

      const marker = L.marker([landmark.lat, landmark.lng], { icon }).addTo(map)
      marker.bindPopup(`
        <div style="font-family: 'Google Sans', Arial, sans-serif; font-size: 13px; line-height: 1.4; color: #333;">
          <div style="font-weight: 600; color: #1a73e8; margin-bottom: 2px;">${landmark.name}</div>
          <div style="color: #5f6368; font-size: 11px;">${landmark.category}</div>
        </div>
      `)
    })

    // Add custom CSS for Google Maps style
    const style = document.createElement('style')
    style.textContent = `
      .leaflet-popup-content-wrapper {
        border-radius: 8px !important;
        box-shadow: 0 2px 6px rgba(0,0,0,0.3) !important;
        border: none !important;
      }
      .leaflet-popup-content {
        margin: 12px 16px !important;
        font-family: 'Google Sans', Arial, sans-serif !important;
      }
      .leaflet-popup-tip {
        background: white !important;
        box-shadow: 0 2px 6px rgba(0,0,0,0.3) !important;
      }
      .leaflet-control-zoom {
        border: none !important;
        box-shadow: 0 2px 6px rgba(0,0,0,0.3) !important;
        border-radius: 8px !important;
      }
      .leaflet-control-zoom a {
        background: white !important;
        color: #5f6368 !important;
        border: none !important;
        border-radius: 4px !important;
        margin: 2px !important;
      }
      .leaflet-control-zoom a:hover {
        background: #f1f3f4 !important;
        color: #1a73e8 !important;
      }
    `
    document.head.appendChild(style)

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
      // Remove custom style
      if (style.parentNode) {
        style.parentNode.removeChild(style)
      }
    }
  }, [])

  return (
    <div
      ref={mapRef}
      className={`w-full h-64 rounded-lg overflow-hidden ${className}`}
      style={{ minHeight: '256px' }}
    />
  )
}

export default LeafletMap
