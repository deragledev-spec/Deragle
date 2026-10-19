/**

This file only manages start_cursor and last cursor 
value

*/
const CURSOR_KEY = "pulse_cursors";

export function getCursors(id) {
  const saved = localStorage.getItem(CURSOR_KEY);
  if (!saved) {
    return {
      start_cursor: null,
      last_cursor: null
    };
  }
  const cursors = JSON.parse(saved);
  return cursors[id] ?? {
    start_cursor: null,
    last_cursor: null
  };
}

export function setCursors(id, start, last) {
  const saved = localStorage.getItem(CURSOR_KEY);
  const cursors = saved?JSON.parse(saved):{};
  cursors[id] = {
    start_cursor : start,
    last_cursor : last
  }
  localStorage.setItem(
    CURSOR_KEY,
    JSON.stringify(cursors)
    )
}

export function resetCursors(id){
  const saved = localStorage.getItem(CURSOR_KEY);
  const cursors = saved?JSON.parse(saved):{};
  delete cursors[id]
  localStorage.setItem(
    CURSOR_KEY,
    JSON.stringify(cursors)
    )
}

export function resetAllCursors() {
  localStorage.removeItem(CURSOR_KEY);
}