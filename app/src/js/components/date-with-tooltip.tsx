import * as React from 'react'
import Moment from 'react-moment'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

export interface Props {
    children: Date
    suffix?: boolean
}

export default class DateWithTooltip extends React.PureComponent<Props> {
    render(): React.ReactNode {
        return (
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger render={<span />}>
                        <Moment
                            fromNow
                            ago={this.props.suffix === false}
                        >
                            {this.props.children}
                        </Moment>
                    </TooltipTrigger>
                    <TooltipContent>
                        <Moment
                            format="D MMM YYYY HH:mm:ss"
                        >
                            {this.props.children}
                        </Moment>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        )
    }
}
