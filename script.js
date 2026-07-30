// =============================
// ToolNextAI Image Compressor
// Part 3A
// =============================

// Elements
const body = document.body;
const themeBtn = document.getElementById("themeBtn");

const dropArea = document.getElementById("dropArea");
const imageInput = document.getElementById("image");

const originalPreview = document.getElementById("originalPreview");
const preview = document.getElementById("preview");
const compressedTitle = document.getElementById("compressedTitle");

const quality = document.getElementById("quality");
const qualityValue = document.getElementById("qualityValue");

let selectedFile = null;
let compressedBlob = null;

// =============================
// Dark Mode
// =============================

themeBtn.addEventListener("click",()=>{

    body.classList.toggle("dark");

    if(body.classList.contains("dark")){
        themeBtn.innerText="☀ Light Mode";
    }else{
        themeBtn.innerText="🌙 Dark Mode";
    }

});

// =============================
// Quality Slider
// =============================

quality.addEventListener("input",()=>{

    qualityValue.innerText=quality.value;

    document.getElementById("qualityPercent").innerText=
    quality.value+"%";

});

// =============================
// Drag & Drop
// =============================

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

    imageInput.files=e.dataTransfer.files;

    loadImage();

});

// =============================
// File Select
// =============================

imageInput.addEventListener("change",loadImage);

// =============================
// Load Image
// =============================

function loadImage(){

    selectedFile=imageInput.files[0];

    if(!selectedFile) return;

    const reader=new FileReader();

    reader.onload=function(e){

        originalPreview.src=e.target.result;

        originalPreview.style.display="block";

        preview.style.display="none";

        compressedTitle.style.display="none";

    }

    reader.readAsDataURL(selectedFile);

}

// =============================
// Compress Image
// =============================

document.getElementById("compressBtn").addEventListener("click", compressImage);

function compressImage(){

    if(!selectedFile){
        alert("Please select an image.");
        return;
    }

    const progressBox = document.getElementById("progressBox");
    const progressBar = document.getElementById("progressBar");
    const progressText = document.getElementById("progressText");

    progressBox.style.display = "block";
    progressBar.value = 0;
    progressText.innerText = "0%";

    const startTime = performance.now();

    const reader = new FileReader();

    reader.onload = function(e){

        const img = new Image();

        img.onload = function(){

            document.getElementById("imageWidth").innerText = img.width;
            document.getElementById("imageHeight").innerText = img.height;
            document.getElementById("imageType").innerText = selectedFile.type;

            const canvas = document.createElement("canvas");

            const width =
            parseInt(document.getElementById("width").value) || img.width;

            const height =
            parseInt(document.getElementById("height").value) || img.height;

            canvas.width = width;
            canvas.height = height;

            const ctx = canvas.getContext("2d");

            ctx.drawImage(img,0,0,width,height);

            const format =
            document.getElementById("format").value;

            const q = quality.value/100;

            let progress = 0;

            const timer = setInterval(()=>{

                progress += 10;

                progressBar.value = progress;
                progressText.innerText = progress + "%";

                if(progress>=100){

                    clearInterval(timer);

                    canvas.toBlob(function(blob){

                        compressedBlob = blob;

                        const url =
                        URL.createObjectURL(blob);

                        preview.src = url;
                        preview.style.display = "block";

                        compressedTitle.style.display = "block";

                        document.getElementById("beforeSize").innerText =
                        (selectedFile.size/1024).toFixed(2)+" KB";

                        document.getElementById("afterSize").innerText =
                        (blob.size/1024).toFixed(2)+" KB";

                        const saved =
                        ((1-blob.size/selectedFile.size)*100).toFixed(1);

                        document.getElementById("savedPercent").innerText =
                        saved+"%";

                        const endTime = performance.now();

                        document.getElementById("estimatedTime").innerText =
                        Math.round(endTime-startTime)+" ms";

                    },format,q);

                }

            },40);

        }

        img.src = e.target.result;

    }

    reader.readAsDataURL(selectedFile);

}

// =============================
// Download
// =============================

document.getElementById("downloadLink").addEventListener("click", function(e){

    if(!compressedBlob){
        e.preventDefault();
        alert("Please compress an image first.");
        return;
    }

    const url = URL.createObjectURL(compressedBlob);

    this.href = url;
    this.download = "ToolNextAI-Compressed";
});

// =============================
// Copy Image
// =============================

document.getElementById("copyBtn").addEventListener("click", async ()=>{

    if(!compressedBlob){
        alert("Please compress an image first.");
        return;
    }

    try{

        await navigator.clipboard.write([
            new ClipboardItem({
                [compressedBlob.type]: compressedBlob
            })
        ]);

        alert("Image copied successfully!");

    }catch(error){

        alert("Your browser doesn't support image copy.");

    }

});

// =============================
// Share Image
// =============================

document.getElementById("shareBtn").addEventListener("click", async ()=>{

    if(!compressedBlob){
        alert("Please compress an image first.");
        return;
    }

    try{

        const file = new File(
            [compressedBlob],
            "ToolNextAI-Compressed.png",
            {type: compressedBlob.type}
        );

        if(navigator.canShare && navigator.canShare({files:[file]})){

            await navigator.share({
                title:"ToolNextAI Image",
                text:"Compressed using ToolNextAI",
                files:[file]
            });

        }else{

            alert("Share is not supported on this device.");

        }

    }catch(error){

        console.log(error);

    }

});

// =============================
// Reset
// =============================

document.getElementById("resetBtn").addEventListener("click",()=>{

    imageInput.value="";

    selectedFile=null;
    compressedBlob=null;
    
    

    originalPreview.style.display="none";
    preview.style.display="none";
    compressedTitle.style.display="none";

    document.getElementById("progressBox").style.display="none";

    document.getElementById("beforeSize").innerText="0 KB";
    document.getElementById("afterSize").innerText="0 KB";
    document.getElementById("savedPercent").innerText="0%";

    document.getElementById("imageWidth").innerText="0";
    document.getElementById("imageHeight").innerText="0";
    document.getElementById("imageType").innerText="-";
    document.getElementById("estimatedTime").innerText="0 ms";

    document.getElementById("downloadLink").style.display="none";

    quality.value=70;
    qualityValue.innerText="70";
    document.getElementById("qualityPercent").innerText="70%";

    document.getElementById("width").value="";
    document.getElementById("height").value="";

});