"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Search, Play, Clock, Music, X, ExternalLink } from "lucide-react"
import { useState, useEffect } from "react"
import { songs as allSongs, categories as genres } from "@/content/songs"
import type { Song } from "@/content/songs"

// Modal component for Suno player (Desktop only)
function SunoModal({ song, isOpen, onClose }: { song: Song | null; isOpen: boolean; onClose: () => void }) {
  if (!isOpen || !song) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="relative max-w-4xl max-h-full">
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors z-10"
        >
          <X className="w-8 h-8" />
        </button>
        <iframe
          src={`https://suno.com/embed/${song.sunoId}`}
          width="760"
          height="240"
          className="rounded-lg"
          title={song.title}
          onClick={(e) => e.stopPropagation()}
        >
          <a href={`https://suno.com/song/${song.sunoId}`}>Listen on Suno</a>
        </iframe>
      </div>
    </div>
  )
}

export default function AIMusicPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedGenre, setSelectedGenre] = useState("All")
  const [selectedSong, setSelectedSong] = useState<Song | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Check if we're on mobile
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768) // 768px is the md breakpoint in Tailwind
    }

    checkIfMobile()
    window.addEventListener("resize", checkIfMobile)

    return () => {
      window.removeEventListener("resize", checkIfMobile)
    }
  }, [])



  // Filter songs based on search query and genre
  const filteredSongs = allSongs.filter((song) => {
    const matchesSearch =
      song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesGenre = selectedGenre === "All" || song.genre === selectedGenre

    return matchesSearch && matchesGenre
  })

  const getGenreColor = (genre: string) => {
    const colors: Record<string, string> = {
      Electronic: "bg-blue-100 text-blue-800",
      Ambient: "bg-purple-100 text-purple-800",
      "Lo-Fi": "bg-green-100 text-green-800",
      Synthwave: "bg-pink-100 text-pink-800",
      Experimental: "bg-orange-100 text-orange-800",
      Chill: "bg-cyan-100 text-cyan-800",
      Upbeat: "bg-red-100 text-red-800",
    }
    return colors[genre] || "bg-gray-100 text-gray-800"
  }

  const openModal = (song: Song) => {
    setSelectedSong(song)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setSelectedSong(null)
    setIsModalOpen(false)
  }

  const handleCardClick = (song: Song) => {
    if (isMobile) {
      // On mobile, go directly to Suno
      window.open(`https://suno.com/song/${song.sunoId}`, "_blank")
    } else {
      // On desktop, open modal
      openModal(song)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Page Header */}
      <section className="px-6 py-20 w-full bg-blue-50">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">AI Music</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            A collection of AI-generated music exploring the intersection of technology and creativity
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search songs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-3 w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
        </div>
      </section>

      {/* Genre Filters */}
      <section className="px-6 py-8 bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {genres.map((genre) => (
              <Button
                key={genre}
                variant={selectedGenre === genre ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedGenre(genre)}
                className={`${
                  selectedGenre === genre
                    ? "bg-blue-500 hover:bg-blue-600 text-white"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                {genre}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Songs List */}
      <section className="px-6 py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          {filteredSongs.length > 0 ? (
            <div className="space-y-4">
              {filteredSongs.map((song) => (
                <Card
                  key={song.sunoId}
                  className="overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer bg-white"
                  onClick={() => handleCardClick(song)}
                >
                  <CardContent className="p-0">
                    {/* Mobile: Vertical Layout */}
                    <div className="block md:hidden">
                      <div className="aspect-square relative">
                        <img
                          src={`/images/songs/${song.sunoId}.jpeg`}
                          alt={song.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                          <ExternalLink className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <span className={`text-xs px-3 py-1 rounded-full font-medium ${getGenreColor(song.genre)}`}>
                            {song.genre}
                          </span>
                          <div className="flex items-center text-gray-500 text-sm">
                            <Clock className="w-4 h-4 mr-1" />
                            {song.duration}
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
                          {song.title}
                        </h3>
                        <p className="text-gray-600 mb-4 text-sm leading-relaxed">{song.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-blue-500 text-sm font-medium">Listen on Suno</span>
                          <ExternalLink className="w-4 h-4 text-blue-500" />
                        </div>
                      </div>
                    </div>

                    {/* Desktop: Horizontal Layout (Original) */}
                    <div className="hidden md:flex items-center">
                      <div className="w-32 h-32 flex-shrink-0 relative md:pl-4">
                        <img
                          src={`/images/songs/${song.sunoId}.jpeg`}
                          alt={song.title}
                          className="w-full h-full object-cover rounded-lg"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                          <Play className="w-8 h-8 text-white" />
                        </div>
                      </div>

                      <div className="flex-1 p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
                                {song.title}
                              </h3>
                              <span
                                className={`text-xs px-3 py-1 rounded-full font-medium ${getGenreColor(song.genre)}`}
                              >
                                {song.genre}
                              </span>
                            </div>
                            <p className="text-gray-600 mb-2">{song.description}</p>
                            <div className="flex items-center text-gray-500 text-sm">
                              <Clock className="w-4 h-4 mr-1" />
                              {song.duration}
                            </div>
                          </div>
                          <div className="ml-4">
                            <Button
                              size="sm"
                              className="bg-blue-500 hover:bg-blue-600 text-white gap-1"
                              onClick={(e) => {
                                e.stopPropagation()
                                openModal(song)
                              }}
                            >
                              <Play className="w-4 h-4" />
                              Play
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Music className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No songs found</h3>
              <p className="text-gray-600">
                {searchQuery
                  ? `No songs match your search for "${searchQuery}"`
                  : `No songs found in "${selectedGenre}" genre`}
              </p>
              {(searchQuery || selectedGenre !== "All") && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedGenre("All")
                  }}
                  className="mt-4"
                >
                  Clear filters
                </Button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Suno Modal - Desktop Only */}
      {!isMobile && <SunoModal song={selectedSong} isOpen={isModalOpen} onClose={closeModal} />}

      <Footer />
    </div>
  )
}
