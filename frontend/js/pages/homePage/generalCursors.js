/**

This file only manages general articles start_cursor and last cursor 
value

*/

const CURSOR_KEY = "general_cursors";

export function getCursors() {
  const saved = localStorage.getItem(CURSOR_KEY);
  if (!saved) {
    return {
      start_cursor: null,
      last_cursor: null
    };
  }
  const cursors = JSON.parse(saved);
  return cursors["general"] ?? {
    start_cursor: null,
    last_cursor: null
  };
}

export function setCursors(start, last) {
  const saved = localStorage.getItem(CURSOR_KEY);
  const cursors = saved?JSON.parse(saved):{};
  cursors["general"] = {
    start_cursor : start,
    last_cursor : last
  }
  localStorage.setItem(
    CURSOR_KEY,
    JSON.stringify(cursors)
    )
}

export function resetCursors(){
  const saved = localStorage.getItem(CURSOR_KEY);
  const cursors = saved?JSON.parse(saved):{};
  delete cursors["general"]
  localStorage.setItem(
    CURSOR_KEY,
    JSON.stringify(cursors)
    )
}

export function resetAllCursors() {
  localStorage.removeItem(CURSOR_KEY);
}