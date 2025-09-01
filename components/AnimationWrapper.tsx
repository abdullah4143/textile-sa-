'use client'

import { useEffect } from 'react'
import { initAllAnimations } from '../animations/gsapClient'

interface AnimationWrapperProps {
  children: React.ReactNode
}

export default function AnimationWrapper({ children }: AnimationWrapperProps) {
  useEffect(() => {
    initAllAnimations()
  }, [])

  return <>{children}</>
}
