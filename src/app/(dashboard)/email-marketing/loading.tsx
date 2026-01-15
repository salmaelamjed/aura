// app/owner/email-marketing/loading.tsx
export default function Loading() {
  return (
    <div className="w-full h-full flex-1 grid md:grid-cols-2 gap-10 p-8 animate-pulse">
      {/* Table des clients */}
      <div className="bg-white rounded-xl border p-6 space-y-6">
        <div className="h-10 w-64 bg-gray-200 rounded-lg" />
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-4 p-4 border rounded-lg">
              <div className="w-10 h-10 bg-gray-300 rounded-full" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-48" />
                <div className="h-3 bg-gray-200 rounded w-32" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Campagnes + actions */}
      <div className="space-y-6">
        {/* Boutons du haut */}
        <div className="flex justify-end gap-4">
          <div className="h-12 w-48 bg-gray-200 rounded-lg" />
          <div className="h-12 w-40 bg-gray-200 rounded-lg" />
          <div className="h-12 w-32 bg-gray-200 rounded-lg" />
        </div>

        {/* Liste des campagnes */}
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-xl border p-6 space-y-4">
              <div className="flex justify-between">
                <div className="h-8 w-64 bg-gray-200 rounded-lg" />
                <div className="h-10 w-32 bg-purple-200 rounded-lg" />
              </div>
              <div className="flex justify-between">
                <div className="h-6 w-40 bg-gray-200 rounded" />
                <div className="flex gap-3">
                  <div className="h-10 w-28 bg-gray-200 rounded-lg" />
                  <div className="h-10 w-24 bg-green-200 rounded-lg" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}