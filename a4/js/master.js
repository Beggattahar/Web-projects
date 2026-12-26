//الحفاص  

//على نفس الون
const imgs = document.querySelector("#myimg");   
const imgs2 = document.querySelector("#myimg2");
const imgs3 = document.querySelector("#myimg3");
const imgs4 = document.querySelector("#myimg4");
let img_option=localStorage.getItem("img_option");
let img_option2=localStorage.getItem("img_option2");
let img_option3=localStorage.getItem("img_option3");
let img_option4=localStorage.getItem("img_option4");

let colors=localStorage.getItem("color_option");


if(colors !== null && img_option !== null && img_option2 !== null && img_option3 !== null && img_option4 !== null){

    document.documentElement.style.setProperty('--color--1',colors);   
    imgs.src = img_option;
    imgs2.src = img_option2;
    imgs3.src = img_option3;
    imgs4.src = img_option4;

    document.querySelectorAll(".colors li").forEach(element =>{
        element.classList.remove("active");

        if(element.dataset.color === colors){

            element.classList.add("active");
        }
    });
}

//على نفس الخلفية
let backOption = localStorage.getItem("YesorNo");
const background = document.querySelectorAll(".back span");
const yes = document.querySelector(" .back .yes");
const no = document.querySelector(" .back .no");
let backgroundOption = true ;
let backgroundInternal ;

background.forEach(element=>{element.classList.remove("active");});

if(backOption === 'true'){
    
    yes.classList.add("active");

    backgroundOption = true;
    landengPage();
}else{
    
    no.classList.add("active");

    backgroundOption = false;
    clearInterval(backgroundInternal);
}











//تحريك القائمة
let fa_gear=document.querySelector(".settings-box .fa-gear");
let settings_box=document.querySelector(".settings-box");

fa_gear.onclick = function(){

    this.classList.toggle("fa-spin");

    settings_box.classList.toggle("open");
};


//تغيير لون الصفحة
const colorlist = document.querySelectorAll(".colors li");

colorlist.forEach(li => {

    li.addEventListener("click", (e)=> {

        document.documentElement.style.setProperty('--color--1',e.target.dataset.color);
        imgs.src = li.dataset.img;
        imgs2.src = li.dataset.img2;
        imgs3.src = li.dataset.img3;
        imgs4.src = li.dataset.img4;

        localStorage.setItem("color_option",e.target.dataset.color);
        localStorage.setItem("img_option",e.target.dataset.img);
        localStorage.setItem("img_option2",e.target.dataset.img2);
        localStorage.setItem("img_option3",e.target.dataset.img3);
        localStorage.setItem("img_option4",e.target.dataset.img4); 

        e.target.parentElement.querySelectorAll('.active').forEach(element =>{
            element.classList.remove("active");
        });
        e.target.classList.add("active");
        

    });
});


//الغاء تغيير الخلفية


background.forEach(spen => {

    spen.addEventListener("click", (e)=> {

        

        e.target.parentElement.querySelectorAll('.active').forEach(element =>{
            element.classList.remove("active");
        });
        e.target.classList.add("active");

        if (e.target.dataset.back === 'yes'){
            backgroundOption = true;
            landengPage();
        }else{
            backgroundOption = false;
            clearInterval(backgroundInternal);
        }

        localStorage.setItem('YesorNo',backgroundOption);
        

    });
});

let landeng_page = document.querySelector(".landeng-page");
let img =["img1.jpg","img2.jpg","img3.jpg"];


function landengPage(){
    clearInterval(backgroundInternal);
    
    if(backgroundOption === true){

        backgroundInternal=setInterval(()=>{
            
            let r =Math.floor(Math.random()*img.length);
            
            landeng_page.style.backgroundImage = 'url("imgs/'+ img[r] +'")';      
        },10000);
    }
}


//skills
let ourSkills = document.querySelector(".skills");

window.onscroll = function() {
    let skillsTop = ourSkills.offsetTop;
    let skillsHeight = ourSkills.offsetHeight;
    let windowsHeight = this.innerHeight;
    let windowTop = this.pageYOffset;
    
    if(windowTop >(skillsTop+skillsHeight-windowsHeight)){
        let skills = document.querySelectorAll(".skills .sk .sp");
        skills.forEach(skill=>{
            skill.style.width=skill.dataset.skills;
        })
    }else{
        let skills = document.querySelectorAll(".skills .sk .sp");
        skills.forEach(skill=>{
            skill.style.width= 0;
        })
    }
}


let imgss = document.querySelectorAll(".description .imgs img");
imgss.forEach(i =>{
    i.addEventListener("click",(e)=>{
        let over = document.createElement("div");
        over.className='over';
        document.body.appendChild(over);

        let div = document.createElement("div");
        div.className='ov';
        over.appendChild(div);

        let img = document.createElement("img");
        img.src = e.target.src;
        div.appendChild(img);

        
    })

})
