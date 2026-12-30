
import { IPhotoLibrary } from "./interfaces/IPhotoLibrary.js";

export class PhotoLibraryComponent extends IPhotoLibrary {

    static CLSID = "A12B4C56-7D89-4E10-AB23-456789CDEF01";

    constructor() {
        super();

        this.photos = new Map();
        this.nextId = 1;
    }

    queryInterface(iid) {
        if (iid === IPhotoLibrary.IID) {
            return this;
        }

        throw new Error("Interface not supported");
    }

    addPhoto(photo) {
        if (!photo || !photo.name || !photo.url) {
            throw new Error("Invalid photo data");
        }

        const newPhoto = {
            id: this.nextId++,
            name: photo.name,
            url: photo.url
        };

        this.photos.set(newPhoto.id, newPhoto);

        return { ...newPhoto };
    }

    getPhoto(id) {
        const photo = this.photos.get(id);

        if (!photo) {
            throw new Error("Photo not found");
        }

        return { ...photo };
    }

    deletePhoto(id) {
        if (!this.photos.has(id)) {
            return false;
        }

        return this.photos.delete(id);
    }

    listPhotos() {
        return Array.from(this.photos.values()).map(
            photo => ({ ...photo })
        );
    }
}
