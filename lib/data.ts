import type { Event } from "@/types/types";

async function fetchEvents(): Promise<Event[]> {
  try {
    const response = await fetch("http://localhost:8000/el");

    if (!response.ok) {
      throw new Error("Failed to fetch events");
    }
    return (await response.json()) as Event[];
  } catch (error) {
    console.error("Error fetching events:", error);
    return [];
  }
}

export const events = await fetchEvents();

// Helper functions
export function getEventById(id: string) {
  return events.find((event: { id: string }) => event.id === id);
}

export function getEventsByCategory(category: string) {
  return events.filter(
    (event: { category: string }) => event.category === category,
  );
}

export function getUpcomingEvents() {
  const now = new Date();
  return events.filter(
    (event: Event) => new Date(event.startDate) >= now,
  );
}

export function getFeaturedEvents() {
  return events.filter((event: Event) =>
    event.tags?.includes("Featured Experience"),
  );
}
