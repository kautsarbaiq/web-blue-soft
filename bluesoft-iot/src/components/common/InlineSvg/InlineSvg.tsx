import type { SVGProps } from 'react'

interface InlineSvgProps extends SVGProps<SVGSVGElement> {
  viewBox: string
  icon: string
}

/**
 * Renders pre-built, trusted SVG markup (brand logos, decorative illustrations)
 * pulled verbatim from the design source — avoids re-typing hundreds of path commands by hand.
 */
export function InlineSvg({ viewBox, icon, className, role, ...rest }: InlineSvgProps) {
  return (
    <svg
      className={className}
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
      role={role}
      aria-hidden={role ? undefined : true}
      dangerouslySetInnerHTML={{ __html: icon }}
      {...rest}
    />
  )
}
