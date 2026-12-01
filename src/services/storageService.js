const KEYS = {
  started: 'navidad.started',
  read: 'navidad.readChapters',
  progress: 'navidad.readingProgress',
}

export const storageService = {
  getStarted: () => localStorage.getItem(KEYS.started) === 'true',
  setStarted: () => localStorage.setItem(KEYS.started, 'true'),
  getRead: () => JSON.parse(localStorage.getItem(KEYS.read) || '[]'),
  markRead: (id) => {
    const read = new Set(storageService.getRead())
    read.add(id)
    localStorage.setItem(KEYS.read, JSON.stringify([...read]))
  },
  getProgress: (id) => Number(localStorage.getItem(`${KEYS.progress}.${id}`) || 0),
  setProgress: (id, page) => localStorage.setItem(`${KEYS.progress}.${id}`, String(page)),
}
