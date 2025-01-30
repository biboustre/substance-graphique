import React from 'react'

interface SubtitleMainProps {
    subtitle: string;
    className?: string;
    }

function SubtitleMain({ subtitle, className }: SubtitleMainProps) {
  return (
    <h2 className={`text-2xl font-bold ${className}`}>{subtitle}</h2>
  )
}

export default SubtitleMain