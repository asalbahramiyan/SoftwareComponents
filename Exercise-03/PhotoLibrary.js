
class PhotoLibrary {
    // اطلاعات داخلی و خصوصی مؤلفه
    #photos = new Map();
    #catalog = new Map();

    // افزودن تصویر به کتابخانه
    addPhoto(id, url, description) {
        if (id == null || id === "" || !url || !description) {
            throw new Error("All photo information is required.");
        }

        if (this.#photos.has(id)) {
            throw new Error("A photo with this ID already exists.");
        }

        const photo = { id, url, description };

        this.#photos.set(id, photo);
        this.#catalog.set(id, description);

        return { ...photo };
    }

    // دریافت تصویر با شناسه
    getPhoto(id) {
        const photo = this.#photos.get(id);

        if (!photo) {
            return null;
        }

        return { ...photo };
    }

    // حذف تصویر از کتابخانه
    deletePhoto(id) {
        if (!this.#photos.has(id)) {
            return false;
        }

        this.#photos.delete(id);
        this.#catalog.delete(id);

        return true;
    }

    // نمایش فهرست تصاویر
    listPhotos() {
        return Array.from(this.#photos.values()).map(
            photo => ({ ...photo })
        );
    }

    // دریافت اطلاعات فهرست تصویر
    getCatalogEntry(id) {
        return this.#catalog.get(id) ?? null;
    }
}

export default PhotoLibrary;
