// INTERACTIVITY of a webpage

// Load the pictures into an array and shuffle it
var pics = [];
for (var i = 1; i <= 17; i++) {
	pics.push(`imgs/dog${i}.jpg`);
}
// Fisher–Yates Shuffle
for (let i = pics.length - 1; i > 0; i--) {
	let j = Math.floor(Math.random() * (i + 1));
	[pics[i], pics[j]] = [pics[j], pics[i]];
}

// Get elements from the HTML page
var btn = document.querySelector("button");
var img = document.querySelector("img");
var msg = document.querySelector("#message");

// Add functionality to the button
// if the button is clicked, change the image cyling through pics
// and make the "thank you" message appear
var i = 0;
btn.addEventListener("click", function(){
	img.src = pics[i];
	i = (i + 1) % pics.length;
	msg.style.opacity = 1;
});
