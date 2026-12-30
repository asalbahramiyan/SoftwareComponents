
/**
 * IPhotoLibrary
 * Interface definition for Photo Library Component
 */

export class IPhotoLibrary {

    static IID = "7F3A9C21-6B4D-4E8A-9D52-1A8B6C3F2047";

    addPhoto(photo) {
        throw new Error("Method addPhoto() must be implemented");
    }

    getPhoto(id) {
        throw new Error("Method getPhoto() must be implemented");
    }

    deletePhoto(id) {
        throw new Error("Method deletePhoto() must be implemented");
    }

    listPhotos() {
        throw new Error("Method listPhotos() must be implemented");
    }
}
