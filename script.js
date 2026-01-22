const monthEl=document.getElementById("month")
const dayName=document.getElementById("day-name")
const dayNum=document.getElementById("day-number")
const year=document.getElementById("year")




const date=new Date();
const month=date.getMonth()

monthEl.innerText=date.toLocaleString("en",{
    month:"long"
})

dayName.innerText=date.toLocaleString("en",{
    weekday:"long"
})

dayNum.innerText=date.getDate()


year.innerText=date.getFullYear();