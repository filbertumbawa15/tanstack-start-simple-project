'use-client';
import { createFileRoute } from '@tanstack/react-router'
import GridCabang from './components/-GridCabang'
import PageContainer from 'src/components/layout/page-container';
import { Tabs, TabsContent } from 'src/components/ui/tabs';

export const Route = createFileRoute('/cabang/')({
    component: RouteComponent,
})

function RouteComponent() {
    return (
        <PageContainer scrollable>
            <Tabs defaultValue="overview" className="space-y-4">
                <TabsContent value="overview" className="space-y-4">
                    <div className="grid h-fit grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-7">
                        <div className="col-span-10 h-[500px]">
                            <GridCabang />
                        </div>

                        <div className="col-span-10 h-[500px]"></div>
                    </div>
                </TabsContent>
            </Tabs>
        </PageContainer>
    );
}
