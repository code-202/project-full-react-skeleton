import * as React from 'react'
import { LoadingScreen } from '@code-202/loader'

export default class Loader extends React.PureComponent {
    render (): React.ReactNode {
        return (
            <div className="h-full w-full flex justify-center items-center flex-col text-primary">
                <LoadingScreen size='xl' />
            </div>
        )
    }
}
