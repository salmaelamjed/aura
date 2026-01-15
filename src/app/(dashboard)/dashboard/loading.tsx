export default function Loading() {
  return (
    <div className="w-full h-full flex flex-col">
      {/* InfoBar */}
      <div className="h-16 bg-white border-b px-6 flex items-center justify-between animate-pulse">
        <div className="h-8 w-64 bg-gray-200 rounded-lg" />
        <div className="h-8 w-32 bg-gray-200 rounded-lg" />
      </div>

      <div className="p-8 space-y-10">
        {/* Cartes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-xl border p-6 space-y-4 animate-pulse">
              <div className="h-6 w-32 bg-gray-200 rounded-lg" />
              <div className="h-10 w-24 bg-gray-300 rounded-lg" />
            </div>
          ))}
        </div>

        {/* Plan + Transactions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Plan Usage */}
          <div className="bg-white rounded-xl border p-6 space-y-6">
            <div className="space-y-2">
              <div className="h-8 w-48 bg-gray-200 rounded-lg" />
              <div className="h-4 w-80 bg-gray-200 rounded-lg" />
            </div>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex justify-between">
                  <div className="h-4 w-32 bg-gray-200 rounded" />
                  <div className="h-4 w-20 bg-gray-300 rounded ml-auto" />
                </div>
              ))}
            </div>
          </div>

          {/* Transactions */}
          <div className="bg-white rounded-xl border p-6 space-y-6">
            <div className="flex justify-between items-center">
              <div className="h-6 w-40 bg-gray-200 rounded-lg" />
              <div className="h-4 w-20 bg-gray-200 rounded-lg" />
            </div>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex justify-between items-center py-3 border-b">
                  <div className="h-5 w-48 bg-gray-200 rounded" />
                  <div className="h-6 w-24 bg-green-200 rounded-lg" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}