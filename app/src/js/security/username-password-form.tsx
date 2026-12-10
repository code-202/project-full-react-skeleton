import * as React from 'react'
import { FormattedMessage } from '@code-202/intl'
import { observer } from 'mobx-react'
import { Formik } from 'formik'
import * as Yup from 'yup'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Label } from '@/components/ui/label'
import { Link } from 'react-router'
import { Store } from './store'
import { getKernel } from '@code-202/kernel'
import Icon from '@mdi/react'
import { mdiAccount, mdiExclamationThick, mdiLoading, mdiLock, mdiLogin } from '@mdi/js'

export interface Props {
    onLogin?: () => void
}

export interface State {
    hasError: boolean
}

const SigninSchema = Yup.object().shape({
    login: Yup.string()
        .min(2, 'login.error.too_short')
        .required('login.error.login.empty'),
    password: Yup.string()
        .min(2, 'login.error.too_short')
        .required('login.error.password.empty'),
    rememberMe: Yup.boolean(),
})

export class UsernamePasswordForm extends React.Component<Props, State> {
    private security: Store
    protected loginInput: React.RefObject<HTMLInputElement | null>
    constructor(props: Props) {
        super(props)

        this.state = {
            hasError: false
        }

        this.security = getKernel().container.get('security') as Store

        this.loginInput = React.createRef<HTMLInputElement>()
    }

    componentDidMount(): void {
        if (this.loginInput.current) {
            this.loginInput.current.focus()
        }
    }

    render(): React.ReactNode {
        return (
            <Formik
                initialValues={{ login: '', password: '', rememberMe: false }}
                validationSchema={SigninSchema}
                validateOnBlur={false}
                onSubmit={(values, actions) => {
                    this.setState({
                        hasError: false
                    })
                    this.security.login(values.login, values.password, values.rememberMe)
                        .then((response: any) => {
                            if (this.props.onLogin) {
                                this.props.onLogin()
                            }
                        })
                        .catch((reason: any) => {
                            console.error(reason)
                            this.setState({
                                hasError: true
                            })
                            actions.setSubmitting(false)
                        })
                }}
            >
                {props => (
                    <form onSubmit={props.handleSubmit} className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1">
                            <InputGroup>
                                <InputGroupAddon>
                                    <Icon path={mdiAccount} size={1} />
                                </InputGroupAddon>
                                <InputGroupInput
                                    type="text"
                                    name="login"
                                    onChange={props.handleChange}
                                    onBlur={props.handleBlur}
                                    value={props.values.login}
                                    aria-invalid={props.errors.login !== undefined && props.touched.login}
                                    ref={this.loginInput}
                                />
                            </InputGroup>
                            {props.errors.login !== undefined && props.touched.login && (
                                <p className="text-sm text-destructive">
                                    <FormattedMessage id={props.errors.login} />
                                </p>
                            )}
                        </div>
                        <div className="flex flex-col gap-1">
                            <InputGroup>
                                <InputGroupAddon>
                                    <Icon path={mdiLock} size={1} />
                                </InputGroupAddon>
                                <InputGroupInput
                                    type="password"
                                    name="password"
                                    onChange={props.handleChange}
                                    onBlur={props.handleBlur}
                                    value={props.values.password}
                                    aria-invalid={props.errors.password !== undefined && props.touched.password}
                                />
                            </InputGroup>
                            {props.errors.password !== undefined && props.touched.password && (
                                <p className="text-sm text-destructive">
                                    <FormattedMessage id={props.errors.password} />
                                </p>
                            )}
                        </div>
                        <Label className="flex items-center gap-2 font-normal">
                            <Checkbox
                                name="rememberMe"
                                checked={props.values.rememberMe}
                                onCheckedChange={(checked) => props.setFieldValue('rememberMe', checked)}
                            />
                            <FormattedMessage id="login.remember_me" />
                        </Label>
                        <div className="flex flex-row-reverse justify-between items-center">
                            <Button
                                type="submit"
                                className="ml-5"
                                disabled={props.isSubmitting}
                            >
                                {props.isSubmitting ? (
                                    <Icon path={mdiLoading} spin={true} size={1} className="me-2" />
                                ) : (
                                    <Icon path={mdiLogin} size={1} className="me-2" />
                                )}
                                <FormattedMessage id="login.send" />
                            </Button>
                            {this.state.hasError && (
                                <div className="text-destructive">
                                    <Icon path={mdiExclamationThick} size={1} className="me-2 inline" />
                                    <FormattedMessage id="login.error.username_password" />
                                </div>
                            )}
                        </div>
                        <div className="flex justify-between items-center mt-3">
                            <Link to="/login/token-by-email">
                                <FormattedMessage id="login.forgot_password" />
                            </Link>
                            <Link to="/signup">
                                <FormattedMessage id="login.suggestions.create_account.title" />
                            </Link>
                        </div>
                    </form>
                )}
            </Formik>
        )
    }
}

export default observer(UsernamePasswordForm)
