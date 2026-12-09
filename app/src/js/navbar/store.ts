import { makeObservable, observable } from "mobx"

export class Store {
    public isOpen: boolean = false

    constructor() {
        makeObservable(this, {
            isOpen: observable,
        })
    }

    public toggle() {
        this.isOpen = !this.isOpen
    }
}
