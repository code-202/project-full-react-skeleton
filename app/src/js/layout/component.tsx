import { observer } from 'mobx-react'
import * as React from 'react'
import { Outlet } from 'react-router'
import { Dialog } from '../cookie-consent'
import { Component as Navbar } from '../navbar'

interface Props { }

interface State { }

class Component extends React.PureComponent<Props, State> {
    render() {

        return (
            <div className="h-screen flex flex-col">
                <Navbar />

                <div className="flex-auto overflow-hidden relative">
                    <Outlet />
                </div>

                <Dialog />
            </div>
        )
    }
}

export default observer(Component)
