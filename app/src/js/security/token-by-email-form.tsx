import * as React from 'react'
import { FormattedMessage } from '@code-202/intl'
import { observer } from 'mobx-react'
import { Formik } from 'formik'
import * as Yup from 'yup'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Link } from 'react-router'
import { Store } from './store'
import Icon from '@mdi/react'
import { mdiAt, mdiEmailArrowLeftOutline, mdiExclamationThick, mdiLoading, mdiLock, mdiLockCheck, mdiLogin } from '@mdi/js'
import { getKernel } from '@code-202/kernel'
import { toast } from '@/components/ui/toast'
import { Navigator } from '@/navigation'

export interface Props {
    onLogin?: () => void
}

export interface State {
    error: string | false
    email: string
}

const EmailSchema = Yup.object().shape({
    email: Yup.string()
        .email('login.error.email.invalid')
        .min(2, 'login.error.too_short')
        .required('login.error.email.empty'),
})

const TokenSchema = Yup.object().shape({
    token: Yup.string()
        .min(10, 'login.error.too_short')
        .max(10, 'login.error.too_long')
        .required('login.error.token.empty'),
})

export class TokenByEmailForm extends React.Component<Props, State> {
    private security: Store
    protected firstInput: React.RefObject<HTMLInputElement | null>
    constructor(props: Props) {
        super(props)

        this.state = {
            error: false,
            email: ''
        }

        this.security = getKernel().container.get('security') as Store

        this.firstInput = React.createRef<HTMLInputElement>()
    }

    componentDidMount(): void {
        if (this.firstInput.current) {
            this.firstInput.current.focus()
        }
    }

