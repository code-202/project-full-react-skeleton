import * as React from 'react'
import { Store, TypeOptions } from '@code-202/cookie-consent'
import { LocaleStore } from '@code-202/intl'
import Icon from '@mdi/react'
import { mdiChevronDown, mdiChevronUp } from '@mdi/js'
import { Button } from '@/components/ui/button'
import CustomizeService from './customize-service'

interface Props {
    store: Store
    type: TypeOptions
    localeStore: LocaleStore
}

export default class CustomizeType extends React.PureComponent<Props> {
    render(): React.ReactNode {
        const { store, type, localeStore } = this.props
        const t = (id: string): string => localeStore.intl.formatMessage({ id })

        return (
            <div className="rounded-lg border p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <Button
                            variant="ghost"
                            size="sm"
                            aria-expanded={type.expanded}
                            onClick={() => store.toggleType(type.id)}
                        >
                            <Icon path={type.expanded ? mdiChevronUp : mdiChevronDown} size="1em" />

                            <span className="font-medium">{t(`app.cookie-consent.type.${type.id}`)}</span>
                        </Button>
                    </div>

                    <div className="flex gap-2">
                        {type.needConsent ? (
                            <>
                                <Button size="sm" variant="outline" onClick={() => store.acceptType(type.id)}>
                                    {t('app.cookie-consent.accept_all')}
                                </Button>
                                <Button size="sm" variant="outline" onClick={() => store.declineType(type.id)}>
                                    {t('app.cookie-consent.decline_all')}
                                </Button>
                            </>
                        ) : (
                            <span className="text-sm text-muted-foreground">{t('app.cookie-consent.required')}</span>
                        )}
                    </div>
                </div>

                {type.expanded && (
                    <div className="mt-3 flex flex-col gap-2">
                        {type.services.map((service) => (
                            <CustomizeService
                                key={service.id}
                                store={store}
                                service={service}
                                localeStore={localeStore}
                            />
                        ))}
                    </div>
                )}
            </div>
        )
    }
}
