export interface Member {
  id: string;
  name: string;
  email: string;
  created_at: string;
}

export interface Event {
  id: string;
  title: string;
  description?: string;
  region: string;
  date: string;
  location?: string;
  created_at: string;
}

export interface Wine {
  id: string;
  name: string;
  winery?: string;
  vintage?: string;
  varietal?: string;
  description?: string;
  event_id: string;
}

export interface EventRegistration {
  id: string;
  member_id: string;
  event_id: string;
  created_at: string;
}

export interface TastingNote {
  id: string;
  notes: string;
  rating?: number;
  member_id: string;
  wine_id: string;
  created_at: string;
  updated_at: string;
}

export interface EventWithWines extends Event {
  wines: Wine[];
  registered?: boolean;
}

export interface WineWithNotes extends Wine {
  tasting_note?: TastingNote;
}
