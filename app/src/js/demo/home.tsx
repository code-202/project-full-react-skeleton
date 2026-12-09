import * as React from 'react'
import { FormattedMessage } from '@code-202/intl'
import Icon from '@mdi/react';
import { mdiArrowRightBoldCircle, mdiExclamationThick } from '@mdi/js';
import { DynamicModule } from '@app/component';
import { Link } from 'react-router';
import { Alert, AlertTitle } from '@/components/ui/alert';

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
                </>
            </DynamicModule>
        )
    }
}
