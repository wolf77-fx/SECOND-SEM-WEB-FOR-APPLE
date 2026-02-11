const chapters = [
{ name:"13 ALIPUR",
video:"https://drive.google.com/file/d/15ep3wbj92XNFoB-3WMk5Ayro6j8xr1AW/preview",
pdf:"https://drive.google.com/file/d/1Kr2o33yzxIX0nrdIMc4azZz5SqT8gLdf/preview"
},
{ name:"14 MEMARI VM",
video:"https://drive.google.com/file/d/1xcZ6MBx0SkR0icYNzYQSR432Uoll71-t/preview",
pdf:"https://drive.google.com/file/d/15A2BGbE94hBC-RjNb9bf8iYdOFVLpPYe/preview"
},
{ name:"15 BANKURA CHRISTIAN",
video:"https://drive.google.com/file/d/1dGwmXW24N5R8v4ciuHSaDOI9048sAoxX/preview",
pdf:"https://drive.google.com/file/d/1Niw7qutrHlftvmY9LIQZ4yXZnF7UQBH-/preview"
},
{ name:"16 JALPAIGURI",
video:"https://drive.google.com/file/d/1z8X3qdERSuwViD59k1R38D_Z_IxUSgqy/preview",
pdf:"https://drive.google.com/file/d/1Pfxd58Ci-kinsIg7km_U698uEs-O3eeF/preview"
},
{ name:"17 NIMPITH",
video:"https://drive.google.com/file/d/1Alx9Tz2wlpd8tAyoIj5OvQQzKwERWfzq/preview",
pdf:"https://drive.google.com/file/d/1t_nnJxBTKk2JPuwQt7fi7ZjDXjBEV4Y5/preview"
},
{ name:"18 SILIGURI",
video:"https://drive.google.com/file/d/1bYHO6alTyoEuYBQyKHO0guQmKRsmgrSv/preview",
pdf:"https://drive.google.com/file/d/1tml81LYmxWlpdIuvVnxeSqQrJ8zjyDP6/preview"
}
];

let currentIndex = 0;
const home = document.getElementById("home");
const chapterPage = document.getElementById("chapterPage");
const viewerArea = document.getElementById("viewerArea");
const chapterTitle = document.getElementById("chapterTitle");

chapters.forEach((ch,index)=>{
    const div=document.createElement("div");
    div.className="chapter";
    div.innerHTML=`
        <span>${ch.name}</span>
        <span class="three-dot" onclick="openChapter(${index})">⋮</span>
    `;
    home.appendChild(div);
});

function openChapter(index){
    currentIndex=index;
    home.classList.add("hidden");
    chapterPage.classList.remove("hidden");
    chapterTitle.innerText=chapters[index].name;
}

function goBack(){
    chapterPage.classList.add("hidden");
    home.classList.remove("hidden");
    viewerArea.innerHTML="";
}

function showVideo(){
    viewerArea.innerHTML=
    `<iframe src="${chapters[currentIndex].video}" allow="autoplay" allowfullscreen></iframe>`;
}

function showPDF(){
    viewerArea.innerHTML=
    `<iframe src="${chapters[currentIndex].pdf}" allowfullscreen></iframe>`;
}

function prevChapter(){
    if(currentIndex>0){
        openChapter(currentIndex-1);
    }
}

function nextChapter(){
    if(currentIndex<chapters.length-1){
        openChapter(currentIndex+1);
    }
}

function openMenu(){
    document.getElementById("sideMenu").style.left="0";
}

function closeMenu(){
    document.getElementById("sideMenu").style.left="-300px";
}