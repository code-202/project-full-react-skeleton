import * as React from 'react'
import { FormattedMessage } from '@code-202/intl'
import Icon from '@mdi/react';
import { mdiArrowRight, mdiArrowRightBoldCircle, mdiClock, mdiCog, mdiExclamationThick, mdiLockCheck, mdiPlus } from '@mdi/js';
import { DynamicModule } from '@app/components';
import { Link } from 'react-router';
import { Alert, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';
import { getKernel } from '@code-202/kernel';
import { Navigator } from '@/navigation';

interface Props { }

interface State { }

export default class Home extends React.PureComponent<Props, State> {
    render(): React.ReactNode {
        return (
            <DynamicModule name="demo">
                <>
                    <Alert variant="destructive" className="size-fit m-auto my-2">
                        <AlertTitle>
                            <h1>
                                <Icon path={mdiExclamationThick} spin={-2} size={1} className="me-2 inline" />
                                <FormattedMessage id="app.welcome" />
                                <Icon path={mdiExclamationThick} spin={2} size={1} className="ms-2 inline" />
                            </h1>
                        </AlertTitle>
                    </Alert>
                    <Link to="/demo/about">
                        <Icon path={mdiArrowRightBoldCircle} size={1} />
                    </Link>
                    <div className="flex flex-row justify-around">
                        <Button
                            size="icon"
                            onClick={() => toast.add({
                                title: "Test Simple",
                                description: "Blablabla",
                            })}
                        >
                            <Icon path={mdiCog} size={1} />
                        </Button>
                        <Button
                            size="icon"
                            onClick={() => {
                                const id = toast.add({
                                    title: "Test Action",
                                    description: <Link to="/account/username-password" className="btn btn-success">
                                        <FormattedMessage id="login.token_by_email.set_token.success.content" />
                                    </Link>,
                                    actionProps: {
                                        children: <FormattedMessage id="login.token_by_email.set_token.success.link" />,
                                        onClick: () => {
                                            console.log('coucou')
                                            toast.close(id)
                                        }
                                    }
                                })

                                const toastId = toast.add({
                                    title: <>
                                        <Icon path={mdiLockCheck} size={1} className="me-2 inline" />
                                        <FormattedMessage id="login.token_by_email.set_token.success.title" />
                                    </>,
                                    actionProps: {
                                        children: <FormattedMessage id="login.token_by_email.set_token.success.content" />,
                                        onClick: () => {
                                            toast.close(toastId)

                                            const navigator = getKernel().container.get('navigator') as Navigator

                                            if (navigator.navigate) {
                                                navigator.navigate('/account/username-password')
                                            }
                                        }
                                    }

                                })
                            }}
                        >
                            <Icon path={mdiPlus} size={1} />
                        </Button>
                        <Button
                            size="icon"
                            onClick={() => toast.promise(new Promise<void>((resolve, reject) => {
                                setTimeout(() => Math.random() > 0.5 ? resolve() : reject(), 2000)
                            }), {
                                loading: 'Test Promise...',
                                success: 'Youpi !',
                                error: 'Oups...'
                            })}
                        >
                            <Icon path={mdiClock} size={1} />
                        </Button>
                    </div>
                </>
            </DynamicModule>
        )
    }
}
