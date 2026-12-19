import { useEffect, useState } from 'react'

// Día de la semana actual en Lima (ej. "Lunes"), para resaltar la promoción de hoy.
export default function useToday() {
  const [today, setToday] = useState('')
  useEffect(() => {
    const d = new Date().toLocaleDateString('es-PE', { weekday: 'long', timeZone: 'America/Lima' })
    setToday(d.charAt(0).toUpperCase() + d.slice(1))
  }, [])
  return today
}
