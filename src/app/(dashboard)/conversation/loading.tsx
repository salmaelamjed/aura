export default function Loading() {
  return (
    <div className="w-full h-full flex animate-pulse">
      {/* Menu de gauche */}
      <div className="w-80 border-r border-gray-200 bg-white p-6 space-y-6">
        <div className="h-10 bg-gray-200 rounded-lg w-48" />
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-4 p-4 rounded-lg bg-gray-50">
              <div className="w-12 h-12 bg-gray-300 rounded-full" />
              <div className="flex-1">
                <div className="h-4 bg-gray-300 rounded w-32 mb-2" />
                <div className="h-3 bg-gray-200 rounded w-48" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Zone principale */}
      <div className="flex-1 flex flex-col bg-gray-50">
        <div className="h-16 bg-white border-b px-6 flex items-center">
          <div className="h-10 bg-gray-200 rounded-lg w-64" />
        </div>
        <div className="flex-1 p-8 space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-4">
              <div className="w-10 h-10 bg-gray-300 rounded-full flex-shrink-0" />
              <div className="space-y-3 flex-1">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}