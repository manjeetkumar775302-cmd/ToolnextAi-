// ================================
// ToolNextAI Image Converter
// Part 3A
// ================================

// Elements
const imageInput = document.getElementById("imageInput");
const dropArea = document.getElementById("dropArea");

const originalPreview = document.getElementById("originalPreview");
const convertedPreview = document.getElementById("convertedPreview");

const format = document.getElementById("format");

const quality = document.getElementById("quality");
const qualityValue = document.getElementById("qualityValue");

const widthInput = document.getElementById("width");
const heightInput = document.getElementById("height");

const convertBtn = document.getElementById("convertBtn");

const progressBox = document.getElementById("progressBox");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const originalFormat = document.getElementById("originalFormat");
const outputFormat = document.getElementById("outputFormat");

const originalSize = document.getElementById("originalSize");
const convertedSize = document.getElementById("convertedSize");

const imageWidth = document.getElementById("imageWidth");
const imageHeight = document.getElementById("imageHeight");

const convertTime = document.getElementById("convertTime");

const downloadLink = document.getElementById("downloadLink");

const copyBtn = document.getElementById("copyBtn");
const shareBtn = document.getElementById("shareBtn");
const resetBtn = document.getElementById("resetBtn");

const themeBtn = document.getElementById("themeBtn");

// Variables
let selectedFile = null;
let convertedBlob = null;

// ================================
// Quality Slider
// ================================

quality.addEventListener("input", () => {

qualityValue.innerText = quality.value;

});

// ================================
// Upload Image
// ================================

imageInput.addEventListener("change", function(){

if(!this.files.length) return;

selectedFile = this.files[0];

loadImage(selectedFile);

});

// ================================
// Preview
// ================================

function loadImage(file){

const reader = new FileReader();

reader.onload = function(e){

originalPreview.src = e.target.result;

originalPreview.style.display = "block";

const img = new Image();

img.onload = function(){

imageWidth.innerText = img.width;
imageHeight.innerText = img.height;

}

img.src = e.target.result;

}

reader.readAsDataURL(file);

originalFormat.innerText = file.type;

outputFormat.innerText = format.value;

originalSize.innerText =
(file.size/1024).toFixed(2)+" KB";

convertedSize.innerText="-";

downloadLink.style.display="none";

}

// ================================
// Drag & Drop
// ================================

dropArea.addEventListener("dragover",(e)=>{

e.preventDefault();

dropArea.classList.add("dragover");

});

dropArea.addEventListener("dragleave",()=>{

dropArea.classList.remove("dragover");

});

dropArea.addEventListener("drop",(e)=>{

e.preventDefault();

dropArea.classList.remove("dragover");

selectedFile=e.dataTransfer.files[0];

imageInput.files=e.dataTransfer.files;

loadImage(selectedFile);

});

// ================================
// Convert Image
// ================================

convertBtn.addEventListener("click", () => {

    if (!selectedFile) {
        alert("Please select an image.");
        return;
    }

    progressBox.style.display = "block";
    progressBar.value = 0;
    progressText.innerText = "0%";

    const start = performance.now();

    const reader = new FileReader();

    reader.onload = function(e){

        const img = new Image();

        img.onload = function(){

            const canvas = document.createElement("canvas");

            const newWidth =
                parseInt(widthInput.value) || img.width;

            const newHeight =
                parseInt(heightInput.value) || img.height;

            canvas.width = newWidth;
            canvas.height = newHeight;

            const ctx = canvas.getContext("2d");

            ctx.drawImage(img,0,0,newWidth,newHeight);

            let progress = 0;

            const timer = setInterval(()=>{

                progress += 10;

                progressBar.value = progress;
                progressText.innerText = progress + "%";

                if(progress >= 100){

                    clearInterval(timer);

                    canvas.toBlob(function(blob){

                        convertedBlob = blob;

                        const url =
                        URL.createObjectURL(blob);

                        convertedPreview.src = url;
                        convertedPreview.style.display = "block";

                        downloadLink.href = url;
                        downloadLink.download = "converted-image";
                        downloadLink.style.display = "block";

                        convertedSize.innerText =
                        (blob.size/1024).toFixed(2) + " KB";

                        outputFormat.innerText = format.value;

                        imageWidth.innerText = newWidth;
                        imageHeight.innerText = newHeight;

                        const end = performance.now();

                        convertTime.innerText =
                        Math.round(end-start) + " ms";

                    }, format.value, quality.value/100);

                }

            },40);

        }

        img.src = e.target.result;

    }

    reader.readAsDataURL(selectedFile);

});

// ================================
// Dark Mode
// ================================

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

themeBtn.innerText="☀ Light Mode";

}else{

themeBtn.innerText="🌙 Dark Mode";

}

});

// ================================
// Copy Image
// ================================

copyBtn.addEventListener("click",async()=>{

if(!convertedBlob){

alert("Please convert an image first.");

return;

}

try{

await navigator.clipboard.write([

new ClipboardItem({

[convertedBlob.type]:convertedBlob

})

]);

alert("Image copied successfully.");

}catch{

alert("Copy is not supported on this browser.");

}

});

// ================================
// Share Image
// ================================

shareBtn.addEventListener("click",async()=>{

if(!convertedBlob){

alert("Please convert an image first.");

return;

}

try{

const file=new File(

[convertedBlob],

"converted-image",

{

type:convertedBlob.type

}

);

if(navigator.canShare && navigator.canShare({files:[file]})){

await navigator.share({

title:"Image Converter",

text:"Converted using ToolNextAI",

files:[file]

});

}else{

alert("Share is not supported.");

}

}catch(e){

console.log(e);

}

});

// ================================
// Reset
// ================================

resetBtn.addEventListener("click",()=>{

selectedFile=null;
convertedBlob=null;

imageInput.value="";

originalPreview.src="";
convertedPreview.src="";

originalPreview.style.display="none";
convertedPreview.style.display="none";

downloadLink.style.display="none";

progressBox.style.display="none";

originalFormat.innerText="-";
outputFormat.innerText="-";

originalSize.innerText="0 KB";
convertedSize.innerText="0 KB";

imageWidth.innerText="0";
imageHeight.innerText="0";

convertTime.innerText="0 ms";

widthInput.value="";
heightInput.value="";

quality.value=90;
qualityValue.innerText="90";

});

// ================================
// End
// ================================