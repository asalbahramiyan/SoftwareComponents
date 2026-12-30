
import { IPhotoLibrary } from "./interfaces/IPhotoLibrary.js";
import { PhotoLibraryComponent } from "./PhotoLibraryComponent.js";
import { ComponentRegistry } from "./ComponentRegistry.js";

// Create component registry
const registry = new ComponentRegistry();

// Register component
registry.registerComponent(
    PhotoLibraryComponent.CLSID,
    PhotoLibraryComponent
);

// Create component instance
const photoLibrary = registry.createInstance(
    PhotoLibraryComponent.CLSID,
    IPhotoLibrary.IID
);

// Test adding photos
const photo1 = photoLibrary.addPhoto({
    name: "Nature",
    url: "nature.jpg"
});

const photo2 = photoLibrary.addPhoto({
    name: "Mountain",
    url: "mountain.jpg"
});

console.log("Added photos:");
console.log(photo1);
console.log(photo2);

// Test retrieving a photo
console.log("Get photo:");
console.log(photoLibrary.getPhoto(photo1.id));

// Test listing photos
console.log("All photos:");
console.log(photoLibrary.listPhotos());

// Test deleting a photo
console.log("Delete photo:");
console.log(photoLibrary.deletePhoto(photo1.id));

// Check remaining photos
console.log("Remaining photos:");
console.log(photoLibrary.listPhotos());
