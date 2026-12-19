/** One place a talk was given, or is booked to be. */
export interface TalkVenue {
  event: string;
  city: string;
  /** `Mmm YYYY`, the form the experience data uses. */
  date: string;
  recordingUrl?: string;
}

/** A talk and every venue it was given at, oldest first. */
export interface Talk {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  venues: TalkVenue[];
}
