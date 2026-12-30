
export class ComponentRegistry {

    constructor() {
        this.components = new Map();
    }

    registerComponent(clsid, componentClass) {
        if (this.components.has(clsid)) {
            throw new Error("Component already registered");
        }

        this.components.set(clsid, componentClass);
    }

    createInstance(clsid, iid) {
        const componentClass = this.components.get(clsid);

        if (!componentClass) {
            throw new Error("Component not found");
        }

        const component = new componentClass();

        return component.queryInterface(iid);
    }
}
