'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { EventWithWines, WineWithNotes } from '@/lib/types';

export default function EventDetail() {
  const params = useParams();
  const eventId = params.id as string;

  const [event, setEvent] = useState<EventWithWines | null>(null);
  const [wines, setWines] = useState<WineWithNotes[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentMemberId] = useState('john@wineclub.com');
  const [memberId, setMemberId] = useState('');
  const [registering, setRegistering] = useState(false);

  useEffect(() => {
    fetchEventDetails();
  }, [eventId]);

  const fetchEventDetails = async () => {
    try {
      // Get member ID
      const memberRes = await fetch(`/api/members?email=${currentMemberId}`);
      const member = await memberRes.json();
      const mId = member?.id || '';
      setMemberId(mId);

      // Fetch event with wines
      const res = await fetch(`/api/events/${eventId}?memberId=${mId}`);
      const data = await res.json();
      setEvent(data);

      // Fetch tasting notes for each wine
      const winesWithNotes = await Promise.all(
        (data.wines || []).map(async (wine: WineWithNotes) => {
          const noteRes = await fetch(`/api/tasting-notes?memberId=${mId}&wineId=${wine.id}`);
          const note = await noteRes.json();
          return { ...wine, tasting_note: note };
        })
      );

      setWines(winesWithNotes);
    } catch (error) {
      console.error('Error fetching event details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!memberId) return;

    setRegistering(true);
    try {
      const res = await fetch(`/api/events/${eventId}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ memberId }),
      });

      if (res.ok) {
        await fetchEventDetails(); // Refresh to show updated registration status
      }
    } catch (error) {
      console.error('Error registering for event:', error);
    } finally {
      setRegistering(false);
    }
  };

  const handleUnregister = async () => {
    if (!memberId) return;

    setRegistering(true);
    try {
      const res = await fetch(`/api/events/${eventId}/register?memberId=${memberId}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        await fetchEventDetails(); // Refresh to show updated registration status
      }
    } catch (error) {
      console.error('Error unregistering from event:', error);
    } finally {
      setRegistering(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Event not found</div>
      </div>
    );
  }

  const eventDate = new Date(event.date);
  const formattedDate = eventDate.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedTime = eventDate.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/" className="text-purple-600 hover:text-purple-800 text-sm mb-2 inline-block">
            ← Back to Events
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">{event.title}</h1>
          <p className="mt-1 text-sm text-gray-500">{event.description}</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Event Info Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Details</h3>
              <div className="space-y-3">
                <div className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>
                    <div className="text-sm text-gray-500">Region</div>
                    <div className="font-medium">{event.region}</div>
                  </div>
                </div>

                <div className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <div>
                    <div className="text-sm text-gray-500">Date</div>
                    <div className="font-medium">{formattedDate}</div>
                  </div>
                </div>

                <div className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <div className="text-sm text-gray-500">Time</div>
                    <div className="font-medium">{formattedTime}</div>
                  </div>
                </div>

                {event.location && (
                  <div className="flex items-center text-gray-700">
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <div>
                      <div className="text-sm text-gray-500">Location</div>
                      <div className="font-medium">{event.location}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-center">
              {event.registered ? (
                <button
                  onClick={handleUnregister}
                  disabled={registering}
                  className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {registering ? 'Processing...' : 'Unregister from Event'}
                </button>
              ) : (
                <button
                  onClick={handleRegister}
                  disabled={registering}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {registering ? 'Processing...' : 'Register for Event'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Wines Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Wines for Tasting</h2>
          <div className="space-y-6">
            {wines.map((wine, index) => (
              <WineCard
                key={wine.id}
                wine={wine}
                index={index}
                memberId={memberId}
                onNoteSaved={fetchEventDetails}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

function WineCard({
  wine,
  index,
  memberId,
  onNoteSaved,
}: {
  wine: WineWithNotes;
  index: number;
  memberId: string;
  onNoteSaved: () => void;
}) {
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [notes, setNotes] = useState(wine.tasting_note?.notes || '');
  const [rating, setRating] = useState(wine.tasting_note?.rating || 0);
  const [saving, setSaving] = useState(false);

  const handleSaveNote = async () => {
    if (!notes.trim()) return;

    setSaving(true);
    try {
      await fetch('/api/tasting-notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          memberId,
          wineId: wine.id,
          notes,
          rating: rating || null,
        }),
      });

      setIsEditingNote(false);
      onNoteSaved();
    } catch (error) {
      console.error('Error saving tasting note:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-purple-100 text-purple-800 text-sm font-semibold px-3 py-1 rounded-full">
              Wine {index + 1}
            </span>
            <h3 className="text-xl font-bold text-gray-900">{wine.name}</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
            {wine.winery && (
              <div>
                <span className="font-semibold">Winery:</span> {wine.winery}
              </div>
            )}
            {wine.vintage && (
              <div>
                <span className="font-semibold">Vintage:</span> {wine.vintage}
              </div>
            )}
            {wine.varietal && (
              <div>
                <span className="font-semibold">Varietal:</span> {wine.varietal}
              </div>
            )}
          </div>

          {wine.description && (
            <p className="mt-3 text-gray-600 italic">{wine.description}</p>
          )}
        </div>
      </div>

      {/* Tasting Notes Section */}
      <div className="mt-6 border-t pt-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-lg font-semibold text-gray-900">Your Tasting Notes</h4>
          {!isEditingNote && (
            <button
              onClick={() => setIsEditingNote(true)}
              className="text-purple-600 hover:text-purple-800 text-sm font-medium"
            >
              {wine.tasting_note ? 'Edit Note' : 'Add Note'}
            </button>
          )}
        </div>

        {isEditingNote ? (
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Rating (out of 5)
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className="text-2xl focus:outline-none"
                  >
                    {star <= rating ? '⭐' : '☆'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tasting Notes
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows={4}
                placeholder="Describe the aroma, flavor, body, finish..."
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleSaveNote}
                disabled={saving || !notes.trim()}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? 'Saving...' : 'Save Note'}
              </button>
              <button
                onClick={() => {
                  setIsEditingNote(false);
                  setNotes(wine.tasting_note?.notes || '');
                  setRating(wine.tasting_note?.rating || 0);
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : wine.tasting_note ? (
          <div className="bg-gray-50 rounded-lg p-4">
            {wine.tasting_note.rating && (
              <div className="mb-2 text-xl">
                {'⭐'.repeat(wine.tasting_note.rating)}
              </div>
            )}
            <p className="text-gray-700">{wine.tasting_note.notes}</p>
            <p className="text-xs text-gray-500 mt-2">
              Last updated: {new Date(wine.tasting_note.updated_at).toLocaleDateString()}
            </p>
          </div>
        ) : (
          <p className="text-gray-500 italic">No tasting notes yet. Click &quot;Add Note&quot; to get started!</p>
        )}
      </div>
    </div>
  );
}
