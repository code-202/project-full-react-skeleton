import { FormattedMessage } from '@code-202/intl'
import { getKernel } from '@code-202/kernel'
import { mdiWeatherNight, mdiWeatherSunny } from '@mdi/js'
import Icon from '@mdi/react'
import { observer } from 'mobx-react'
import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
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
            <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="default" size="icon" />}>
                    <Icon path={this.store.mode == 'dark' ? mdiWeatherNight : mdiWeatherSunny} size={1} />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuRadioGroup value={this.store.mode} onValueChange={(value) => this.store.mode = value as Store.Mode}>
                        <DropdownMenuRadioItem value="light">
                            <Icon path={mdiWeatherSunny} size={1} className="mr-2" />
                            <FormattedMessage id="app.theme.light" />
                        </DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="dark">
                            <Icon path={mdiWeatherNight} size={1} className="mr-2" />
                            <FormattedMessage id="app.theme.dark" />
                        </DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                </DropdownMenuContent>
            </DropdownMenu>
        )
    }
}

export default observer(Selector)
