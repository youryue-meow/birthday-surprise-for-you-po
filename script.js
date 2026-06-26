const popup=document.getElementById("popup");
const content=document.getElementById("content");

function showPhoto(){

popup.style.display="flex";

content.innerHTML=`

<h2>Your Handsome Picture ❤️</h2>

<img src="photo.jpg" class="photo">

`;

}

function showLetter(){

popup.style.display="flex";

content.innerHTML=`

<h2>For You ❤️</h2>

<p>

Dear Love,

Happy Birthday!

I hope today brings you all the happiness you deserve.
Thank you for always making me smile and for being
such an amazing person. Im so grateful to have you in 
my life. May all your dreams come true, and Ill always
be here to support and love you every step of the way.
I love you so muchh. Enjoy youre special day!

</p>

`;

}

function closePopup(){

popup.style.display="none";

}

function birthdayAnimation(){

const div=document.createElement("div");

div.id="birthday";

div.innerHTML=`

<h1>🎉 HAPPY BIRTHDAY 🎉</h1>

<h2>❤️ Wishing You Happiness ❤️</h2>

`;

document.body.appendChild(div);

for(let i=0;i<40;i++){

let b=document.createElement("div");

b.className="balloon";

b.innerHTML=["🎈","⭐","🎉","💖"][Math.floor(Math.random()*4)];

b.style.left=Math.random()*100+"%";

b.style.animationDuration=(3+Math.random()*4)+"s";

div.appendChild(b);

}

setTimeout(()=>{

div.remove();

},7000);

}