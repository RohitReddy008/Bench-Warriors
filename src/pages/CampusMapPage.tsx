import { useEffect, useRef, useState } from 'react'
import { Loader } from '@googlemaps/js-api-loader'
import { MapPin, Navigation, Store } from 'lucide-react'

interface Seller {
  id: number
  name: string
  location: string
  products: number
  lat: number
  lng: number
}

export default function CampusMapPage() {
  const mapRef = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<google.maps.Map | null>(null)
  const [selectedSeller, setSelectedSeller] = useState<Seller | null>(null)

  // NHCE campus location and seller locations
  const campusCenter = { lat: 12.93438, lng: 77.6922 }
  
  const sellers: Seller[] = [
    { 
      id: 1, 
      name: 'Priya Sharma', 
      location: 'Netaji Subhash Chandra Bose Block, Room 204', 
      products: 12,
      lat: 12.93500,
      lng: 77.69180
    },
    { 
      id: 2, 
      name: 'Rahul Verma', 
      location: 'Sardar Vallabhbhai Patel Block, Workshop', 
      products: 8,
      lat: 12.93380,
      lng: 77.69280
    },
    { 
      id: 3, 
      name: 'Ananya Patel', 
      location: 'Sardar Vallabhbhai Patel Block, ECE Wing', 
      products: 15,
      lat: 12.93520,
      lng: 77.69150
    },
    { 
      id: 4, 
      name: 'Karthik Reddy', 
      location: 'Library & Information Centre', 
      products: 10,
      lat: 12.93450,
      lng: 77.69200
    },
    { 
      id: 5, 
      name: 'Sneha Iyer', 
      location: 'Student Recreation Center - Nirvana', 
      products: 6,
      lat: 12.93400,
      lng: 77.69250
    }
  ]

  useEffect(() => {
    const initMap = async () => {
      const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY
      
      if (!apiKey) {
        console.warn('Google Maps API key not found. Please add VITE_GOOGLE_MAPS_API_KEY to your .env file')
        return
      }

      const loader = new Loader({
        apiKey: apiKey,
        version: 'weekly',
        libraries: ['places', 'marker']
      })

      try {
        await loader.load()
        
        if (mapRef.current) {
          const mapInstance = new google.maps.Map(mapRef.current, {
            center: campusCenter,
            zoom: 16,
            mapTypeId: 'roadmap',
            styles: [
              {
                featureType: 'poi.school',
                elementType: 'geometry',
                stylers: [{ color: '#e8d5f5' }]
              }
            ]
          })

          setMap(mapInstance)

          // Add campus center marker
          new google.maps.Marker({
            position: campusCenter,
            map: mapInstance,
            title: 'New Horizon College of Engineering',
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: 10,
              fillColor: '#9333ea',
              fillOpacity: 0.4,
              strokeColor: '#9333ea',
              strokeWeight: 2
            }
          })

          // Add seller markers
          sellers.forEach((seller) => {
            const marker = new google.maps.Marker({
              position: { lat: seller.lat, lng: seller.lng },
              map: mapInstance,
              title: seller.name,
              icon: {
                path: google.maps.SymbolPath.BACKWARD_CLOSED_ARROW,
                scale: 6,
                fillColor: '#3b82f6',
                fillOpacity: 1,
                strokeColor: '#ffffff',
                strokeWeight: 2,
                rotation: 180
              }
            })

            const infoWindow = new google.maps.InfoWindow({
              content: `
                <div style="padding: 8px;">
                  <h3 style="font-weight: bold; margin-bottom: 4px;">${seller.name}</h3>
                  <p style="color: #666; font-size: 14px; margin-bottom: 4px;">${seller.location}</p>
                  <p style="color: #9333ea; font-size: 14px;">${seller.products} products available</p>
                </div>
              `
            })

            marker.addListener('click', () => {
              infoWindow.open(mapInstance, marker)
              setSelectedSeller(seller)
            })
          })
        }
      } catch (error) {
        console.error('Error loading Google Maps:', error)
      }
    }

    initMap()
  }, [])

  const navigateToSeller = (seller: Seller) => {
    if (map) {
      map.panTo({ lat: seller.lat, lng: seller.lng })
      map.setZoom(18)
      setSelectedSeller(seller)
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900">Campus Map</h1>
        <p className="text-gray-600 mt-2">Find sellers and their workshop locations on campus</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-purple-100">
            <div 
              ref={mapRef} 
              className="w-full h-[600px]"
              style={{ minHeight: '600px' }}
            >
              {!import.meta.env.VITE_GOOGLE_MAPS_API_KEY && (
                <div className="h-full bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
                  <div className="text-center p-8">
                    <MapPin className="w-16 h-16 text-purple-600 mx-auto mb-4" />
                    <p className="text-gray-900 font-semibold mb-2">Google Maps API Key Required</p>
                    <p className="text-sm text-gray-600 mb-4">Add your API key to .env file:</p>
                    <code className="bg-white px-4 py-2 rounded text-sm">VITE_GOOGLE_MAPS_API_KEY=your_key</code>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Active Sellers</h2>
          {sellers.map((seller) => (
            <div 
              key={seller.id} 
              className={`bg-white rounded-xl shadow-lg p-4 border transition-all cursor-pointer ${
                selectedSeller?.id === seller.id 
                  ? 'border-purple-500 shadow-xl' 
                  : 'border-purple-100 hover:shadow-xl'
              }`}
              onClick={() => navigateToSeller(seller)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <Store className="w-5 h-5 text-purple-600" />
                    <h3 className="font-bold text-gray-900">{seller.name}</h3>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600 mt-2">
                    <MapPin className="w-4 h-4" />
                    <span>{seller.location}</span>
                  </div>
                  <p className="text-sm text-purple-600 mt-2 font-semibold">{seller.products} products available</p>
                </div>
                <button 
                  className="p-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    navigateToSeller(seller)
                  }}
                >
                  <Navigation className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
