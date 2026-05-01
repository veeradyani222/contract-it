"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export function WelcomeModal() {
  const [open, setOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    const hasSeenWelcome = localStorage.getItem("contractItWelcomeSeen")
    if (!hasSeenWelcome) {
      setOpen(true)
    }
  }, [])

  function handleOpenChange(newOpen: boolean) {
    setOpen(newOpen)
    if (!newOpen) {
      localStorage.setItem("contractItWelcomeSeen", "true")
    }
  }

  if (!isMounted) return null

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-xl p-0 overflow-hidden gap-0 border-stone-200 shadow-2xl bg-white card-skeu sm:rounded-2xl">
        <div className="w-full p-8 lg:p-10 flex flex-col justify-center gap-5 text-center items-center bg-gradient-to-br from-white via-[#F5F7FF] to-[#ECEFFF]">
          <div className="h-14 w-14 rounded-2xl btn-skeu flex items-center justify-center text-[#3157D5] shadow-sm">
            <span className="font-serif text-2xl font-semibold">Ci</span>
          </div>

          <DialogHeader className="items-center text-center w-full space-y-0">
            <DialogTitle className="font-serif text-[32px] md:text-[36px] tracking-tight text-[#18213F] leading-[1.15]" style={{ fontWeight: 550 }}>
              Welcome to Contract It
            </DialogTitle>
          </DialogHeader>

          <p className="text-stone-600 text-[15px] lg:text-[16px] leading-relaxed max-w-md">
            Review agreements, surface risks, refine clauses, clarify definitions, and track obligations in one focused contract workspace.
          </p>

          <div className="mt-2 w-full sm:w-auto">
            <button
              onClick={() => handleOpenChange(false)}
              className="w-full px-8 py-3 rounded-xl btn-skeu-dark font-medium text-[15px] flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95"
            >
              Get Started
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
