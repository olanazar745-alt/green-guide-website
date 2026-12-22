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

const photoInput = document.getElementById("photo-input");
const scanButton = document.getElementById("scan-button");
const previewArea = document.getElementById("preview-area");
const resultSection = document.getElementById("result");
const scannerSection = document.getElementById("scanner");
