// Piccolo wrapper su sessionStorage (sostituisce il plugin vue-sessionstorage)
export default {
  exists (key) {
    return sessionStorage.getItem(key) !== null
  },

  get (key) {
    const value = sessionStorage.getItem(key)
    return value === null ? null : JSON.parse(value)
  },

  set (key, value) {
    sessionStorage.setItem(key, JSON.stringify(value))
  },

  remove (key) {
    sessionStorage.removeItem(key)
  }
}
