// // Selecting elements from the DOM
// const imageInput = document.getElementById('imageInput');
// const canvas = document.getElementById('canvas');
// const downloadBtn = document.getElementById('downloadBtn');
// const ctx = canvas.getContext('2d');

// // Handle the image upload and compression
// imageInput.addEventListener('change', function(event) {
//   const file = event.target.files[0]; // Get the uploaded file

//   if (file) {
//     const reader = new FileReader(); // Create a FileReader to read the file

//     // FileReader onload event to process the file
//     reader.onload = function(e) {
//       const img = new Image();
//       img.src = e.target.result; // Get the base64 data URL of the image

//       img.onload = function() {
//         // Set canvas dimensions to the image's original dimensions
//         const originalWidth = img.width;
//         const originalHeight = img.height;

//         // Set canvas dimensions (you can adjust for compression here)
//         const MAX_WIDTH = 800; // Max width after compression (you can change it)
//         const scaleFactor = MAX_WIDTH / originalWidth;
//         const newWidth = originalWidth > MAX_WIDTH ? MAX_WIDTH : originalWidth;
//         const newHeight = originalHeight * scaleFactor;

//         canvas.width = newWidth;
//         canvas.height = newHeight;

//         // Draw the compressed image on the canvas
//         ctx.clearRect(0, 0, canvas.width, canvas.height);
//         ctx.drawImage(img, 0, 0, newWidth, newHeight);

//         // Show the download button and enable downloading
//         downloadBtn.style.display = 'inline';
//         downloadBtn.onclick = function() {
//           const compressedImageURL = canvas.toDataURL('image/jpeg', 0.7); // Compression quality (0.7 is 70%)
//           const link = document.createElement('a');
//           link.href = compressedImageURL;
//           link.download = 'compressed-image.jpg';
//           link.click();
//         };
//       };
//     };

//     reader.readAsDataURL(file); // Read the image as a base64 URL
//   }
// });











// Selecting elements from the DOM
const imageInput = document.getElementById('imageInput');
const canvas = document.getElementById('canvas');
const downloadBtn = document.getElementById('downloadBtn');
const ctx = canvas.getContext('2d');
const originalSizeElement = document.getElementById('originalSize');
const compressedSizeElement = document.getElementById('compressedSize');

// Handle the image upload and compression
imageInput.addEventListener('change', function(event) {
  const file = event.target.files[0]; // Get the uploaded file

  if (file) {
    const reader = new FileReader(); // Create a FileReader to read the file

    // FileReader onload event to process the file
    reader.onload = function(e) {
      const img = new Image();
      img.src = e.target.result; // Get the base64 data URL of the image

      img.onload = function() {
        // Set canvas dimensions to the image's original dimensions
        const originalWidth = img.width;
        const originalHeight = img.height;

        // Display the original size
        const originalSizeKB = (file.size / 1024).toFixed(2);
        originalSizeElement.textContent = `Original Size: ${originalSizeKB} KB`;

        // Set canvas dimensions (you can adjust for compression here)
        const MAX_WIDTH = 800; // Max width after compression (you can change it)
        const scaleFactor = MAX_WIDTH / originalWidth;
        const newWidth = originalWidth > MAX_WIDTH ? MAX_WIDTH : originalWidth;
        const newHeight = originalHeight * scaleFactor;

        canvas.width = newWidth;
        canvas.height = newHeight;

        // Draw the compressed image on the canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, newWidth, newHeight);

        // Show the download button and enable downloading
        downloadBtn.style.display = 'inline';
        downloadBtn.onclick = function() {
          const compressedImageURL = canvas.toDataURL('image/jpeg', 0.7); // Compression quality (0.7 is 70%)
          const link = document.createElement('a');
          link.href = compressedImageURL;
          link.download = 'compressed-image.jpg';
          link.click();

          // Calculate and display the compressed size
          const compressedImageBlob = dataURLToBlob(compressedImageURL);
          const compressedSizeKB = (compressedImageBlob.size / 1024).toFixed(2);
          compressedSizeElement.textContent = `Compressed Size: ${compressedSizeKB} KB`;
        };
      };
    };

    reader.readAsDataURL(file); // Read the image as a base64 URL
  }
});

// Function to convert a data URL to a Blob
function dataURLToBlob(dataURL) {
  const byteString = atob(dataURL.split(',')[1]);
  const mimeString = dataURL.split(',')[0].split(':')[1].split(';')[0];
  const arrayBuffer = new ArrayBuffer(byteString.length);
  const uint8Array = new Uint8Array(arrayBuffer);

  for (let i = 0; i < byteString.length; i++) {
    uint8Array[i] = byteString.charCodeAt(i);
  }

  return new Blob([uint8Array], { type: mimeString });
}
