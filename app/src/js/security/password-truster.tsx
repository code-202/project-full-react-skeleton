import { FormattedMessage } from "@code-202/intl";
import { getKernel } from "@code-202/kernel";
import { Response } from '@code-202/agent'
import { observer } from "mobx-react";
import * as React from "react";
import { AccessDeniedListener } from ".";
import * as Yup from 'yup'
import { Formik } from "formik";
import Icon from "@mdi/react";
import { mdiChevronRight, mdiLoading } from "@mdi/js";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const TrustSchema = Yup.object().shape({
    password: Yup.string()
        .required('account.error.common.required'),
})

class PasswordTruster extends React.PureComponent<any, any>
{
    protected listener: AccessDeniedListener.Listener

    public constructor(props: any) {
        super(props)

        this.listener = getKernel().container.get('access-denied-listener') as AccessDeniedListener.Listener
    }

    public render(): React.ReactNode {
        return <Dialog
                open={this.listener.trusterIsOpen}
                onOpenChange={(open) => { if (!open) this.close() }}
                >
            <DialogContent className="sm:max-w-md">
                <Formik
                    initialValues={{
                        password: '' //this.listener.password
                    }}
                    validationSchema={TrustSchema}
                    validateOnBlur={false}
                    onSubmit={(values, actions) => {
                        setTimeout(() => {
                            actions.setSubmitting(false)
                            actions.resetForm()
                        }, 2000)

                        this.listener.tryToTrust(values)
                            .then((response: Response.Response) => {
                                actions.setSubmitting(false)
                                actions.resetForm()
                            })
                            .catch((response: Response.Response) => {
                                actions.setSubmitting(false)

                                if (/^password_/.test(response.data.message)) {
                                    actions.setFieldError('password', `security.access-denied.truster.error.${response.data.message}`)
                                }
                            })
                    }}
                >
                    {props => (
                        <form onSubmit={props.handleSubmit} className="flex flex-col gap-4">
                            <DialogHeader>
                                <DialogTitle>
                                    <FormattedMessage id="security.access-denied.truster.title" />
                                </DialogTitle>
                                <DialogDescription>
                                    <FormattedMessage id="security.access-denied.truster.content" />
                                </DialogDescription>
                            </DialogHeader>

                            <div className="flex flex-col gap-2">
                                <Label htmlFor="password">
                                    <FormattedMessage id="security.access-denied.truster.password.label" />
                                </Label>
                                <Input
                                    id="password"
                                    type="password"
                                    name="password"
                                    onChange={props.handleChange}
                                    onBlur={props.handleBlur}
                                    value={props.values.password}
                                    aria-invalid={props.errors.password !== undefined && props.touched.password}
                                />
                                { props.errors.password !== undefined && props.touched.password && (
                                    <p className="text-sm text-destructive">
                                        <FormattedMessage id={props.errors.password} />
                                    </p>
                                )}
                            </div>

                            <DialogFooter>
                                <Button type="button" variant="secondary" onClick={this.close}>
                                    <FormattedMessage id="security.access-denied.truster.cancel" />
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={props.isSubmitting}
                                    >
                                    { props.isSubmitting ? (
                                        <Icon path={mdiLoading} size={1} spin={true} className="me-2" />
                                    ) : (
                                        <Icon path={mdiChevronRight} size={1} className="me-2" />
                                    )}
                                    <FormattedMessage id="security.access-denied.truster.trust" />
                                </Button>
                            </DialogFooter>
                        </form>
                    )}
                </Formik>
            </DialogContent>
        </Dialog>
    }

    protected close = () => {
        this.listener.closeTruster()
    }
}

export default observer(PasswordTruster)
