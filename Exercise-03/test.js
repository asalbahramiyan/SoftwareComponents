import PhotoLibrary from "./PhotoLibrary.js";

// ایجاد نمونه از مؤلفه
const library = new PhotoLibrary();

// 1. افزودن تصویر
console.log("Add Photo:");
console.log(
    library.addPhoto(
        1,
        "https://example.com/photo1.jpg",
        "First photo"
    )
);

// 2. دریافت تصویر با شناسه
console.log("\nGet Photo:");
console.log(library.getPhoto(1));

// 3. نمایش تمام تصاویر
console.log("\nList Photos:");
console.log(library.listPhotos());

// 4. دریافت توضیحات تصویر
console.log("\nGet Catalog Entry:");
console.log(library.getCatalogEntry(1));

// 5. حذف تصویر
console.log("\nDelete Photo:");
console.log(library.deletePhoto(1));

// 6. بررسی حذف تصویر
console.log("\nGet Deleted Photo:");
console.log(library.getPhoto(1));