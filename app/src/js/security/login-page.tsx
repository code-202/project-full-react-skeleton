import * as React from 'react'
import { observer } from 'mobx-react'
import { Card, CardContent } from '@/components/ui/card'
import { Store } from './store'
import { getKernel } from '@code-202/kernel'
import { Navigate, Outlet, Route, Routes } from 'react-router'
import { Navigator } from '../navigation'
import UsernamePasswordFrom from './username-password-form'
import TokenByEmailForm from './token-by-email-form'

interface Props {

}

interface State {
    login: string
    password: string
    loginError: false | string
    passwordError: false | string
    rememberMe: boolean
}

class LoginPage extends React.PureComponent<Props, State> {
    private security: Store
    private navigator: Navigator

    constructor(props: Props) {
        super(props)

        this.security = getKernel().container.get('security') as Store
        this.navigator = getKernel().container.get('navigator') as Navigator

        this.state = {
            login: '',
            password: '',
            loginError: false,
            passwordError: false,
            rememberMe: false
        }
    }

    render(): React.ReactNode {
        if (this.security.connected) {
            return <Navigate to="/" replace />
        }

        return (
            <div className="h-screen w-full flex flex-col items-center justify-center text-primary">
                <Card className="w-[600px] max-w-full">
                    <CardContent>
                        <Routes>
                            <Route path="/" element={<Outlet />} >
                                {/*<Route key={0} path="/identity" element={<Identity />} />*/}
                                <Route key={0} path="/token-by-email" element={<TokenByEmailForm onLogin={this.onLoginHandler} />} />
                                <Route key={-1} path="" element={<UsernamePasswordFrom onLogin={this.onLoginHandler} />} />
                            </Route>
                        </Routes>
                    </CardContent>
                </Card>
            </div>
        )
    }

    protected onLoginHandler = () => {
        if (this.navigator.navigate && this.navigator.location?.state?.from) {
            this.navigator.navigate(this.navigator.location?.state?.from)
        }
    }
}

export default observer(LoginPage)
