import * as React from 'react'
import { observer } from 'mobx-react'
import { Store } from '@code-202/cookie-consent'
import Icon from '@mdi/react'
import { mdiCheck, mdiClose, mdiCog } from '@mdi/js'
import { LocaleStore } from '@code-202/intl'
import { getKernel } from '@code-202/kernel'
import {
    Dialog as UIDialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import CustomizeType from './customize-type'

interface Props {

}

class Dialog extends React.PureComponent<Props> {
    protected store: Store
    protected localeStore: LocaleStore

    constructor(props: Props) {
        super(props)

        this.store = getKernel().container.get('cookie-consent') as Store
        this.localeStore = getKernel().container.get('intl.locale') as LocaleStore
    }

    protected t(id: string): string {
        return this.localeStore.intl.formatMessage({ id })
    }

    protected onOpenChange(open: boolean): void {
        // The store owns the open state: only toggle it when the user is allowed to close the dialog.
        if (!open && this.store.isClosable) {
            this.store.toggleDialog()
        }
    }

    render(): React.ReactNode {
        const { store, localeStore } = this

        return (
            <UIDialog
                open={store.dialogIsOpened}
                onOpenChange={(open) => this.onOpenChange(open)}
            >
                <DialogContent className="sm:max-w-lg" showCloseButton={store.isClosable}>
                    <DialogHeader>
                        <DialogTitle>{this.t('app.cookie-consent.title')}</DialogTitle>
                        <DialogDescription>{this.t('app.cookie-consent.description')}</DialogDescription>
                    </DialogHeader>

                    {store.newServiceSinceLastConsent && (
                        <Alert>
                            <AlertDescription>{this.t('app.cookie-consent.description-new')}</AlertDescription>
                        </Alert>
                    )}

                    {store.customizing && (
                        <div className="flex flex-col gap-3">
                            {store.types.map((type) => (
                                <CustomizeType
                                    key={type.id}
                                    store={store}
                                    type={type}
                                    localeStore={localeStore}
                                />
                            ))}
                        </div>
                    )}

                    <DialogFooter>
                        <Button onClick={() => store.acceptAll()}>
                            <Icon path={mdiCheck} size="1em" /> {this.t('app.cookie-consent.accept_all')}
                        </Button>
                        <Button variant="outline" onClick={() => store.declineAll()}>
                            <Icon path={mdiClose} size="1em" /> {this.t('app.cookie-consent.decline_all')}
                        </Button>
                        {store.isCustomizable && !store.customizing && (
                            <Button variant="secondary" onClick={() => store.toggleCustomize()}>
                                <Icon path={mdiCog} size="1em" /> {this.t('app.cookie-consent.customize')}
                            </Button>
                        )}
                        {store.customizing && (
                            <Button
                                variant="secondary"
                                onClick={() => store.isClosable ? store.toggleDialog() : store.toggleCustomize()}
                            >
                                <Icon path={mdiClose} size="1em" /> {this.t('app.cookie-consent.close')}
                            </Button>
                        )}
                    </DialogFooter>
                </DialogContent>
            </UIDialog>
        )
    }
}

export default observer(Dialog)
