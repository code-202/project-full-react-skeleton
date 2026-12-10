import { observer } from 'mobx-react'
import { FormattedMessage } from "@code-202/intl";
import { getKernel } from "@code-202/kernel";
import { mdiLockAlertOutline } from "@mdi/js";
import Icon from "@mdi/react";
import * as React from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Navigator } from "../navigation";
import { Store } from "./store";

export interface Props {
    children: React.JSX.Element
}

export interface State {

}

class RequireAuth extends React.PureComponent<Props, State> {
    protected security: Store
    protected navigator: Navigator

    constructor(props: Props) {
        super(props)

        const kernel = getKernel()
        this.security = kernel.container.get('security') as Store
        this.navigator = kernel.container.get('navigator') as Navigator
    }

    render() {
        if (!this.security.connected) {
            return <div className="flex items-center justify-center h-full">
                <Alert className="max-w-md border-yellow-500/50 bg-yellow-50 text-yellow-900 dark:bg-yellow-950/30 dark:text-yellow-200">
                    <Icon path={mdiLockAlertOutline} size={3} />
                    <AlertTitle><FormattedMessage id="security.auth.required.title" /></AlertTitle>
                    <AlertDescription>
                        <FormattedMessage id="security.auth.required.sub" />
                    </AlertDescription>
                </Alert>
            </div>
        }

        return this.props.children
    }

    componentDidMount(): void {
        this.redirectIfNotConnected()
    }

    componentDidUpdate(): void {
        this.redirectIfNotConnected()
    }

    private redirectIfNotConnected(): void {
        if (!this.security.connected && getKernel().environment.context == 'browser') {
            setTimeout(() => {
                if (this.navigator.navigate) {
                    this.navigator.navigate('/login', { state: { from: this.navigator.location }, replace: true })
                }
            }, 2000)
        }
    }
}

export default observer(RequireAuth)
