const mainCard=document.getElementById("mainCard")
const card=document.createElement('div')
card.setAttribute('class','carddata')

card.innerHTML="<h1>this is the appended data</h1>"
mainCard.appendChild(card)