    render(): React.ReactNode {
        if (!this.state.email) {
            return (
                <Formik
                    key="ask_token"
                    initialValues={{ email: this.state.email }}
                    validationSchema={EmailSchema}
                    validateOnBlur={false}
                    onSubmit={(values, actions) => {
                        this.setState({
                            error: false
                        })
                        this.security.requestTokenByEmail(values.email)
                            .then((response: any) => {
                                actions.setSubmitting(false)
                                this.setState({
                                    email: values.email
                                })
                            })
                            .catch((reason: any) => {
                                actions.setSubmitting(false)
                                this.setState({
                                    error: reason.data?.message || 'internal'
                                })
                            })
                    }}
                >
                    {props => (
                        <form onSubmit={props.handleSubmit} noValidate className="flex flex-col gap-4">
                            <Alert className="border-blue-500/50 bg-blue-50 text-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
                                <AlertDescription>
                                    <FormattedMessage id="login.token_by_email.ask_token.instructions" />
                                </AlertDescription>
                            </Alert>
                            <div className="flex flex-col gap-1">
                                <InputGroup>
                                    <InputGroupAddon>
                                        <Icon path={mdiAt} size={1} />
                                    </InputGroupAddon>
                                    <InputGroupInput
                                        type="email"
                                        name="email"
                                        onChange={props.handleChange}
                                        onBlur={props.handleBlur}
                                        value={props.values.email}
                                        aria-invalid={props.errors.email !== undefined && props.touched.email}
                                        ref={this.firstInput}
                                    />
                                </InputGroup>
                                {props.errors.email !== undefined && props.touched.email && (
                                    <p className="text-sm text-destructive">
                                        <FormattedMessage id={props.errors.email} />
                                    </p>
                                )}
                            </div>
                            <div className="flex flex-row-reverse justify-between items-center">
                                <Button
                                    type="submit"
                                    className="ml-5"
                                    disabled={props.isSubmitting}
                                >
                                    {props.isSubmitting ? (
                                        <Icon path={mdiLoading} spin={true} size={1} className="me-2" />
                                    ) : (
                                        <Icon path={mdiEmailArrowLeftOutline} size={1} className="me-2" />
                                    )}
                                    <FormattedMessage id="login.token_by_email.ask_token.request" />
                                </Button>
                                {this.state.error && (
                                    <div className="text-destructive">
                                        <Icon path={mdiExclamationThick} size={1} className="me-2 inline" />
                                        <FormattedMessage id={`login.error.token_by_email.ask_token.${this.state.error}`} />
                                    </div>
                                )}
                            </div>
                            <div className="flex justify-between items-center">
                                <Link to="/login">
                                    <FormattedMessage id="login.remember_password" />
                                </Link>
                            </div>
                        </form>
                    )}
                </Formik>
            )
        }

        return (
            <Formik
                key="set_token"
                initialValues={{ token: '' }}
                validationSchema={TokenSchema}
                validateOnBlur={false}
                onSubmit={(values, actions) => {
                    this.setState({
                        error: false
                    })
                    this.security.loginByToken(this.state.email, values.token)
                        .then((response: any) => {

                            const toastId = toast.add({
                                title: <>
                                    <Icon path={mdiLockCheck} size={1} className="me-2 inline" />
                                    <FormattedMessage id="login.token_by_email.set_token.success.title" />
                                </>,
                                description: <FormattedMessage id="login.token_by_email.set_token.success.content" />,
                                actionProps: {
                                    children: <FormattedMessage id="login.token_by_email.set_token.success.link" />,
                                    onClick: () => {
                                        toast.close(toastId)

                                        const navigator = getKernel().container.get('navigator') as Navigator

                                        if (navigator.navigate) {
                                            navigator.navigate('/account/username-password')
                                        }
                                    }
                                }

                            })

                            if (this.props.onLogin) {
                                this.props.onLogin()
                            }
                        })
                        .catch((reason: any) => {
                            actions.setSubmitting(false)

                            if (reason.data.message === 'Token has expired.') {
                                this.setState({
                                    email: '',
                                    error: 'expired'
                                })
                            } else {
                                this.setState({
                                    error: 'internal'
                                })
                            }
                        })
                }}
            >
                {props => (
                    <form onSubmit={props.handleSubmit} className="flex flex-col gap-4">
                        <Alert className="border-blue-500/50 bg-blue-50 text-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
                            <AlertDescription>
                                <FormattedMessage id="login.token_by_email.set_token.instructions" />
                            </AlertDescription>
                        </Alert>
                        <div className="flex flex-col gap-1">
                            <InputGroup>
                                <InputGroupAddon>
                                    <Icon path={mdiLock} size={1} />
                                </InputGroupAddon>
                                <InputGroupInput
                                    type="text"
                                    name="token"
                                    onChange={props.handleChange}
                                    onBlur={props.handleBlur}
                                    value={props.values.token}
                                    aria-invalid={props.errors.token !== undefined && props.touched.token}
                                    ref={this.firstInput}
                                />
                            </InputGroup>
                            {props.errors.token !== undefined && props.touched.token && (
                                <p className="text-sm text-destructive">
                                    <FormattedMessage id={props.errors.token} />
                                </p>
                            )}
                        </div>
                        <div className="flex flex-row-reverse justify-between items-center">
                            <Button
                                type="submit"
                                disabled={props.isSubmitting}
                            >
                                {props.isSubmitting ? (
                                    <Icon path={mdiLoading} spin={true} size={1} className="me-2" />
                                ) : (
                                    <Icon path={mdiLogin} size={1} className="me-2" />
                                )}
                                <FormattedMessage id="login.token_by_email.set_token.request" />
                            </Button>
                            {this.state.error && (
                                <div className="text-destructive">
                                    <Icon path={mdiExclamationThick} size={1} className="me-2 inline" />
                                    <FormattedMessage id={`login.error.token_by_email.token.${this.state.error}`} />
                                </div>
                            )}
                        </div>
                        <div className="flex justify-between items-center">
                            <Link to="/login">
                                <FormattedMessage id="login.remember_password" />
                            </Link>
                        </div>
                    </form>
                )}
            </Formik>
        )
    }
}

export default observer(TokenByEmailForm)
