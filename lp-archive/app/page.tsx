"use client"

import { useMemo, useState } from "react"

type Album = {
  title: string
  artist: string
  year: number
  color: string
  genres: string[]
  tracks: string[]
  cover: string
  description: string
}

const albums: Album[] = [
  {
    title: "Blonde",
    artist: "Frank Ocean",
    year: 2016,
    color: "Black",
    genres: ["R&B", "Pop"],
    tracks: ["Nikes", "Ivy", "Pink + White", "Solo", "Self Control"],
    cover: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop",
    description: "A reflective and spacious record presented here as a sample entry for your LP archive."
  },
  {
    title: "Future Nostalgia",
    artist: "Dua Lipa",
    year: 2020,
    color: "Pink",
    genres: ["Pop", "Disco"],
    tracks: ["Future Nostalgia", "Cool", "Physical", "Levitating", "Hallucinate"],
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200&auto=format&fit=crop",
    description: "A polished pop record with bright energy and a modern disco edge."
  },
  {
    title: "For You",
    artist: "Tatsuro Yamashita",
    year: 1982,
    color: "Clear",
    genres: ["City Pop", "Pop"],
    tracks: ["Sparkle", "Music Book", "Morning Glory", "Loveland, Island", "Your Eyes"],
    cover: "https://images.unsplash.com/photo-1501612780327-45045538702b?q=80&w=1200&auto=format&fit=crop",
    description: "An airy and beloved city pop classic, ideal for showing off the shelf layout."
  },
  {
    title: "brat",
    artist: "Charli XCX",
    year: 2024,
    color: "Black Ice",
    genres: ["Pop", "Electronic"],
    tracks: ["360", "Club classics", "Sympathy is a knife", "Apple", "365"],
    cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=1200&auto=format&fit=crop",
    description: "A bold modern entry with a strong visual identity and club-focused energy."
  },
  {
    title: "Offramp",
    artist: "Pat Metheny Group",
    year: 1982,
    color: "Black",
    genres: ["Jazz", "Fusion"],
    tracks: ["Barcarole", "Are You Going With Me?", "Au Lait", "James"],
    cover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop",
    description: "A smooth and atmospheric jazz-fusion record that fits naturally into a shelf-style archive."
  },
  {
    title: "Freudian",
    artist: "Daniel Caesar",
    year: 2017,
    color: "Blue",
    genres: ["R&B", "Soul"],
    tracks: ["Get You", "Best Part", "Hold Me Down", "Neu Roses"],
    cover: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?q=80&w=1200&auto=format&fit=crop",
    description: "A warm and intimate record shown here as another sample title in the collection."
  }
]

export default function Home() {
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState<Album | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return albums
    return albums.filter((album) =>
      [album.title, album.artist, album.color, ...album.genres, ...album.tracks]
        .join(" ")
        .toLowerCase()
        .includes(q)
    )
  }, [query])

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand-wrap">
          <img src="/logo.svg" alt="lphang logo" className="brand-logo" />
          <div>
            <p className="eyebrow">Personal Vinyl Shelf</p>
            <h1>LP Archive</h1>
            <p className="subline">by lphang</p>
          </div>
        </div>

        <input
          className="search-input"
          placeholder="앨범명, 가수, 곡, 장르로 검색"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </header>

      <section className="intro-card">
        <div>
          <p className="section-label">Collection</p>
          <h2>LP 진열장 스타일 아카이브</h2>
          <p>
            커버를 중심으로 컬렉션을 한눈에 보고, 제목·아티스트·곡·장르 기준으로 검색할 수 있는 기본형 사이트입니다.
          </p>
        </div>
        <div className="stats-grid">
          <div className="stat-box">
            <span>Albums</span>
            <strong>{albums.length}</strong>
          </div>
          <div className="stat-box">
            <span>Artists</span>
            <strong>{new Set(albums.map((a) => a.artist)).size}</strong>
          </div>
          <div className="stat-box">
            <span>Genres</span>
            <strong>{new Set(albums.flatMap((a) => a.genres)).size}</strong>
          </div>
        </div>
      </section>

      <section className="shelf-section">
        <div className="shelf-head">
          <div>
            <p className="section-label">Shelf View</p>
            <h3>LP Collection</h3>
          </div>
          <p className="result-count">검색 결과 {filtered.length}개</p>
        </div>

        <div className="album-grid">
          {filtered.map((album) => (
            <button key={`${album.artist}-${album.title}`} className="album-card" onClick={() => setSelected(album)}>
              <div className="cover-wrap">
                <img src={album.cover} alt={`${album.title} cover`} className="cover-image" />
                <span className="vinyl-badge">{album.color}</span>
              </div>
              <div className="album-meta">
                <h4>{album.title}</h4>
                <p>{album.artist}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelected(null)}>
              ×
            </button>
            <div className="modal-layout">
              <img src={selected.cover} alt={selected.title} className="modal-cover" />
              <div className="modal-content">
                <p className="section-label">Album Detail</p>
                <h2>{selected.title}</h2>
                <p className="detail-artist">{selected.artist}</p>

                <div className="detail-tags">
                  <span>{selected.year}</span>
                  <span>{selected.color}</span>
                  {selected.genres.map((genre) => (
                    <span key={genre}>{genre}</span>
                  ))}
                </div>

                <p className="detail-description">{selected.description}</p>

                <div>
                  <h3 className="track-heading">Track List</h3>
                  <ol className="track-list">
                    {selected.tracks.map((track) => (
                      <li key={track}>{track}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
