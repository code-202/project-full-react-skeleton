import * as React from 'react'
import { Link } from 'react-router'
import { FormattedMessage } from '@code-202/intl'

import { getKernel } from '@code-202/kernel'
import { Store } from './store'
import * as Security from '../security'
import Icon from '@mdi/react'
import { mdiAccount, mdiClose, mdiDotsVertical, mdiDramaMasks, mdiLogin, mdiLogout, mdiStar } from '@mdi/js'
import { observer } from 'mobx-react'
import { Selector } from '../layout'
import { Launcher } from '../cookie-consent'
import { Button } from '@/components/ui/button'
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    navigationMenuTriggerStyle
} from '@/components/ui/navigation-menu'

interface Props { }

interface State { }

function MenuLink({ to, children }: { to: string, children: React.ReactNode }) {
    return (
        <NavigationMenuLink
            render={<Link to={to} />}
            className={navigationMenuTriggerStyle()}
        >
            {children}
        </NavigationMenuLink>
    )
}

class Component extends React.PureComponent<Props, State> {
    protected store: Store
    protected security: Security.Store.Store

    constructor(props: Props) {
        super(props)

        this.store = getKernel().container.get('navbar') as Store
        this.security = getKernel().container.get('security') as Security.Store.Store
    }

    render(): React.ReactNode {
        return (
            <header className="sticky top-0 z-40 w-full border-b">
                <div className="flex flex-wrap items-start justify-between gap-0 px-4 py-2">
                    <NavigationMenu className="max-w-none flex-none">
                        <NavigationMenuList className="flex-col items-stretch justify-start md:flex-row md:items-center">
                            <NavigationMenuItem key={-1}>
                                <MenuLink to="/">
                                    <Icon path={mdiDramaMasks} className="inline" size={1} />
                                    <FormattedMessage id="app.title" />
                                </MenuLink>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        aria-expanded={this.store.isOpen}
                        aria-label="Menu"
                        onClick={() => this.store.toggle()}
                    >
                        <Icon path={this.store.isOpen ? mdiClose : mdiDotsVertical} size={1} className="inline" />
                    </Button>
                    <div className={`w-full flex-col md:flex md:w-auto md:flex-grow md:flex-row md:items-center ${this.store.isOpen ? 'flex' : 'hidden'}`}>
                        <NavigationMenu className="max-w-none">
                            <NavigationMenuList className="flex-col items-stretch justify-start md:flex-row md:items-center">
                                {this.navLeft}
                            </NavigationMenuList>
                        </NavigationMenu>
                    </div>

                    <div className={`w-full flex-col md:flex md:w-auto md:flex-grow md:flex-row md:items-center ${this.store.isOpen ? 'flex' : 'hidden'}`}>
                        <NavigationMenu className="max-w-none">
                            <NavigationMenuList className="flex-col items-stretch justify-end md:flex-row md:items-center">
                                {this.navRight}
                            </NavigationMenuList>
                        </NavigationMenu>
                    </div>
                </div>
            </header>
        )
    }

    protected get navLeft(): React.ReactNode[] {
        const links: React.ReactNode[] = []

        links.push(
            <NavigationMenuItem key={0}>
                <MenuLink to="/demo">
                    <Icon path={mdiStar} size={1} />
                    Démo
                </MenuLink>
            </NavigationMenuItem>
        )
        return links
    }

    protected get navRight(): React.ReactNode[] {
        const links: React.ReactNode[] = []

        links.push(
            <NavigationMenuItem key={1}>
                <MenuLink to="/account">
                    <Icon path={mdiAccount} size={1} />
                    Mon compte
                </MenuLink>
            </NavigationMenuItem>
        )

        if (this.security.connected) {
            links.push(
                <NavigationMenuItem key={-1}>
                    <MenuLink to="/logout">
                        <Icon path={mdiLogout} size={1} />
                        <FormattedMessage id="app.logout" />
                    </MenuLink>
                </NavigationMenuItem>
            )
        } else {
            links.push(
                <NavigationMenuItem key={-1}>
                    <MenuLink to="/login">
                        <Icon path={mdiLogin} size={1} />
                        <FormattedMessage id="app.login" />
                    </MenuLink>
                </NavigationMenuItem>
            )
        }

        links.push(
            <NavigationMenuItem key={-2}>
                <Launcher />
            </NavigationMenuItem>
        )

        links.push(<Selector key={-3} />)

        return links
    }
}

export default observer(Component)
