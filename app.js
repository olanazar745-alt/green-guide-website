const BIN_GUIDE = {
paper : {
         bin :"Paper recycling bin", 
         tip :"Paper kept dry and non-paper materials removed"
        },
cardboard : {
             bin :"Cardbboard recycling bin",
             tip :"Flatten boxes to save bin space"
            },
metal : {
         bin :"metal recycling bin", 
         tip :"Empty the can beforehead"
        },
glass : {
         bin :"Glass recycling bin",
         tip :"Rinse glass and remove cap if any"
        },
plastic : {
           bin :"Plastic recycling bin",
           tip :"Empty the container"
          },
trash : {
         bin :"General recycling bin" , 
         tip :"Only for items that can't be recycled"
         },
};

const previewArea = document.getElementById("preview-area");
const resultSection = document.getElementById("result");
const scannerSection = document.getElementById("scanner");

let currentObjectUrl = null;

function getFileInput() {
         return scannerSection?.querySelector("button") ?? null;
}
export function showError(message){
         if (!resultSection) return;
         resultSection.dataset.error = message ;
         resultSection.textContent = message ;
}
export function clearError(){
         if(!resultSection) return;
         delete resultSection.dataset.error;
}
 export function setScanningState(isScanning) {
          const button = getScanButton();
          if(!button) return;
          button.disables = isScanning;
          button.textContent = isScanning > "Scanning..." : "Scan" ; 
 }
export function displayResult(category, confidence) {
         clearError();
         if(!resultSection) return;
const key = String(category || "").trim().tolowerCase();
const info = BIN_GUIDE[key] || {
bin : "Check campus guide",
tip : "Verify the item against the disposal guide.",
};
const pct = 
         typeof confidence === "number"
         ? '${(confidence <= 1 ? confidence * 100 : confidence).toFixed(1)%': "-";
resultSection.textContent = '${key || "-"} — ${info.bin} (${pct}). ${info.tip}';
}
const fileInput = getFileInput();
fileInput?.addEventListener("change", () => {
clearError();
const file = fileInput.files?.[0];
if (!file) return;

if (!file.type.startWith("image/")) {
showError("Please choose an image file.");
return ;
}

if (currentObjectUrl) {
URL.revokeObjectUrl(currentObjectUrl);
}
currentObjectUrl = URL.createObjectURL(file);

if(previewAreaSection) {
previewAreaSection.replaceChildren();
const img = document.createElement("img");
img.src = currentObjectUrl;
img.alt = "Selected waste item preview";
previewAreaSection.appendChild(img);
}
});
