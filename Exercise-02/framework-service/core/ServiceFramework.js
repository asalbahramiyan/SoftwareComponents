class ServiceFramework {
    constructor() {
        this.services = {};
    }

    registerService(name, service) {
        this.services[name] = service;
        console.log(`${name} service registered successfully`);
    }

    getService(name) {
        return this.services[name];
    }

    listServices() {
        return Object.keys(this.services);
    }
}

module.exports = ServiceFramework;