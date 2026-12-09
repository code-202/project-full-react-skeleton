import { FormattedMessage } from '@code-202/intl'
import { getKernel } from '@code-202/kernel'
import { mdiWeatherNight, mdiWeatherSunny } from '@mdi/js'
import Icon from '@mdi/react'
import { observer } from 'mobx-react'
import * as React from 'react'
import {
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuTrigger
} from '@/components/ui/navigation-menu'
import { Store } from '.'

interface Props { }

interface State { }

class Selector extends React.PureComponent<Props, State> {
    protected store: Store.Store

    constructor(props: Props) {
        super(props)

        this.store = getKernel().container.get('layout') as Store.Store
    }

    render() {
        return (
            <NavigationMenuItem>
                <NavigationMenuTrigger aria-label="Thème">
                    <Icon path={this.store.mode == 'dark' ? mdiWeatherNight : mdiWeatherSunny} size={1} />
                </NavigationMenuTrigger>
                <NavigationMenuContent className="min-w-40">
                    <ul className="flex flex-col gap-1">
                        <li>
                            <NavigationMenuLink
                                active={this.store.mode == 'light'}
                                onClick={() => this.store.mode = 'light'}
                                className="cursor-pointer"
                            >
                                <Icon path={mdiWeatherSunny} size={1} />
                                <FormattedMessage id="app.theme.light" />
                            </NavigationMenuLink>
                        </li>
                        <li>
                            <NavigationMenuLink
                                active={this.store.mode == 'dark'}
                                onClick={() => this.store.mode = 'dark'}
                                className="cursor-pointer"
                            >
                                <Icon path={mdiWeatherNight} size={1} />
                                <FormattedMessage id="app.theme.dark" />
                            </NavigationMenuLink>
                        </li>
                    </ul>
                </NavigationMenuContent>
            </NavigationMenuItem>
        )
    }
}

export default observer(Selector)
