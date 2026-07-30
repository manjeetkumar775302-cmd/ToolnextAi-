// ===============================
// ToolNextAI Image to PDF
// Part 3A
// ===============================

const imageInput = document.getElementById("imageInput");
const previewContainer = document.getElementById("previewContainer");

const convertBtn = document.getElementById("convertBtn");
const downloadBtn = document.getElementById("downloadBtn");
const resetBtn = document.getElementById("resetBtn");

const imageCount = document.getElementById("imageCount");
const status = document.getElementById("status");

let selectedImages = [];
let pdfBlob = null;

// ===============================
// Image Upload
// ===============================

imageInput.addEventListener("change", () => {

    previewContainer.innerHTML = "";
    selectedImages = [];

    const files = [...imageInput.files];

    imageCount.innerText = files.length;
    status.innerText = "Images Loaded";

    files.forEach(file => {

        const reader = new FileReader();

        reader.onload = function(e){

            const img = document.createElement("img");

            img.src = e.target.result;

            previewContainer.appendChild(img);

            selectedImages.push(e.target.result);

        }

        reader.readAsDataURL(file);

    });

});

// ===============================
// Create PDF
// ===============================

convertBtn.addEventListener("click", async () => {

    if(selectedImages.length === 0){

        alert("Please select at least one image.");

        return;

    }

    status.innerText = "Creating PDF...";

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF();

    for(let i = 0; i < selectedImages.length; i++){

        const img = new Image();

        await new Promise(resolve => {

            img.onload = function(){

                if(i > 0){

                    pdf.addPage();

                }

                const pageWidth = pdf.internal.pageSize.getWidth();
                const pageHeight = pdf.internal.pageSize.getHeight();

                pdf.addImage(
                    img,
                    "JPEG",
                    0,
                    0,
                    pageWidth,
                    pageHeight
                );

                resolve();

            };

            img.src = selectedImages[i];

        });

    }

    pdfBlob = pdf.output("blob");

    const url = URL.createObjectURL(pdfBlob);

    downloadBtn.href = url;
    downloadBtn.download = "ToolNextAI_Image_to_PDF.pdf";
    downloadBtn.style.display = "block";

    status.innerText = "PDF Created Successfully";

});


// ===============================
// Reset
// ===============================

resetBtn.addEventListener("click", () => {

    imageInput.value = "";

    previewContainer.innerHTML = "";

    selectedImages = [];

    pdfBlob = null;

    imageCount.innerText = "0";

    status.innerText = "Waiting...";

    downloadBtn.style.display = "none";

});