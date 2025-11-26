"use client"

interface HamburgerButtonProps {
  isOpen: boolean
  onClick: () => void
}

export function HamburgerButton({ isOpen, onClick }: HamburgerButtonProps) {
  return (
    <label className="burger md:hidden cursor-pointer" htmlFor="burger">
      <input type="checkbox" id="burger" checked={isOpen} onChange={onClick} className="hidden" />
      <span></span>
      <span></span>
      <span></span>
    </label>
  )
}
