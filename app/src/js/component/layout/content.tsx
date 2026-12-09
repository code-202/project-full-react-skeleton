import * as React from 'react'

export interface Props {
    children: JSX.Element
}

export interface State {
}

export default class Content extends React.PureComponent<Props, State> {
    render (): React.ReactNode {
        return (
            <div id="layout-content" className="h-full flex-auto overflow-auto bg-muted">
                { this.props.children }
            </div>
        )
    }
}
