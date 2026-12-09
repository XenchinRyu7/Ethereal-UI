import * as React from "react"
import { renderChartDemo } from "./chart-demos"
import { renderBlockOrTemplateDemo } from "./block-template-demos"
import { PrimitiveDemoRenderer } from "./primitive-demos"

export const LiveDemoRenderer: React.FC<{ slug: string; sectionId?: string }> = ({
  slug,
  sectionId,
}) => {
  const chartDemo = renderChartDemo(slug)
  if (chartDemo !== null) return <>{chartDemo}</>

  const blockOrTemplateDemo = renderBlockOrTemplateDemo(slug, sectionId)
  if (blockOrTemplateDemo !== null) return <>{blockOrTemplateDemo}</>

  return <PrimitiveDemoRenderer slug={slug} sectionId={sectionId} />
}
