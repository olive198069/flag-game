import { useState } from 'react'

export default function FlagImage({ flagSvg, flagPng, countryName }) {
  const [loaded, setLoaded] = useState(false)
  const [src, setSrc] = useState(flagSvg)

  function handleError() {
    if (src !== flagPng) {
      setSrc(flagPng)
    }
  }

  return (
    <div className="relative w-full aspect-[3/2] max-w-sm mx-auto">
      {/* Loading skeleton */}
      {!loaded && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-xl" />
      )}
      <img
        key={src}
        src={src}
        alt={`${countryName} 的國旗`}
        onLoad={() => setLoaded(true)}
        onError={handleError}
        className={`w-full h-full object-contain rounded-xl shadow-md transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}
