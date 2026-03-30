import { createFileRoute } from '@tanstack/react-router'
import GridCabang from './-GridCabang'

export const Route = createFileRoute('/cabang/components/FormCabang')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="grid h-fit grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-7">
      <div className="col-span-10 h-[500px]">
        <GridCabang />
      </div>

      <div className="col-span-10 h-[500px]"></div>
    </div>
  )
}
