const toggle = document.querySelector(".fa-bars")
const closeNav = document.querySelector('.fa-close')
const overlay = document.querySelector(".overlay")
const navLink = document.querySelector("nav")
const navUl = document.querySelector(".nav-link")
let themes = document.getElementById("theme")
let main = document.getElementById("main")

// hamburger and navlinks manipulation
toggle.addEventListener("click", () => {
    navLink.classList.add("active")
    toggle.classList.add('active')
    closeNav.classList.add('active')
    main.classList.add('active')
    document.body.classList.add("active")
    overlay.classList.add("active")
    navUl.addEventListener("click", () => {
        navLink.classList.remove("active")
        toggle.classList.remove('active')
        closeNav.classList.remove('active')
        document.body.classList.remove("active")
        overlay.classList.remove("active")
    })
})
closeNav.addEventListener('click', () => {
    navLink.classList.toggle('active')
    toggle.classList.toggle('active')
    closeNav.classList.toggle('active')
    main.classList.remove('active')
    document.body.classList.remove("active")
    overlay.classList.remove("active")
})


// theme switching
const root = document.documentElement
const darkMode = document.querySelector(".fa-moon")

function settheme(theme) {
    root.setAttribute("data-theme", theme)
    localStorage.setItem("theme", theme)
    if (theme === "light") {
        themes.innerHTML = 'Featuring Light theme'
    }else if (theme === "dark") {
        themes.innerHTML = 'Featuring Dark theme'
    }
    
}
function gettheme() {
    return root.getAttribute("data-theme")
}
darkMode.addEventListener("click", () => {
    if (gettheme() === "dark") {
        settheme("light")
    } else {
        settheme("dark")
    }
})
if (!localStorage.getItem("theme")) {
    const prefersDark = window.matchMedia("(prefers-color-scheme:dark)").matches
    if (prefersDark) {
        settheme("dark")
    } else {
        settheme("light")
    }
} else {
    settheme(localStorage.getItem("theme"))
}

// year
const year = document.getElementById("year")
year.innerHTML = new Date().getFullYear()


let header = document.querySelector('header')
let end = document.getElementById('about')
window.addEventListener('scroll', ()=>{
    const endTop = end.getBoundingClientRect().top
    if (endTop <= 0) {
    header.style.position = "absolute"; 
  } else {
    header.style.position = "fixed"; 
  }
})
const form = document.querySelector('form')
form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const formData = new FormData(form)
    try {
        const response = await fetch('https://formspree.io/f/mblpkbye', {
            method: 'POST',
            body: formData,
            headers: {Accept: 'application/json'}
        })
        if (response.ok) {
            onSuc()
            setTimeout(() => {
                form.classList.remove('active') 
                document.querySelector('.on-suc').classList.remove('active')  
            }, 5000);
            form.reset()
        } else {
            onErr()
        }
        
    } catch (error) {
        onWar()
    }
})
function onSuc() {
  document.querySelector('.on-suc').classList.add('active')  
  form.classList.add('active')  
}
function onErr() {
    document.querySelector('.on-err').classList.add('active')     
    form.classList.add('active')  
}
function onWar() {
    form.classList.add('active')  
    document.querySelector('.on-war').classList.add('active')   
}


function resend() {
    document.querySelector('.on-err').classList.remove('active')
    form.classList.remove('active')   
    form.reset() 
}
function retry() {
    document.querySelector('.on-war').classList.remove('active')   
   form.classList.remove('active')
    form.reset()
}