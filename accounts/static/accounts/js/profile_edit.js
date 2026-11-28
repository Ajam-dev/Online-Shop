document.addEventListener("DOMContentLoaded", function () {

    const fileInput = document.querySelector(
        ".profile-picture-upload-box input[type='file']"
    );

    const fileName = document.querySelector(
        ".profile-picture-filename"
    );

    const previewImage = document.querySelector(
        ".profile-edit-picture img"
    );

    if (!fileInput || !fileName || !previewImage) {
        return;
    }

    // ذخیره آدرس تصویر فعلی
    const originalImageSrc = previewImage.src;

    let currentObjectUrl = null;

    fileInput.addEventListener("change", function () {

        if (this.files.length > 0) {

            const selectedFile = this.files[0];

            // نمایش نام فایل
            fileName.textContent = selectedFile.name;
            fileName.style.color = "#198754";

            // حذف آدرس موقت قبلی
            if (currentObjectUrl) {
                URL.revokeObjectURL(currentObjectUrl);
            }

            // ایجاد پیش نمایش تصویر
            currentObjectUrl = URL.createObjectURL(selectedFile);

            previewImage.src = currentObjectUrl;

        } else {

            fileName.textContent = "هنوز تصویری انتخاب نشده است";
            fileName.style.color = "#89948c";

            // بازگرداندن تصویر قبلی
            previewImage.src = originalImageSrc;

            if (currentObjectUrl) {
                URL.revokeObjectURL(currentObjectUrl);
                currentObjectUrl = null;
            }

        }

    });

    // آزادسازی آدرس موقت هنگام خروج از صفحه
    window.addEventListener("beforeunload", function () {
        if (currentObjectUrl) {
            URL.revokeObjectURL(currentObjectUrl);
        }
    });

});