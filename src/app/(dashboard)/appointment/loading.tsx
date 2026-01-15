export default function Loading() {
  return (
    <div className="w-full h-full flex flex-col">
      {/* InfoBar skeleton */}
      <div className="h-16 bg-white border-b px-6 flex items-center gap-4 animate-pulse">
        <div className="h-8 w-48 bg-gray-200 rounded-lg" />
        <div className="h-8 w-32 bg-gray-200 rounded-lg ml-auto" />
      </div>

      <div className="grid grid-cols-3 flex-1 h-0 gap-5 p-6">
        {/* Liste des RDV */}
        <div className="col-span-2 space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-20 bg-white rounded-lg border animate-pulse flex items-center px-6 gap-4">
              <div className="h-4 bg-gray-200 rounded w-48" />
              <div className="h-4 bg-gray-200 rounded w-32" />
              <div className="h-4 bg-gray-200 rounded w-40 ml-auto" />
            </div>
          ))}
        </div>

        {/* Carte du jour */}
        <div className="col-span-1 space-y-4">
          <div className="h-10 bg-gray-200 rounded-lg w-48" />
          <div className="bg-white rounded-xl border overflow-hidden">
            <div className="h-32 bg-purple-100 animate-pulse" />
            <div className="p-6 space-y-4">
              <div className="h-4 bg-gray-200 rounded w-32" />
              <div className="h-4 bg-gray-200 rounded w-48" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}