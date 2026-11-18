import * as React from "react";
import {cn} from "../lib/utils.ts";

const GlitchText: React.FC<{
  text: string,
  mode?: 'idle' | 'hover',
  as?: 'span' | 'h1' | 'h2' | 'h3',
  className?: string
}> = ({text, mode = 'hover', as: Tag = 'span', className}) => {
  return (
    <Tag
      data-text={text}
      className={cn("glitch whitespace-pre-line", mode === 'idle' ? 'glitch-idle' : 'glitch-hover', className)}>
      {text}
    </Tag>
  )
}

export default GlitchText;
