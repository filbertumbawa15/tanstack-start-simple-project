import { createFileRoute } from '@tanstack/react-router'
import GridCabang from './components/GridCabang'
import ActionButton from '~/components/custom-ui/ActionButton'

export const Route = createFileRoute('/cabang/')({
    component: RouteComponent,
})

function RouteComponent() {
    return (
        <div className="grid h-fit grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-7">
            <div className="col-span-10 h-[500px]">
                <GridCabang />
                <ActionButton />
            </div>

            <div className="col-span-10 h-[500px]"></div>
        </div>
    )
}
