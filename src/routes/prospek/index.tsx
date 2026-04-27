'use-client';
import { createFileRoute } from '@tanstack/react-router'
import GridKegiatan from './components/-GridKegiatan'
import PageContainer from 'src/components/layout/page-container';
import { Tabs, TabsContent } from 'src/components/ui/tabs';
import FilterGrid from './components/-FilterGrid';
import ChatAssistant from 'src/components/custom-ui/ChatAssistant';

export const Route = createFileRoute('/prospek/')({
    component: RouteComponent,
})

function RouteComponent() {
    return (
        <PageContainer scrollable>
            <Tabs defaultValue="overview" className="space-y-4">
                <TabsContent value="overview" className="space-y-4">
                    <FilterGrid />
                    <div className="grid h-fit grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-7">
                        <div className="col-span-10 h-[500px]">
                            <GridKegiatan />
                        </div>
                    </div>
                </TabsContent>
            </Tabs>

            <div className="fixed bottom-6 right-6 z-">
                <div className="shadow-2xl rounded-lg overflow-hidden border border-gray-200">
                    <ChatAssistant />
                </div>
            </div>
        </PageContainer>
    );
}
