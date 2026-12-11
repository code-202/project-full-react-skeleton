import { lazy, Suspense } from 'react'
import { Loader } from '@app/components'

const AccountHome = lazy(() => import(`../account/home`))

export const Account = () => (
    <Suspense fallback={<Loader />}>
        <AccountHome />
    </Suspense>
)
