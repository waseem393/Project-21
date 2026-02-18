const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("fileInput");
const fileList = document.getElementById("fileList");

dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.classList.add("dragover");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("dragover");
});

dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.classList.remove("dragover");
  handleFiles(e.dataTransfer.files);
});

fileInput.addEventListener("change", () => {
  handleFiles(fileInput.files);
});

function handleFiles(files) {
  [...files].forEach(file => {
    const fileItem = document.createElement("div");
    fileItem.className = "file-item";

    const fileSize = (file.size / 1024).toFixed(2) + " KB";

    let previewHTML = "";

    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = function(e) {
        const img = document.createElement("img");
        img.src = e.target.result;
        img.className = "preview";
        fileItem.prepend(img);
      };
      reader.readAsDataURL(file);
    }

    fileItem.innerHTML += `
      <strong>${file.name}</strong>
      <p>${fileSize}</p>
      <div class="progress-bar"></div>
      <button onclick="this.parentElement.remove()">Remove</button>
    `;

    fileList.appendChild(fileItem);

    simulateUpload(fileItem.querySelector(".progress-bar"));
  });
}

function simulateUpload(progressBar) {
  let progress = 0;
  const interval = setInterval(() => {
    progress += 10;
    progressBar.style.width = progress + "%";

    if (progress >= 100) {
      clearInterval(interval);
    }
  }, 200);
}
