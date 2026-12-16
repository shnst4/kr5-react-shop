// localStorage хранит строки. JSON помогает сохранять массивы и объекты.
export function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved === null ? fallback : JSON.parse(saved)
  } catch {
    return fallback
  }
}

export function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Если браузер запретил хранилище, интерфейс всё равно остаётся рабочим.
  }
}

export function removeStorage(key) {
  try {
    localStorage.removeItem(key)
  } catch {
    // Работа сайта без доступа к localStorage всё ещё возможна.
  }
}
