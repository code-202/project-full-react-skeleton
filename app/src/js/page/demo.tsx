import { lazy, Suspense } from 'react'
import { Loader } from '../component'

const DemoLayout = lazy(() => import(`../demo/layout`))

export const Demo = () => (
    <Suspense fallback={<Loader />}>
        <DemoLayout />
    </Suspense>
)
