export default function Loading() {
  return (
    <div className="min-h-screen bg-white">
      <div className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse">
            {/* Back button skeleton */}
            <div className="h-6 bg-gray-200 rounded w-32 mb-8"></div>

            {/* Meta info skeleton */}
            <div className="flex space-x-4 mb-6">
              <div className="h-6 bg-gray-200 rounded w-24"></div>
              <div className="h-6 bg-gray-200 rounded w-32"></div>
              <div className="h-6 bg-gray-200 rounded w-20"></div>
            </div>

            {/* Title skeleton */}
            <div className="space-y-3 mb-6">
              <div className="h-8 bg-gray-200 rounded w-full"></div>
              <div className="h-8 bg-gray-200 rounded w-3/4"></div>
            </div>

            {/* Excerpt skeleton */}
            <div className="space-y-2 mb-8">
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            </div>

            {/* Author info skeleton */}
            <div className="flex items-center space-x-4 border-t border-b border-gray-200 py-6 mb-8">
              <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-32"></div>
                <div className="h-3 bg-gray-200 rounded w-48"></div>
              </div>
            </div>

            {/* Image skeleton */}
            <div className="h-64 md:h-96 bg-gray-200 rounded-lg mb-12"></div>

            {/* Content skeleton */}
            <div className="space-y-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-4 bg-gray-200 rounded w-full"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
