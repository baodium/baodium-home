/** Five practice format names — use exactly these strings sitewide. */
export const FORMAT = {
  incidents: "Incidents",
  lessons: "Lessons",
  exercises: "Exercises",
  bookLabs: "Book labs",
  localLab: "Local lab",
} as const;

export const FORMAT_LIST = [
  FORMAT.incidents,
  FORMAT.lessons,
  FORMAT.exercises,
  FORMAT.bookLabs,
  FORMAT.localLab,
] as const;
