const gallery = document.getElementById("gallery");
const popup = document.getElementById("popup");
const popupImg = document.getElementById("popup-img");
const closeBtn = document.getElementById("close");

for(let i=1;i<=24;i++){
 const img=document.createElement("img");
     img.src=`https://picsum.photos/500/${400+i}?random=${i}`;
     img.loading="lazy"; 
     gallery.appendChild(img);
     img.addEventListener("click",()=>{
     popup.style.display="flex";
     popupImg.src=img.src;
     });
    }

closeBtn.onclick=()=>{
   popup.style.display="none";
 }

popup.onclick=(e)=>{
  if(e.target===popup){
     popup.style.display="none";
     }
 }