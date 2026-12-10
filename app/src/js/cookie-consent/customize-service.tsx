import * as React from 'react'
import { ServiceInformations, Store } from '@code-202/cookie-consent'
import { LocaleStore } from '@code-202/intl'
import { Button } from '@/components/ui/button'

interface Props {
    store: Store
    service: ServiceInformations
    localeStore: LocaleStore
}

export default class CustomizeService extends React.PureComponent<Props> {
    render(): React.ReactNode {
        const { store, service, localeStore } = this.props
        const t = (id: string): string => localeStore.intl.formatMessage({ id })

        return (
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <div>
                    {t(`app.cookie-consent.type.${service.type}.${service.id}`)}
                    {service.cookies?.map((cookie) => (
                        <span key={cookie} className="ms-2 rounded-md bg-muted px-2 py-0.5 font-mono text-xs">
                            {cookie}
                        </span>
                    ))}
                </div>

                <div className="flex gap-2">
                    {service.needConsent ? (
                        <>
                            <Button size="sm" variant="outline" onClick={() => store.accept(service.id)}>
                                {t('app.cookie-consent.accept')}
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => store.decline(service.id)}>
                                {t('app.cookie-consent.decline')}
                            </Button>
                        </>
                    ) : (
                        <span className="text-muted-foreground">{t('app.cookie-consent.required')}</span>
                    )}
                </div>
            </div>
        )
    }
}
