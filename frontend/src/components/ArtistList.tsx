// https://api.artic.edu/docs/#introduction
// Tempo labs live coding
/*
Docs: https://api.artic.edu/docs/ 
List artworks: GET https://api.artic.edu/api/v1/artworks?limit=20 
Artist detail: GET https://api.artic.edu/api/v1/agents/{artist_id} 
Image: https://www.artic.edu/iiif/2/{image_id}/full/400,/0/default.jpg 
art image, art title, artist title, artist description
*/
import React, { useEffect, useState } from 'react';

const API_BASE = 'https://api.artic.edu/api/v1';

/** Minimal fields used from GET /artworks */
interface ArticArtwork {
  id: number;
  title: string;
  image_id?: string | null;
  artist_id?: number | null;
}

interface ArticListResponse {
  data: ArticArtwork[];
}

interface ArticAgentResponse {
  data?: {
    title?: string;
    description?: string | null;
  };
}

export interface EnrichedArtwork {
  id: number;
  title: string;
  imageUrl: string | null;
  artistName: string;
  artistDescription: string;
}

export default function ArtPage() {
  const [artworks, setArtworks] = useState<EnrichedArtwork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArtworks() {
      try {
        const res = await fetch(`${API_BASE}/artworks?limit=20`);
        const data = (await res.json()) as ArticListResponse;

        const enriched = await Promise.all(
          data.data.map(async (art: ArticArtwork) => {
            let artistName = 'Unknown';
            let artistDescription = 'No description';

            if (art.artist_id) {
              try {
                const artistRes = await fetch(
                  `${API_BASE}/agents/${art.artist_id}`,
                );
                const artistData = (await artistRes.json()) as ArticAgentResponse;

                artistName = artistData.data?.title ?? 'Unknown';
                artistDescription =
                  artistData.data?.description ?? 'No description';
              } catch {
                // fail silently per item
              }
            }

            return {
              id: art.id,
              title: art.title,
              imageUrl: art.image_id
                ? `https://www.artic.edu/iiif/2/${art.image_id}/full/400,/0/default.jpg`
                : null,
              artistName,
              artistDescription,
            };
          }),
        );

        setArtworks(enriched);
      } catch (err) {
        console.error('Failed to fetch artworks:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchArtworks();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>Artworks</h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: 20,
        }}
      >
        {artworks.map((art) => (
          <div key={art.id} style={{ border: '1px solid #ddd', padding: 10 }}>
            {art.imageUrl && (
              <img
                src={art.imageUrl}
                alt={art.title}
                style={{ width: '100%', height: 'auto' }}
              />
            )}

            <h3>{art.title}</h3>
            <p>
              <strong>{art.artistName}</strong>
            </p>
            <p style={{ fontSize: 12, color: '#555' }}>
              {art.artistDescription}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
