import * as React from 'react'
import { FormattedMessage } from '@code-202/intl'
import { Alert } from '@/components/ui/alert'

interface Props { }

interface State { }

export default class NotFound extends React.PureComponent<Props, State> {
    render(): React.ReactNode {
        return (
            <div className="h-screen w-full flex flex-col items-center justify-center">
                <Alert className="max-w-md text-center border-yellow-500/50 bg-yellow-50 text-yellow-900 dark:bg-yellow-950/30 dark:text-yellow-200">
                    <h1 className="text-2xl font-semibold">
                        <FormattedMessage id="app.404" />
                    </h1>
                </Alert>
            </div>
        )
    }
}
