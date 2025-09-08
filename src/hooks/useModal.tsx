import { useState, useCallback } from 'react'

export function useModal<TModal = unknown, TValue = unknown>() {
  const [modal, setModal] = useState<TModal | null>(null)
  const [selectedValue, setSelectedValue] = useState<TValue | null>(null)

  const openModal = useCallback((modal: TModal, value?: TValue) => {
    setModal(modal)
    setSelectedValue(value ?? null)
  }, [])

  const closeModal = useCallback(() => {
    setModal(null)
    setSelectedValue(null)
  }, [])

  return { modal, selectedValue, openModal, closeModal }
}
