// app/owner/settings/loading.tsx
export default function Loading() {
  return (
    <div className="w-full h-full flex flex-col">
      {/* InfoBar */}
      <div className="h-16 bg-white border-b px-6 flex items-center justify-between animate-pulse">
        <div className="h-8 w-48 bg-gray-200 rounded-lg" />
        <div className="h-8 w-32 bg-gray-200 rounded-lg" />
      </div>

      <div className="p-8 space-y-10">
        {/* Billing Section */}
        <div className="bg-white rounded-xl border p-8 space-y-6">
          <div className="h-10 w-64 bg-gray-200 rounded-lg" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="border rounded-lg p-6 space-y-4">
                <div className="h-6 w-32 bg-gray-200 rounded" />
                <div className="h-10 w-full bg-gray-100 rounded-lg" />
                <div className="h-4 w-48 bg-gray-200 rounded" />
              </div>
            ))}
          </div>
        </div>

        {/* Change Password */}
        <div className="bg-white rounded-xl border p-8 space-y-6">
          <div className="h-8 w-56 bg-gray-200 rounded-lg" />
          <div className="space-y-4 max-w-md">
            <div className="h-12 w-full bg-gray-100 rounded-lg border" />
            <div className="h-12 w-full bg-gray-100 rounded-lg border" />
            <div className="h-12 w-full bg-gray-100 rounded-lg border" />
            <div className="h-11 w-40 bg-gray-200 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  )
}